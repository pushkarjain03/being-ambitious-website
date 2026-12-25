const navigation = document.querySelector('.ba-nav');
if (navigation) {
  const menu = navigation.querySelector('nav');
  const toggle = navigation.querySelector('button');
  const groups = [...menu.querySelectorAll('details')];
  function closeMenu() {
    groups.forEach(group => group.open = false);
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open) groups.forEach(group => group.open = false);
  });
  groups.forEach(group => group.addEventListener('toggle', () => {
    if (group.open) groups.filter(item => item !== group).forEach(item => item.open = false);
  }));
  document.addEventListener('click', event => { if (!navigation.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const focus = menu.classList.contains('open') ? toggle : menu.querySelector('details[open] summary');
      closeMenu();
      focus?.focus();
    }
  });
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.animate([{ transform:'translateY(12px)', opacity:0.65 }, { transform:'translateY(0)', opacity:1 }], { duration:450, easing:'ease-out' });
    reveal.unobserve(entry.target);
  }));
  // Chapter heading reveals are handled by text-reveal.js.
}
document.querySelectorAll('.work-view').forEach(view => {
  view.addEventListener('click', event => {
    const button = event.target.closest('button[data-src]');
    if (!button) return;
    const image = view.querySelector('img');
    image.src = button.dataset.src;
    image.alt = button.getAttribute('aria-label').replace('View ', '');
    view.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});
