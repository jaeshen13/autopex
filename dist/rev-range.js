(() => {
  const filters = document.querySelector('.rp-filters');
  const groups = [...document.querySelectorAll('.rp-set')];
  const buttons = [...filters.querySelectorAll('button')];
  function show(index) {
    groups.forEach((group,i) => group.hidden = index !== groups.length && i !== index);
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)));
  }
  buttons.forEach((button,i) => button.addEventListener('click', () => {
    show(i);
    history.replaceState(null, '', '#rp-' + i);
  }));
  const saved = /^#rp-([0-4])$/.exec(location.hash);
  show(saved ? Number(saved[1]) : 0);
  filters.hidden = false;
  if (saved) document.querySelector('.rp').scrollIntoView();
})();
