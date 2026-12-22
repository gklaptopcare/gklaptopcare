
document.addEventListener("DOMContentLoaded", function () {

  const slides = [
    {
      eyebrow: "HOME SERVICE • PICKUP & DROP",
      title: "Laptop Repair at Your Doorstep",
      subtitle: "Pickup. Repair. Return.",
      text: "Convenient laptop repair with pickup and drop in Indore. Contact us for availability and service charges.",
      image: "images/slider-gk-doorstep.webp"
    },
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
    }
  ];

  slides.forEach(({image}) => { const preload = new Image(); preload.src = image; });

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
    if (slideImage) {
      slideImage.src = s.image;
      slideImage.alt = s.title;
    }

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

  // Keep anchor destinations clear of the sticky header and track the current section.
  if (nav) {
    const header = document.querySelector('.header');
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const sections = links.map(link => document.getElementById(link.hash.slice(1)))
      .filter(Boolean).sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    const setActive = id => links.forEach(link => {
      const active = link.hash === '#' + id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const offset = () => header && ['sticky', 'fixed'].includes(getComputedStyle(header).position)
      ? Math.ceil(header.getBoundingClientRect().height) + 12 : 12;
    let frame = 0;
    const update = () => {
      frame = 0;
      const gap = offset();
      document.documentElement.style.setProperty('--anchor-offset', gap + 'px');
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= gap + 3) current = section;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = sections[sections.length - 1];
      if (current) setActive(current.id);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    if (header && 'ResizeObserver' in window) new ResizeObserver(schedule).observe(header);
    update();
    const initial = document.getElementById(location.hash.slice(1));
    if (initial) window.addEventListener('load', () => {
      update();
      initial.scrollIntoView({ behavior: 'instant', block: 'start' });
      schedule();
    }, { once: true });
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
  try { return Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem(CART_KEY) || "{}") || {}).filter(([,q]) => Number(q) >= 1).map(([name,q]) => [name, Math.min(10, Math.floor(Number(q)))])); }
  catch (_) { return {}; }
}
function writeCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); window.dispatchEvent(new Event("gk-cart-change")); }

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

function showInlineCartSuccess(button, productName, limit = false) {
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
  message.textContent = limit ? "Maximum 10 units allowed per product." : "✓ " + productName + " has been added to your cart successfully!";
  message.classList.remove("show");
  requestAnimationFrame(() => message.classList.add("show"));
  window.clearTimeout(message._hideTimer);
  message._hideTimer = window.setTimeout(() => message.classList.remove("show"), 4200);
}

updateOrderSummary(readCart());

const clearCartButton = document.getElementById("clearCartBtn");
if (clearCartButton) {
  const dialog = document.getElementById("clearCartDialog");
  const feedback = document.getElementById("clearCartFeedback");
  let feedbackTimer;
  clearCartButton.addEventListener("click", () => {
    if (!dialog || dialog.open || !Object.values(readCart()).some(q => Number(q) > 0)) return;
    dialog.returnValue = "cancel";
    dialog.showModal();
  });
  if (dialog) dialog.addEventListener("close", () => {
    if (dialog.returnValue !== "clear") return;
    writeCart({});
    updateOrderSummary({});
    document.querySelectorAll(".product-add-success").forEach(el => el.remove());
    document.querySelector(".order-cart a[href='cart.html']")?.focus({preventScroll:true});
    if (feedback) {
      feedback.hidden = false;
      feedback.textContent = "✓ Your cart has been empty successfully.";
      window.clearTimeout(feedbackTimer);
      feedbackTimer = window.setTimeout(() => { feedback.hidden = true; feedback.textContent = ""; }, 3500);
    }
  });
}

