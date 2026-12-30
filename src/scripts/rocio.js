/**
 * Aerosol: una luz pintada con miles de gotas, distinta en cada visita.
 *   rocio(canvas)  lee `data-color`, `data-densidad` y `data-goteo` del propio canvas.
 * Se pinta una sola vez, cuando está por verse, y no vuelve a gastar nada.
 */
const normal = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());

export function rocio(lienzo) {
  let ancho = 0;
  const pintar = () => {
    const W = lienzo.clientWidth, H = lienzo.clientHeight;
    if (!W || !H || Math.abs(W - ancho) < 2) return;
    ancho = W;
    const dpr = Math.min(devicePixelRatio || 1, 2), c = lienzo.getContext('2d'), rx = W / 2, ry = H / 2;
    lienzo.width = W * dpr; lienzo.height = H * dpr; c.scale(dpr, dpr);
    c.fillStyle = lienzo.dataset.color || '#fa9209';
    const n = Math.min(9000, rx * ry * 0.06) * Number(lienzo.dataset.densidad || 1);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.2832, r = Math.abs(normal()) * 0.4;
      if (r > 1) continue;
      const t = Math.random() < 0.02 ? 1.6 + Math.random() * 2.4 : 0.35 + Math.random() * 1.05;
      c.globalAlpha = 0.35 + Math.random() * 0.65;
      c.beginPath(); c.arc(rx + Math.cos(a) * r * rx, ry + Math.sin(a) * r * ry, t, 0, 6.2832); c.fill();
    }
    c.lineCap = 'round';
    for (let i = 0; i < Number(lienzo.dataset.goteo || 0); i++) {
      const x = rx + (Math.random() - 0.5) * rx * 0.9, y = ry * (1.25 + Math.random() * 0.2), l = ry * (0.12 + Math.random() * 0.4);
      c.globalAlpha = 0.85; c.strokeStyle = c.fillStyle; c.lineWidth = 1.6 + Math.random() * 2.2;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + l); c.stroke();
      c.beginPath(); c.arc(x, y + l, c.lineWidth * 0.95, 0, 6.2832); c.fill();
    }
  };
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); pintar(); new ResizeObserver(pintar).observe(lienzo); } }, { rootMargin: '400px' }).observe(lienzo);
}
