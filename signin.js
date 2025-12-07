

function supmationForm(e) {
  e.preventDefault();
  const email = document.getElementById("signin-email").value.trim();
  const password = document.getElementById("signin-password").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "" || !emailPattern.test(email)) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "write invalid email",
    });
    return false;
  }
  if (password === "" || password.length < 5) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Password is empty or invlid ",
    });
    return false;
  }

  //  هات بيانات المستخدم المسجلة قبل كد
  const savedUser = JSON.parse(localStorage.getItem("user"));

  //  لو مفيش مستخدم مسجل أصلاً
  if (!savedUser || email !== savedUser.email ) {
    Swal.fire({
      icon: "error",
      title: "Not Registered",
      text: "You must sign up first!",
    });
    return false;
  }
if (password !== savedUser.password) {
  Swal.fire({
    icon: "error",
    title: "Wrong Password",
    text: "Password is incorrect!",
  });
  return false}

Swal.fire({
  icon: "success",
  title: "Success",
  text: "Validation passed!",
}).then(() => {
  document.getElementById("signin-email").value = "";
  document.getElementById("signin-password").value = "";
      localStorage.setItem("loggedInUser", JSON.stringify(savedUser));
  window.location.href = "index.html";
});

return false;



}

document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const usernameDisplays = document.querySelectorAll("#username-display"); // لو عندك أكثر من عنصر
  if (user) {
    usernameDisplays.forEach(el => el.innerText = `${user.name}`);
  }
});

