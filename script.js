const products = [
  {
    id: 1,
    name: "Smart OLED LED TV",
    category: "Electronics",
    price: 699,
    oldPrice: 849,
    discount: "18% OFF",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Wireless Noise-Canceling Headphones",
    category: "Electronics",
    price: 129,
    oldPrice: 199,
    discount: "35% OFF",
    image: "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Premium Leather Jacket",
    category: "Fashion",
    price: 89,
    oldPrice: 139,
    discount: "36% OFF",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Running Sneakers",
    category: "Fashion",
    price: 65,
    oldPrice: 98,
    discount: "34% OFF",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Air Purifier",
    category: "Home",
    price: 149,
    oldPrice: 219,
    discount: "32% OFF",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Smart Watch Series 5",
    category: "Electronics",
    price: 169,
    oldPrice: 229,
    discount: "26% OFF",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    name: "Cosy Home Lighting Set",
    category: "Home",
    price: 39,
    oldPrice: 59,
    discount: "33% OFF",
    image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "Travel Backpack",
    category: "Accessories",
    price: 49,
    oldPrice: 79,
    discount: "38% OFF",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80"
  }
];

const categories = [
  { name: "Electronics", subtitle: "Smart devices, speakers, TVs" },
  { name: "Fashion", subtitle: "Latest styles and trends" },
  { name: "Home", subtitle: "Essentials for every room" },
  { name: "Accessories", subtitle: "Bags, watches, and more" }
];

const productGrid = document.getElementById("productGrid");
const categoryGrid = document.getElementById("categoryGrid");
const categoryFilter = document.getElementById("categoryFilter");
const resetFilter = document.getElementById("resetFilter");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cartSidebar = document.getElementById("cartSidebar");
const cartToggle = document.getElementById("cartToggle");
const cartClose = document.getElementById("cartClose");
const cartContent = document.getElementById("cartContent");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");

const authBtn = document.getElementById("authBtn");
const logoutBtn = document.getElementById("logoutBtn");
const userBadge = document.getElementById("userBadge");
const userNameText = document.getElementById("userNameText");
const authModal = document.getElementById("authModal");
const authClose = document.getElementById("authClose");
const authTitle = document.getElementById("authTitle");
const showLogin = document.getElementById("showLogin");
const showSignup = document.getElementById("showSignup");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const supportForm = document.getElementById("supportForm");

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutClose = document.getElementById("checkoutClose");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutSummary = document.getElementById("checkoutSummary");
const cardFields = document.getElementById("cardFields");
const paymentInputs = document.querySelectorAll('input[name="payment"]');

const orderConfirmation = document.getElementById("orderConfirmation");
const confirmationClose = document.getElementById("confirmationClose");
const confirmationSummary = document.getElementById("confirmationSummary");
const continueShopping = document.getElementById("continueShopping");

let cart = JSON.parse(localStorage.getItem("flipshop-cart")) || [];
let users = JSON.parse(localStorage.getItem("flipshop-users")) || [];
let currentUser = JSON.parse(localStorage.getItem("flipshop-user")) || null;
let activeFilter = "all";
let activeSearch = "";

function saveCart() {
  localStorage.setItem("flipshop-cart", JSON.stringify(cart));
}

function saveUsers() {
  localStorage.setItem("flipshop-users", JSON.stringify(users));
}

function saveCurrentUser() {
  localStorage.setItem("flipshop-user", JSON.stringify(currentUser));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.classList.add("hidden"), 200);
  }, 1400);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function renderAuthState() {
  if (currentUser) {
    authBtn.classList.add("hidden");
    userBadge.classList.remove("hidden");
    userNameText.textContent = currentUser.name;
  } else {
    authBtn.classList.remove("hidden");
    userBadge.classList.add("hidden");
  }
}

function openAuthModal() {
  authModal.classList.remove("hidden");
  showLoginForm();
}

function closeAuthModal() {
  authModal.classList.add("hidden");
}

