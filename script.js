const passwordInput = document.getElementById("password");
const togglePassword = document.querySelector(".toggle-password");
const strengthBar = document.querySelector(".strength-bar");
const strengthText = document.querySelector(".strength-text");
const toast = document.getElementById("toast");
const form = document.getElementById("loginForm");

togglePassword.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.classList.remove("fa-eye");
    togglePassword.classList.add("fa-eye-slash");
  } else {
    passwordInput.type = "password";
    togglePassword.classList.remove("fa-eye-slash");
    togglePassword.classList.add("fa-eye");
  }
});

passwordInput.addEventListener("input", () => {
  const value = passwordInput.value;
  let strength = 0;

  if (value.length >= 6) strength++;
  if (/[A-Z]/.test(value)) strength++;
  if (/[0-9]/.test(value)) strength++;
  if (/[^A-Za-z0-9]/.test(value)) strength++;

  if (strength === 0) {
    strengthBar.style.width = "0%";
    strengthText.textContent = "Password strength";
  } else if (strength === 1) {
    strengthBar.style.width = "25%";
    strengthBar.style.background = "red";
    strengthText.textContent = "Weak";
  } else if (strength === 2) {
    strengthBar.style.width = "50%";
    strengthBar.style.background = "orange";
    strengthText.textContent = "Medium";
  } else if (strength === 3) {
    strengthBar.style.width = "75%";
    strengthBar.style.background = "#f1c40f";
    strengthText.textContent = "Good";
  } else {
    strengthBar.style.width = "100%";
    strengthBar.style.background = "#2ecc71";
    strengthText.textContent = "Strong";
  }
});

function showToast(text, type) {
  toast.textContent = text;
  toast.className = "";
  toast.classList.add("show", type);

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* Form submit */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = passwordInput.value;

  if (email === "admin@gmail.com" && password === "Admin@123") {
    showToast("Login Successful 🎉", "success");
  } else {
    showToast("Invalid Email or Password ❌", "error");
  }
});
