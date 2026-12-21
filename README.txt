PHUMMY COUTURE WEBSITE
======================

WHAT IS INCLUDED
- index.html: Homepage
- categories.html: Category listing
- shop.html: Product catalogue with category filters and sorting
- product.html: Individual product details
- cart.html: Shopping cart
- checkout.html: WhatsApp order handoff
- about.html: About page
- contact.html: Contact form that opens WhatsApp
- css/phummycouture.css: All visual styling and responsive layout
- js/products.js: Product and category information
- js/app.js: Cart, navigation, filters and WhatsApp functions
- images/: Put the client's approved product/category photos here.

HOW TO RUN
1. Extract the ZIP file.
2. Open the phummycouture folder in Visual Studio Code.
3. Install/use the Live Server extension.
4. Right-click index.html and choose "Open with Live Server".
5. Test the site on desktop and mobile sizes.

IMPORTANT CLIENT SETUP BEFORE PUBLISHING
1. Open js/app.js.
2. Replace the sample BUSINESS details:
   - whatsapp: use country code + phone number, digits only (example 2348012345678)
   - phone, email and address: use the client's approved details.
3. Open js/products.js and replace the sample products, prices and descriptions.
4. Put client-owned/approved product photos in images/ and update the image paths in js/products.js.
5. Test every product, quantity control, cart removal, category filter and WhatsApp checkout.
6. Confirm that the WhatsApp message reaches the correct business account.
7. Deploy to hosting with HTTPS enabled.

SECURITY AND SCOPE
- This is a static frontend website. It has no customer login, database, payment processing or admin dashboard.
- No secret keys or passwords are needed in the frontend. Never put private API keys, hosting passwords or payment secrets in HTML/CSS/JS.
- Cart data is stored in the visitor's browser using localStorage. Visitors can modify browser storage, so the cart total is only an order request, not a trusted payment record.
- The business must confirm product availability, final prices and delivery fees on WhatsApp.
- The contact form does not send email. It opens WhatsApp with a pre-filled message.
- Use HTTPS hosting. Keep the domain and hosting account under the client's ownership/control.
- Only publish images and text the client has permission to use.
- If online payments, customer accounts, stock management or order history are later required, build a backend with server-side validation and secure access controls.

LEARNING THE CODE
- Start with index.html to understand the page structure.
- Open css/style.css to change colours, spacing and layout. The main purple colours are near the top in :root.
- Open js/products.js to add or edit products. Each product has an id, name, category, price, image and description.
- Open js/app.js for the functions that make the cart and WhatsApp checkout work.