function showLoginForm() {
  loginForm.classList.remove("hidden");
  signupForm.classList.add("hidden");
  showLogin.classList.add("active");
  showSignup.classList.remove("active");
  authTitle.textContent = "Login to FlipShop";
}

function showSignupForm() {
  loginForm.classList.add("hidden");
  signupForm.classList.remove("hidden");
  showLogin.classList.remove("active");
  showSignup.classList.add("active");
  authTitle.textContent = "Sign up for FlipShop";
}

function openCart() {
  cartSidebar.classList.add("open");
}

function closeCart() {
  cartSidebar.classList.remove("open");
}

function getQuantity(id) {
  const item = cart.find((product) => product.id === id);
  return item ? item.quantity : 0;
}

function renderProducts() {
  productGrid.innerHTML = "";

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeFilter === "all" || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(activeSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = "<p class=\"empty-message\">No products match your search.</p>";
    return;
  }

  filteredProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-thumb">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
        <div class="image-fallback" style="display:none;">
          <span class="fallback-icon">📦</span>
        </div>
        <span class="discount-badge">${product.discount}</span>
      </div>
      <div class="product-body">
        <h3>${product.name}</h3>
        <div class="product-meta">
          <div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <div class="product-oldprice">$${product.oldPrice.toFixed(2)}</div>
          </div>
          <div class="product-category">${product.category}</div>
        </div>
        <button class="btn btn-primary" data-action="add" data-id="${product.id}">Add to Cart</button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

function renderCategories() {
  categoryGrid.innerHTML = "";
  categoryFilter.innerHTML = "<option value=\"all\">All Categories</option>";

  categories.forEach((item) => {
    const card = document.createElement("div");
    card.className = "category-card";
    card.innerHTML = `
      <div>
        <h3>${item.name}</h3>
        <span>${item.subtitle}</span>
      </div>
      <button class="btn btn-secondary" data-category="${item.name}">View</button>
    `;

    categoryGrid.appendChild(card);

    const option = document.createElement("option");
    option.value = item.name;
    option.textContent = item.name;
    categoryFilter.appendChild(option);
  });
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
}

function renderCart() {
  cartContent.innerHTML = "";

  if (!cart.length) {
    cartContent.innerHTML = `
      <div class="empty-cart">
        <p>Your cart is empty. Add some products to continue.</p>
      </div>
    `;
    cartTotal.textContent = "$0.00";
    updateCartCount();
    return;
  }

  let total = 0;
  cart.forEach((item) => {
    const product = products.find((product) => product.id === item.id);
    if (!product) return;
    const lineTotal = product.price * item.quantity;
    total += lineTotal;

    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";
    itemEl.innerHTML = `
      <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
      <div class="cart-image-fallback" style="display:none;">
        <span>📦</span>
      </div>
      <div class="cart-item-details">
        <p class="cart-item-title">${product.name}</p>
        <p class="cart-item-price">$${product.price.toFixed(2)} × ${item.quantity} = $${lineTotal.toFixed(2)}</p>
        <div class="quantity-control">
          <button data-action="decrease" data-id="${product.id}">−</button>
          <span>${item.quantity}</span>
          <button data-action="increase" data-id="${product.id}">+</button>
        </div>
        <button class="remove-button" data-action="remove" data-id="${product.id}">Remove</button>
      </div>
    `;
    cartContent.appendChild(itemEl);
  });

  cartTotal.textContent = `$${total.toFixed(2)}`;
  updateCartCount();
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, quantity: 1 });
  }

  saveCart();
  renderCart();
  updateCartCount();
  openCart();
  showToast(`${product.name} added to cart`);
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  renderCart();
  showToast("Removed from cart");
}

function updateQuantity(id, change) {
  const item = cart.find((product) => product.id === id);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + change);
  saveCart();
  renderCart();
}

