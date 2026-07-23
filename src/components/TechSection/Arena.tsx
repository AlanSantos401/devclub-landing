import { useRef } from "react";
import { TechCard } from "./Techcard";
import { useParticles } from "./useParticles";

interface ArenaProps {
  spawnSignal: number;
}

export function Arena({ spawnSignal }: ArenaProps) {
  const arenaRef = useRef<HTMLDivElement>(null);

  const particles = useParticles(arenaRef, spawnSignal);

  return (
    <div
      ref={arenaRef}
      className="
        absolute
        inset-0
        overflow-hidden
        pointer-events-none
        z-10
      "
    >
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute"
          style={{
            left: particle.x,
            top: particle.y,
            transform: `
              translate(-50%,-50%)
              rotate(${particle.rotation}deg)
            `,
            opacity: particle.opacity,
          }}
        >
          <TechCard
            icon={particle.icon}
            color={particle.color}
            size={particle.size}
            opacity={particle.opacity}
            rotation={particle.rotation}
          />
        </div>
      ))}
    </div>
  );
}
