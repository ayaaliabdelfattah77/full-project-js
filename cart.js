

// making a check

let cart = JSON.parse(localStorage.getItem("cart")) || [];
//cart counter
const cartCount = () => {
  const cartNum = document.getElementById("cart-count");
  cartNum.textContent = cart.length;
};
cartCount();

//display products using loop

const cartItem = document.getElementById("cart-items");
// count total
const totals = document.getElementById("totals")

function displayCart() {
  cartItem.innerHTML = "";
  if (cart.length === 0) {
    cartItem.innerHTML = "<p>cart is empty</p>";
    totals.textContent = "0.00$";

    return;
  }

  cart.forEach((item, index) => {
    // becuse some product in the first without quantity
    if (!item.quantity) item.quantity = 1;

    const div = document.createElement("div");
    div.className = "items-cart";

    div.innerHTML = `
     <div class="cart-container">
       <div class="cart-row">
       <div class="product-info">

       <img src="${item.thumbnail}" />
       <div>
       <h3>${item.title}</h3>
       <p>${item.category}</p>
       </div>
     </div>

     <div class="price">${item.price}$</div>


 <div class="qty-box">
 <button  onclick="decrease(${index})">
 <i class="fas fa-minus"></i>

 </button>
  
  <input type="text" value="${item.quantity}" id="btn-quan"/>

  
  

     
      <button  onclick="increase(${index})">
      <i class="fas fa-plus"></i>
        </button>
 </div>

 <div class="delete-btn">
  <button onclick="removeItem(${index})">
  <i class="fas fa-trash"></i>
 
  </button>

 </div>
 
 </div>
     `;
    cartItem.appendChild(div);
  });
}
cartCount();
countTotal()


// total
function countTotal (){
  let total = 0;
  for(const item of cart){
    total += item.price * item.quantity
  }
totals.textContent =`total ${total.toFixed(2)}$`
}

//increase item
function increase(index) {
  cart[index].quantity = cart[index].quantity + 1;
  saveItem();
  countTotal();

}

//decrease items
function decrease(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity--;
  } else {
    cart[index].quantity = 1;
  }
  saveItem();
  countTotal();

}

// remove item
function removeItem(index) {

  Swal.fire({
    title: "Are you sure?",
    text: " You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      cart.splice(index, 1);
      saveItem();
      cartCount();
      displayCart();
      countTotal()

      Swal.fire({
        title: "Deleted!",
        text: "  has been deleted.",
        icon: "success",
      });
    }
  });
}

function clearAll() {
  Swal.fire({
    title: "Are You Sure ?",
    text: "All items will be deleted from the shopping cart!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes delete all!",
  }).then((result) => {
    if (result.isConfirmed) {
      cart = [];
      cartCount();

      saveItem();

      Swal.fire({
        title: "Deleted!",
        text: "All items have been deleted.",
        icon: "success",
      });
    }
  });
}

// save items in localstorage

function saveItem() {
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

displayCart();
