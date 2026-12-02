const swHealingTravel = new Swiper(".sw-healing-travel", {
  slidesPerView: "auto",
  effect: "cards",
  centeredSlide: true,
  cardsEffect: {
    slideShadows: false,
    rotate: false,
    perSlideOffset: 50.6,
  },
  loop: true,
  navigation: {
    nextEl: ".sw-healing-travel .swiper-button-next",
    prevEl: ".sw-healing-travel .swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    renderCustom: () => {},
  },
});
