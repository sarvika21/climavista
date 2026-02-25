
// 🌤 Utility message function
function showMessage(message) {
  alert(message);
  console.log(message);
}

// --- CREATE ACCOUNT HANDLER ---
document.addEventListener("DOMContentLoaded", () => {
  const createAccountForm = document.getElementById("create-account-form");
  const loginForm = document.getElementById("signup-form");

  // ✅ When user creates an account
  if (createAccountForm) {
    createAccountForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const city = document.getElementById("city").value;
      const email = document.getElementById("email").value;
      const phone = document.getElementById("phone").value;
      const password = document.getElementById("password").value;

      // Get existing users from localStorage
      let users = JSON.parse(localStorage.getItem("users")) || [];

      // Check if user already exists
      const existingUser = users.find((u) => u.email === email);
      if (existingUser) {
        showMessage("Account already exists! Please log in instead.");
        window.location.href = "index.html";
        return;
      }

      // Save new user
      const newUser = { name, city, email, phone, password };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      showMessage(`Account created successfully for ${name}!`);
      setTimeout(() => {
        window.location.href = "index.html"; // Redirect to login page
      }, 1500);
    });
  }

  // ✅ When user logs in
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      // Get users from localStorage
      let users = JSON.parse(localStorage.getItem("users")) || [];
      const matchedUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (matchedUser) {
        showMessage(`Welcome back, ${matchedUser.name}!`);
        localStorage.setItem("loggedInUser", JSON.stringify(matchedUser)); // store current user
        setTimeout(() => {
          window.location.href = "dashboard.html"; // Go to dashboard
        }, 1500);
      } else {
        showMessage("Invalid email or password! Please try again.");
      }
    });
  }
});

