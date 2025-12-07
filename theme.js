
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const toggle = document.getElementById("toggle");
  const icon = document.getElementById("moon");
  const menuIcon = document.getElementById("menuIcon"); // لو موجود

  const saveTheme = localStorage.getItem("theme");

  if (saveTheme) {
    body.classList.add(saveTheme);

    if (menuIcon) {
      if (saveTheme === "dark") {
        menuIcon.classList.replace("fa-sun", "fa-moon");
      } else {
        menuIcon.classList.replace("fa-moon", "fa-sun");
      }
    }

    if (icon) {
      if (saveTheme === "dark") {
        icon.classList.replace("fa-moon", "fa-sun");
      } else {
        icon.classList.replace("fa-sun", "fa-moon");
      }
    }
  } else {
    body.classList.add("light");
  }

  
  if (toggle && icon) {
    toggle.addEventListener("click", () => {
      if (body.classList.contains("light")) {
        body.classList.replace("light", "dark");
        icon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("theme", "dark");
      } else {
        body.classList.replace("dark", "light");
        icon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("theme", "light");
      }
    });
  }
});

