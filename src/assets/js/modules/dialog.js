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
