export interface Particle {
  id: number;

  icon: IconType;

  color: string;

  size: number;

  x: number;

  y: number;

  vx: number;

  vy: number;

  rotation: number;

  opacity: number;

  state: "floating" | "falling" | "fading";

 bornAt?: number;
rain?: boolean;
fadeTime?: number;
}
