import { useEffect, useRef, useState } from "react";
import { createParticle } from "./createParticle";
import type { Particle } from "./Particle";
import { extraTechs, fixedTechs } from "./Technologies";

import type { RefObject } from "react";

export function useParticles(arenaRef: RefObject<HTMLDivElement>, spawnSignal: number) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const fadeQueue = useRef(0);

  const mouse = useRef({
    x: -1000,
    y: -1000,
  });

  const [bounds, setBounds] = useState({
    width: 0,
    height: 0,
  });
  // ==========================
  // RESIZE DA TELA
  // ==========================

  useEffect(() => {
    function updateBounds() {
      if (!arenaRef.current) return;

      const rect = arenaRef.current.getBoundingClientRect();

      setBounds({
        width: rect.width,
        height: rect.height,
      });
    }

    updateBounds();

    window.addEventListener("resize", updateBounds);

    return () => {
      window.removeEventListener("resize", updateBounds);
    };
  }, [arenaRef]);

  // ==========================
  // POSIÇÃO DO MOUSE
  // ==========================

 useEffect(() => {
  function handleMouseMove(e: MouseEvent) {
    if (!arenaRef.current) return;

    const rect = arenaRef.current.getBoundingClientRect();

    mouse.current.x = e.clientX - rect.left;
    mouse.current.y = e.clientY - rect.top;
  }

  window.addEventListener("mousemove", handleMouseMove);

  return () => {
    window.removeEventListener("mousemove", handleMouseMove);
  };
}, [arenaRef]);
  // ==========================
  // PARTÍCULAS INICIAIS
  // ==========================

  useEffect(() => {
    if (bounds.width === 0 || bounds.height === 0) return;

    const initial = fixedTechs.map((tech) => createParticle(tech, bounds, "floating"));

    setParticles(initial);
  }, [bounds]);

  // ==========================
  // CHUVA DE TECNOLOGIAS
  // ==========================

  useEffect(() => {
    if (spawnSignal === 0) return;
    if (bounds.width === 0 || bounds.height === 0) return;

    let created = 0;

    const interval = setInterval(() => {
      setParticles((old) => {
        const tech = extraTechs[created];

        const particle = createParticle(tech, bounds, "falling");

        particle.rain = true;
        particle.bornAt = Date.now();
        particle.fadeTime = Date.now() + 5000 + fadeQueue.current * 5000;

        fadeQueue.current++;

        return [...old, particle].slice(-60);
      });

      created++;

      if (created >= 10) {
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [spawnSignal, bounds]);

  // ==========================
  // MOTOR DAS PARTICULAS
  // ==========================

  useEffect(() => {
    let frame: number;

    function animate() {
      setParticles((old) => {
        const CARD_WIDTH = 70;
        const CARD_HEIGHT = 70;

        const LEFT = CARD_WIDTH / 2;
        const RIGHT = bounds.width - CARD_WIDTH / 2;

        const TOP = CARD_HEIGHT / 2;
        const BOTTOM = bounds.height - CARD_HEIGHT / 2;

        const updated = old.map((p) => {
          let { x, y, vx, vy, state } = p;

          // ==================
          // CAINDO
          // ==================

          if (state === "falling") {
            vy += 0.12;

            x += vx;

            y += vy;

            if (y >= BOTTOM) {
              y = BOTTOM;

              // quique

              vy *= -0.45;

              vx *= 0.7;

              if (Math.abs(vy) < 0.8) {
                state = "floating";

                vx = (Math.random() - 0.5) * 1.2;

                vy = (Math.random() - 0.5) * 1.2;
              }
            }
          }

          // ==================
          // FLUTUANDO
          // ==================
          else {
            x += vx;

            y += vy;

            // ------------------
            // INTERAÇÃO MOUSE
            // ------------------

            const dx = x - mouse.current.x;

            const dy = y - mouse.current.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            const radius = 140;

            if (distance < radius && distance > 0) {
              const force = (radius - distance) / radius;

              vx += (dx / distance) * force * 0.35;

              vy += (dy / distance) * force * 0.35;
            }

            // velocidade máxima

            const maxSpeed = 1.8;

            vx = Math.max(-maxSpeed, Math.min(maxSpeed, vx));

            vy = Math.max(-maxSpeed, Math.min(maxSpeed, vy));

            // ------------------
            // PAREDES
            // ------------------

            if (x <= LEFT) {
              x = LEFT;

              vx *= -1;
            }

            if (x >= RIGHT) {
              x = RIGHT;

              vx *= -1;
            }

            if (y <= TOP) {
              y = TOP;

              vy *= -1;
            }

            if (y >= BOTTOM) {
              y = BOTTOM;

              vy *= -1;
            }
          }

          let opacity = p.opacity;

          // somente os que vieram da chuva

          if (p.rain && Date.now() > (p.fadeTime ?? Infinity)) {
            opacity -= 0.004;
          }

          return {
            ...p,

            x,

            y,

            vx,

            vy,

            state,

            opacity,

            rotation: p.rotation + 0.25,
          };
        });
        // ==================
        // COLISÃO ENTRE CARDS
        // ==================

        for (let i = 0; i < updated.length; i++) {
          for (let j = i + 1; j < updated.length; j++) {
            const a = updated[i];

            const b = updated[j];

            const dx = b.x - a.x;

            const dy = b.y - a.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            const minDistance = 75;

            if (distance < minDistance && distance > 0) {
              const angle = Math.atan2(dy, dx);

              const push = 0.15;

              const pushX = Math.cos(angle) * push;

              const pushY = Math.sin(angle) * push;

              a.vx -= pushX;

              a.vy -= pushY;

              b.vx += pushX;

              b.vy += pushY;
            }
          }
        }

        return updated.filter((p) => p.opacity > 0);
      });

      frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [bounds]);

  return particles;
}
