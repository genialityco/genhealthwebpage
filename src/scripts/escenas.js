/** Las líneas vivas de las escenas: hilos que llevan una voz, una bufanda al viento, unas fichas que caen. */
import { ENREDADO, LIBRE, SUELTO, cinta, curva, entre01, mezcla, suave } from './curvas.js';
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pinta = (el, d) => el?.setAttribute('d', d);

/* Lucecitas que viajan por el hilo: lo que alguien dice, llegando */
const pulsos = (svg, cuantos) => {
  const g = svg.querySelector('[data-pulsos]'), ns = 'http://www.w3.org/2000/svg';
  const l = Array.from({ length: cuantos }, () => { const a = document.createElementNS(ns, 'circle'), b = document.createElementNS(ns, 'circle'); a.setAttribute('r', 10); b.setAttribute('r', 25); a.setAttribute('class', 'pulso'); b.setAttribute('class', 'halo'); g.append(b, a); return [a, b]; });
  return (hilo, donde) => { const largo = hilo.getTotalLength(); l.forEach((par, i) => { const [u, a] = donde(i), p = hilo.getPointAtLength(largo * entre01(u)); for (const c of par) { c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); } par[0].style.opacity = a; par[1].style.opacity = a * 0.3; }); };
};
const aparece = (u) => entre01(Math.min(u, 1 - u) * 8);

const escenas = {
  lata(caja, svg) {
    const hilo = svg.querySelector('[data-hilo]'), luces = pulsos(svg, 3);
    /* alguien habla al otro lado: su voz recorre el hilo y llega */
    return (t) => { pinta(hilo, curva(SUELTO.map(([x, y], i) => [x, y + Math.sin(t * 2 + i * 0.8) * 5 * Math.sin(i / 11 * Math.PI)]))); luces(hilo, (i) => { const u = (t * 0.22 + i / 3) % 1; return [u, aparece(u)]; }); };
  },
  domino(caja) {
    if (quieto) return null;
    let desde = 0; caja.style.setProperty('--p', 0.2);
    return (t) => { desde ||= t; const c = (t - desde) % 13; caja.style.setProperty('--p', mezcla(0.2, 1, suave((c - 3.2) / 3.4) * (1 - suave((c - 11) / 1.6))).toFixed(3)); };
  },
  latas(caja, svg) {
    const hilo = svg.querySelector('[data-hilo]'), luces = pulsos(svg, 4); let desde = 0;
    return (t) => {
      desde ||= t; const c = (t - desde) % 12, e = quieto ? 1 : suave((c - 1.2) / 2.4) * (1 - suave((c - 11) / 1));
      pinta(hilo, curva(ENREDADO.map(([x, y], i) => [mezcla(x + Math.sin(t * 1.3 + i * 1.9) * 2.5, LIBRE[i][0], e), mezcla(y + Math.cos(t * 1.1 + i * 2.1) * 2.5, LIBRE[i][1] + Math.sin(t * 9 + i) * 2, e)])));
      luces(hilo, (i) => { const u = (t * 0.5 + i / 4) % 1; return [i % 2 ? 1 - u : u, aparece(u) * suave((e - 0.9) * 10)]; });
    };
  },
  bufanda(caja, svg) { const c = svg.querySelector('[data-cinta]'); return (t) => pinta(c, cinta(t)); },
};

const vivas = new Map(); let cuadro = 0;
const paso = (ahora) => { cuadro = 0; for (const f of vivas.values()) f?.(ahora / 1000); if ([...vivas.values()].some(Boolean) && !document.hidden) cuadro = requestAnimationFrame(paso); };
const seguir = () => { cuadro ||= requestAnimationFrame(paso); };
const vigia = new IntersectionObserver((es) => { for (const e of es) { const c = e.target; c.classList.toggle('viva', e.isIntersecting); if (e.isIntersecting) vivas.set(c, c.pasoVivo); else vivas.delete(c); } seguir(); }, { rootMargin: '60px' });
document.querySelectorAll('[data-escena]').forEach((caja) => {
  const f = escenas[caja.dataset.escena]?.(caja, caja.querySelector('svg'));
  if (quieto) { f?.(1); return; }
  caja.pasoVivo = f; vigia.observe(caja);
});
document.addEventListener('visibilitychange', seguir);
