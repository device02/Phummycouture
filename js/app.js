
/* =====================================================
   1. WEBSITE SETTINGS
   ===================================================== */

// This object stores the business information.
// Instead of writing the business phone or email
// repeatedly throughout the website, we store them here.
//
// Whenever the client's details change, update them here.

const BUSINESS = {
  name: "Phummy Couture",
  whatsapp: "2347039556953",
  phone: "+234 703 955 6953",
  email: "info@phummycouture.com",
  address: "123 Fashion Street, Lagos, Nigeria"
};


// This is the name used to identify the shopping cart
// inside the visitor's browser localStorage.
//
// The cart remains saved even after the browser is closed.
const CART_KEY = "phummycouturecart";



/* =====================================================
   2. FORMAT PRICE IN NAIRA
   ===================================================== */

function naira(value) {

  // Number(value) ensures the value is treated as a number.
  // toLocaleString adds commas to make large numbers readable.
  // Example: 250000 becomes 250,000.

  return "₦" + Number(value).toLocaleString("en-NG");
}



/* =====================================================
   3. READ THE SHOPPING CART
   ===================================================== */

function readCart() {

  try {

    // localStorage.getItem retrieves the saved cart.
    // JSON.parse converts the saved text back into JavaScript data.
    //
    // If there is no saved cart, use an empty array [].

    const saved = JSON.parse(
      localStorage.getItem(CART_KEY) || "[]"
    );


    // Make sure the saved cart is actually an array.
    // If it isn't, return an empty cart.

    if (!Array.isArray(saved)) return [];


    // FILTER checks every item in the cart.
    // It keeps only items with valid product IDs and quantities.

    return saved.filter(row =>

      // Product ID must be a whole number.
      Number.isInteger(row.id) &&

      // Quantity must also be a whole number.
      Number.isInteger(row.quantity) &&

      // Quantity must be at least 1 and not more than 99.
      row.quantity > 0 &&
      row.quantity <= 99 &&

      // Confirm that the product ID exists in our products list.
      products.some(product => product.id === row.id)

    );

  } catch {

    // If the saved cart is damaged or cannot be read,
    // return an empty cart instead of crashing the website.

    return [];
  }
}



/* =====================================================
   4. SAVE THE SHOPPING CART
   ===================================================== */

function saveCart(cart) {

  // JSON.stringify converts the cart array into text
  // because localStorage can only store strings.

  localStorage.setItem(CART_KEY, JSON.stringify(cart));


  // After saving the cart, update the cart number
  // displayed beside the shopping cart icon.

  updateCartBadge();
}



/* =====================================================
   5. UPDATE CART ITEM COUNTER
   ===================================================== */

function updateCartBadge() {

  // Read the current cart.
  // reduce adds together the quantities of all products.

  const count = readCart().reduce(
    (sum, item) => sum + item.quantity,
    0
  );


  // Find every element with the class "cart-count".
  // Update its text to show the total quantity of items.

  document.querySelectorAll(".cart-count").forEach(node => {
    node.textContent = count;
  });
}



/* =====================================================
   6. DISPLAY THE WEBSITE HEADER
   ===================================================== */

function renderHeader() {

  // Find the HTML element where the header should appear.
  // This element must have id="header".

  const root = document.getElementById("header");


  // If the page doesn't contain this element, stop here.
  if (!root) return;


  // innerHTML inserts the header HTML into the selected element.
  // This allows us to reuse one header across different pages.

  root.innerHTML = `
    <div class="topbar">

      <span>
        ☎ ${BUSINESS.phone}
        ✉ ${BUSINESS.email}
      </span>

      <span class="topbar-extra">
        <p>Follow Us |</p>

        <a href="adalink">
          <img src="images/instagram.png">
        </a>

        <a href="adalink">
          <img src="images/tiktok.png">
        </a>

        <a href="adalink">
          <img src="images/facebook.png">
        </a>

      </span>
    </div>


    <header class="header">

      <!-- Website logo and brand name -->
      <a class="brand" href="index.html">

        <span class="brand-symbol">♛</span>

        <span>
          Phummy<br>
          <em>Couture</em>
        </span>

      </a>


      <!-- Mobile navigation button -->
      <button
        class="menu-toggle"
        id="menu-toggle"
        aria-label="Toggle navigation">
        ☰
      </button>


      <!-- Main navigation links -->
      <nav class="nav" id="nav">

        <a href="index.html">Home</a>
        <a href="shop.html">Shop</a>

        <!-- Shopping cart and its item counter -->
        <a class="cart-icon" href="cart.html"
           aria-label="Shopping cart">

          ♧
          <span class="cart-count">0</span>

        </a>

      </nav>

    </header>
  `;


  // Add a click event to the mobile menu button.
  // When clicked, the "open" CSS class is added or removed.
  // Your CSS controls how the menu looks when it has this class.

  document.getElementById("menu-toggle").addEventListener(
    "click",
    () => {
      document.getElementById("nav").classList.toggle("open");
    }
  );


  // Display the current shopping cart quantity.
  updateCartBadge();
}