addButtons.forEach(button => {
  button.addEventListener("click", () => {
    const cart = readCart();
    const name = button.dataset.product;
    if (Number(cart[name] || 0) >= 10) { showInlineCartSuccess(button, name, true); return; }
    cart[name] = Number(cart[name] || 0) + 1;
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
  writeCart(cart);
  const toast = document.getElementById("cartFeedback");
  let toastTimer;
  function notifyCart(message, target) {
    clearTimeout(toastTimer);
    toast.classList.remove("visible");
    if (target) target.append(toast);
    else cartItemsEl.before(toast);
    toast.textContent = "✓ " + message;
    toast.classList.add("visible");
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 3500);
  }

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
    toast.classList.remove("visible");
    cartItemsEl.before(toast);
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
      const actionArea = document.createElement("div"); actionArea.className = "checkout-action-area";
      const minus = document.createElement("button"); minus.type = "button"; minus.textContent = "−"; minus.setAttribute("aria-label", "Decrease quantity");
      const number = document.createElement("span"); number.textContent = qty;
      const plus = document.createElement("button"); plus.type = "button"; plus.textContent = "+"; plus.setAttribute("aria-label", "Increase quantity");
      const remove = document.createElement("button"); remove.type = "button"; remove.className = "remove-item"; remove.innerHTML = '<i class="fa-solid fa-trash-can" aria-hidden="true"></i> Remove'; remove.setAttribute("aria-label", "Remove " + name);
      minus.disabled = Number(qty) <= 1;
      plus.disabled = Number(qty) >= 10;
      minus.title = minus.disabled ? "Minimum quantity is 1" : "Decrease quantity";
      plus.title = plus.disabled ? "Maximum quantity is 10" : "Increase quantity";
      minus.addEventListener("click",()=>{
        if (Number(cart[name]) <= 1) return;
        cart[name] = Number(cart[name])-1; writeCart(cart); renderCheckout();
        notifyCart(name + " quantity updated successfully to " + cart[name] + ".", cartItemsEl.children[entries.findIndex(([key]) => key === name)].querySelector(".checkout-action-area"));
      });
      plus.addEventListener("click",()=>{
        if (Number(cart[name]) >= 10) return;
        cart[name] = Number(cart[name])+1; writeCart(cart); renderCheckout();
        notifyCart(name + " quantity updated successfully to " + cart[name] + ".", cartItemsEl.children[entries.findIndex(([key]) => key === name)].querySelector(".checkout-action-area"));
      });
      remove.addEventListener("click",()=>{
        const dialog = document.getElementById("removeDialog");
        document.getElementById("removeProductName").textContent = name;
        dialog.returnValue = "cancel";
        dialog.addEventListener("close", () => {
          if (dialog.returnValue !== "remove") return;
          delete cart[name]; writeCart(cart); renderCheckout();
          notifyCart(name + " successfully removed from your cart.");
          const next = cartItemsEl.querySelector(".remove-item");
          if (next) next.focus({preventScroll:true});
          else { emptyEl.tabIndex = -1; emptyEl.focus({preventScroll:true}); }
          toast.scrollIntoView({block:"nearest", behavior:"smooth"});
        }, {once:true});
        dialog.showModal();
      });
      const product = document.createElement("div"); product.className = "cart-product";
      const images = {"Laptop Chargers & Adapters":"charger","Keyboards":"keyboard","Mice & Wireless Combos":"mouse","Laptop Bags & Sleeves":"bag","Cables & Connectivity":"cables","Storage Devices":"storage","Cooling Pads & Stands":"cooling-pad","Headphones & Audio":"headphones"};
      const imageKey = Object.prototype.hasOwnProperty.call(images,name) ? images[name] : (/headphone|headset|audio/i.test(name) ? "headphones" : null);
      if(imageKey){ const img=document.createElement("img"); img.src="images/accessory-"+imageKey+".webp"; img.alt=""; product.append(img); }
      else { const placeholder=document.createElement("span"); placeholder.className="cart-product-placeholder"; placeholder.textContent="▣"; product.append(placeholder); }
      const details=document.createElement("div"); const note=document.createElement("small"); note.textContent="Price on request"; details.append(title,note); product.append(details);
      controls.append(minus,number,plus,remove); actionArea.append(controls); row.append(product,actionArea); cartItemsEl.append(row);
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
    const email = String(data.get("customerEmail") || "").trim();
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
    const message = `Hello GK Laptop Care, I would like to place an order / check availability for:\n${lines.join("\n")}\n\nCustomer details:\nName: ${data.get("customerName")}\nPhone: ${phone}${email ? `\nEmail: ${email}` : ""}\nAddress: ${address}\n\nPlease confirm final prices, availability and delivery/pickup details.`;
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
