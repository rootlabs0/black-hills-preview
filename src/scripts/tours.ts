/**
 * Tour filter tabs. The reflow animation comes from the browser's View
 * Transitions API (no animation code here); browsers without it, and visitors
 * who prefer reduced motion, get an instant change.
 */
export function initTours() {
  document.querySelectorAll<HTMLElement>('[data-tours]').forEach(initSection);
  loadPhotosWhenNear();
}

/**
 * Card photos start loading about half a screen before they scroll into view. 400 px, not
 * more: on a phone the first card's photo sits about 1,390 px down, and a wider margin
 * pulls it into the first load next to the hero video.
 */
function loadPhotosWhenNear() {
  const imgs = document.querySelectorAll<HTMLImageElement>('img[data-photo]');
  const load = (img: HTMLImageElement) => {
    img.srcset = img.dataset.srcset!;
    img.src = img.dataset.src!;
    img.removeAttribute('data-photo');
  };
  if (!('IntersectionObserver' in window)) return imgs.forEach(load);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        load(e.target as HTMLImageElement);
      }
    },
    { rootMargin: '400px' },
  );
  imgs.forEach((img) => io.observe(img));
}

function initSection(section: HTMLElement) {
  const tabs = [...section.querySelectorAll<HTMLButtonElement>('.tab')];
  const items = [...section.querySelectorAll<HTMLElement>('.tour')];
  const status = section.querySelector<HTMLElement>('[data-status]')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const apply = (type: string) => {
    let n = 0;
    for (const li of items) {
      const show = type === 'all' || li.dataset.type === type;
      li.hidden = !show;
      if (show) n++;
    }
    for (const t of tabs) t.setAttribute('aria-pressed', String(t.dataset.type === type));
    const noun = n === 1 ? 'tour' : 'tours';
    status.textContent = type === 'all' ? `Showing all ${n} ${noun}` : `Showing ${n} ${type.toLowerCase()} ${noun}`;
  };

  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      const type = tab.dataset.type!;
      if (tab.getAttribute('aria-pressed') === 'true') return;
      if (!document.startViewTransition || reduced.matches) return apply(type);
      document.startViewTransition(() => apply(type));
    });
  }
}