/* =====================================================
   7. DISPLAY THE WEBSITE FOOTER
   ===================================================== */

function renderFooter() {

  // Locate the footer container in the HTML.
  const root = document.getElementById("footer");


  // Stop if this page doesn't have a footer container.
  if (!root) return;


  // Insert the footer content.

  root.innerHTML = `
    <footer class="footer">

      <div class="footer-columns">

        <!-- Brand information -->
        <div>

          <a class="brand brand-white" href="index.html">

            <span class="brand-symbol">♛</span>

            <span>
              Phummy<br>
              <em>Couture</em>
            </span>

          </a>

          <p>Elegance in every thread.</p>

        </div>


        <!-- Quick navigation links -->
        <div>

          <h3>Quick Links</h3>

          <a href="index.html">Home</a>
          <a href="shop.html">Shop</a>
           <span class="topbar-extra">
        

        </div>


        <!-- Automatically display all product categories -->
        <div>

          <h3>Categories</h3>

          ${categories.map(c =>
            `<a href="shop.html?category=${encodeURIComponent(c.name)}">
              ${c.name}
            </a>`
          ).join("")}

        </div>


        <!-- Business contact information -->
        <div>

          <h3>Contact</h3>

          <p>${BUSINESS.phone}</p>
          <p>${BUSINESS.email}</p>
          <p>${BUSINESS.address}</p>
         
        </div>
      
      </div>


      <!-- Automatically update the copyright year -->
      <div class="footer-bottom">

        © ${new Date().getFullYear()}
        Powered By: Double D. All rights reserved.

      </div>

    </footer>
  `;
}



/* =====================================================
   8. CREATE A PRODUCT CARD
   ===================================================== */

function productCard(product) {

  // This function receives one product as an argument.
  // It creates the HTML card for that particular product.

  return `

    <article class="product-card">

      <!-- Clicking the image opens the product details page -->
      <a class="product-photo"
         href="product.html?id=${product.id}">

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy">

      </a>


      <div class="product-info">

        <!-- Product category -->
        <span class="product-category">
          ${product.category}
        </span>


        <!-- Product name -->
        <a class="product-name"
           href="product.html?id=${product.id}">

          ${product.name}

        </a>


        <!-- Product price -->
        <strong>${naira(product.price)}</strong>


        <!-- Button stores this product in the cart -->
        <button
          class="button button-small add-cart"
          data-id="${product.id}">

          Add to Cart

        </button>

      </div>

    </article>
  `;
}



/* =====================================================
   9. DISPLAY PRODUCT CATEGORIES
   ===================================================== */

function renderCategoryCards(targetId, large = false) {

  // targetId tells the function which HTML element
  // should contain the category cards.

  const target = document.getElementById(targetId);


  // Stop if the specified element does not exist.
  if (!target) return;


  // MAP goes through every category and creates an HTML card.
  // JOIN combines all the generated cards into one HTML string.

  target.innerHTML = categories.map(category => `

    <a class="category-card ${large ? "large" : ""}"
       href="shop.html?category=${encodeURIComponent(category.name)}">

      <img
        src="${category.image}"
        alt="${category.name}"
        loading="lazy">

      <span>
        ${category.name}
        <b>›</b>
      </span>

    </a>

  `).join("");
}



/* =====================================================
   10. ADD PRODUCTS TO CART
   ===================================================== */

