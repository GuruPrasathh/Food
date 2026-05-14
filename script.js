document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  const cartBtn = document.getElementById("cart-btn");
  const cartBadge = document.getElementById("cart-badge");
  const cartList = document.getElementById("cart-list");
  const cartTotal = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkout-btn");
  const orderHistory = document.getElementById("order-history");
  const orderName = document.getElementById("order-name");
  const orderFood = document.getElementById("order-food");
  const dishPriceDisplay = document.getElementById("dish-price");
  const placeOrderBtn = document.getElementById("place-order-btn");

  const cartItems = [];
  const orders = [];

  const dishPrices = {
    "kala bhuna": 399,
    "handi mutton": 599,
    "egg curry": 249,
    "butter chicken": 499,
    "paneer tikka": 349,
    "veg biryani": 299,
    "chicken biryani": 449,
    "mutton korma": 649,
    "fish fry": 379,
    "dal makhani": 199,
  };

  function getDishPrice(dishName) {
    const key = dishName.trim().toLowerCase();
    if (!key) return 0;
    if (dishPrices[key] !== undefined) {
      return dishPrices[key];
    }
    const randomPrice = Math.round((Math.random() * 400 + 200) / 10) * 10;
    dishPrices[key] = randomPrice;
    return randomPrice;
  }

  function formatCurrency(value) {
    return `₹${value.toFixed(2)}`;
  }

  function updateCartBadge() {
    const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0);
    if (cartBadge) cartBadge.innerText = totalQty;
  }

  function renderCart() {
    if (!cartList || !cartTotal) return;

    cartList.innerHTML = "";

    if (cartItems.length === 0) {
      cartList.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
      cartTotal.innerText = formatCurrency(0);
      return;
    }

    let total = 0;

    cartItems.forEach((item) => {
      const subtotal = item.price * item.qty;
      total += subtotal;

      const itemCard = document.createElement("div");
      itemCard.className = "cart-item";
      itemCard.innerHTML = `
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${item.qty} × ${formatCurrency(item.price)}</p>
        </div>
        <span class="item-total">${formatCurrency(subtotal)}</span>
      `;
      cartList.appendChild(itemCard);
    });

    cartTotal.innerText = formatCurrency(total);
  }

  function renderOrders() {
    if (!orderHistory) return;

    orderHistory.innerHTML = "";

    if (orders.length === 0) {
      orderHistory.innerHTML = '<p class="empty-msg">No orders yet.</p>';
      return;
    }

    orders.forEach((order) => {
      const orderCard = document.createElement("div");
      orderCard.className = "order-item";
      const itemsHtml = order.items
        .map((item) => `<li>${item.qty} × ${item.name} — ${formatCurrency(item.price)}</li>`)
        .join("");

      orderCard.innerHTML = `
        <div class="order-item-info">
          <h4>${order.type}</h4>
          <p><strong>${order.customer}</strong></p>
          <p>${order.date}</p>
          <ul>${itemsHtml}</ul>
          <p><strong>Total:</strong> ${formatCurrency(order.total)}</p>
        </div>
      `;
      orderHistory.appendChild(orderCard);
    });
  }

  menuBtn?.addEventListener("click", () => {
    navLinks?.classList.toggle("show");
  });

  document.querySelectorAll(".add-cart").forEach((button) => {
    button.type = "button";
    button.addEventListener("click", () => {
      const name = button.dataset.name || "Food Item";
      const price = parseFloat(button.dataset.price) || 0;
      const existing = cartItems.find((item) => item.name === name);

      if (existing) {
        existing.qty += 1;
      } else {
        cartItems.push({ name, price, qty: 1 });
      }

      updateCartBadge();
      renderCart();
      alert("Item Added To Cart");
    });
  });

  cartBtn?.addEventListener("click", () => {
    document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" });
  });

  checkoutBtn?.addEventListener("click", () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty. Add items first.");
      return;
    }

    const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    orders.unshift({
      type: "Cart Checkout",
      customer: "Guest",
      items: cartItems.map((item) => ({ ...item })),
      total,
      date: new Date().toLocaleString(),
    });

    cartItems.length = 0;
    updateCartBadge();
    renderCart();
    renderOrders();
    alert("Checkout complete! Order history updated.");
  });

  orderFood?.addEventListener("input", () => {
    const food = orderFood.value.trim();
    const price = getDishPrice(food);
    if (dishPriceDisplay) {
      dishPriceDisplay.innerText = food
        ? `Price: ${formatCurrency(price)}`
        : "Price: ₹0";
    }
  });

  placeOrderBtn?.addEventListener("click", () => {
    const customer = orderName?.value.trim();
    const food = orderFood?.value.trim();

    if (!customer || !food) {
      alert("Please enter both your name and food name.");
      return;
    }

    const price = getDishPrice(food);

    orders.unshift({
      type: "Direct Order",
      customer,
      items: [{ name: food, price, qty: 1 }],
      total: price,
      date: new Date().toLocaleString(),
    });

    if (orderName) orderName.value = "";
    if (orderFood) orderFood.value = "";
    if (dishPriceDisplay) dishPriceDisplay.innerText = "Price: ₹0";

    renderOrders();
    alert("Order placed successfully! Check your order history.");
  });

  renderCart();
  renderOrders();

  if (window.Swiper) {
    new Swiper(".swiper", {
      loop: true,
      autoplay: {
        delay: 3000,
      },
    });
  }
});