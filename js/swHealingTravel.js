const swHealingTravel = new Swiper(".sw-healing-travel", {
  loop: true,
  pagination: {
    navigation: {
      nextEl: ".sw-healing-travel .swiper-button-next",
      prevEl: ".sw-healing-travel .swiper-button-prev",
    },
    pagenation: {
      el: ".swiper-pagination",
      clickable: true,
    },
  },
});
