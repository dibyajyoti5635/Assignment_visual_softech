
const users = {
    admin: { password: "admin123", role: "admin" },
    staff: { password: "staff123", role: "staff" }
  };
  
  // Login function
  function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
  
    if (users[username] && users[username].password === password) {
      // Store role in localStorage
      localStorage.setItem("role", users[username].role);
  
      // Redirect to dashboard
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid username or password");
    }
  }