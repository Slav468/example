function debounce(callback, delay) {
  let timer;
  return function perform(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => callback.apply(this, args), delay);
  };
}
