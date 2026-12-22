
document.addEventListener("DOMContentLoaded", function () {

  const slides = [
    {
      eyebrow: "FAST • PROFESSIONAL • TRUSTED",
      title: "Expert Laptop Repair",
      subtitle: "Careful service. Reliable results.",
      text: "From screen and keyboard issues to motherboard diagnosis, get help for your laptop with GK Laptop Care.",
      image: "images/slider-repair.webp"
    },
    {
      eyebrow: "UPGRADE • OPTIMIZE • PERFORM",
      title: "Boost Your Performance",
      subtitle: "Upgrade your laptop today.",
      text: "Explore SSD and RAM upgrade options to help your laptop run more smoothly.",
      image: "images/slider-upgrade.webp"
    },
    {
      eyebrow: "HOME SERVICE • PICKUP & DROP",
      title: "Laptop Repair at Your Doorstep!",
      subtitle: "Affordable Prices",
      text: "Get convenient laptop repair at your home at affordable prices. Pickup and drop facility is also available for added convenience. Contact us to check service availability and applicable charges.",
      image: "images/slider-home-service.webp"
    }
  ];

  let currentSlide = 0;
  let slideTimer;

  const title = document.getElementById("slideTitle");
  const subtitle = document.getElementById("slideSubtitle");
  const text = document.getElementById("slideText");
  const eyebrow = document.getElementById("slideEyebrow");
  const slideImage = document.getElementById("slideImage");
  const dots = [...document.querySelectorAll(".dot")];

  const prev = document.getElementById("prevSlide");
  const next = document.getElementById("nextSlide");

  function showSlide(index) {
    if (!eyebrow || !title || !subtitle || !text) return;

    currentSlide = (index + slides.length) % slides.length;

    const s = slides[currentSlide];

    eyebrow.textContent = s.eyebrow;
    title.textContent = s.title;
    subtitle.textContent = s.subtitle;
    text.textContent = s.text;
    const hero = document.querySelector(".hero");
    if (hero) hero.style.setProperty("--hero-image", `url("${s.image}")`);
    if (slideImage) slideImage.src = s.image;

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  // Automatic slider - every 5 seconds
  function startSlider() {
    clearInterval(slideTimer);

    slideTimer = setInterval(function () {
      showSlide(currentSlide + 1);
    }, 5000);
  }

  // Previous button
  prev?.addEventListener("click", function () {
    showSlide(currentSlide - 1);
    startSlider();
  });

  // Next button
  next?.addEventListener("click", function () {
    showSlide(currentSlide + 1);
    startSlider();
  });

  // Slider dots
  dots.forEach((dot, i) => {
    dot.addEventListener("click", function () {
      showSlide(i);
      startSlider();
    });
  });

  // Start automatically
  if (title && subtitle && text && eyebrow && prev && next) {
    showSlide(0);
    startSlider();
  }

  // Mobile navigation
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Back-to-top button: appear after scrolling and smoothly return to page top.
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    const updateBackToTop = () => {
      backToTop.classList.toggle("visible", window.scrollY > 350);
    };

    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();

    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Current year
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});

// Accessories cart: persist selections and provide a dedicated checkout page.
const CART_KEY = "gkLaptopCareCart";
function readCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "{}"); }
  catch (_) { return {}; }
}
function writeCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

const addButtons = document.querySelectorAll(".add-to-cart");