function addToCart(id, quantity = 1) {

  // FIND searches the products array for the product
  // whose ID matches the ID passed into this function.

  const product = products.find(
    p => p.id === Number(id)
  );


  // If the product doesn't exist, stop.
  if (!product) return;


  // Retrieve the existing shopping cart.
  const cart = readCart();


  // Check whether the product is already in the cart.
  const found = cart.find(
    item => item.id === product.id
  );


  if (found) {

    // If it already exists, increase its quantity.
    // Math.min prevents the quantity from exceeding 99.

    found.quantity = Math.min(
      99,
      found.quantity + quantity
    );

  } else {

    // If it isn't in the cart, add it as a new item.

    cart.push({
      id: product.id,
      quantity: Math.min(99, quantity)
    });

  }


  // Save the updated cart.
  saveCart(cart);


  // Inform the customer that the product was added.
  alert(`${product.name} added to your cart.`);
}



/* =====================================================
   11. MAKE ADD-TO-CART BUTTONS WORK
   ===================================================== */

function wireAddButtons() {

  // Find every button with the class "add-cart".

  document.querySelectorAll(".add-cart").forEach(button => {

    // Listen for a click on each button.
    button.addEventListener("click", () => {

      // data-id contains the product ID.
      // Pass that ID to the addToCart function.

      addToCart(button.dataset.id);

    });

  });
}



/* =====================================================
   12. DISPLAY THE SHOP PAGE
   ===================================================== */

function renderShop() {

  // Find the container that will hold the products.
  const area = document.getElementById("shop-products");

  if (!area) return;


  // Find the container for category filter buttons.
  const filterArea = document.getElementById("shop-filters");


  // Create a list containing "All Products"
  // followed by every category in the categories array.

  const filterNames = [
    "All Products",
    ...categories.map(c => c.name)
  ];


  // Generate a button for each category.
  filterArea.innerHTML = filterNames.map((name, index) => `

    <button
      class="filter-button ${index === 0 ? "active" : ""}"
      data-category="${index === 0 ? "All" : name}">

      ${name}

    </button>

  `).join("");


  // URLSearchParams reads information from the page URL.
  // Example: shop.html?category=Lace

  const requested = new URLSearchParams(
    location.search
  ).get("category");


  // If the URL contains a valid category, select it.
  // Otherwise, show all products.

  let active = categories.some(c => c.name === requested)
    ? requested
    : "All";


  // Locate the sorting dropdown.
  const sort = document.getElementById("sort-products");


  // This function refreshes the products when
  // the category or sorting option changes.

  function update() {

    // If "All" is selected, copy every product.
    // Otherwise, select only products in that category.

    let list = active === "All"
      ? [...products]
      : products.filter(p => p.category === active);


    // Sort products from lowest to highest price.
    if (sort.value === "low") {
      list.sort((a, b) => a.price - b.price);
    }


    // Sort products from highest to lowest price.
    if (sort.value === "high") {
      list.sort((a, b) => b.price - a.price);
    }


    // Display the number of products found.
    document.getElementById("results-count").textContent =
      `${list.length} product(s)`;


    // Display the product cards.
    // If no products exist, display a message instead.

    area.innerHTML = list.length
      ? list.map(productCard).join("")
      : "<p>No products found in this category.</p>";


    // Highlight the currently selected category button.

    document.querySelectorAll(".filter-button").forEach(b => {

      b.classList.toggle(
        "active",
        b.dataset.category === active
      );

    });


    // Reconnect the Add to Cart buttons
    // because the product cards were regenerated.

    wireAddButtons();

  }


  // Listen for clicks on the category filter area.

  filterArea.addEventListener("click", event => {

    // Find the category button that was clicked.
    const button = event.target.closest(
      "button[data-category]"
    );

    if (!button) return;


    // Change the active category.
    active = button.dataset.category;


    // Refresh the products.
    update();

  });


  // Listen for changes in the sorting dropdown.
  sort.addEventListener("change", update);


  // Display the initial products.
  update();

}



/* =====================================================
   13. DISPLAY INDIVIDUAL PRODUCT DETAILS
   ===================================================== */

