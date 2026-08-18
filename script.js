/* ==========================================================================
   ONLINE BOOK STORE - JAVASCRIPT LOGIC (script.js)
   Web Technology Mini Project for College Viva
   
   Features Covered:
   1. Sample Book Catalog Data (10 Books)
   2. Dynamic DOM Rendering
   3. Search Functionality (Title & Author)
   4. Category Filtering (All, Fiction, Self Help, Finance, Biography, Science)
   5. Book Detail Modal View
   6. Shopping Cart Operations (Add, Remove, Quantity Stepper, Calculate Total)
   7. Browser Local Storage Data Persistence
   8. Checkout Form Validation & Order Number Generation
   9. Interactive Toast Notifications
   ========================================================================== */

// ==========================================
// 1. SAMPLE BOOKS DATA (10 Books Array)
// ==========================================
const books = [
  {
    id: 1,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    price: 12.99,
    image: "images/alchemist.jpg",
    svgFallback: "images/alchemist.svg",
    description: "A magical fable about Santiago, an Andalusian shepherd boy who dreams of traveling the world in search of a worldly treasure as extravagant as any ever found."
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Help",
    price: 14.99,
    image: "images/atomic-habits.jpg",
    svgFallback: "images/atomic-habits.svg",
    description: "An easy and proven way to build good habits and break bad ones. James Clear reveals practical strategies to form good habits, break bad ones, and master tiny behaviors."
  },
  {
    id: 3,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    category: "Finance",
    price: 15.99,
    image: "images/rich-dad-poor-dad.jpg",
    svgFallback: "images/rich-dad-poor-dad.svg",
    description: "What the rich teach their kids about money that the poor and middle class do not! Explodes the myth that you need to earn a high income to become rich."
  },
  {
    id: 4,
    title: "Harry Potter",
    author: "J.K. Rowling",
    category: "Fiction",
    price: 18.99,
    image: "images/harry-potter.svg",
    svgFallback: "images/harry-potter.svg",
    description: "Harry Potter has never even heard of Hogwarts when the letters start dropping on the doormat at number four, Privet Drive. Thus begins an extraordinary wizarding adventure."
  },
  {
    id: 5,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    price: 13.99,
    image: "images/psychology-of-money.svg",
    svgFallback: "images/psychology-of-money.svg",
    description: "Timeless lessons on wealth, greed, and happiness. Morgan Housel shares 19 short stories exploring the strange ways people think about money and teaches how to make better sense of it."
  },
  {
    id: 6,
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    category: "Self Help",
    price: 11.99,
    image: "images/ikigai.svg",
    svgFallback: "images/ikigai.svg",
    description: "The Japanese secret to a long and happy life. According to the Japanese, everyone has an ikigai—a reason for living. Find your passion, purpose, and daily joy."
  },
  {
    id: 7,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    category: "Fiction",
    price: 14.49,
    image: "images/the-hobbit.svg",
    svgFallback: "images/the-hobbit.svg",
    description: "Bilbo Baggins is a hobbit who enjoys a comfortable, unambitious life. But his contentment is disturbed when the wizard Gandalf and a company of dwarves arrive to take him on an epic quest."
  },
  {
    id: 8,
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    category: "Finance",
    price: 10.99,
    image: "images/think-and-grow-rich.svg",
    svgFallback: "images/think-and-grow-rich.svg",
    description: "The landmark bestseller that has sold millions of copies worldwide. Inspired by Andrew Carnegie, this classic outlines 13 proven principles for personal success and wealth."
  },
  {
    id: 9,
    title: "Wings of Fire",
    author: "A.P.J. Abdul Kalam",
    category: "Biography",
    price: 12.49,
    image: "images/wings-of-fire.svg",
    svgFallback: "images/wings-of-fire.svg",
    description: "An inspiring autobiography of Dr. A.P.J. Abdul Kalam, former President of India and renowned scientist. Traces his journey from humble beginnings to leading India's space and missile programs."
  },
  {
    id: 10,
    title: "The Power of Habit",
    author: "Charles Duhigg",
    category: "Science",
    price: 13.49,
    image: "images/power-of-habit.svg",
    svgFallback: "images/power-of-habit.svg",
    description: "Why we do what we do in life and business. Award-winning business reporter Charles Duhigg takes us to the thrilling edge of scientific discoveries that explain why habits exist and how they can be changed."
  }
];

