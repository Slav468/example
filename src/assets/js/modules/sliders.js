const swiperDefault = new Swiper(".homeSlider__slider", {
  autoplay: {
    enabled: true,
    delay: 2000,
  },
  slidesPerView: 1,
  centeredSlides: true,
  speed: 800,
  spaceBetween: 0,
  loop: true,
  navigation: {
    nextEl: '.slider-btn.next',
    prevEl: '.slider-btn.prev',
  },
  breakpoints: {
    769: {
      slidesPerView: 4,
      speed: 500,
    }
  }
})

const swiperExample = new Swiper(".slider__examples", {
  autoplay: {
    enabled: true,
    delay: 2000,
  },
  slidesPerView: 1,
  speed: 800,
  spaceBetween: 0,
  loop: true,
  navigation: {
    nextEl: '.slider-btn.next',
    prevEl: '.slider-btn.prev',
  },
  breakpoints: {
    769: {
      slidesPerView: 3,
      speed: 500,
    }
  }
})

const swiperProduct = new Swiper('.product-info__slider', {
  slidesPerView: 1.7,
  speed: 300,
  spaceBetween: 9,
  // loop: true,
  scrollbar: {
    el: ".swiper-scrollbar",
    hide: false,
    draggable: true,
  },
  navigation: {
    nextEl: '.product-info__gallery_btn.next',
    prevEl: '.product-info__gallery_btn.prev',
  },
  breakpoints: {
    769: {
      slidesPerView: 2,
      spaceBetween: 16,
    }
  }
});

const swiperProduct2 = new Swiper('.product-slider__slider', {
  autoplay: {
    enabled: true,
    delay: 2000,
  },
  slidesPerView: 1,
  centeredSlides: true,
  speed: 800,
  spaceBetween: 20,
  loop: true,
  navigation: {
    nextEl: '.slider-btn.next',
    prevEl: '.slider-btn.prev',
  },
  breakpoints: {
    769: {
      slidesPerView: 4,
      speed: 500,
    }
  }
});
