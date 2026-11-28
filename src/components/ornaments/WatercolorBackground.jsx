import { useEffect, useRef } from 'react';
import './WatercolorBackground.css';

function paintSiennaWatercolor(canvas) {
  if (!canvas || !canvas.parentElement) return;
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = Math.max(760, Math.round(rect.width || 1000));
  const h = Math.max(600, Math.round(rect.height || 660));
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let seed = 7919;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#c25740');
  bg.addColorStop(0.5, '#b44b36');
  bg.addColorStop(1, '#9d3e2c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  function subdivide(points, roughness) {
    const out = [];
    for (let i = 0; i < points.length; i++) {
      const p1 = points[i];
      const p2 = points[(i + 1) % points.length];
      out.push(p1);
      out.push({
        x: (p1.x + p2.x) * 0.5 + (rand() - 0.5) * roughness,
        y: (p1.y + p2.y) * 0.5 + (rand() - 0.5) * roughness,
      });
    }
    return out;
  }

  const blooms = [
    { inner: 'rgba(224, 114, 86, 0.36)', edge: 'rgba(134, 40, 26, 0.62)' },
    { inner: 'rgba(202, 86, 62, 0.34)', edge: 'rgba(116, 34, 22, 0.58)' },
    { inner: 'rgba(232, 146, 114, 0.26)', edge: 'rgba(154, 54, 36, 0.48)' },
    { inner: 'rgba(164, 66, 48, 0.30)', edge: 'rgba(98, 28, 18, 0.56)' },
  ];

  function paintBackrun(cx, cy, rx, ry, col) {
    let pts = [];
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      const radius = 0.78 + rand() * 0.46;
      pts.push({ x: cx + Math.cos(angle) * rx * radius, y: cy + Math.sin(angle) * ry * radius });
    }
    pts = subdivide(pts, rx * 0.25);
    pts = subdivide(pts, rx * 0.12);

    ctx.save();
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();

    const grad = ctx.createRadialGradient(cx, cy, rx * 0.14, cx, cy, Math.max(rx, ry) * 1.15);
    grad.addColorStop(0, col.inner);
    grad.addColorStop(0.75, col.inner);
    grad.addColorStop(0.95, col.edge);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = col.edge;
    ctx.lineWidth = 1.8;
    ctx.globalAlpha = 0.38;
    ctx.stroke();
    ctx.restore();
  }

  for (let i = 0; i < 16; i++) {
    paintBackrun(
      rand() * w,
      rand() * h,
      w * (0.14 + rand() * 0.2),
      h * (0.15 + rand() * 0.22),
      blooms[i % blooms.length]
    );
  }

  ctx.fillStyle = 'rgba(84, 24, 15, 0.09)';
  for (let i = 0; i < 480; i++) {
    ctx.beginPath();
    ctx.arc(rand() * w, rand() * h, 0.7 + rand() * 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

export default function WatercolorBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const draw = () => paintSiennaWatercolor(canvasRef.current);
    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="wc-canvas" aria-hidden="true" />

      {/* Reserved ivory star-clematis blossoms & gold-outlined sage-olive palmate leaves */}
      <svg
        className="wc-botanical-overlay"
        viewBox="0 0 1000 660"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g fill="none" stroke="#c8ad6c" strokeWidth="2" strokeLinecap="round" opacity="0.72">
          <path d="M880,660 C855,520 825,380 790,220" />
          <path d="M960,660 C950,560 970,450 985,340" />
          <path d="M135,660 C165,550 205,460 250,360" />
          <path d="M80,290 C130,220 185,155 245,95" />
        </g>

        <g fill="#586857" stroke="#c5a965" strokeWidth="1.4" opacity="0.62">
          <path d="M190,145 C165,112 130,98 112,102 C128,122 150,136 178,148 C142,148 112,162 100,174 C126,174 156,166 184,156 C166,184 156,214 160,232 C176,210 188,184 196,158 C214,180 242,196 262,198 C248,176 226,158 202,148 C228,136 254,116 264,98 C240,108 214,124 196,142 Z" />
          <path d="M815,495 C790,462 752,448 732,452 C748,472 772,486 802,498 C764,498 734,514 720,528 C748,528 780,518 808,508 C790,538 780,570 784,590 C802,566 814,538 822,510 C842,534 872,550 894,552 C878,528 854,510 828,500 C856,486 884,466 894,446 C868,458 840,474 822,492 Z" />
        </g>

        <g fill="#faf6ee" opacity="0.62">
          <path d="M808,155 C824,118 856,96 876,102 C860,124 840,144 816,160 Z" />
          <path d="M808,155 C846,150 884,162 900,180 C874,182 844,174 814,164 Z" />
          <path d="M808,155 C798,116 808,78 824,62 C828,88 824,122 814,152 Z" />
          <path d="M808,155 C770,138 740,114 732,96 C756,110 784,130 806,150 Z" />
          <path d="M808,155 C772,174 746,204 744,224 C768,208 790,186 810,162 Z" />
          <path d="M808,155 C826,188 846,220 842,240 C826,218 814,190 808,164 Z" />

          <path d="M210,520 C224,492 250,476 266,482 C254,498 238,514 218,526 Z" />
          <path d="M210,520 C240,518 268,530 280,544 C260,546 236,538 214,528 Z" />
          <path d="M210,520 C202,490 210,460 222,448 C226,468 222,494 214,518 Z" />
          <path d="M210,520 C180,506 158,488 152,474 C170,484 192,500 208,516 Z" />
          <path d="M210,520 C182,536 162,560 160,576 C178,562 196,544 212,526 Z" />
        </g>
      </svg>

      {/* Cold-press paper grain texture */}
      <svg className="wc-grain-overlay" preserveAspectRatio="none" aria-hidden="true">
        <rect width="100%" height="100%" filter="url(#arches-grain)" />
      </svg>
    </>
  );
}
