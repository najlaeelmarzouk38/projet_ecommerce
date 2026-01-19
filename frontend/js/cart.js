const cartDiv = document.getElementById("cart");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Function to render cart
function renderCart() {
  cartDiv.innerHTML = ""; // Clear container
  let total = 0;

  cart.forEach((p, index) => {
    const productTotal = p.price * p.qte;
    total += productTotal;

    cartDiv.innerHTML += `
      <div class="cart-item">
        <p>
          ${p.title} x 
          <button onclick="decreaseQte(${index})">-</button>
          ${p.qte}
          <button onclick="increaseQte(${index})">+</button>
          = ${productTotal} DH
        </p>
        <button onclick="removeItem(${index})" style="background:red;color:white;border:none;padding:2px 6px;border-radius:4px;">Remove</button>
      </div>
      <hr>
    `;
  });

  cartDiv.innerHTML += `<h3>Total: ${total} DH</h3>`;
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Add to cart
function addToCart(id, title, price) {
  // Check if product already exists in cart
  const existing = cart.find(p => p.productId === id);
  if (existing) {
    existing.qte += 1; // just increase quantity
  } else {
    cart.push({ productId: id, title, price, qte: 1 });
  }
  renderCart(); // re-render after add
}

// Increase quantity
function increaseQte(index) {
  cart[index].qte += 1;
  renderCart();
}

// Decrease quantity
function decreaseQte(index) {
  if (cart[index].qte > 1) {
    cart[index].qte -= 1;
  } else {
    removeItem(index);
    return;
  }
  renderCart();
}

// Remove item completely
function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

// Initial render
renderCart();

// Checkout
function checkout() {
  const total = cart.reduce((sum, p) => sum + p.price * p.qte, 0);

  fetch("http://localhost:4000/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": localStorage.getItem("token")
    },
    body: JSON.stringify({ products: cart, total })
  }).then(() => {
    alert("Order placed!");
    cart = [];
    localStorage.removeItem("cart");
    renderCart();
  });
}
