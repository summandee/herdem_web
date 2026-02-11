const swiper = new Swiper(".badges", {
  loop: true,
  slidesPerView: 6,
  spaceBetween: 30,
  speed: 1500,

  autoplay: {
  delay: 0, // continuous, no waiting between slides
  disableOnInteraction: false,
    },
    
  allowTouchMove: false,
  freeMode: true,
  freeModeMomentum: false,
  pauseOnMousehover: true,
  breakpoints: {
    0: { slidesPerView: 2 },
    768: { slidesPerView: 4 },
    1024: { slidesPerView: 6 },
  },
});

const swiperEl = document.querySelector(".badges");
swiperEl.addEventListener("mouseenter", () => swiper.autoplay.stop());
swiperEl.addEventListener("mouseleave", () => swiper.autoplay.start());

