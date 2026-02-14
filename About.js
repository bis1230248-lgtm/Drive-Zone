// Handle logo click
document.getElementById("logoLink").addEventListener("click", () => {
  window.location.href = "index.html";
});

// Handle login button
document.getElementById("loginBtn").addEventListener("click", () => {
  window.location.href = "login.html";
});

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
