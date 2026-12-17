import { useEffect, useRef } from 'react';

type NodePoint = { x: number; y: number; r: number; phase: number };

export default function NeuralField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let frame = 0;
    let width = 0;
    let height = 0;
    let raf = 0;
    const points: NodePoint[] = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 73) % 997) / 997,
      y: ((i * 137 + 31) % 991) / 991,
      r: 1.4 + (i % 4) * 0.55,
      phase: i * 0.73,
    }));
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width; height = rect.height;
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      frame += 0.008;
      ctx.clearRect(0, 0, width, height);
      const coords = points.map((p) => ({
        x: width * (0.08 + p.x * 0.84) + Math.sin(frame + p.phase) * 7,
        y: height * (0.08 + p.y * 0.84) + Math.cos(frame * 0.8 + p.phase) * 6,
        p,
      }));
      coords.forEach((a, i) => coords.slice(i + 1).forEach((b) => {
        const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
        if (d < Math.min(width, height) * 0.27) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(36, 83, 66, ${(1 - d / (Math.min(width, height) * 0.27)) * 0.22})`;
          ctx.lineWidth = 0.8; ctx.stroke();
        }
      }));
      coords.forEach(({x,y,p}, i) => {
        const pulse = (Math.sin(frame * 2 + p.phase) + 1) / 2;
        ctx.beginPath(); ctx.arc(x, y, p.r + pulse * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = i % 7 === 0 ? '#c65a35' : '#275f4c'; ctx.fill();
        if (i % 7 === 0) {
          ctx.beginPath(); ctx.arc(x, y, 5 + pulse * 5, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(198,90,53,.18)'; ctx.stroke();
        }
      });
      raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    const observer = new ResizeObserver(resize); observer.observe(canvas);
    return () => { cancelAnimationFrame(raf); observer.disconnect(); };
  }, []);
  return <canvas ref={canvasRef} className="neural-field" aria-label="Animated network of connected computational nodes" role="img" />;
}
