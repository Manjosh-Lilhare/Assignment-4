// Service data
const services = [
  {id:"wash_fold", name:"Wash & Fold", price:149},
  {id:"wash_iron", name:"Wash & Iron", price:199},
  {id:"dry_clean", name:"Dry Clean", price:299},
  {id:"steam_iron", name:"Steam Iron", price:99},
  {id:"shoe_clean", name:"Shoe Cleaning", price:249}
];

// State
let cart = {};

const servicesList = document.getElementById("servicesList");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");


// ✅ Render services with ONE toggle button
function renderServices() {
  servicesList.innerHTML = "";

  services.forEach(service => {
    const isAdded = cart[service.id] > 0;

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h4>${service.name}</h4>
      <p>₹${service.price}</p>

      <button 
        class="toggle-btn ${isAdded ? "danger" : ""}" 
        data-id="${service.id}">
        ${isAdded ? "Remove Item" : "Add Item"}
      </button>
    `;

    servicesList.appendChild(card);
  });
}


// ✅ Render Cart
function renderCart() {
  cartItems.innerHTML = "";

  if (Object.keys(cart).length === 0) {
    cartItems.classList.add("empty");
    cartItems.textContent = "No items added yet.";
    cartTotal.textContent = "₹0";
    return;
  }

  cartItems.classList.remove("empty");

  let total = 0;

  Object.keys(cart).forEach(id => {
    const svc = services.find(s => s.id === id);
    const qty = cart[id];

    const row = document.createElement("div");
    row.textContent = `${svc.name} × ${qty}`;
    cartItems.appendChild(row);

    total += svc.price * qty;
  });

  cartTotal.textContent = "₹" + total;
}


// ✅ Toggle Add/Remove button functionality (IMPORTANT)
servicesList.addEventListener("click", (e) => {
  if (e.target.classList.contains("toggle-btn")) {
    const id = e.target.getAttribute("data-id");

    if (cart[id]) {
      delete cart[id]; // remove from cart
    } else {
      cart[id] = 1; // add to cart
    }

    renderServices(); // refresh buttons
    renderCart();     // refresh cart
  }
});


// ✅ Booking Form
document.getElementById("bookForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const msg = document.getElementById("bookMsg");

  msg.className = "msg";
  msg.textContent = "";

  if (Object.keys(cart).length === 0) {
    msg.classList.add("error");
    msg.innerHTML = `<span class="icon">&#9432;
</span> Add items to the cart to book.`;
    return;
  }

  const fullName = document.getElementById("fullName").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  const orderDetails = Object.keys(cart)
    .map(id => {
      const s = services.find(x => x.id === id);
      return `${s.name} × ${cart[id]}`;
    })
    .join(", ");

  try {
    await emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
      user_name: fullName,
      user_email: email,
      user_phone: phone,
      order: orderDetails
    });

    msg.className = "msg";
    msg.textContent = "Thank you for booking! We will get back to you soon.";
    
  } catch (err) {
    msg.classList.add("error");
    msg.innerHTML = `<span class="icon">⚠️</span> Email failed. Please try again.`;
    console.error(err);
  }
});


// ✅ Newsletter
document.getElementById("newsForm").addEventListener("submit",(e)=>{
  e.preventDefault();
  document.getElementById("newsMsg").textContent = "Subscribed successfully!";
});


// ✅ Footer Year
document.getElementById("year").textContent = new Date().getFullYear();


// ✅ Initialize UI
renderServices();
renderCart();
