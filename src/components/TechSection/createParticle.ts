import type { Particle } from "./Particle";

let id = 0;

export function createParticle(
  tech: any,
  bounds: { width: number; height: number },
  state: Particle["state"] = "floating"
): Particle {
  return {
    id: id++,

    icon: tech.icon,
    color: tech.color,
    size: tech.size,

    x: Math.random() * bounds.width,

    y:
      state === "falling"
        ? -100
        : Math.random() * bounds.height,

    vx: (Math.random() - 0.5) * 1.5,
    vy: (Math.random() - 0.5) * 1.5,

    rotation: Math.random() * 360,
    opacity: 1,
    state,

    bornAt: Date.now(),
    rain: state === "falling",
    fadeTime: 0,
  };
}