// ==========================================
// 2. STATE MANAGEMENT & LOCAL STORAGE
// ==========================================
// Shopping Cart array initialized from browser Local Storage (or empty array if new user)
let cart = loadCartFromLocalStorage();
let selectedCategory = "All";

/**
 * Loads saved cart data from browser Local Storage
 * Viva Tip: localStorage stores data as strings, so we use JSON.parse() to convert it back to a JS array.
 */
function loadCartFromLocalStorage() {
  const savedCart = localStorage.getItem("online_bookstore_cart");
  return savedCart ? JSON.parse(savedCart) : [];
}

/**
 * Saves current cart data into browser Local Storage
 * Viva Tip: We use JSON.stringify() because localStorage can only store text strings.
 */
function saveCartToLocalStorage() {
  localStorage.setItem("online_bookstore_cart", JSON.stringify(cart));
}

// ==========================================
// 3. DOM ELEMENTS SELECTION
// ==========================================
const booksGrid = document.getElementById("booksGrid");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const categoryFilter = document.getElementById("categoryFilter");
const resultsCount = document.getElementById("resultsCount");

// Cart elements
const cartBtn = document.getElementById("cartBtn");
const cartBadge = document.getElementById("cartBadge");
const cartModal = document.getElementById("cartModal");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsList = document.getElementById("cartItemsList");
const cartTotalCount = document.getElementById("cartTotalCount");
const cartTotalPrice = document.getElementById("cartTotalPrice");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

// Book Details Modal
const bookDetailModal = document.getElementById("bookDetailModal");
const closeDetailBtn = document.getElementById("closeDetailBtn");
const detailContent = document.getElementById("detailContent");

// Checkout Modal & Form
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckoutBtn = document.getElementById("closeCheckoutBtn");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutTotalAmount = document.getElementById("checkoutTotalAmount");

// Order Confirmation Modal
const orderConfirmationModal = document.getElementById("orderConfirmationModal");
const orderDetailsCard = document.getElementById("orderDetailsCard");
const continueShoppingBtn = document.getElementById("continueShoppingBtn");

// Contact Form
const contactForm = document.getElementById("contactForm");

// Mobile Navbar Hamburger
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const toast = document.getElementById("toast");

// ==========================================
// 4. INITIALIZATION & EVENT LISTENERS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // 1. Initial display of books and cart status
  renderBooks(books);
  updateCartUI();

  // 2. Search Box Event Listeners
  searchInput.addEventListener("input", filterAndSearchBooks);
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
    filterAndSearchBooks();
  });

  // 3. Category Buttons Event Listener (Event Delegation)
  categoryFilter.addEventListener("click", (e) => {
    if (e.target.classList.contains("category-btn")) {
      // Remove active class from all buttons
      document.querySelectorAll(".category-btn").forEach(btn => btn.classList.remove("active"));
      // Set clicked button as active
      e.target.classList.add("active");
      selectedCategory = e.target.getAttribute("data-category");
      filterAndSearchBooks();
    }
  });

  // 4. Cart Modal Controls
  cartBtn.addEventListener("click", () => openModal(cartModal));
  closeCartBtn.addEventListener("click", () => closeModal(cartModal));
  clearCartBtn.addEventListener("click", clearCart);
  checkoutBtn.addEventListener("click", openCheckout);

  // 5. Book Details Modal Close
  closeDetailBtn.addEventListener("click", () => closeModal(bookDetailModal));

  // 6. Checkout Modal Controls
  closeCheckoutBtn.addEventListener("click", () => closeModal(checkoutModal));
  checkoutForm.addEventListener("submit", handleCheckoutSubmit);

  // 7. Order Confirmation Close
  continueShoppingBtn.addEventListener("click", () => closeModal(orderConfirmationModal));

  // 8. Contact Form Submission
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Message Sent! Thank you for contacting us.");
      contactForm.reset();
    });
  }

  // 9. Mobile Hamburger Navigation Toggle
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  // Close mobile menu when clicking nav links
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => navMenu.classList.remove("active"));
  });

  // Close modals when clicking outside container (overlay click)
  window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      closeModal(e.target);
    }
  });
});

