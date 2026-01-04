const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("sidebarToggle");

toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
    document.body.classList.toggle("sidebar-collapsed");
});
const recentBtn = document.getElementById("recentBtn");
const recentDropdown = document.getElementById("recentDropdown");

recentBtn.addEventListener("click", () => {
    recentDropdown.style.display =
        recentDropdown.style.display === "block" ? "none" : "block";
});
document.addEventListener("click", (e) => {
    if (
        !recentDropdown.contains(e.target) &&
        !recentBtn.contains(e.target)
    ) {
        recentDropdown.style.display = "none";
    }
});
const signInBtn = document.querySelector(".signin-btn");
const loginBtn = document.querySelector(".login-btn");
const authIcons = document.querySelectorAll(".auth-icons");

function hideAuthIcons() {
    authIcons.forEach(icon => {
        icon.classList.add("hide-icons");
    });
}

signInBtn.addEventListener("click", hideAuthIcons);
loginBtn.addEventListener("click", hideAuthIcons);