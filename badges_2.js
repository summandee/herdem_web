// ************* Badges Slider*****************
  const swiper = new Swiper(".badges", {
  loop: true,
  spaceBetween: 30,
  speed: 1500,

  autoplay: {
    delay: 0, // continuous scroll
    disableOnInteraction: false,
  },

  freeMode: true,
  freeModeMomentum: false,

  /* IMPORTANT FIX */
  allowTouchMove: true, // mobile ke liye zaroori

  breakpoints: {
    // 📱 Mobile
    0: {
      slidesPerView: 2,
      allowTouchMove: true,
    },

    // 📲 Tablet
    768: {
      slidesPerView: 3,
      allowTouchMove: true,
    },

    // 🖥 Desktop
    992: {
      slidesPerView: 6,
      allowTouchMove: false, // desktop par auto marquee
    }
  },
});

/* Hover pause — desktop only safe */
const swiperEl = document.querySelector(".badges");

swiperEl.addEventListener("mouseenter", () => {
  if (window.innerWidth >= 992) {
    swiper.autoplay.stop();
  }
});

swiperEl.addEventListener("mouseleave", () => {
  if (window.innerWidth >= 992) {
    swiper.autoplay.start();
  }
});
