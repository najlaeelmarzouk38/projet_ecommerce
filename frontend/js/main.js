fetch("http://localhost:4000/api/products")
  .then(res => res.json())
  .then(products => {
    const container = document.getElementById("products");
    const token = localStorage.getItem("token");

    products.forEach(p => {
      container.innerHTML += `
        <div class="card">
          <img src="images/${p.image}">
          <h3>${p.title}</h3>
          <p>${p.price} DH</p>
          ${
            token
              ? `<button onclick="addToCart('${p._id}', '${p.title}', ${p.price})">Add to Cart</button>`
              : `<button onclick="alert('Login required')">View</button>`
          }
        </div>
      `;
    });
  });

function addToCart(id, title, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ productId: id, title, price, qte: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}