function setCategoryFilter(category) {
  activeFilter = category;
  categoryFilter.value = category;
  renderProducts();
}

function handleSearch() {
  activeSearch = searchInput.value.trim();
  renderProducts();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = products.find((product) => product.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function openCheckout() {
  if (!currentUser) {
    showToast("Please login before checkout");
    openAuthModal();
    return;
  }

  if (!cart.length) {
    showToast("Your cart is empty");
    return;
  }

  checkoutModal.classList.remove("hidden");
  paymentInputs[0].checked = true;
  cardFields.classList.add("hidden");
  renderCheckoutSummary();
}

function closeCheckout() {
  checkoutModal.classList.add("hidden");
}

function renderCheckoutSummary() {
  const total = getCartTotal();
  const items = cart.reduce((sum, item) => sum + item.quantity, 0);

  checkoutSummary.innerHTML = `
    <div class="order-summary">
      <h3>Order Summary</h3>
      <p>${items} item(s)</p>
      <p>Total Payment: <strong>$${total.toFixed(2)}</strong></p>
      <p>Delivering to: ${currentUser ? currentUser.name : "Guest"}</p>
    </div>
  `;
}

function handlePaymentOptionChange() {
  const selected = document.querySelector('input[name="payment"]:checked').value;
  if (selected === "card") {
    cardFields.classList.remove("hidden");
  } else {
    cardFields.classList.add("hidden");
  }
}

function validateCardInfo(cardNumber, expiry, cvv) {
  const numberValue = cardNumber.replace(/\s+/g, "");
  const expiryValue = expiry.trim();
  const cvvValue = cvv.trim();

  return (
    /^\d{16}$/.test(numberValue) &&
    /^(0[1-9]|1[0-2])\/(\d{2})$/.test(expiryValue) &&
    /^\d{3,4}$/.test(cvvValue)
  );
}

function showOrderConfirmation(orderDetails) {
  orderConfirmation.classList.remove("hidden");
  confirmationSummary.innerHTML = `
    <div class="confirmation-summary">
      <p><strong>Order ID</strong>: #${orderDetails.orderId}</p>
      <p><strong>Name</strong>: ${orderDetails.name}</p>
      <p><strong>Payment</strong>: ${orderDetails.payment}</p>
      <p><strong>Total Paid</strong>: $${orderDetails.total.toFixed(2)}</p>
      <p><strong>Items</strong>: ${orderDetails.items} products</p>
    </div>
  `;
}

function closeOrderConfirmation() {
  orderConfirmation.classList.add("hidden");
}

function handleCheckoutSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("addressName").value.trim();
  const address = document.getElementById("addressLine").value.trim();
  const city = document.getElementById("addressCity").value.trim();
  const zip = document.getElementById("addressZip").value.trim();
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

  if (!name || !address || !city || !zip) {
    showToast("Please complete the shipping fields");
    return;
  }

  if (paymentMethod === "card") {
    const cardNumber = document.getElementById("cardNumber").value;
    const cardExpiry = document.getElementById("cardExpiry").value;
    const cardCvv = document.getElementById("cardCvv").value;

    if (!validateCardInfo(cardNumber, cardExpiry, cardCvv)) {
      showToast("Please enter valid card details");
      return;
    }
  }

  const order = {
    orderId: Math.floor(Math.random() * 900000 + 100000),
    name,
    payment: paymentMethod === "cod" ? "Cash on Delivery" : "Card Payment",
    total: getCartTotal(),
    items: cart.reduce((sum, item) => sum + item.quantity, 0)
  };

  clearCart();
  closeCheckout();
  showOrderConfirmation(order);
  showToast("Payment successful. Order confirmed!");
}

function handleSupportSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("supportName").value.trim();
  const email = document.getElementById("supportEmail").value.trim();
  const message = document.getElementById("supportMessage").value.trim();

  if (!name || !email || !message) {
    showToast("Please complete the support form");
    return;
  }

  if (!isValidEmail(email)) {
    showToast("Please enter a valid email");
    return;
  }

  supportForm.reset();
  showToast("Your message has been sent. We'll contact you soon.");
}

