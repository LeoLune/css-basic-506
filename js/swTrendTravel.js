var swTrendTravel = new Swiper(".sw-trend-travel", {
  slidesPerView: "auto",
  centeredSlides: true,
  Loop: true,
  spaceBetween: 20,
  pagination: {
    el: ".sw-trend-travel .swiper-pagination",
    type: "progressbar",
  },
  navigation: {
    nextEl: ".sw-trend-travel .swiper-button-next",
    prevEl: ".sw-trend-travel .swiper-button-prev",
  },
});
