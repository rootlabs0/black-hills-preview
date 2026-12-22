/**
 * The gear line (GearLine.astro): a rope through the carabiners, and pieces that swing.
 * The layout places the pieces; the rope is drawn through wherever they are, one rope per
 * row. Each piece is a damped pendulum and the rope dips under it on a stiffer spring.
 * Frames run only while something moves. Under reduced motion the line hangs still.
 */
type Piece = { el: HTMLElement; swing: HTMLElement; x: number; y: number; k: number; row: number; a: number; va: number; d: number; vd: number };

// The rope, as strokes one over the other: colour, width and offset (in rope thicknesses),
// and dashes along it. A rust cord with a dark outline and weave, like the drawings.
const STRANDS: { c: string; w: number; y?: number; dash?: [number, number] }[] = [
  { c: '#b5654a', w: 1, y: 0.28 },
  { c: '#16271e', w: 1.2 },
  { c: '#b5654a', w: 0.78 },
  { c: '#16271e', w: 0.78, dash: [0.16, 1.1] },
];
const SWING = 5.4, SWING_DAMP = 1.5, DIP = 15, DIP_DAMP = 5;

export function initGearLine() {
  document.querySelectorAll<HTMLElement>('[data-gear]').forEach(hang);
}

function hang(panel: HTMLElement, n: number) {
  const back = panel.querySelector<SVGSVGElement>('[data-rope]')!;
  const front = panel.querySelector<SVGSVGElement>('[data-rope-front]')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const pieces: Piece[] = [...panel.querySelectorAll<HTMLElement>('[data-piece]')].map((el) => ({
    el, swing: el.querySelector<HTMLElement>('[data-swing]')!, x: 0, y: 0, k: 0.5, row: 0, a: 0, va: 0, d: 0, vd: 0,
  }));

  let W = 0, thick = 8, rows: Piece[][] = [];
  let ropes: { shapes: SVGPathElement[]; pieces: Piece[] }[] = [];

  const strands = (d: string) =>
    STRANDS
      .map(({ c, w, y = 0, dash }) => `<path d="${d}" stroke="${c}" stroke-width="${w * thick}"${y ? ` transform="translate(0 ${y * thick})"` : ''}${dash ? ` stroke-dasharray="${dash[0] * thick} ${dash[1] * thick}" stroke-linecap="butt"` : ''}/>`)
      .join('');
  const ropeY = (p: Piece) => p.y + p.d + thick / 2;
  function line(row: Piece[]) {
    const first = row[0], last = row[row.length - 1];
    const pts = [
      [-14, first.y - 12],
      ...row.map((p) => [p.x, ropeY(p)]),
      [W + 14, last.y - 12],
    ];
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      const t = (p2[0] - p1[0]) / 3;
      // Slope at each point from its neighbours (Catmull-Rom), however uneven the gaps.
      const m = (a: number[], b: number[]) => (b[1] - a[1]) / Math.max(1, b[0] - a[0]);
      d += `C${(p1[0] + t).toFixed(1)} ${(p1[1] + t * m(p0, p2)).toFixed(1)} ${(p2[0] - t).toFixed(1)} ${(p2[1] - t * m(p1, p3)).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d;
  }
  function measure() {
    const box = panel.getBoundingClientRect();
    W = box.width;
    for (const p of pieces) {
      // Layout positions only: offsets ignore the swing's transform.
      const li = p.el.getBoundingClientRect();
      const cs = getComputedStyle(p.swing);
      const [ox, oy] = cs.transformOrigin.split(' ').map(parseFloat);
      p.x = li.left - box.left + p.swing.offsetLeft + ox;
      p.y = li.top - box.top + p.swing.offsetTop + oy;
      p.k = p.swing.offsetWidth / Number(cs.getPropertyValue('--w'));
    }
    thick = Math.max(6, pieces[0].k * 17);
    rows = [];
    let top = -1e9;
    for (const p of pieces) {
      const y = p.el.offsetTop;
      if (Math.abs(y - top) > 40) rows.push([]);
      top = y;
      rows[rows.length - 1].push(p);
    }
    const size = `0 0 ${W} ${box.height}`;
    back.setAttribute('viewBox', size);
    front.setAttribute('viewBox', size);
    const attrs = 'fill="none" stroke-linecap="round" stroke-linejoin="round"';
    const main = rows.map((r) => `<g data-line ${attrs}>${strands(line(r))}</g>`).join('');
    back.innerHTML = main;
    // In front, the rope shows only over the left side of each carabiner: it goes in
    // from the front and comes out behind.
    const windows = pieces.map((p) => `<rect x="${p.x - 80 * p.k}" y="${p.y - 40}" width="${80 * p.k}" height="90"/>`).join('');
    front.innerHTML = `<defs><clipPath id="gear-in-${n}">${windows}</clipPath></defs><g clip-path="url(#gear-in-${n})">${main}</g>`;
    ropes = rows.map((r, i) => ({
      pieces: r,
      shapes: [back, front].flatMap((s) => [...s.querySelectorAll('[data-line]')[i].querySelectorAll('path')]),
    }));
    draw();
  }
  function draw() {
    for (const r of ropes) {
      const d = line(r.pieces);
      for (const s of r.shapes) s.setAttribute('d', d);
    }
    for (const p of pieces) p.swing.style.transform = p.a || p.d ? `translateY(${p.d.toFixed(2)}px) rotate(${p.a.toFixed(4)}rad)` : '';
  }

  let raf = 0, last = 0;
  function frame(now: number) {
    let t = Math.min(0.05, (now - last) / 1000);
    last = now;
    for (; t > 0; t -= 1 / 240) {
      const dt = Math.min(t, 1 / 240);
      for (const p of pieces) {
        p.va += (-SWING * SWING * Math.sin(p.a) - SWING_DAMP * p.va) * dt;
        p.a += p.va * dt;
        p.vd += (-DIP * DIP * p.d - DIP_DAMP * p.vd) * dt;
        p.d += p.vd * dt;
      }
    }
    const moving = pieces.some((p) => Math.abs(p.a) + Math.abs(p.va) * 0.2 > 0.002 || Math.abs(p.d) + Math.abs(p.vd) * 0.07 > 0.05);
    if (!moving) for (const p of pieces) p.a = p.va = p.d = p.vd = 0;
    draw();
    raf = moving ? requestAnimationFrame(frame) : 0;
  }
  // A push sets one piece swinging; the rope carries a little of it to its neighbours.
  function push(p: Piece, dir: number, force = 1) {
    if (still.matches) return;
    const row = rows.find((r) => r.includes(p)) ?? [];
    const i = row.indexOf(p);
    row.forEach((q, j) => {
      const share = force * [1, 0.24, 0.08][Math.min(2, Math.abs(i - j))];
      q.va = Math.max(-1.5, Math.min(1.5, q.va + dir * 1.15 * share));
      q.vd = Math.max(-120, Math.min(120, q.vd + 95 * share));
    });
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  pieces.forEach((p, i) => {
    // Pushed the way the pointer was going. (A rotation to the left moves the piece right.)
    p.el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') push(p, e.movementX < 0 ? 1 : e.movementX > 0 ? -1 : i % 2 ? 1 : -1);
    });
    p.el.addEventListener('click', () => push(p, i % 2 ? 1 : -1, 0.9));
  });
  // Nothing is measured or drawn until the section is about a screen away.
  new IntersectionObserver(
    (es, io) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      new ResizeObserver(measure).observe(panel);
    },
    { rootMargin: '900px 0px' },
  ).observe(panel);
  new IntersectionObserver(
    (es, io) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      pieces.forEach((p, i) => setTimeout(() => push(p, -1, 0.55), 100 + i * 110));
    },
    { threshold: 0.45 },
  ).observe(panel.querySelector('.gear__items')!);
}
