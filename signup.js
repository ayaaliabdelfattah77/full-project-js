function signUpForm(e) {
  e.preventDefault();
  const name = document.getElementById("signin-name").value.trim()
  const email = document.getElementById("signin-email").value.trim();
  const password = document.getElementById("signin-password").value.trim();



  if(name === "" || name.length < 3){
     Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "write invalid username please",
    });
    return false;

  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "" || !emailPattern.test(email)) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "write invalid email please",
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

  //  هات بيانات المستخدم المسجلة قبل كده
  const savedUser = JSON.parse(localStorage.getItem("user"));

  //  لو مفيش مستخدم مسجل أصلاً
  if (savedUser && savedUser.email === email) {
    Swal.fire({
      icon: "error",
      title: "Already Registered",
      text: "This email is already used!",
    });
    return false;
  }

  localStorage.setItem("user", JSON.stringify({
      name: name,
      email: email,
      password: password,
  }))
 

Swal.fire({
  icon: "success",
  title: "Success",
    text: "Account created successfully!",
}).then(() => {
  document.getElementById("signin-email").value = "";
  document.getElementById("signin-name").value = "";
  document.getElementById("signin-password").value = "";
  window.location.href = "signin.html";
});

return false;
}