// ==========================================
// 5. RENDER BOOKS GRID
// ==========================================
/**
 * Dynamically generates HTML book cards and inserts them into the DOM
 * Viva Tip: Uses template literals (`${var}`) to construct card HTML dynamically.
 */
function renderBooks(booksToRender) {
  booksGrid.innerHTML = "";

  if (booksToRender.length === 0) {
    booksGrid.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <h3>No books found!</h3>
        <p>Try adjusting your search terms or selecting a different category.</p>
      </div>
    `;
    resultsCount.textContent = "0 books found";
    return;
  }

  resultsCount.textContent = `Showing ${booksToRender.length} of ${books.length} books`;

  booksToRender.forEach(book => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <div class="book-cover-wrapper" onclick="openBookDetail(${book.id})">
        <span class="category-tag">${book.category}</span>
        <img 
          src="${book.image}" 
          alt="${book.title}" 
          class="book-cover"
          onerror="this.src='${book.svgFallback}'"
        >
      </div>
      <div class="book-info">
        <h3 class="book-title" onclick="openBookDetail(${book.id})">${book.title}</h3>
        <p class="book-author">by ${book.author}</p>
        <div class="book-footer">
          <span class="book-price">$${book.price.toFixed(2)}</span>
          <button class="add-to-cart-btn" onclick="addToCart(${book.id})">
            + Add to Cart
          </button>
        </div>
      </div>
    `;

    booksGrid.appendChild(card);
  });
}

// ==========================================
// 6. SEARCH & CATEGORY FILTER LOGIC
// ==========================================
/**
 * Filters the book collection based on selected category and user search input
 * Viva Tip: Uses JavaScript array.filter() method to match title or author.
 */
function filterAndSearchBooks() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  // Show/Hide Clear Search Button
  clearSearchBtn.style.display = searchTerm.length > 0 ? "block" : "none";

  const filteredBooks = books.filter(book => {
    // Check Category Match
    const matchesCategory = (selectedCategory === "All" || book.category === selectedCategory);
    
    // Check Search Match (in Title or Author)
    const matchesSearch = book.title.toLowerCase().includes(searchTerm) || 
                          book.author.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  renderBooks(filteredBooks);
}

// ==========================================
// 7. BOOK DETAILS MODAL LOGIC
// ==========================================
/**
 * Opens modal with detailed information about a selected book
 */
function openBookDetail(bookId) {
  const book = books.find(b => b.id === bookId);
  if (!book) return;

  detailContent.innerHTML = `
    <img 
      src="${book.image}" 
      alt="${book.title}" 
      class="detail-img"
      onerror="this.src='${book.svgFallback}'"
    >
    <div class="detail-info">
      <span class="detail-badge">${book.category}</span>
      <h2>${book.title}</h2>
      <p class="detail-author">Author: <strong>${book.author}</strong></p>
      <p class="detail-desc">${book.description}</p>
      <div class="detail-price-row">
        <span class="detail-price">$${book.price.toFixed(2)}</span>
        <button class="btn btn-primary btn-lg" onclick="addToCart(${book.id}); closeModal(bookDetailModal);">
          🛒 Add to Cart
        </button>
      </div>
    </div>
  `;

  openModal(bookDetailModal);
}

// ==========================================
// 8. SHOPPING CART OPERATIONS
// ==========================================
/**
 * Adds a book to the shopping cart or increases quantity if already present
 */
function addToCart(bookId) {
  const book = books.find(b => b.id === bookId);
  if (!book) return;

  // Check if item already exists in cart
  const existingItem = cart.find(item => item.id === bookId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: book.id,
      title: book.title,
      price: book.price,
      image: book.image,
      svgFallback: book.svgFallback,
      quantity: 1
    });
  }

  // Persist to Local Storage & update interface
  saveCartToLocalStorage();
  updateCartUI();
  showToast(`"${book.title}" added to cart! 🛒`);
}

/**
 * Updates cart modal items list, total count badge, and total price calculation
 * Viva Tip: Uses Array.reduce() to compute overall cart total price.
 */
