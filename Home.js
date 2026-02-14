document.getElementById("viewCarsBtn").addEventListener("click", function () {
    window.location.href = "fleet.html";
});
const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    window.location.href = "login.html";
  })}
document.getElementById("year").textContent = new Date().getFullYear();