function updateOrderSummary(cart) {
  const summary = document.getElementById("cartSummary");
  const viewLink = document.querySelector(".order-cart a[href='cart.html']");
  const entries = Object.entries(cart).filter(([, qty]) => Number(qty) > 0);
  const count = entries.reduce((sum, [, qty]) => sum + Number(qty), 0);

  if (summary) {
    summary.replaceChildren();
    if (!entries.length) {
      summary.textContent = "No products added yet. Choose an accessory to get started.";
      summary.classList.add("cart-summary-empty");
    } else {
      summary.classList.remove("cart-summary-empty");
      const list = document.createElement("div");
      list.className = "cart-summary-items";
      entries.forEach(([name, qty]) => {
        const item = document.createElement("span");
        item.className = "cart-summary-chip";
        const productName = document.createElement("span");
        productName.textContent = name;
        const quantity = document.createElement("strong");
        quantity.textContent = "× " + qty;
        item.append(productName, quantity);
        list.appendChild(item);
      });
      summary.appendChild(list);
    }
  }

  if (viewLink) {
    viewLink.innerHTML = '<i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> View Cart' +
      (count > 0 ? ' (' + count + ')' : '') + ' &amp; Checkout';
  }

  const clearButton = document.getElementById("clearCartBtn");
  if (clearButton) clearButton.hidden = count === 0;

  // Keep accessory cards visually in sync with the saved cart.
  document.querySelectorAll(".accessory-card").forEach(card => {
    const button = card.querySelector(".add-to-cart");
    if (!button) return;
    const qty = Number(cart[button.dataset.product] || 0);
    card.classList.toggle("in-cart", qty > 0);
    let badge = card.querySelector(".in-cart-badge");
    if (qty > 0) {
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "in-cart-badge";
        card.appendChild(badge);
      }
      badge.textContent = "✓ In your cart · " + qty;
      button.classList.add("added-to-cart");
      button.innerHTML = '<i class="fa-solid fa-plus" aria-hidden="true"></i> Add Another';
    } else {
      if (badge) badge.remove();
      button.classList.remove("added-to-cart");
      button.innerHTML = "Add to Order";
    }
  });
}

function showInlineCartSuccess(button, productName) {
  const card = button.closest(".accessory-card");
  if (!card) return;
  let message = card.querySelector(".product-add-success");
  if (!message) {
    message = document.createElement("div");
    message.className = "product-add-success";
    message.setAttribute("role", "status");
    message.setAttribute("aria-live", "polite");
    button.insertAdjacentElement("afterend", message);
  }
  message.textContent = "✓ " + productName + " has been added to your cart successfully!";
  message.classList.remove("show");
  requestAnimationFrame(() => message.classList.add("show"));
  window.clearTimeout(message._hideTimer);
  message._hideTimer = window.setTimeout(() => message.classList.remove("show"), 4200);
}

updateOrderSummary(readCart());

const clearCartButton = document.getElementById("clearCartBtn");
if (clearCartButton) {
  clearCartButton.addEventListener("click", () => {
    writeCart({});
    updateOrderSummary({});
    document.querySelectorAll(".product-add-success").forEach(el => el.remove());
  });
}

addButtons.forEach(button => {
  button.addEventListener("click", () => {
    const cart = readCart();
    const name = button.dataset.product;
    cart[name] = (cart[name] || 0) + 1;
    writeCart(cart);
    updateOrderSummary(cart);
    const card = button.closest(".accessory-card");
    if (card) {
      card.classList.add("just-added");
      window.setTimeout(() => card.classList.remove("just-added"), 950);
    }
    showInlineCartSuccess(button, name);
  });
});

