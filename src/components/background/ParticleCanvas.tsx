"use client";

import React, { useEffect, useRef } from "react";
import { usePortfolioTheme } from "../ui/ThemeContext";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  alpha: number;
  hue: number;
}

interface Meteor {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  alpha: number;
  active: boolean;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme, mode } = usePortfolioTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    const particleCount = Math.min(Math.floor((width * height) / 14000), 75);

    const meteors: Meteor[] = [];
    const meteorCount = mode === "dark" ? 3 : 1;

    const mouse = {
      x: -1000,
      y: -1000,
      radius: 130,
    };

    const isLight = mode === "light";
    const themeHue = theme === "emerald" ? 155 : theme === "cyan" ? 190 : theme === "sunset" ? 25 : 235;

    for (let i = 0; i < particleCount; i++) {
      const radius = Math.random() * 1.8 + (isLight ? 1.2 : 0.8);
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: radius,
        baseRadius: radius,
        alpha: isLight ? Math.random() * 0.35 + 0.2 : Math.random() * 0.5 + 0.25,
        hue: themeHue,
      });
    }

    const createMeteor = (): Meteor => ({
      x: Math.random() * width + 200,
      y: Math.random() * (height / 2),
      length: Math.random() * 80 + 50,
      speed: Math.random() * 6 + 7,
      angle: Math.PI / 4,
      alpha: isLight ? 0.6 : 1,
      active: true,
    });

    for (let i = 0; i < meteorCount; i++) {
      meteors.push(createMeteor());
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Particle Constellations
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const alphaFactor = isLight ? 0.12 : 0.16;
            const alpha = (1 - dist / 130) * alphaFactor;
            ctx.beginPath();
            ctx.strokeStyle = isLight
              ? `rgba(79, 70, 229, ${alpha})`
              : `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // 2. Draw & Update Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          p.x -= Math.cos(angle) * force * 1.3;
          p.y -= Math.sin(angle) * force * 1.3;
          p.radius = p.baseRadius * 1.5;
        } else {
          p.radius = p.baseRadius;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        
        if (isLight) {
          ctx.fillStyle = `hsla(${p.hue}, 70%, 45%, ${p.alpha})`;
          ctx.shadowBlur = 4;
          ctx.shadowColor = `hsla(${p.hue}, 70%, 45%, 0.25)`;
        } else {
          ctx.fillStyle = `hsla(${p.hue}, 85%, 65%, ${p.alpha})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = `hsla(${p.hue}, 90%, 60%, 0.4)`;
        }
        
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // 3. Draw & Update Shooting Meteor Streaks
      for (let i = 0; i < meteors.length; i++) {
        const m = meteors[i];
        if (!m.active) continue;

        const tailX = m.x - Math.cos(m.angle) * m.length;
        const tailY = m.y - Math.sin(m.angle) * m.length;

        const gradient = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        if (isLight) {
          gradient.addColorStop(0, "rgba(79, 70, 229, 0)");
          gradient.addColorStop(1, `rgba(8, 145, 178, ${m.alpha * 0.7})`);
        } else {
          gradient.addColorStop(0, "rgba(99, 102, 241, 0)");
          gradient.addColorStop(1, `rgba(6, 182, 212, ${m.alpha})`);
        }

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = isLight ? 1.2 : 1.5;
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        m.x += Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;
        m.alpha -= 0.008;

        if (m.x > width + 300 || m.y > height + 300 || m.alpha <= 0) {
          if (Math.random() < 0.015) {
            Object.assign(m, createMeteor());
          } else {
            m.active = false;
            setTimeout(() => {
              Object.assign(m, createMeteor());
            }, Math.random() * 4000 + 2000);
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme, mode]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 ${
        mode === "light" ? "opacity-45" : "opacity-60"
      }`}
      aria-hidden="true"
    />
  );
}
