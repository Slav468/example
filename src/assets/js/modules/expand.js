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
