import React from "react";

interface TechCardProps {
  icon: React.ElementType;
  color: string;
  size: number;
  opacity?: number;
  rotation?: number;
}

export function TechCard({ icon: Icon, color, size, opacity = 1, rotation = 0 }: TechCardProps) {
  return (
    <div
      style={{
        opacity,
        transform: `rotate(${rotation}deg)`,
        transition: "opacity 0.2s ease",
      }}
      className="
        flex
        items-center
        justify-center
        w-20
        h-20
        rounded-2xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        shadow-[0_0_25px_rgba(34,197,94,.15)]
        dark:shadow-[0_0_25px_rgba(90,14,168,.35)]
        select-none
        pointer-events-none
      "
    >
      <Icon size={size} color={color} />
    </div>
  );
}
