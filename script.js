// get the password input field
const passwordInput = document.getElementById("passwordInput");

// get the button used to toggle password visibility
const togglePasswordBtn = document.getElementById("togglePasswordBtn");

// get the eye icon inside the toggle button
const icon = togglePasswordBtn.querySelector("i");

// Listen for click event of the password toggle button
togglePasswordBtn.addEventListener("click", () => {

  // Checks if the password input is currently "password"
  const isPassword = passwordInput.type === "password";

  // Toggle the input type between "password" and "text"
  passwordInput.type = isPassword ? "text" : "password";

  // Show open-eye icon when password is visible
  icon.classList.toggle("fa-eye", isPassword);

  // Show crossed-eye icon when password is hidden
  icon.classList.toggle("fa-eye-slash", !isPassword);
});
