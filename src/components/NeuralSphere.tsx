import { useEffect, useRef } from 'react';

export function NeuralSphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = 0;
    let h = 0;
    const mouse = { x: 0, y: 0, active: false };
    let rotX = 0.25;
    let rotY = 0;

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const nodes = Array.from({ length: 68 }, (_, i) => {
      const y = 1 - (i / 67) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = goldenAngle * i;
      return {
        x: Math.cos(t) * r,
        y,
        z: Math.sin(t) * r,
        color: i % 3 === 0 ? '#A855F7' : i % 3 === 1 ? '#6366F1' : '#22D3EE',
        pulse: Math.random() * Math.PI * 2,
      };
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouse.active = true;
    };
    const onLeave = () => { mouse.active = false; };

    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.34;

      const grad = ctx.createRadialGradient(cx, cy, R * 0.08, cx, cy, R * 1.35);
      grad.addColorStop(0, 'rgba(99, 102, 241, 0.32)');
      grad.addColorStop(0.45, 'rgba(168, 85, 247, 0.14)');
      grad.addColorStop(0.8, 'rgba(34, 211, 238, 0.03)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2);
      ctx.fill();

      rotY += mouse.active ? mouse.x * 0.014 : 0.004;
      rotX += mouse.active ? mouse.y * 0.01 : 0.0012;
      const cY = Math.cos(rotY), sY = Math.sin(rotY);
      const cX = Math.cos(rotX), sX = Math.sin(rotX);

      const proj = nodes.map((n) => {
        const x1 = n.x * cY - n.z * sY;
        const z1 = n.z * cY + n.x * sY;
        const y2 = n.y * cX - z1 * sX;
        const z2 = z1 * cX + n.y * sX;
        const scale = 2.6 / (2.6 - z2);
        return { x: cx + x1 * R * scale, y: cy + y2 * R * scale, z: z2, scale, color: n.color, pulse: n.pulse };
      });

      for (let i = 0; i < proj.length; i++) {
        for (let j = i + 1; j < proj.length; j++) {
          const a = proj[i], b = proj[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < R * 0.62) {
            const alpha = (1 - d / (R * 0.62)) * 0.34 * Math.max(0, ((a.z + b.z) * 0.5 + 1.1) / 2.2);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      proj.sort((a, b) => a.z - b.z);
      const t = time * 0.0025;
      proj.forEach((p) => {
        ctx.globalAlpha = Math.max(0.2, (p.z + 1.15) / 2.15);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.z > 0.25 ? 12 : 4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, (2 + Math.sin(t + p.pulse) * 0.65) * p.scale, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full relative z-10 cursor-crosshair" aria-label="Interactive AI neural network sphere" />;
}