// Dedicated cart / checkout page.
const cartItemsEl = document.getElementById("checkoutItems");
if (cartItemsEl) {
  const totalEl = document.getElementById("checkoutCount");
  const emptyEl = document.getElementById("emptyCart");
  const form = document.getElementById("checkoutForm");
  const waButton = document.getElementById("placeOrderWhatsApp");
  const orderStatus = document.getElementById("orderStatus");
  const returnLink = document.getElementById("returnToWebsite");
  let cart = readCart();

  // Validate Indian mobile numbers as exactly 10 digits, beginning with 6-9.
  const phoneInput = document.getElementById("customerPhone");
  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
      phoneInput.setCustomValidity("");
    });
    phoneInput.addEventListener("invalid", () => {
      phoneInput.setCustomValidity("Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.");
    });
  }

  const addressInput = document.getElementById("customerAddress");
  if (addressInput) {
    addressInput.addEventListener("input", () => {
      addressInput.setCustomValidity("");
    });
    addressInput.addEventListener("invalid", () => {
      addressInput.setCustomValidity("Please enter your complete address.");
    });
  }

  function renderCheckout() {
    cartItemsEl.innerHTML = "";
    const entries = Object.entries(cart).filter(([,qty]) => Number(qty) > 0);
    const count = entries.reduce((sum,[,qty]) => sum + Number(qty), 0);
    totalEl.textContent = count;
    emptyEl.hidden = entries.length > 0;
    waButton.disabled = entries.length === 0;
    entries.forEach(([name,qty]) => {
      const row = document.createElement("div"); row.className = "checkout-item";
      const title = document.createElement("strong"); title.textContent = name;
      const controls = document.createElement("div"); controls.className = "checkout-controls";
      const minus = document.createElement("button"); minus.type = "button"; minus.textContent = "−"; minus.setAttribute("aria-label", "Decrease quantity");
      const number = document.createElement("span"); number.textContent = qty;
      const plus = document.createElement("button"); plus.type = "button"; plus.textContent = "+"; plus.setAttribute("aria-label", "Increase quantity");
      const remove = document.createElement("button"); remove.type = "button"; remove.className = "remove-item"; remove.textContent = "Remove";
      minus.addEventListener("click",()=>{ cart[name] = Number(cart[name])-1; if(cart[name]<=0) delete cart[name]; writeCart(cart); renderCheckout(); });
      plus.addEventListener("click",()=>{ cart[name] = Number(cart[name])+1; writeCart(cart); renderCheckout(); });
      remove.addEventListener("click",()=>{ delete cart[name]; writeCart(cart); renderCheckout(); });
      controls.append(minus,number,plus,remove); row.append(title,controls); cartItemsEl.append(row);
    });
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const entries = Object.entries(cart).filter(([,qty]) => Number(qty)>0);
    if (!entries.length) return;

    const data = new FormData(form);
    const phone = String(data.get("customerPhone") || "").trim();
    const address = String(data.get("customerAddress") || "").trim();
    if (!/^[6-9]\d{9}$/.test(phone)) {
      const field = document.getElementById("customerPhone");
      field.setCustomValidity("Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.");
      field.reportValidity();
      field.focus();
      return;
    }
    if (address.length < 10) {
      const field = document.getElementById("customerAddress");
      field.setCustomValidity("Please enter your complete address (at least 10 characters).");
      field.reportValidity();
      field.focus();
      return;
    }
    const lines = entries.map(([name,qty]) => `- ${name} x ${qty}`);
    const message = `Hello GK Laptop Care, I would like to place an order / check availability for:\n${lines.join("\n")}\n\nCustomer details:\nName: ${data.get("customerName")}\nPhone: ${phone}\nAddress: ${address}\n\nPlease confirm final prices, availability and delivery/pickup details.`;
    const whatsappUrl = `https://wa.me/918224950241?text=${encodeURIComponent(message)}`;

    // Open synchronously from the submit gesture to reduce popup blocking.
    const whatsappTab = window.open("about:blank", "_blank");
    if (whatsappTab) {
      try {
        whatsappTab.opener = null;
        whatsappTab.location.href = whatsappUrl;
      } catch (_) {
        window.location.href = whatsappUrl;
      }
    } else {
      // A visible fallback is provided for browsers that block popups.
      if (returnLink) returnLink.hidden = false;
      const fallback = document.getElementById("openWhatsAppFallback");
      if (fallback) {
        fallback.href = whatsappUrl;
        fallback.hidden = false;
      }
    }

    // Clear the shared cart immediately after the order request is launched.
    // This prevents the next visitor using this browser from seeing old items.
    cart = {};
    writeCart({});
    renderCheckout();
    if (orderStatus) {
      orderStatus.hidden = false;
      orderStatus.textContent = "Your order details have been prepared for WhatsApp. Please press Send in WhatsApp. You can return to the website using the button below.";
    }
    if (returnLink) returnLink.hidden = false;
  });

  renderCheckout();
}
