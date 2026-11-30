import { useEffect, useRef } from 'react';

// A decorative, drifting network spanning the full hero. No clinical data is displayed.
export default function ParticleField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    let width = 0, height = 0, frame = 0, running = false;
    let pointerX = 0, pointerY = 0, turn = 0, lastTime = 0;
    let points = [];
    const resize = () => {
      ({ width, height } = canvas.getBoundingClientRect());
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Jittered cells keep coverage even on both sides at every screen size.
      const columns = Math.max(3, Math.min(20, Math.ceil(width / 115)));
      const rows = Math.max(3, Math.min(12, Math.ceil(height / 115)));
      points = Array.from({ length: columns * rows }, (_, i) => ({
        x: (i % columns + .5 + Math.sin(i * 2.399963) * .28) / columns,
        y: (Math.floor(i / columns) + .5 + Math.cos(i * 1.618034) * .28) / rows,
        phase: i * 2.399963,
      }));
    };
    const move = event => {
      pointerX = (event.clientX / window.innerWidth - .5) * .25;
      pointerY = (event.clientY / window.innerHeight - .5) * .12;
    };
    const draw = time => {
      if (!running) return;
      // Autonomous motion: one gentle cycle in about 14 seconds, independent of the pointer.
      turn += Math.min(time - (lastTime || time), 50) * .00045;
      lastTime = time;
      context.clearRect(0, 0, width, height);
      const connectionDistance = Math.min(155, Math.max(105, width * .11));
      const projected = points.map(point => ({
        x: point.x * width + Math.sin(turn + point.phase) * 42 + pointerX * 35,
        y: point.y * height + Math.cos(turn * .8 + point.phase) * 32 + pointerY * 35,
        z: Math.sin(turn * .6 + point.phase),
      }));
      projected.forEach((point, i) => {
        context.fillStyle = `rgba(100,205,209,${.12 + (point.z + 1) * .22})`;
        context.beginPath();
        context.arc(point.x, point.y, 1 + (point.z + 1) * .8, 0, Math.PI * 2);
        context.fill();
        for (let j = i + 1; j < projected.length; j++) {
          const next = projected[j];
          const distance = Math.hypot(point.x - next.x, point.y - next.y);
          if (distance < connectionDistance && Math.abs(point.z - next.z) < .8) {
            context.strokeStyle = `rgba(100,205,209,${(1 - distance / connectionDistance) * .12})`;
            context.lineWidth = .7;
            context.beginPath(); context.moveTo(point.x, point.y); context.lineTo(next.x, next.y); context.stroke();
          }
        }
      });
      frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      lastTime = 0;
      cancelAnimationFrame(frame);
      if (running) frame = requestAnimationFrame(draw);
    });
    const sizeObserver = new ResizeObserver(resize);
    resize();
    sizeObserver.observe(canvas); observer.observe(canvas);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      running = false; cancelAnimationFrame(frame);
      observer.disconnect(); sizeObserver.disconnect();
      window.removeEventListener('pointermove', move);
    };
  }, []);
  return <canvas ref={canvasRef} className="en-particles" aria-hidden="true" />;
}