function renderProduct() {

  // Find the product details container.
  const area = document.getElementById("product-detail");

  if (!area) return;


  // Read the product ID from the URL.
  // Example: product.html?id=3

  const id = Number(
    new URLSearchParams(location.search).get("id")
  );


  // Find the matching product.
  // If no matching product exists, use the first product.

  const product = products.find(p => p.id === id)
    || products[0];


  // Display the product information.

  area.innerHTML = `

    <p class="breadcrumb">
      <a href="index.html">Home</a> ›
      <a href="shop.html">Shop</a> ›
      ${product.name}
    </p>


    <div class="product-detail">

      <!-- Large product image -->
      <div class="detail-photo">

        <img src="${product.image}" alt="${product.name}">

      </div>


      <div>

        <span class="eyebrow">${product.category}</span>

        <h1>${product.name}</h1>

        <div class="detail-price">
          ${naira(product.price)}
        </div>

        <p class="detail-description">
          ${product.description}
        </p>


        <!-- Product highlights -->
        <ul class="features">
          <li>Quality selection</li>
          <li>Elegant style</li>
          <li>Convenient WhatsApp ordering</li>
        </ul>


        <!-- Quantity controls -->
        <div class="quantity">

          <button id="minus" aria-label="Decrease quantity">
            −
          </button>

          <span id="quantity">1</span>

          <button id="plus" aria-label="Increase quantity">
            +
          </button>

        </div>


        <button class="button" id="add-detail">
          Add to Cart
        </button>

        <a class="button button-outline full" href="cart.html">
          View Cart
        </a>

      </div>

    </div>

  `;


  // Starting quantity is 1.
  let quantity = 1;


  // Decrease quantity, but never below 1.
  document.getElementById("minus").addEventListener(
    "click",
    () => {

      quantity = Math.max(1, quantity - 1);

      document.getElementById("quantity").textContent =
        quantity;

    }
  );


  // Increase quantity, but never above 99.
  document.getElementById("plus").addEventListener(
    "click",
    () => {

      quantity = Math.min(99, quantity + 1);

      document.getElementById("quantity").textContent =
        quantity;

    }
  );


  // Add the selected product and quantity to the cart.
  document.getElementById("add-detail").addEventListener(
    "click",
    () => addToCart(product.id, quantity)
  );


  // Find the related products container.
  const related = document.getElementById("related-products");


  if (related) {

    // Display up to four other products in the same category.
    // Exclude the product currently being viewed.

    related.innerHTML = products
      .filter(p =>
        p.category === product.category &&
        p.id !== product.id
      )
      .slice(0, 4)
      .map(productCard)
      .join("");


    // Make the related products' cart buttons functional.
    wireAddButtons();

  }

}



/* =====================================================
   14. DISPLAY THE SHOPPING CART
   ===================================================== */

function renderCart() {

  // Find the cart page container.
  const root = document.getElementById("cart-content");

  if (!root) return;


  // Retrieve the customer's saved cart.
  const cart = readCart();


  // If the cart is empty, show an empty-cart message.

  if (!cart.length) {

    root.innerHTML = `

      <div class="empty">

        <h2>Your cart is empty</h2>

        <p>
          Explore the collection and add something you love.
        </p>

        <a class="button" href="shop.html">
          Continue Shopping
        </a>

      </div>

    `;

    return;
  }


  // Start the subtotal at zero.
  let subtotal = 0;


  // MAP goes through every item in the cart.
  // It calculates the line total and creates its HTML.

  const rows = cart.map(item => {

    // Find the full product information.
    const product = products.find(p => p.id === item.id);


    // Calculate price multiplied by quantity.
    const lineTotal = product.price * item.quantity;


    // Add this product's total to the overall subtotal.
    subtotal += lineTotal;


    // Create the cart row.

    return `

      <div class="cart-row">

        <img src="${product.image}" alt="${product.name}">

        <div class="cart-product">

          <b>${product.name}</b>
          <small>${product.category}</small>

        </div>


        <strong>${naira(product.price)}</strong>


        <!-- Quantity adjustment buttons -->
        <div class="cart-quantity">

          <button data-step="-1" data-id="${product.id}">
            −
          </button>

          <span>${item.quantity}</span>

          <button data-step="1" data-id="${product.id}">
            +
          </button>

        </div>


        <!-- Total for this particular product -->
        <strong>${naira(lineTotal)}</strong>


        <!-- Remove product from cart -->
        <button
          class="remove"
          data-remove="${product.id}"
          aria-label="Remove item">

          ×

        </button>

      </div>

    `;

  }).join("");


  // Display the cart rows and order summary.

  root.innerHTML = `

    <div class="cart-layout">

      <div class="cart-list">

        <div class="cart-heading">

          <span>Product</span>
          <span>Price</span>
          <span>Qty</span>
          <span>Total</span>

        </div>

        ${rows}

        <a class="link" href="shop.html">
          ← Continue shopping
        </a>

      </div>


      <!-- Order summary -->
      <aside class="summary">

        <h2>Order Summary</h2>

        <p>
          <span>Subtotal</span>
          <b>${naira(subtotal)}</b>
        </p>

        <p>
          <span>Delivery</span>
          <span>Confirm on WhatsApp</span>
        </p>

        <hr>

        <p class="grand-total">

          <b>Total</b>
          <b>${naira(subtotal)}</b>

        </p>

        <button class="button full" id="checkout">
          Proceed to Checkout
        </button>

        <small>
          Delivery charges and availability will be
          confirmed by the seller.
        </small>

      </aside>

    </div>

  `;


  // Handle the increase and decrease quantity buttons.

  root.querySelectorAll("[data-step]").forEach(button => {

    button.addEventListener("click", () => {

      // Read the product ID and quantity change.
      const id = Number(button.dataset.id);
      const step = Number(button.dataset.step);


      // Create an updated cart.
      // If quantity reaches zero, remove the product.

      const updated = readCart()
        .map(item =>

          item.id === id
            ? { ...item, quantity: item.quantity + step }
            : item

        )
        .filter(item => item.quantity > 0);


      // Save the changes and refresh the cart display.
      saveCart(updated);
      renderCart();

    });

  });


  // Handle the remove product buttons.

  root.querySelectorAll("[data-remove]").forEach(button => {

    button.addEventListener("click", () => {

      // Keep every product except the one being removed.

      saveCart(
        readCart().filter(
          item => item.id !== Number(button.dataset.remove)
        )
      );


      // Refresh the cart after removal.
      renderCart();

    });

  });


  // Proceed to the checkout page.
  document.getElementById("checkout").addEventListener(
    "click",
    () => location.href = "checkout.html"
  );

}



