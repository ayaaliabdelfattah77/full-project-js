// Dropdown

const toggleBtn = document.getElementById("toggleBtn");
const menu = document.getElementById("menu");
const menuIcon = document.getElementById("menuIcon");

toggleBtn.addEventListener("click", () => {
  // إظهار/إخفاء القائمة
  menu.classList.toggle("hidden");

  // تغيير الأيقونة
  if (menuIcon.classList.contains("fa-list")) {
    menuIcon.classList.replace("fa-list", "fa-circle-xmark"); // X عند فتح القائمة
  } else {
    menuIcon.classList.replace("fa-circle-xmark", "fa-list"); // قائمة عند الإغلاق
  }
});



// ==============welcome model=======================================

  const welcomeModel = document.getElementById("welcomeModal")
  const closeModelBtn = document.getElementById("startExploring")
  const closeIcons = document.getElementById("closeModal")

  window.addEventListener("load", function(){
      setTimeout(()=>{
  welcomeModel.classList.add("active")
      },1000)
  })

 // لما اكلك على الزرار يحذف الكلاس اكتيف
   closeIcons.addEventListener("click", () => {
        welcomeModel.classList.remove("active");
      });


     closeModelBtn.addEventListener("click", function(){
      welcomeModel.classList.remove("active")
     })

// =================stars Rating================================

function starsRating(rate) {
  let stars = "";

  const fullStars = Math.floor(rate);
  const halfStars = rate % 1 !== 0;

  for (i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }
  if (fullStars) {
    stars += '<i class="fas fa-star"></i>';
  }
  if (halfStars) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }
  return stars;
}

//fetch products
// ===========================================================
const container = document.getElementById("products-container");
const spinner = document.getElementById("spinner");
let products = [];

const getProducts = async () => {
  try {
    spinner.style.display = "block";
    const response = await fetch("https://dummyjson.com/products?limit=2000");
    const data = await response.json();
    products = data.products;
    console.log(products);
    // displayProducts(products) ;

    setTimeout(() => {
      spinner.style.display = "none";
      displayProducts(products);
      filteration() 
    }, 2000);
  } catch (error) {
    spinner.style.display = "none";

    console.log("Error fetching products :", error);
  }
};
getProducts();

function displayProducts(list) {
  container.innerHTML = "";
  if (list.length === 0) {
    container.innerHTML = "<h1 style='font-size: 18px'> No Products Found</h1>";
    return;
  }
  list.forEach((product) => {
    // create div to display products
    const productCard = document.createElement("div");
    productCard.className = "product-card";

    productCard.innerHTML = `
<div id="container1" class="product-card mx-2 sm:mx-4 lg:mx-6 max-w-xs sm:max-w-sm md:max-w-md mx-auto flex flex-col h-full bg-transparent rounded-2xl shadow-2xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100  border border-4  border- ">

    <div class="product-image flex items-center justify-center h-48 sm:h-56 md:h-60 bg-gray-200">
        <img 
            src="${product.thumbnail}" 
            alt="${product.title}" 
            class="w-full h-full object-contain transform transition-transform duration-500 hover:scale-[1.02] "
        >
    </div>

    <div class="product-info p-5 flex-1 flex flex-col justify-between">
        <div class="space-y-2">
            <p class="product-category text-l font-bold uppercase text-[#ffa60a] tracking-wider">
                ${product.category}
            </p>
            
            <h3 class="product-title font-bold  text-lg md:text-xl  line-clamp-2 text-[#625e37]">
                ${product.title}
            </h3>
            
            <p class="product-description text-md font-semibold text-gray-600 line-clamp-5 mb-3">
                ${product.description}
            </p>
        </div>

          <div class="product-rating">
          <div class="stars text-[#cea800]">
            ${starsRating(product.rating)}
          </div>
        
        </div>

        <div class="mt-4 pt-3 border-t border-gray-100">
            <div class="product-price text-xl md:text-2xl font-bold text-[#a09109]">
                Price: ${product.price}$
            </div>
            
            <button onclick="addToCart(${product.id})" 
                class="add-to-cart w-full mt-4 bg-[#59552e] hover:bg-[#8e884b] text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 text-base transition-all duration-300 transform hover:scale-[1.02]"
            >
                <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
        </div>
    </div>
</div>
`;

    container.appendChild(productCard);
  });
}

// ===================FILTERATION===============================

const categoryFilter = document.getElementById("category-filter")
const searchInput = document.getElementById("search-input")
const sortFilter = document.getElementById("sort-filter")
// ============localStorage====================================
const savedCategory = localStorage.getItem("perdectedCategory")
const savedSearching = localStorage.getItem("perdectedSearch")
const savedSort = localStorage.getItem("perfectedSort")

if(savedCategory){
  categoryFilter.value = savedCategory
}

if(savedSearching){
  searchInput.value = savedSearching
}

if(savedSort){
  sortFilter.value = savedSort

}

function filteration(){
  let filterProducts = products

  //searcging in input 
 const searchValue = searchInput.value.toLowerCase().trim();

localStorage.setItem("perfectedSearch", searchValue)
  filterProducts = filterProducts.filter(
    (product) =>
      product.title.toLowerCase().includes(searchValue) ||
      product.category.toLowerCase().includes(searchValue) ||
      product.description.toLowerCase().includes(searchValue)
  );


  // category
  const selectedCategory = categoryFilter.value;
    localStorage.setItem("perdectedCategory", selectedCategory)
  if (selectedCategory !== "all") {
    filterProducts = filterProducts.filter(
      (p) => p.category === selectedCategory
    );
  }


const sortValue = sortFilter.value
localStorage.setItem("perfectedSort", sortValue)


if(sortValue === "price-asc"){
  filterProducts.sort((a , b) => a.price - b.price)
}else if(sortValue === "price-desc"){
    filterProducts.sort((a , b) => b.price - a.price)
}else if(sortValue === "rating-desc"){
    filterProducts.sort((a , b) => b.rating - a.rating)

}



  displayProducts(filterProducts);
}

categoryFilter.addEventListener("change", filteration);
searchInput.addEventListener("input", filteration);
sortFilter.addEventListener("change", filteration);


filteration()

// ==========================addTOCARt==========================
let cart = JSON.parse(localStorage.getItem("cart")) || []

const addToCart = (id) => {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const isExisting = cart.find((item) => item.id === id);

  if (isExisting) {
    Swal.fire(`OOPS !
        ${product.title} is already exists`);
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
    
    localStorage.setItem("cart", JSON.stringify(cart));
    cartCount();

    Swal.fire({
      position: "top-end",
      icon: "success",
      title: `${product.title} The product has been successfully added.`,
      showConfirmButton: false,
      timer: 1500,
    });
  }
};

const cartCount = () => {
  const cartNum = document.getElementById("cart-count");
  const cartNum2 = document.getElementById("cart-count2");

  if(cartNum){
  cartNum.textContent = cart.length;

  }
  if(cartNum2){
  cartNum2.textContent = cart.length;

  }
};
cartCount();



