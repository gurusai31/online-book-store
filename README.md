# 📚 Online Book Store - Web Technology Mini Project

A simple, clean, and beginner-friendly frontend Web Technology mini-project designed for college submission and viva demonstration.

---

## 📌 Project Overview
**Online Book Store** is an interactive single-page e-commerce web application where users can browse, search, filter, preview, and purchase books. The application uses purely client-side technologies without any backend server or database setup required.

---

## ✨ Features
1. **Home Section**: Welcoming landing banner with quick call-to-action buttons.
2. **Book Catalog**: Displays 10 sample best-selling books with cover images, titles, authors, category badges, prices, and action buttons.
3. **Live Search**: Dynamic search bar allowing users to search books by title or author in real time.
4. **Category Filtering**: Category filter buttons (`All`, `Fiction`, `Self Help`, `Finance`, `Biography`, `Science`) to instantly view books by genre.
5. **Book Details Modal**: Interactive pop-up showing complete book overview, author, price, and description.
6. **Shopping Cart**:
   - Add books to cart
   - Remove books from cart
   - Quantity adjustment stepper (`+` and `-`)
   - Real-time subtotal & total price calculation using JavaScript
   - Dynamic navbar cart item count badge
7. **Local Storage Persistence**: Cart state remains saved in browser Local Storage even after refreshing or reopening the web page.
8. **Checkout Form**: User checkout form with fields for Full Name, Email, Phone Number, Address, and Payment Method (`Cash on Delivery`, `UPI`, `Card`).
9. **Order Confirmation**: Generates a unique order ID (e.g. `#OBS-849201`), displays an order receipt, and clears the cart upon submission.
10. **About Section**: Detailed breakdown of project goals, features, and technology stack.
11. **Contact Section**: Contact information cards and interactive feedback form with instant success alerts.
12. **Responsive Design**: Fully responsive CSS layout compatible with desktop screens, tablets, and smartphones.

---

## 🛠️ Technologies Used
- **HTML5**: Semantic structure, sections, modals, and input forms.
- **CSS3**: Vanilla styling, Flexbox, Grid, CSS Variables, smooth transitions, and responsive `@media` queries.
- **JavaScript (ES6+)**: DOM manipulation, event listeners, array methods (`filter`, `reduce`, `find`), dynamic HTML generation, and Local Storage API.
- **Browser Local Storage**: Client-side data storage for persistent cart state.

> **Note**: No frameworks (React/Bootstrap/Tailwind), no Node.js, no backend, and no database were used.

---

## 📂 Project Structure
```text
online-book-store/
│
├── index.html       # Primary HTML markup containing structure & modals
├── style.css        # Vanilla CSS stylesheet for responsive styling
├── script.js        # JavaScript logic (Cart, Search, Filter, LocalStorage)
├── images/          # Book cover image assets (JPG & SVG fallbacks)
│   ├── alchemist.svg
│   ├── atomic-habits.svg
│   ├── rich-dad-poor-dad.svg
│   ├── harry-potter.svg
│   ├── psychology-of-money.svg
│   ├── ikigai.svg
│   ├── the-hobbit.svg
│   ├── think-and-grow-rich.svg
│   ├── wings-of-fire.svg
│   └── power-of-habit.svg
└── README.md        # Documentation and Viva preparation guide
```

---

## 🚀 How to Run the Project
1. Download or unzip the project folder `online-book-store/`.
2. Locate the file `index.html`.
3. Double-click `index.html` to open it directly in any modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Brave, Safari).
4. No web server or software installation is required!

---

## 💻 How JavaScript is Used
- **DOM Manipulation**: Adding/removing elements dynamically, toggling modal visibility (`active` CSS class), updating text content.
- **Event Handling**: Handling `click`, `input` (search box typing), `submit` (forms), and `DOMContentLoaded` events.
- **Array Methods**:
  - `filter()`: Used in searching and category filtering.
  - `reduce()`: Used to calculate the total price and total items count in the shopping cart.
  - `find()`: Used to retrieve specific book objects by `id`.
  - `forEach()`: Used to iterate over book items and render HTML.

---

## 💾 How Local Storage is Used
Browser Local Storage allows web applications to store data locally within the user's browser.
- **Saving Data**:
  ```javascript
  localStorage.setItem("online_bookstore_cart", JSON.stringify(cart));
  ```
  `JSON.stringify()` converts the JavaScript `cart` array into a JSON string format.
- **Retrieving Data**:
  ```javascript
  const savedCart = localStorage.getItem("online_bookstore_cart");
  const cart = savedCart ? JSON.parse(savedCart) : [];
  ```
  `JSON.parse()` converts the stored JSON string back into a usable JavaScript array when the page reloads.

---