/* =====================================================
   15. CHECKOUT AND WHATSAPP ORDER
   ===================================================== */

function renderCheckout() {

  // Find the checkout summary container.
  const root = document.getElementById("checkout-summary");

  if (!root) return;


  // Retrieve the shopping cart.
  const cart = readCart();


  // Prevent checkout when the cart is empty.

  if (!cart.length) {

    root.innerHTML = `
      <p>
        Your cart is empty.
        <a class="link" href="shop.html">Shop now</a>.
      </p>
    `;


    // Disable the WhatsApp order button.
    document.getElementById("send-order").disabled = true;

    return;
  }


  // Calculate the total cost of all products.

  const total = cart.reduce((sum, item) => {

    const product = products.find(p => p.id === item.id);

    return sum + product.price * item.quantity;

  }, 0);


  // Display each product and its line total.

  root.innerHTML = cart.map(item => {

    const product = products.find(p => p.id === item.id);

    return `

      <p>

        ${product.name} × ${item.quantity}

        <b>
          ${naira(product.price * item.quantity)}
        </b>

      </p>

    `;

  }).join("")

  +

  `<hr>

   <p class="checkout-total">

     <b>Order subtotal</b>
     <b>${naira(total)}</b>

   </p>`;


  // When the customer clicks Send Order, create a WhatsApp message.

  document.getElementById("send-order").addEventListener(
    "click",
    () => {


      // Create one message line for each product.
      const messageLines = cart.map(item => {

        const p = products.find(
          product => product.id === item.id
        );


        return `${p.name} x ${item.quantity} = ${naira(p.price * item.quantity)}`;

      });


      // Combine all product details into one message.

      const message = `

Hello ${BUSINESS.name}, I would like to place this order:

${messageLines.join("\n")}

Subtotal: ${naira(total)}

Please confirm availability and delivery cost.

      `;


      // Encode the message so spaces and special characters
      // can safely be included in the WhatsApp URL.

      const url =
        `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;


      // Open WhatsApp in a new browser tab.
      window.open(url, "_blank", "noopener,noreferrer");

    }
  );

}



/* =====================================================
   16. CONTACT FORM
   ===================================================== */

function setupContactForm() {

  // Find the contact form.
  const form = document.getElementById("contact-form");


  // If the page doesn't have a contact form, stop.
  if (!form) return;


  // Listen for form submission.
  form.addEventListener("submit", event => {

    // Stop the browser from refreshing the page.
    event.preventDefault();


    // Collect the values entered by the customer.
    // trim() removes unnecessary spaces at the beginning
    // and end of the text.

    const name = document.getElementById("contact-name")
      .value.trim();

    const email = document.getElementById("contact-email")
      .value.trim();

    const message = document.getElementById("contact-message")
      .value.trim();


    // Build a WhatsApp message using the form details.

    const text = `
Hello ${BUSINESS.name}.

Name: ${name}
Email: ${email}
Message: ${message}
    `;


    // Open WhatsApp with the customer's message.
    window.open(
      `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );

  });

}



