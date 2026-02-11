  // Control carousel with custom buttons
  const carousel = document.getElementById('myCarousel');
  const bsCarousel = bootstrap.Carousel.getOrCreateInstance(carousel);

  document.getElementById('btn-prev').addEventListener('click', () => {
    bsCarousel.prev();
  });

  document.getElementById('btn-next').addEventListener('click', () => {
    bsCarousel.next();
  });



  