## 🚀 Future Improvements
1. **Backend Integration**: Connecting Node.js/Express server with MongoDB or MySQL database.
2. **User Authentication**: Adding Login and Register functionality.
3. **Payment Gateway**: Integrating real payment providers like Razorpay, Stripe, or PayPal.
4. **Order History**: Saving past orders in Local Storage or user profiles.
5. **Rating & Reviews**: Allowing users to submit book reviews and star ratings.

---

## 🎓 College Viva Questions and Answers

### Q1: What technologies were used in this project?
**Answer**: This project is built using pure **HTML5** for page structure, **CSS3** for layout and styling, **Vanilla JavaScript (ES6+)** for application logic and DOM manipulation, and **Browser Local Storage** for client-side cart data persistence.

### Q2: Why did you use Local Storage instead of a database?
**Answer**: Local Storage allows client-side data persistence directly in the browser without requiring a backend server or database setup. It keeps the project simple, fast, offline-capable, and ideal for a frontend mini-project.

### Q3: What is the storage limit of Browser Local Storage?
**Answer**: Browser Local Storage typically offers around **5MB** of data storage per domain, which is more than enough for storing text-based data like cart items.

### Q4: What is the difference between Local Storage and Session Storage?
**Answer**:
- **Local Storage**: Data persists permanently until explicitly cleared by the user or code (`localStorage.clear()`), even if the browser tab or window is closed.
- **Session Storage**: Data persists only for the duration of the current page session. It is wiped as soon as the tab or window is closed.

### Q5: How does live search work in your JavaScript file?
**Answer**: We attach an `input` event listener to the search input field. Whenever the user types a character, we get the search string, convert it to lowercase, and use JavaScript's `array.filter()` method to check if the book title or author includes the search string. The filtered array is then passed to `renderBooks()`.

### Q6: How is the category filter implemented?
**Answer**: Category buttons have a custom `data-category` attribute. When a user clicks a category button, JavaScript reads this attribute and filters the `books` array where `book.category === selectedCategory`. Selecting "All" displays all 10 books.

### Q7: How does the Add to Cart feature work?
**Answer**: When "+ Add to Cart" is clicked, JavaScript checks if the book `id` already exists in the `cart` array:
- If present: increments the `quantity` property by 1.
- If not present: pushes a new item object `{ id, title, price, image, quantity: 1 }` into `cart`.
Finally, `saveCartToLocalStorage()` is called and `updateCartUI()` refreshes the display.

### Q8: How is the total cart amount calculated?
**Answer**: We use the JavaScript `Array.reduce()` method:
```javascript
const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
```
This iterates over each item in the cart, multiplies its unit price by its quantity, and accumulates the total sum.

### Q9: What happens when an order is submitted?
**Answer**: The `submit` event of the checkout form is intercepted using `e.preventDefault()` to prevent page reloading. Form data is validated, a random unique Order ID (`OBS-XXXXX`) is generated, the cart array is emptied (`cart = []`), Local Storage is cleared/updated, and an Order Confirmation modal is shown to the user.

### Q10: How did you make the layout responsive?
**Answer**: Responsive design is achieved using:
- **CSS Grid** with `repeat(auto-fill, minmax(...))` for automatic card reflow.
- **CSS Flexbox** for navigation bar and cart row alignments.
- **Media Queries (`@media`)** to adjust font sizes, margins, and toggle the mobile hamburger menu on screens narrower than 768px.

### Q11: What is Event Delegation in JavaScript?
**Answer**: Event Delegation is a technique where a single event listener is attached to a parent container (e.g. `#categoryFilter`) instead of attaching individual listeners to every child button. It improves performance and works dynamically for added elements.

### Q12: Why do we use `JSON.stringify()` and `JSON.parse()` with Local Storage?
**Answer**: `localStorage` can only store primitive string data. `JSON.stringify()` converts JavaScript objects/arrays into string format before saving, while `JSON.parse()` converts the string back into native JavaScript objects when reading.

### Q13: What does `e.preventDefault()` do in form submission?
**Answer**: `e.preventDefault()` cancels the browser's default form submission behavior, which would otherwise refresh the page or send an HTTP POST request to a server. This allows JavaScript to handle form data seamlessly on the client side.

### Q14: How does the modal pop-up system work?
**Answer**: Modals are structured HTML `<div>` overlays styled with fixed positioning (`position: fixed`). JavaScript toggles an `.active` class on the overlay to transition `opacity` and `visibility` from `0` / `hidden` to `1` / `visible`.

### Q15: How do you handle missing image files?
**Answer**: We use the HTML `onerror` attribute on `<img>` tags (`onerror="this.src='images/fallback.svg'"`). If a JPG cover fails to load, it automatically falls back to a clean vector SVG graphic.

---

## 👨‍💻 Project Submission Info
- **Project Title**: Online Book Store
- **Subject**: Web Technology / Web Application Development Mini Project
- **Architecture**: Single Page Application (Client-Side)
