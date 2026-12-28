(() => {
  const menu = document.querySelector('#directory');
  const viewer = document.querySelector('#viewer');
  const image = viewer.querySelector('img');
  const bar = document.querySelector('.masthead');
  const cover = document.querySelector('.cover');
  const chapter = document.querySelector('#chapter');
  const sections = [...document.querySelectorAll('[data-chapter]')];

  // Only annotate actions whose behavior might be unclear from the artwork.
  function actionFor(control) {
    if (control.matches('.step-card')) {
      if (control.matches('[aria-pressed=true]')) return 'All steps ×';
      return 'Read step ' + control.querySelector('.step-no').textContent;
    }
    if (control.matches('.step-next')) return 'Next step →';
    if (control.matches('.step-prev')) return '← Previous step';
    if (control.matches('summary')) return control.parentElement.open ? 'Collapse −' : 'Expand +';
    if (control.matches('.enlarge')) return 'Zoom +';
    if (control.matches('.snap-card')) return 'View project ↗';
    if (control.matches('.frame-load')) return 'Load preview';
    if (control.matches('.design-slide.is-active')) return 'Open or drag ↔';
    if (control.closest('[data-design-stage]')) return 'Drag ↔';
    return '';
  }

  const finePointer = matchMedia('(hover:hover) and (pointer:fine) and (forced-colors:none)');
  const hint = document.createElement('span');
  hint.className = 'pointer-hint';
  hint.setAttribute('aria-hidden', 'true');
  hint.hidden = true;
  document.body.append(hint);
  let hovered, width, height;
  function hideHint() {
    hovered = null;
    hint.hidden = true;
  }
  document.addEventListener('pointermove', event => {
    if (!finePointer.matches || event.pointerType !== 'mouse' || event.buttons) return hideHint();
    const control = event.target.closest('button, a, summary, [data-design-stage]');
    if (control !== hovered) {
      hovered = control;
      const label = control && actionFor(control);
      hint.hidden = !label;
      if (label) {
        hint.textContent = label;
        width = hint.offsetWidth;
        height = hint.offsetHeight;
      }
    }
    if (hint.hidden) return;
    const { clientX:x, clientY:y } = event;
    const left = x + width + 30 < innerWidth ? x + 22 : x - width - 14;
    const top = y > height + 22 ? y - height - 12 : y + 24;
    hint.style.transform = `translate(${left}px,${top}px)`;
  }, {passive:true});
  for (const type of ['pointerdown','pointerleave','pointercancel','keydown','scroll']) {
    document.addEventListener(type, hideHint, {capture:type === 'scroll', passive:true});
  }
  window.addEventListener('blur', hideHint);
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');

  document.querySelector('#menu-toggle').addEventListener('click', () => menu.showModal());
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) menu.close();
  });
  bar.addEventListener('focusin', () => bar.classList.remove('away'));

  const films = document.querySelectorAll('.film video');
  films.forEach(film => film.addEventListener('play', () => {
    for (const other of films) if (other !== film) other.pause();
  }));

  // Each switch keeps the artwork, caption and destination together.
  for (const showcase of document.querySelectorAll('[data-showcase]')) {
    const buttons = [...showcase.querySelectorAll('.choices button')];
    function select(choice) {
      for (const button of buttons) {
        const selected = button === choice;
        button.setAttribute('aria-pressed', String(selected));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
      }
    }
    buttons.forEach(button => button.addEventListener('click', () => select(button)));
    select(buttons[0]);
  }

  document.querySelectorAll('[data-zoom]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.classList.remove('full');
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      viewer.showModal();
      image.parentElement.scrollTo(0, 0);
    });
  });
  image.addEventListener('click', () => image.classList.toggle('full'));
  viewer.addEventListener('click', event => {
    if (event.target === image.parentElement) viewer.close();
  });

  // Use the sticky cover's extra height as the travel for the portrait.
  const poster = cover?.querySelector('.poster');
  let previous = 0;
  let pending = false;
  function update() {
    pending = false;
    const y = Math.max(scrollY, 0);
    const end = cover ? cover.offsetHeight - poster.offsetHeight : 0;
    const beyond = !cover || y > end + poster.offsetHeight * .52;
    const active = sections.findLast(section => section.offsetTop <= y + innerHeight * .48);
    if (active && chapter.textContent !== active.dataset.chapter) chapter.textContent = active.dataset.chapter;
    document.body.classList.toggle('past-cover', beyond);
    if (Math.abs(y - previous) > 6 || y === 0) {
      bar.classList.toggle('away', y > previous && y > bar.offsetHeight && !bar.matches(':focus-within'));
      previous = y;
    }
    const turn = motion.matches && end > 0 ? Math.min(y / end, 1) : 0;
    poster?.style.setProperty('--turn', turn.toFixed(3));
  }
  function schedule() {
    if (!pending) requestAnimationFrame(update);
    pending = true;
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  addEventListener('pageshow', schedule);
  motion.addEventListener('change', schedule);
  update();

  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('enter');
        reveal.unobserve(entry.target);
      }
    }, {rootMargin:'0px 0px -10% 0px'});
    sections.slice(1).forEach(section => reveal.observe(section));
  }
})();
