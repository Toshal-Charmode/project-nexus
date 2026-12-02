import React, { useEffect, useRef } from 'react';

/**
 * Real-time high-DPI interactive Canvas 2D cybernetic hardware visualizer.
 * Renders crisp architectural 3D projections, kinetic telemetry, or optical matrices
 * at 60fps with zero external image network failures.
 */
export default function TechVisualizer({ type, isHovered }) {
  const canvasRef = useRef(null);
  const hoveredRef = useRef(isHovered);

  useEffect(() => {
    hoveredRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let t = Math.random() * 10;

    const drawNeuralCore = (cx, cy, radius, speedMult) => {
      // Concentric glowing rings
      for (let r = 1; r <= 4; r++) {
        ctx.beginPath();
        ctx.arc(cx, cy, radius * (0.35 + r * 0.18), 0, Math.PI * 2);
        ctx.strokeStyle =
          r % 2 === 0 ? 'rgba(0, 229, 255, 0.22)' : 'rgba(148, 163, 184, 0.14)';
        ctx.lineWidth = r === 4 ? 1.5 : 1;
        ctx.setLineDash(r === 3 ? [6, 8] : []);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // 3D projected synaptic nodes on a rotating sphere
      const nodes = [];
      const count = 24;
      for (let i = 0; i < count; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i + t * 0.55 * speedMult;
        const x3d = Math.sin(phi) * Math.cos(theta);
        const y3d = Math.cos(phi);
        const z3d = Math.sin(phi) * Math.sin(theta);

        const rotY = y3d * Math.cos(0.35) - z3d * Math.sin(0.35);
        const rotZ = y3d * Math.sin(0.35) + z3d * Math.cos(0.35);
        const scale = 1 / (2.4 - rotZ);
        nodes.push({
          x: cx + x3d * radius * 1.15 * scale,
          y: cy + rotY * radius * 1.15 * scale,
          z: rotZ,
          scale,
        });
      }

      // Draw synaptic edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius * 0.72) {
            const alpha = (1 - dist / (radius * 0.72)) * 0.45;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((n) => {
        const glow = n.z > 0 ? 0.95 : 0.35;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2.2 * n.scale * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = n.z > 0.2 ? `rgba(0, 229, 255, ${glow})` : `rgba(203, 213, 225, ${glow})`;
        ctx.fill();
      });

      // Inner core flare
      const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, radius * 0.55);
      grad.addColorStop(0, 'rgba(0, 229, 255, 0.32)');
      grad.addColorStop(1, 'rgba(0, 229, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.55, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawKineticChassis = (cx, cy, radius, speedMult) => {
      // Articulated cybernetic spine / actuator truss
      const segments = 9;
      const totalH = radius * 1.75;
      const startY = cy - totalH / 2;

      // Vertical stabilizer rails
      [-1, 1].forEach((side) => {
        ctx.beginPath();
        for (let i = 0; i <= 30; i++) {
          const frac = i / 30;
          const y = startY + frac * totalH;
          const wave = Math.sin(frac * Math.PI * 2 + t * 1.6 * speedMult) * 7;
          const x = cx + side * (26 + Math.sin(frac * Math.PI) * 26) + wave * 0.35;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // Vertebrae titanium plates & cyan hydraulic nodes
      for (let i = 0; i < segments; i++) {
        const frac = i / (segments - 1);
        const y = startY + frac * totalH;
        const sway = Math.sin(t * 1.4 * speedMult + i * 0.45) * 8;
        const plateW = 48 + Math.sin(frac * Math.PI) * 56;

        // Titanium plate
        ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(cx - plateW / 2 + sway, y - 6, plateW, 12, 3);
        ctx.fill();
        ctx.stroke();

        // Cyan actuator seam
        const active = Math.floor((t * 3) % segments) === i;
        ctx.fillStyle = active ? '#00E5FF' : 'rgba(0, 229, 255, 0.45)';
        ctx.beginPath();
        ctx.arc(cx + sway, y, active ? 3.5 : 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Force-vector radial arcs
      for (let a = 0; a < 2; a++) {
        const startA = t * 0.8 * (a === 0 ? 1 : -1);
        ctx.beginPath();
        ctx.arc(cx, cy, radius * (0.78 + a * 0.16), startA, startA + Math.PI * 0.65);
        ctx.strokeStyle = a === 0 ? 'rgba(0, 229, 255, 0.5)' : 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    };

    const drawSensoryOptics = (cx, cy, radius, speedMult) => {
      // Multi-spectral cybernetic retina & sweeping LiDAR
      const sweepAngle = t * 1.35 * speedMult;

      // Sweeping sector gradient
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweepAngle);
      const grad = ctx.createRadialGradient(0, 0, 8, 0, 0, radius * 1.05);
      grad.addColorStop(0, 'rgba(0, 229, 255, 0.35)');
      grad.addColorStop(1, 'rgba(0, 229, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius * 1.05, -0.35, 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Precision iris blades & rings
      [0.32, 0.56, 0.82, 1.02].forEach((mult, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, radius * mult, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx % 2 === 0 ? 'rgba(0, 229, 255, 0.38)' : 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = idx === 2 ? 1.5 : 1;
        if (idx === 1) ctx.setLineDash([4, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Rotating tick reticle
      const ticks = 36;
      for (let i = 0; i < ticks; i++) {
        const ang = (i / ticks) * Math.PI * 2 + t * 0.15;
        const inner = radius * (i % 3 === 0 ? 0.86 : 0.92);
        const outer = radius * 0.98;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
        ctx.lineTo(cx + Math.cos(ang) * outer, cy + Math.sin(ang) * outer);
        ctx.strokeStyle = i % 3 === 0 ? 'rgba(0, 229, 255, 0.7)' : 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = i % 3 === 0 ? 1.5 : 0.8;
        ctx.stroke();
      }

      // Central optical pupil
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.15, 0, Math.PI * 2);
      ctx.fillStyle = '#00E5FF';
      ctx.fill();
    };

    const render = () => {
      const speedMult = hoveredRef.current ? 1.75 : 1;
      t += 0.016;

      if (width <= 0 || height <= 0) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle background grid lines inside frame
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      const step = 32;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.38;

      if (type === 'neural-core') {
        drawNeuralCore(cx, cy, radius, speedMult);
      } else if (type === 'kinetic-chassis') {
        drawKineticChassis(cx, cy, radius, speedMult);
      } else {
        drawSensoryOptics(cx, cy, radius, speedMult);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [type]);

  return <canvas ref={canvasRef} className="h-full w-full block" />;
}
