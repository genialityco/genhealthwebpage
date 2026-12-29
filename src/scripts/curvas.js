/** Líneas a mano: funciones puras que sirven igual al construir la página y en el navegador. */
export const crearAzar = (s) => () => {
  s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const n = (v) => Math.round(v * 10) / 10;
/** Una curva suave que pasa por todos los puntos */
export const curva = (p) => {
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], e = p[i + 2] ?? c;
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`;
  }
  return d;
};
/** Una maraña: siempre la misma para la misma semilla */
export const marana = (cx, cy, rx, ry, total, semilla) => {
  const azar = crearAzar(semilla), g = azar() * 6; let a = g;
  return Array.from({ length: total }, (_, i) => {
    a += 0.95 + azar() * 0.6; const r = 0.4 + azar() * 0.36, v = g + i * 0.43;
    return [cx + rx * (Math.cos(v) * 0.36 + Math.cos(a) * r), cy + ry * (Math.sin(v * 1.31) * 0.34 + Math.sin(a) * r)];
  });
};
export const mezcla = (a, b, t) => a + (b - a) * t;
export const entre01 = (v) => Math.min(1, Math.max(0, v));
export const suave = (t) => { t = entre01(t); return t * t * (3 - 2 * t); };

/* Los hilos en reposo de cada escena */
export const SUELTO = [[166, 990], [270, 1025], [345, 1000], [382, 945], [330, 915], [300, 955], [350, 1000], [440, 995], [540, 880], [590, 640], [660, 380], [828, 208]];
const nudo = marana(445, 118, 96, 58, 26, 4);
export const ENREDADO = [[268, 124], [320, 132], ...nudo, [560, 122], [700, 116], [860, 114], [1050, 112], [1242, 112]];
export const LIBRE = ENREDADO.map((_, i, l) => { const u = i / (l.length - 1); return [mezcla(268, 1242, u), mezcla(124, 112, u) + Math.sin(u * Math.PI) * 30]; });
/** La bufanda: una cinta que se ondea desde el cuello */
export const cinta = (t) => {
  const arriba = [], abajo = [];
  for (let i = 0; i < 10; i++) {
    const u = i / 9, x = 398 + u * 300, y = 288 + Math.sin(u * 5.2 - t * 2.6) * 34 * u ** 0.8 - u * 24, g = 20 + u * 9;
    arriba.push([x, y - g]); abajo.unshift([x - Math.cos(u * 5.2 - t * 2.6) * 6 * u, y + g]);
  }
  return `${curva(arriba)}L${n(abajo[0][0])} ${n(abajo[0][1])}${curva(abajo).replace(/^M[^C]*/, '')}Z`;
};
