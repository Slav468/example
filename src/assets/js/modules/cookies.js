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
