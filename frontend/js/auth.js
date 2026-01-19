const nav = document.getElementById("nav-links");
const token = localStorage.getItem("token");

if (nav) {
  if (token) {
    nav.innerHTML = `
      <a href="index.html">Products</a>
      <a href="cart.html">Cart</a>
      <a href="#" onclick="logout()">Logout</a>
    `;
  } else {
    nav.innerHTML = `
      <a href="index.html">Products</a>
      <a href="login.html">Login</a>
      <a href="register.html">Register</a>
    `;
  }
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}
