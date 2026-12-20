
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
  prev.addEventListener("click", function () {
    showSlide(currentSlide - 1);
    startSlider();
  });

  // Next button
  next.addEventListener("click", function () {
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
  showSlide(0);
  startSlider();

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
