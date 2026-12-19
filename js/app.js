document.addEventListener('DOMContentLoaded', () => {
  // try {
  // } catch (err) {}
  function debounce(callback, delay) {
    let timer;
    return function perform(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => callback.apply(this, args), delay);
    };
  }
  // PhoneMask START
  var getInputNumbersValue = function (input) {
    return input.value.replace(/\D/g, '');
  };
  
  var onPhonePaste = function (e) {
    var input = e.target,
      inputNumbersValue = getInputNumbersValue(input);
    var pasted = e.clipboardData || window.clipboardData;
    if (pasted) {
      var pastedText = pasted.getData('Text');
      if (/\D/g.test(pastedText)) {
        input.value = inputNumbersValue;
        return;
      }
    }
  };
  
  var onPhoneInput = function (e) {
    var input = e.target,
      inputNumbersValue = getInputNumbersValue(input),
      selectionStart = input.selectionStart,
      formattedInputValue = '';
  
    if (!inputNumbersValue) {
      return (input.value = '');
    }
  
    if (input.value.length != selectionStart) {
      if (e.data && /\D/g.test(e.data)) {
        input.value = inputNumbersValue;
      }
      return;
    }
  
    if (['7', '8', '9'].indexOf(inputNumbersValue[0]) > -1) {
      if (inputNumbersValue[0] == '9') inputNumbersValue = '7' + inputNumbersValue;
      var firstSymbols = inputNumbersValue[0] == '8' ? '8' : '+7';
      formattedInputValue = input.value = firstSymbols + ' ';
      if (inputNumbersValue.length > 1) {
        formattedInputValue += '(' + inputNumbersValue.substring(1, 4);
      }
      if (inputNumbersValue.length >= 5) {
        formattedInputValue += ') ' + inputNumbersValue.substring(4, 7);
      }
      if (inputNumbersValue.length >= 8) {
        formattedInputValue += '-' + inputNumbersValue.substring(7, 9);
      }
      if (inputNumbersValue.length >= 10) {
        formattedInputValue += '-' + inputNumbersValue.substring(9, 11);
      }
    } else {
      formattedInputValue = '+' + inputNumbersValue.substring(0, 16);
    }
    input.value = formattedInputValue;
  };
  var onPhoneKeyDown = function (e) {
    var inputValue = e.target.value.replace(/\D/g, '');
    if (e.keyCode == 8 && inputValue.length == 1) {
      e.target.value = '';
    }
  };
  // PhoneMask END
  const cookies = document.querySelector('.cookies');
  const cookiesClose = document.querySelector('.cookies__close');
  const cookiesAccept = document.querySelector('.cookies__btn');
  
  cookiesClose?.addEventListener('pointerdown', () => {
    cookies?.classList.add('hide');
  });
  cookiesAccept?.addEventListener('pointerdown', () => {
    cookies?.classList.add('hide');
    localStorage.setItem("cookies", "accept");
  });
  
  if (localStorage.getItem("cookies")) {
    cookies?.classList.add('hide');
  }
  
  gsap.to(cookies, {
    bottom: 15, // Конечное положение - прижато к низу экрана
    duration: 0.5,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "+=500", // Активируется после прокрутки на 300px
      toggleActions: "play none none reverse", // play при прокрутке вниз, reverse при прокрутке вверх
      markers: false // Можно включить для отладки (покажет метки на странице)
    }
  });
  const dialogs = document.querySelectorAll('.dialog');
  const dialogsOpener = document.querySelectorAll('button[data-dialog-open]');
  const dialogsCloser = document.querySelectorAll('button[data-dialog-close]');
  
  let dialogsMap = new Map();
  dialogs?.forEach((dialog) => {
    dialogsMap.set(dialog.getAttribute('id'), dialog);
  });
  
  dialogsCloser.forEach((closer) => {
    closer?.addEventListener('click', () =>
      dialogsMap.get(closer.dataset.dialogClose)?.close()
    );
  });
  
  dialogsOpener.forEach((opener) => {
    opener?.addEventListener('click', () => {
      dialogsMap.get(opener.dataset.dialogOpen)?.showModal();
    });
  });
  
  dialogs?.forEach((dialog) => {
    dialog?.addEventListener('click', closeOnBackDropClick);
  });
  
  function closeOnBackDropClick({ currentTarget, target }) {
    const dialog = currentTarget;
    const isClickedOnBackDrop = target === dialog;
    if (isClickedOnBackDrop) {
      dialog?.close();
    }
  }
  
  const dialogsProductPreview = document.querySelectorAll('.product-preview-dialog');
  const dialogsProductPreviewOpener = document.querySelectorAll('button[data-preview-dialog-open]');
  const dialogsProductPreviewCloser = document.querySelectorAll('button[data-preview-dialog-close]');
  let productPreviewDialog = null;
  
  const swiperPreviewProductDialog = new Swiper('.product-preview-dialog__slider', {
    slidesPerView: 1,
    speed: 400,
    spaceBetween: 16,
    loop: true,
    navigation: {
      nextEl: '.product-preview-dialog__btn.next',
      prevEl: '.product-preview-dialog__btn.prev',
    },
  });
  
  let dialogsProductPreviewMap = new Map();
  dialogsProductPreview?.forEach((dialog) => {
    dialogsProductPreviewMap.set(dialog.getAttribute('id'), dialog);
  });
  
  dialogsProductPreviewCloser.forEach((closer) => {
    closer?.addEventListener('click', () =>
      dialogsProductPreviewMap.get(closer.dataset.previewDialogClose)?.close()
    );
  });
  
  dialogsProductPreviewOpener.forEach((opener) => {
    opener?.addEventListener('click', () => {
      dialogsProductPreviewMap.get(opener.dataset.previewDialogOpen)?.showModal();
      swiperPreviewProductDialog.slideTo(opener.dataset.previewSlide, 0);
    });
  });
  
  dialogsProductPreview?.forEach((dialog) => {
    dialog?.addEventListener('click', closeOnBackDropClick);
  });
  const expand = Array.from(document.querySelectorAll('.expand'));
  const expandOpener = document.querySelectorAll('.expand-opener');
  
  expandOpener?.forEach((opener) => {
    opener?.addEventListener('click', () => {
      if (opener.getAttribute("aria-expanded") === 'false') {
        opener.setAttribute("aria-expanded", "true");
      } else {
        opener.setAttribute("aria-expanded", "false");
      }
      expand?.find(item => item?.id === opener.getAttribute("aria-controls"))?.classList?.toggle('open');
    });
  });
  const nameInputs = Array.from(document.querySelectorAll('input[name="name"]'));
  function handleInputText(e) {
    if (e.target.value.length > 1) {
      e.target.classList.add('valid');
      e.target.classList.remove('invalid');
      e.target?.nextElementSibling.classList.remove('error-msg');
    } else if (e.target.value.length < 1) {
      e.target.classList.remove('valid');
      e.target.classList.remove('invalid');
      e.target?.nextElementSibling.classList.remove('error-msg');
    } else {
      e.target.classList.remove('valid');
      e.target.classList.add('invalid');
      e.target?.nextElementSibling.classList.add('error-msg');
    }
  }
  nameInputs.forEach((inputName) => {
    inputName.addEventListener(
      'input',
      debounce(handleInputText, 400)
    );
  });
  
  
  
  const phoneInputs = document.querySelectorAll('input[type="tel"]');
  const phoneRegex = /(\+7) \(\d{3}\) \d{3}-\d{2}-\d{2}/;
  const phoneRegex2 = /(8) \(\d{3}\) \d{3}-\d{2}-\d{2}/;
  
  function isPhoneValide(phone) {
    return phone.match(phoneRegex) ||
      phone.match(phoneRegex2) ||
      phone.replace(/[^0-9]/g, '').length > 10;
  }
  
  function handleInputPhone(e) {
    onPhoneInput(e);
    if (isPhoneValide(e.target.value)) {
      e.target.classList.add('valid');
      e.target.classList.remove('invalid');
      e.target?.nextElementSibling.classList.remove('error-msg');
    } else {
      if (e.target.value.length < 1) {
        e.target.classList.remove('valid');
        e.target.classList.remove('invalid');
        e.target?.nextElementSibling.classList.remove('error-msg');
        return;
      }
      e.target.classList.remove('valid');
      e.target.classList.add('invalid');
      e.target?.nextElementSibling.classList.add('error-msg');
    }
  }
  phoneInputs.forEach((inputPhone) => {
    inputPhone.addEventListener(
      'keydown',
      onPhoneKeyDown
    );
    inputPhone.addEventListener(
      'input',
      handleInputPhone
    );
    inputPhone.addEventListener('paste', onPhonePaste);
  });
  
  
  
  const form = document.querySelectorAll('.form__form');
  const thanksDialog = document.querySelector('#thanks');
  function handleSubmitContactForm(e, index) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    let validation = true;
    Object.keys(data).forEach((key, idx) => {
      if (key === "name" && data[key]?.length < 1 ||
        key === "phone" && !isPhoneValide(data[key])
      ) {
        e.target[idx]?.classList.add('invalid');
        validation = false;
      }
    });
    if (validation) {
      console.log(data);
      dialogs?.forEach((dialog) => {
        dialog.close();
      });
      thanksDialog?.showModal();
    }
  }
  form?.forEach((item, index) => {
    item.addEventListener('submit', (e) => handleSubmitContactForm(e, index));
  });
  const burger = document.querySelector('.burger');
  const headerMobile = document.querySelector('.header-m');
  
  burger?.addEventListener('click', () => {
    if (burger.getAttribute("aria-expanded") === 'false') {
      burger.setAttribute("aria-expanded", "true");
    } else {
      burger.setAttribute("aria-expanded", "false");
    }
    burger?.classList?.add('triggered');
    headerMobile?.classList?.toggle('open');
  });
  const mapElem = document.querySelector('#map1');
  let center = [
    Number.parseFloat(mapElem?.dataset?.coordx),
    Number.parseFloat(mapElem?.dataset?.coordy)
  ];
  
  const mapElem2 = document.querySelector('#map2');
  let center2 = [
    Number.parseFloat(mapElem2?.dataset?.coordx),
    Number.parseFloat(mapElem2?.dataset?.coordy)
  ];
  
  function init() {
    let map = new ymaps.Map('map1', {
      center: center,
      zoom: 16
    });
  
    // map.controls.remove('geolocationControl');
    map.controls.remove('searchControl');
    map.controls.remove('trafficControl');
    map.controls.remove('typeSelector');
    map.controls.remove('fullscreenControl');
    // map.controls.remove('zoomControl');
    map.controls.remove('rulerControl');
    map.behaviors.disable(['scrollZoom']);
  
    let map2 = new ymaps.Map('map2', {
      center: center2,
      zoom: 14
    });
  
    // map2.controls.remove('geolocationControl');
    map2.controls.remove('searchControl');
    map2.controls.remove('trafficControl');
    map2.controls.remove('typeSelector');
    map2.controls.remove('fullscreenControl');
    // map2.controls.remove('zoomControl');
    map2.controls.remove('rulerControl');
    map2.behaviors.disable(['scrollZoom']);
  }
  
  if (document.querySelector('#map1')) {
    ymaps?.ready(init);
  }
  
  
  
  // function init2() {
  //   let map = new ymaps.Map('map2', {
  //     center: center2,
  //     zoom: 16
  //   });
  
  //   map.controls.remove('geolocationControl');
  //   map.controls.remove('searchControl');
  //   map.controls.remove('trafficControl');
  //   map.controls.remove('typeSelector');
  //   map.controls.remove('fullscreenControl');
  //   map.controls.remove('zoomControl');
  //   map.controls.remove('rulerControl');
  //   map.behaviors.disable(['scrollZoom']);
  // }
  
  // ymaps?.ready(init2);
  gsap.registerPlugin(ScrollTrigger);
  gsap.to(".promo__dish", {
    x: -30, // смещение на 300px влево
    scrollTrigger: {
      trigger: ".promo__dish", // триггер — сама картинка
      start: "top top", // старт анимации, когда верх картинки у верхнего края экрана
      end: "+=400", // закончить через 500px скролла
      scrub: 0.5, // плавное следование за скроллом (0.5 — скорость)
      markers: false // true для отладки (покажет триггерные точки)
    }
  });
  
  gsap.to(".promo__leaf", {
    x: -30, // смещение на 300px влево
    scrollTrigger: {
      trigger: ".promo__leaf", // триггер — сама картинка
      start: "top top", // старт анимации, когда верх картинки у верхнего края экрана
      end: "+=400", // закончить через 500px скролла
      scrub: 0.5, // плавное следование за скроллом (0.5 — скорость)
      markers: false // true для отладки (покажет триггерные точки)
    }
  });
  
  gsap.to(".promo__content", {
    x: 30, // смещение на 300px влево
    scrollTrigger: {
      trigger: ".promo__content", // триггер — сама картинка
      start: "top top", // старт анимации, когда верх картинки у верхнего края экрана
      end: "+=400", // закончить через 500px скролла
      scrub: 0.5, // плавное следование за скроллом (0.5 — скорость)
      markers: false // true для отладки (покажет триггерные точки)
    }
  });
  // const scrollbarCatalog = new SimpleBar(document.querySelector(".catalog__filter"));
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
  let videos = document.querySelectorAll('.video');
  let button = document.querySelectorAll('.video__button');
  let link = document.querySelectorAll('.video__link');
  let iframesVideo = {};
  let srcVideos = {};
  
  function findVideos() {
    for (let i = 0; i < videos.length; i++) {
      addVideo(videos[i], i);
    }
  }
  
  function creatVideo(idx) {
    let src = link[idx]?.dataset?.src;
    let iframe = createIframe(src);
    // link[idx].remove();
    link[idx].classList.add('hide');
    // button.remove();
    button[idx].classList.add('hide');
    videos[idx].appendChild(iframe);
    srcVideos[idx] = src;
    iframesVideo[idx] = iframe;
  }
  
  function addVideo(video, idx) {
    video.addEventListener('click', () => creatVideo(idx));
  
    link[idx].removeAttribute('href');
    video.classList.add('video--enabled');
    video.setAttribute('data-idx', idx);
  }
  
  function createIframe(src) {
    let iframe = document.createElement('iframe');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('allow', 'autoplay');
    iframe.setAttribute('src', src);
    iframe.setAttribute('width', '100%');
    iframe.setAttribute('height', '100%');
    iframe.classList.add('video__media');
    return iframe;
  }
  
  function removeVideo(idx) {
    videos[idx].removeEventListener('click', () => creatVideo());
    link[idx].classList.remove('hide');
    button[idx].classList.remove('hide');
    videos[idx].removeChild(iframesVideo[idx]);
    videos[idx].classList.remove('video--enabled');
    delete iframesVideo[idx];
    delete srcVideos[idx];
  }
  
  findVideos();
  
  
  const productDialogs = document.querySelectorAll('.product-dialog');
  const productDialogsOpener = document.querySelectorAll('button[data-product-dialog-open]');
  const productDialogsCloser = document.querySelectorAll('button[data-product-dialog-close]');
  let productDialogsSlider = null;
  
  const swiperProductDialog = new Swiper('.product-dialog__slider', {
    slidesPerView: 1,
    speed: 400,
    spaceBetween: 16,
    loop: true,
    navigation: {
      nextEl: '.product-dialog__btn.next',
      prevEl: '.product-dialog__btn.prev',
    },
  });
  
  let productDialogsMap = new Map();
  productDialogs?.forEach((dialog) => {
    dialogsMap.set(dialog.getAttribute('id'), dialog);
  });
  
  productDialogsCloser.forEach((closer) => {
    closer?.addEventListener('click', () => {
      for (let i = 0; i < videos.length; i++) {
        const idx = videos[i].getAttribute('data-idx');
        if (iframesVideo[idx]) {
          console.log('test2', idx, videos[i]);
          removeVideo(idx)
        }
      }
      dialogsMap.get(closer.dataset.productDialogClose)?.close()
    });
  });
  
  productDialogsOpener.forEach((opener) => {
    opener?.addEventListener('click', () => {
      dialogsMap.get(opener.dataset.productDialogOpen)?.showModal();
      swiperProductDialog.slideTo(opener.dataset.slide, 0);
    });
  });
  
  productDialogs?.forEach((dialog) => {
    dialog?.addEventListener('click', closeOnBackDropClick);
  });
  
  function closeOnBackDropClick({ currentTarget, target }) {
    const dialog = currentTarget;
    const isClickedOnBackDrop = target === dialog;
    if (isClickedOnBackDrop) {
      for (let i = 0; i < videos.length; i++) {
        const idx = videos[i].getAttribute('data-idx');
        if (iframesVideo[idx]) {
          console.log('test2', idx);
          removeVideo(idx)
        }
      }
      dialog?.close();
    }
  }
});