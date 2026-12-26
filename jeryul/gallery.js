(() => {
  const gallery = document.querySelector('.navy-product-gallery');
  const preview = gallery.querySelector('.navy-preview');
  const image = preview.querySelector('img');
  const caption = gallery.querySelector('.navy-thumb-caption');
  const choices = Array.from(gallery.querySelectorAll('[data-cover]'));
  function select(choice) {
    const label = choice.getAttribute('aria-label');
    const active = gallery.querySelector('[aria-current="true"]');
    if (choice === active) return;
    active.removeAttribute('aria-current');
    choice.setAttribute('aria-current','true');
    preview.href = choice.href;
    preview.setAttribute('aria-label',label + ' 원본 보기');
    image.alt = label;
    image.src = choice.href;
    const index = document.createElement('span');
    index.textContent = (choices.indexOf(choice) + 1) + ' / ' + choices.length;
    caption.replaceChildren(label,index);
  }
  choices.forEach((choice,index) => {
    choice.addEventListener('click',event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      select(choice);
    });
    choice.addEventListener('keydown',event => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const next = choices[(index + choices.length + (event.key === 'ArrowRight' ? 1 : -1)) % choices.length];
      select(next);
      next.focus({preventScroll:true});
      next.scrollIntoView({block:'nearest',inline:'nearest'});
    });
  });
})();
