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
