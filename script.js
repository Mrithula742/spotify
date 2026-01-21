const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("sidebarToggle");

toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
    document.body.classList.toggle("sidebar-collapsed");
});

const signInBtn = document.querySelector(".signin-btn");
const loginBtn = document.querySelector(".login-btn");

signInBtn.addEventListener("click", () => {
    signInBtn.style.display = "none";
    loginBtn.style.display = "none";
});

loginBtn.addEventListener("click", () => {
    signInBtn.style.display = "none";
    loginBtn.style.display = "none";
});