function handleLoginSubmit(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    showToast("Please enter email and password");
    return;
  }

  const user = users.find((entry) => entry.email === email && entry.password === password);

  if (!user) {
    showToast("Invalid email or password");
    return;
  }

  currentUser = { name: user.name, email: user.email };
  saveCurrentUser();
  renderAuthState();
  closeAuthModal();
  showToast(`Welcome back, ${user.name}`);
}

function handleSignupSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value.trim();

  if (!name || !email || !password) {
    showToast("Please fill all signup fields");
    return;
  }

  if (!isValidEmail(email)) {
    showToast("Enter a valid email address");
    return;
  }

  if (password.length < 6) {
    showToast("Password should be at least 6 characters");
    return;
  }

  if (users.some((entry) => entry.email === email)) {
    showToast("Email already registered. Please login.");
    showLoginForm();
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  saveUsers();
  currentUser = { name, email };
  saveCurrentUser();
  renderAuthState();
  closeAuthModal();
  showToast(`Welcome, ${name}`);
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem("flipshop-user");
  renderAuthState();
  showToast("You have logged out");
}

window.addEventListener("load", () => {
  renderCategories();
  renderProducts();
  renderCart();
  renderAuthState();
});

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleSearch();
});
categoryFilter.addEventListener("change", (event) => {
  activeFilter = event.target.value;
  renderProducts();
});
resetFilter.addEventListener("click", () => {
  activeSearch = "";
  activeFilter = "all";
  searchInput.value = "";
  categoryFilter.value = "all";
  renderProducts();
});
cartToggle.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
authBtn.addEventListener("click", openAuthModal);
authClose.addEventListener("click", closeAuthModal);
showLogin.addEventListener("click", showLoginForm);
showSignup.addEventListener("click", showSignupForm);
loginForm.addEventListener("submit", handleLoginSubmit);
signupForm.addEventListener("submit", handleSignupSubmit);
logoutBtn.addEventListener("click", handleLogout);
checkoutBtn.addEventListener("click", openCheckout);
checkoutClose.addEventListener("click", closeCheckout);
checkoutForm.addEventListener("submit", handleCheckoutSubmit);
paymentInputs.forEach((input) => input.addEventListener("change", handlePaymentOptionChange));
confirmationClose.addEventListener("click", closeOrderConfirmation);
continueShopping.addEventListener("click", closeOrderConfirmation);
supportForm.addEventListener("submit", handleSupportSubmit);

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='add']");
  if (!button) return;
  addToCart(Number(button.dataset.id));
});

categoryGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  setCategoryFilter(button.dataset.category);
});

cartContent.addEventListener("click", (event) => {
  const target = event.target;
  const id = target.dataset.id ? Number(target.dataset.id) : null;
  if (!id) return;

  if (target.dataset.action === "remove") {
    removeFromCart(id);
  }
  if (target.dataset.action === "decrease") {
    updateQuantity(id, -1);
  }
  if (target.dataset.action === "increase") {
    updateQuantity(id, 1);
  }
});

window.addEventListener("click", (event) => {
  if (!authModal.classList.contains("hidden") && event.target === authModal) {
    closeAuthModal();
  }
  if (!checkoutModal.classList.contains("hidden") && event.target === checkoutModal) {
    closeCheckout();
  }
  if (!orderConfirmation.classList.contains("hidden") && event.target === orderConfirmation) {
    closeOrderConfirmation();
  }
});

window.addEventListener("storage", () => {
  cart = JSON.parse(localStorage.getItem("flipshop-cart")) || [];
  users = JSON.parse(localStorage.getItem("flipshop-users")) || [];
  currentUser = JSON.parse(localStorage.getItem("flipshop-user")) || null;
  renderCart();
  renderAuthState();
});
