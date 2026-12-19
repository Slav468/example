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
