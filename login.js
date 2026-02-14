// login.js - "Log in" page (demo)
// NOTE: This is a client-side demo only. Do NOT use in production for real authentication.
// For demo convenience the password is base64-encoded and saved locally (INSECURE).

document.addEventListener("DOMContentLoaded", () => {
  // header actions
  const backHomeBtn = document.getElementById("backHomeBtn");
  if (backHomeBtn) backHomeBtn.addEventListener("click", () => (window.location.href = "index.html"));

  const logoLink = document.getElementById("logoLink");
  if (logoLink) logoLink.addEventListener("click", () => (window.location.href = "index.html"));

  // footer year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // form elements
  const form = document.getElementById("loginForm");
  const emailEl = document.getElementById("email");
  const userEl = document.getElementById("username");
  const phoneEl = document.getElementById("phone");
  const passEl = document.getElementById("password");
  const rememberEl = document.getElementById("remember");
  const msg = document.getElementById("loginMessage");

  // prefill email if remembered
  try {
    const remembered = localStorage.getItem("drivezone_userEmail");
    if (remembered) emailEl.value = remembered;
  } catch (err) { /* ignore storage errors */ }

  function isValidEmail(s) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
  }

  function isValidPhone(p) {
    // allow + and digits, require 7-15 digits
    const digits = p.replace(/[^\d]/g, "");
    return digits.length >= 7 && digits.length <= 15;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "";

    const email = emailEl.value.trim();
    const username = userEl.value.trim();
    const phone = phoneEl.value.trim();
    const password = passEl.value;

    // validation
    if (!email || !username || !phone || !password) {
      msg.style.color = "#f97373";
      msg.textContent = "Please fill all fields.";
      return;
    }
    if (!isValidEmail(email)) {
      msg.style.color = "#f97373";
      msg.textContent = "Please enter a valid email address.";
      return;
    }
    if (!isValidPhone(phone)) {
      msg.style.color = "#f97373";
      msg.textContent = "Please enter a valid phone number (digits only).";
      return;
    }
    if (password.length < 6) {
      msg.style.color = "#f97373";
      msg.textContent = "Password must be at least 6 characters.";
      return;
    }

    setTimeout(() => {
      window.location.href = "index.html";
    }, 800);
  });
});
