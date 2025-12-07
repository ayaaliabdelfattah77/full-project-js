
    
document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const usernameDisplay = document.getElementById("username-display");
const signIcon = document.getElementById("signIcon"); // <--- صحح هنا
  const logoutBtn = document.getElementById("logout-btn");

  if (user && usernameDisplay) {
    usernameDisplay.innerText = ` ${user.name}`;
  signIcon.style.display = "none"; 
        logoutBtn.style.display = "flex"; 

  } else {
    // لو المستخدم مش مسجل
    usernameDisplay.innerText = "";
    signIcon.style.display = "flex"; 
       logoutBtn.style.display = "none";


  }

 logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser")
    usernameDisplay.innerText = "";
    signIcon.style.display = "flex"; 
    logoutBtn.style.display = "none";
 })
})