/* =====================================================
   17. START THE WEBSITE JAVASCRIPT
   ===================================================== */

// DOMContentLoaded means:
// Wait until the browser has finished reading the HTML
// before trying to find elements or display content.

document.addEventListener("DOMContentLoaded", () => {


  // Display the common website header and footer.
  renderHeader();
  renderFooter();


  // Display business contact details wherever
  // these special data attributes exist in the HTML.

  document.querySelectorAll("[data-phone]").forEach(el => {
    el.textContent = BUSINESS.phone;
  });

  document.querySelectorAll("[data-email]").forEach(el => {
    el.textContent = BUSINESS.email;
  });

  document.querySelectorAll("[data-address]").forEach(el => {
    el.textContent = BUSINESS.address;
  });


  // Display product categories on the homepage.
  renderCategoryCards("home-categories");


  // Display larger category cards on the categories page.
  renderCategoryCards("all-categories", true);


  // Display the first four products as featured products.
  const featured = document.getElementById("featured-products");

  if (featured) {

    featured.innerHTML = products
      .slice(0, 4)
      .map(productCard)
      .join("");


    // Activate their Add to Cart buttons.
    wireAddButtons();

  }


  // Run the functions responsible for each page.
  // Each function checks whether its required HTML element exists.

  renderShop();
  renderProduct();
  renderCart();
  renderCheckout();
  setupContactForm();

});