function updateCartUI() {
  // Calculate total items count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalItems;
  cartTotalCount.textContent = totalItems;

  // Render Cart Items HTML
  if (cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="empty-cart-msg">
        <p style="font-size: 2.5rem; margin-bottom: 0.5rem;">🛒</p>
        <p>Your cart is empty!</p>
        <small style="color: var(--text-muted);">Explore our books collection and add your favorite titles.</small>
      </div>
    `;
    cartTotalPrice.textContent = "$0.00";
    checkoutBtn.disabled = true;
    checkoutBtn.style.opacity = "0.5";
    return;
  }

  checkoutBtn.disabled = false;
  checkoutBtn.style.opacity = "1";
  cartItemsList.innerHTML = "";

  let totalAmount = 0;

  cart.forEach(item => {
    const itemSubtotal = item.price * item.quantity;
    totalAmount += itemSubtotal;

    const cartRow = document.createElement("div");
    cartRow.className = "cart-item";

    cartRow.innerHTML = `
      <img 
        src="${item.image}" 
        alt="${item.title}" 
        class="cart-item-img"
        onerror="this.src='${item.svgFallback}'"
      >
      <div class="cart-item-info">
        <h4 class="cart-item-title">${item.title}</h4>
        <p class="cart-item-price">$${item.price.toFixed(2)} each</p>
      </div>
      <div class="cart-quantity-controls">
        <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
        <span class="qty-count">${item.quantity}</span>
        <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
      </div>
      <span class="cart-item-subtotal">$${itemSubtotal.toFixed(2)}</span>
      <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="Remove item">&times;</button>
    `;

    cartItemsList.appendChild(cartRow);
  });

  cartTotalPrice.textContent = `$${totalAmount.toFixed(2)}`;
}

/**
 * Increases or decreases item quantity in the cart
 */
function changeQuantity(bookId, delta) {
  const item = cart.find(i => i.id === bookId);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    removeFromCart(bookId);
  } else {
    saveCartToLocalStorage();
    updateCartUI();
  }
}

/**
 * Removes a specific book completely from the cart
 */
function removeFromCart(bookId) {
  cart = cart.filter(item => item.id !== bookId);
  saveCartToLocalStorage();
  updateCartUI();
  showToast("Item removed from cart!");
}

/**
 * Clears all items from the shopping cart
 */
function clearCart() {
  if (cart.length === 0) return;
  
  if (confirm("Are you sure you want to clear your cart?")) {
    cart = [];
    saveCartToLocalStorage();
    updateCartUI();
    showToast("Shopping cart cleared!");
  }
}

// ==========================================
// 9. CHECKOUT & ORDER CONFIRMATION
// ==========================================
/**
 * Opens checkout modal if cart contains items
 */
function openCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty! Please add books before checking out.");
    return;
  }

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  checkoutTotalAmount.textContent = `$${totalAmount.toFixed(2)}`;

  closeModal(cartModal);
  openModal(checkoutModal);
}

/**
 * Handles checkout form submission, clears cart, and presents Order Confirmation
 */
function handleCheckoutSubmit(e) {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Generate a simple unique Order ID (e.g. #OBS-84920)
  const orderId = "OBS-" + Math.floor(100000 + Math.random() * 900000);

  // Build Order Summary HTML for Confirmation Modal
  orderDetailsCard.innerHTML = `
    <p><strong>Order Number:</strong> #${orderId}</p>
    <p><strong>Customer Name:</strong> ${fullName}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Delivery Address:</strong> ${address}</p>
    <p><strong>Payment Method:</strong> ${paymentMethod}</p>
    <p><strong>Total Items:</strong> ${totalItems} book(s)</p>
    <p style="font-size: 1.1rem; color: var(--primary-color); margin-top: 8px;">
      <strong>Total Paid: $${totalAmount.toFixed(2)}</strong>
    </p>
  `;

  // Clear cart state & Local Storage
  cart = [];
  saveCartToLocalStorage();
  updateCartUI();

  // Reset Form Inputs
  checkoutForm.reset();

  // Close Checkout Modal & Show Confirmation Modal
  closeModal(checkoutModal);
  openModal(orderConfirmationModal);
}

// ==========================================
// 10. MODAL & TOAST UTILITIES
// ==========================================
function openModal(modalElement) {
  modalElement.classList.add("active");
  modalElement.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // Prevent background scrolling
}

function closeModal(modalElement) {
  modalElement.classList.remove("active");
  modalElement.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "auto"; // Restore background scrolling
}

/**
 * Displays a temporary popup message at bottom right
 */
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}
