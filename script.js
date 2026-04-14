// Data source for the hero slider: one object = one location/view card.
const views = [
  {
    image: "images/dub.png",
    location: "Dubai Marina, UAE",
    price: "Penthouse — €4,800,000"
  },
  {
    image: "images/Monaco.png",
    location: "Monaco",
    price: "Sea View Residence — €6,200,000"
  },
  {
    image: "images/NYI.png",
    location: "New York City, USA",
    price: "Skyline Penthouse — €28,000,000"
  },
  {
    image: "images/Como.png",
    location: "Lake Como, Italy",
    price: "Luxury Villa Residence — €7,800,000"
  },
  {
    image: "images/Paris.png",
    location: "Paris, France",
    price: "Premium Apartment — €5,400,000"
  },
  {
    image: "images/amst.png",
    location: "Amsterdam, Netherlands",
    price: "Canal Residence — €3,200,000"
  },
  {
    image: "images/Los.png",
    location: "Los Angeles, USA",
    price: "Hills Penthouse — €8,900,000"
  },
  {
    image: "images/Bars.png",
    location: "Barcelona, Spain",
    price: "Sea View Penthouse — €4,100,000"
  },
  {
    image: "images/Alp.png",
    location: "Swiss Alps, Switzerland",
    price: "Mountain Chalet Residence — €6,700,000"
  },
  {
    image: "images/sing.png",
    location: "Singapore",
    price: "Sky Residence — €5,900,000"
  }
];

// Get DOM elements that are updated when slide changes.
const img = document.querySelector(".window-frame img");
const locationText = document.querySelector(".location");
const priceText = document.querySelector(".price");

// Navigation buttons for manual slide switching.
const prevBtn = document.querySelector(".arrow-btn.prev");
const nextBtn = document.querySelector(".arrow-btn.next");

// Current index in the views array.
let currentIndex = 0;

// Update image + text with a short fade animation.
function updateView(index) {
  // Fade out current image before replacing content.
  img.style.opacity = "0";
  img.style.transform = "scale(1.05)";

  setTimeout(() => {
    // Replace content with the selected slide data.
    img.src = views[index].image;
    locationText.textContent = views[index].location;
    priceText.textContent = views[index].price;

    // Fade in the new image.
    img.style.opacity = "1";
    img.style.transform = "scale(1)";
  }, 300);
}

// Next button: move forward; loop to the first slide at the end.
nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex >= views.length) {
    currentIndex = 0;
  }

  updateView(currentIndex);
});

// Previous button: move backward; loop to the last slide at the start.
prevBtn.addEventListener("click", () => {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = views.length - 1;
  }

  updateView(currentIndex);
});

// Auto-play: switch to next slide every 6 seconds.
setInterval(() => {
  currentIndex++;

  if (currentIndex >= views.length) {
    currentIndex = 0;
  }

  updateView(currentIndex);
}, 6000);

// Preload all slide images to reduce visible loading between transitions.
views.forEach(view => {
  const preload = new Image();
  preload.src = view.image;
});
 
const filterBtn = document.getElementById("filterBtn");

filterBtn.addEventListener("click", () => {

  const min = parseInt(document.getElementById("minPrice").value) || 0;
  const max = parseInt(document.getElementById("maxPrice").value) || Infinity;

  const cards = document.querySelectorAll(".product-card");

  cards.forEach(card => {

    const price = parseInt(card.dataset.price);

    if (price >= min && price <= max) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  });

});

function setupProductCards() {
  const cards = document.querySelectorAll(".product-card");

  cards.forEach(card => {
    const productName = card.dataset.name;
    const price = Number(card.dataset.price);
    const cardBody = card.querySelector(".card-body");

    if (!productName || !price || !cardBody) {
      return;
    }

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "cart-btn";
    addButton.textContent = "Add to cart";

    addButton.addEventListener("click", () => {
      addToCart(productName, price);
    });

    cardBody.appendChild(addButton);
  });
}

function addToCart(productName, price) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const index = cart.findIndex(item => item.name === productName);

  if (index >= 0) {
    cart[index].amount += 1;
  } else {
    cart.push({
      name: productName,
      amount: 1,
      price: price
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = document.getElementById("cart-count");

  if (!cartCount) return;

  let totalItems = 0;

  cart.forEach(item => {
    totalItems += item.amount;
  });

  cartCount.textContent = `(${totalItems})`;
}

setupProductCards();
updateCartCount();
