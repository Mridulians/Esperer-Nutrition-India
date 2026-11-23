import { useEffect, useRef } from 'react';

// A decorative, rotating depth field. No fabricated clinical data is displayed.
export default function ParticleField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    let width = 0, height = 0, frame = 0, running = false;
    let pointerX = 0, pointerY = 0, turn = 0;
    const points = Array.from({ length: 90 }, (_, i) => {
      const angle = i * 2.399963;
      const y = 1 - (i / 89) * 2;
      const radius = Math.sqrt(1 - y * y);
      return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
    });
    const resize = () => {
      ({ width, height } = canvas.getBoundingClientRect());
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const move = event => {
      pointerX = (event.clientX / window.innerWidth - .5) * .25;
      pointerY = (event.clientY / window.innerHeight - .5) * .12;
    };
    const draw = () => {
      if (!running) return;
      turn += .0016;
      context.clearRect(0, 0, width, height);
      const size = Math.min(width * .31, height * .49);
      const angle = turn + pointerX;
      const projected = points.map(point => {
        const x = point.x * Math.cos(angle) - point.z * Math.sin(angle);
        const z = point.x * Math.sin(angle) + point.z * Math.cos(angle);
        const perspective = 2.8 / (2.8 - z * .5);
        return { x: width * .71 + x * size * perspective, y: height * .5 + (point.y + pointerY) * size * perspective, z };
      });
      projected.forEach((point, i) => {
        context.fillStyle = `rgba(100,205,209,${.12 + (point.z + 1) * .22})`;
        context.beginPath();
        context.arc(point.x, point.y, 1 + (point.z + 1) * .8, 0, Math.PI * 2);
        context.fill();
        for (let j = i + 1; j < projected.length; j++) {
          const next = projected[j];
          const distance = Math.hypot(point.x - next.x, point.y - next.y);
          if (distance < size * .23 && Math.abs(point.z - next.z) < .45) {
            context.strokeStyle = `rgba(100,205,209,${(1 - distance / (size * .23)) * .12})`;
            context.lineWidth = .7;
            context.beginPath(); context.moveTo(point.x, point.y); context.lineTo(next.x, next.y); context.stroke();
          }
        }
      });
      frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (running) frame = requestAnimationFrame(draw);
    });
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas); observer.observe(canvas);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      running = false; cancelAnimationFrame(frame);
      observer.disconnect(); sizeObserver.disconnect();
      window.removeEventListener('pointermove', move);
    };
  }, []);
  return <canvas ref={canvasRef} className="h7-particles" aria-hidden="true" />;
}