// WEBSITE SETTINGS
// Replace these sample contact details before handing the website to the client.
/* WhatsApp must be country code + number, with no plus sign or spaces.
const BUSINESS = {
  name: "Phummy Couture",
  whatsapp: "2347039556953",
  phone: "+234 703 955 6953",
  email: "info@phummycouture.com",
  address: "123 Fashion Street, Lagos, Nigeria"
};

const CART_KEY = "phummycouturecart";

function naira(value) {
  return "₦" + Number(value).toLocaleString("en-NG");
}

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(row =>
      Number.isInteger(row.id) && Number.isInteger(row.quantity) &&
      row.quantity > 0 && row.quantity <= 99 &&
      products.some(product => product.id === row.id)
    );
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const count = readCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach(node => node.textContent = count);
}

function renderHeader() {
  const root = document.getElementById("header");
  if (!root) return;
 root.innerHTML = `
    <div class="topbar"><span>☎ ${BUSINESS.phone}　 ✉ ${BUSINESS.email}</span><span class="topbar-extra"><p>Follow Us　|　</p>
    <a href="adalink"><img src="images/instagram.png"></a>
    <a href="adalink"><img src="images/tiktok.png"></a>  
    <a href="adalink"><img src="images/facebook.png"></a>
    </span>
    </div>
    <header class="header">
      <a class="brand" href="index.html">
      <span class="brand-symbol">♛</span>
      <span>Phummy<br><em>Couture</em>
      </span>
      </a>
      <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation">☰</button>
      <nav class="nav" id="nav"><a href="index.html">Home</a>
      <a href="shop.html">Shop</a>
      
      <a class="cart-icon" href="cart.html" aria-label="Shopping cart">♧ <span class="cart-count">0</span></a>
    </header>`;
  document.getElementById("menu-toggle").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
  updateCartBadge();
}

function renderFooter() {
  const root = document.getElementById("footer");
  if (!root) return;
  root.innerHTML = `<footer class="footer">
    <div class="footer-columns">
      <div><a class="brand brand-white" href="index.html"><span class="brand-symbol">♛</span><span>Phummy<br><em>Couture</em></span></a><p>Elegance in every thread.</p></div>
      <div><h3>Quick Links</h3><a href="index.html">Home</a><a href="shop.html">Shop</a></div>
      <div><h3>Categories</h3>${categories.map(c => `<a href="shop.html?category=${encodeURIComponent(c.name)}">${c.name}</a>`).join("")}</div>
      <div><h3>Contact</h3><p>${BUSINESS.phone}</p><p>${BUSINESS.email}</p><p>${BUSINESS.address}</p></div>
    </div><div class="footer-bottom">© ${new Date().getFullYear()} Powerd By: Double D. All rights reserved.</div>
  </footer>`;
}

function productCard(product) {
  return `<article class="product-card">
    <a class="product-photo" href="product.html?id=${product.id}">
    <img src="${product.image}" alt="${product.name}" loading="lazy">
    </a>
    <div class="product-info">
    <span class="product-category">${product.category}</span>
      <a class="product-name" href="product.html?id=${product.id}">${product.name}</a><strong>${naira(product.price)}</strong>
      <button class="button button-small add-cart" data-id="${product.id}">Add to Cart</button></div>
  </article>`;
}

function renderCategoryCards(targetId, large = false) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = categories.map(category => `<a class="category-card ${large ? "large" : ""}" href="shop.html?category=${encodeURIComponent(category.name)}">
    <img src="${category.image}" alt="${category.name}" loading="lazy">
    <span>${category.name}<b>›</b>
    </span></a>`).join("");
}

function addToCart(id, quantity = 1) {
  const product = products.find(p => p.id === Number(id));
  if (!product) return;
  const cart = readCart();
  const found = cart.find(item => item.id === product.id);
  if (found) found.quantity = Math.min(99, found.quantity + quantity);
  else cart.push({ id: product.id, quantity: Math.min(99, quantity) });
  saveCart(cart);
  alert(`${product.name} added to your cart.`);
}

function wireAddButtons() {
  document.querySelectorAll(".add-cart").forEach(button =>
    button.addEventListener("click", () => addToCart(button.dataset.id))
  );
}

function renderShop() {
  const area = document.getElementById("shop-products");
  if (!area) return;
  const filterArea = document.getElementById("shop-filters");
  const filterNames = ["All Products", ...categories.map(c => c.name)];
  filterArea.innerHTML = filterNames.map((name, index) =>
    `<button class="filter-button ${index === 0 ? "active" : ""}" data-category="${index === 0 ? "All" : name}">${name}</button>`
  ).join("");

  const requested = new URLSearchParams(location.search).get("category");
  let active = categories.some(c => c.name === requested) ? requested : "All";
  const sort = document.getElementById("sort-products");

  function update() {
    let list = active === "All" ? [...products] : products.filter(p => p.category === active);
    if (sort.value === "low") list.sort((a, b) => a.price - b.price);
    if (sort.value === "high") list.sort((a, b) => b.price - a.price);
    document.getElementById("results-count").textContent = `${list.length} product(s)`;
    area.innerHTML = list.length ? list.map(productCard).join("") : "<p>No products found in this category.</p>";
    document.querySelectorAll(".filter-button").forEach(b => b.classList.toggle("active", b.dataset.category === active));
    wireAddButtons();
  }
  filterArea.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    active = button.dataset.category;
    update();
  });
  sort.addEventListener("change", update);
  update();
}

function renderProduct() {
  const area = document.getElementById("product-detail");
  if (!area) return;
  const id = Number(new URLSearchParams(location.search).get("id"));
  const product = products.find(p => p.id === id) || products[0];
  area.innerHTML = `<p class="breadcrumb"><a href="index.html">Home</a> › <a href="shop.html">Shop</a> › ${product.name}</p>
    <div class="product-detail"><div class="detail-photo"><img src="${product.image}" alt="${product.name}"></div>
    <div><span class="eyebrow">${product.category}</span><h1>${product.name}</h1><div class="detail-price">${naira(product.price)}</div><p class="detail-description">${product.description}</p>
    <ul class="features"><li>Quality selection</li><li>Elegant style</li><li>Convenient WhatsApp ordering</li></ul>
    <div class="quantity"><button id="minus" aria-label="Decrease quantity">−</button><span id="quantity">1</span><button id="plus" aria-label="Increase quantity">+</button></div>
    <button class="button" id="add-detail">Add to Cart</button><a class="button button-outline full" href="cart.html">View Cart</a></div></div>`;
  let quantity = 1;
  document.getElementById("minus").addEventListener("click", () => { quantity = Math.max(1, quantity - 1); document.getElementById("quantity").textContent = quantity; });
  document.getElementById("plus").addEventListener("click", () => { quantity = Math.min(99, quantity + 1); document.getElementById("quantity").textContent = quantity; });
  document.getElementById("add-detail").addEventListener("click", () => addToCart(product.id, quantity));
  const related = document.getElementById("related-products");
  if (related) {
    related.innerHTML = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map(productCard).join("");
    wireAddButtons();
  }
}

function renderCart() {
  const root = document.getElementById("cart-content");
  if (!root) return;
  const cart = readCart();
  if (!cart.length) {
    root.innerHTML = `<div class="empty"><h2>Your cart is empty</h2><p>Explore the collection and add something you love.</p><a class="button" href="shop.html">Continue Shopping</a></div>`;
    return;
  }
  let subtotal = 0;
  const rows = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    const lineTotal = product.price * item.quantity;
    subtotal += lineTotal;
    return `<div class="cart-row"><img src="${product.image}" alt="${product.name}"><div class="cart-product"><b>${product.name}</b><small>${product.category}</small></div>
      <strong>${naira(product.price)}</strong><div class="cart-quantity"><button data-step="-1" data-id="${product.id}">−</button><span>${item.quantity}</span><button data-step="1" data-id="${product.id}">+</button></div>
      <strong>${naira(lineTotal)}</strong><button class="remove" data-remove="${product.id}" aria-label="Remove item">×</button></div>`;
  }).join("");
  root.innerHTML = `<div class="cart-layout"><div class="cart-list"><div class="cart-heading"><span>Product</span><span>Price</span><span>Qty</span><span>Total</span></div>${rows}<a class="link" href="shop.html">← Continue shopping</a></div>
    <aside class="summary"><h2>Order Summary</h2><p><span>Subtotal</span><b>${naira(subtotal)}</b></p><p><span>Delivery</span><span>Confirm on WhatsApp</span></p><hr><p class="grand-total"><b>Total</b><b>${naira(subtotal)}</b></p><button class="button full" id="checkout">Proceed to Checkout</button><small>Delivery charges and availability will be confirmed by the seller.</small></aside></div>`;
  root.querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => {
    const id = Number(button.dataset.id), step = Number(button.dataset.step);
    const updated = readCart().map(item => item.id === id ? {...item, quantity: item.quantity + step} : item).filter(item => item.quantity > 0);
    saveCart(updated); renderCart();
  }));
  root.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", () => {
    saveCart(readCart().filter(item => item.id !== Number(button.dataset.remove))); renderCart();
  }));
  document.getElementById("checkout").addEventListener("click", () => location.href = "checkout.html");
}

function renderCheckout() {
  const root = document.getElementById("checkout-summary");
  if (!root) return;
  const cart = readCart();
  if (!cart.length) {
    root.innerHTML = `<p>Your cart is empty. <a class="link" href="shop.html">Shop now</a>.</p>`;
    document.getElementById("send-order").disabled = true;
    return;
  }
  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
  root.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return `<p>${product.name} × ${item.quantity} <b>${naira(product.price * item.quantity)}</b></p>`;
  }).join("") + `<hr><p class="checkout-total"><b>Order subtotal</b><b>${naira(total)}</b></p>`;
  document.getElementById("send-order").addEventListener("click", () => {
    const messageLines = cart.map(item => {
      const p = products.find(product => product.id === item.id);
      return `${p.name} x ${item.quantity} = ${naira(p.price * item.quantity)}`;
    });
    const message = `Hello ${BUSINESS.name}, I would like to place this order:\\n\\n${messageLines.join("\\n")}\\n\\nSubtotal: ${naira(total)}\\nPlease confirm availability and delivery cost.`;
    const url = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();
    const text = `Hello ${BUSINESS.name}.\\nName: ${name}\\nEmail: ${email}\\nMessage: ${message}`;
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  document.querySelectorAll("[data-phone]").forEach(el => el.textContent = BUSINESS.phone);
  document.querySelectorAll("[data-email]").forEach(el => el.textContent = BUSINESS.email);
  document.querySelectorAll("[data-address]").forEach(el => el.textContent = BUSINESS.address);
  renderCategoryCards("home-categories");
  renderCategoryCards("all-categories", true);
  const featured = document.getElementById("featured-products");
  if (featured) { featured.innerHTML = products.slice(0, 4).map(productCard).join(""); wireAddButtons(); }
  renderShop();
  renderProduct();
  renderCart();
  renderCheckout();
  setupContactForm();
});*/


