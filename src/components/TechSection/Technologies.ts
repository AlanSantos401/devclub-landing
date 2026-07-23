import { Bot } from "lucide-react";
import {
  FaAws,
  FaDocker,
  FaGitAlt,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";

import {
  SiFigma,
  SiGraphql,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiHtml5,
  SiN8N,
  SiInsomnia,
  SiBeekeeperstudio,
  SiCss,
  SiPowers,
} from "react-icons/si";


export const allTechs = [

  // =========================
  // TECNOLOGIAS FIXAS (10)
  // =========================

  {
    id: 1,
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
    size: 45,
    angle: 0,
    radius: 230,
    speed: 8,
  },

  {
    id: 2,
    name: "Node.js",
    icon: FaNodeJs,
    color: "#68A063",
    size: 45,
    angle: 30,
    radius: 160,
    speed: 10,
  },

  {
    id: 3,
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#FFFFFF",
    size: 45,
    angle: 65,
    radius: 250,
    speed: 9,
  },

  {
    id: 4,
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#336791",
    size: 45,
    angle: 225,
    radius: 170,
    speed: 10,
  },

  {
    id: 5,
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
    size: 45,
    angle: 255,
    radius: 250,
    speed: 8,
  },

  {
    id: 6,
    name: "HTML",
    icon: SiHtml5,
    color: "#E34F26",
    size: 45,
    angle: 285,
    radius: 180,
    speed: 11,
  },

  {
    id: 7,
    name: "CSS",
    icon: SiCss,
    color: "#1572B6",
    size: 45,
    angle: 320,
    radius: 240,
    speed: 9,
  },

  {
    id: 8,
    name: "Git",
    icon: FaGitAlt,
    color: "#F05032",
    size: 45,
    angle: 300,
    radius: 220,
    speed: 9,
  },

  {
    id: 9,
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
    size: 45,
    angle: 345,
    radius: 170,
    speed: 10,
  },

  {
    id: 10,
    name: "Figma",
    icon: SiFigma,
    color: "#F24E1E",
    size: 45,
    angle: 20,
    radius: 310,
    speed: 12,
  },


  // =========================
  // TECNOLOGIAS DA CHUVA
  // =========================


  {
    id: 11,
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
    size: 45,
  },

  {
    id: 12,
    name: "Docker",
    icon: FaDocker,
    color: "#2496ED",
    size: 45,
  },

  {
    id: 13,
    name: "AWS",
    icon: FaAws,
    color: "#FF9900",
    size: 45,
  },

  {
    id: 14,
    name: "Tailwind",
    icon: SiTailwindcss,
    color: "#38BDF8",
    size: 45,
  },

  {
    id: 15,
    name: "n8n",
    icon: SiN8N,
    color: "#EA4B71",
    size: 45,
  },

  {
    id: 16,
    name: "Power BI",
    icon: SiPowers,
    color: "#F2C811",
    size: 45,
  },

  {
    id: 17,
    name: "Insomnia",
    icon: SiInsomnia,
    color: "#4000BF",
    size: 45,
  },

  {
    id: 18,
    name: "Beekeeper Studio",
    icon: SiBeekeeperstudio,
    color: "#00A67E",
    size: 45,
  },

  {
    id: 19,
    name: "IA",
    icon: Bot,
    color: "#D97757",
    size: 45,
  },

  {
    id: 20,
    name: "NestJS",
    icon: SiNestjs,
    color: "#E0234E",
    size: 45,
  },

  {
    id: 21,
    name: "Redux",
    icon: SiRedux,
    color: "#764ABC",
    size: 45,
  },

  {
    id: 22,
    name: "GraphQL",
    icon: SiGraphql,
    color: "#E10098",
    size: 45,
  },

  {
    id: 23,
    name: "Prisma",
    icon: SiPrisma,
    color: "#FFFFFF",
    size: 45,
  },

];


// =========================
// SEPARAÇÃO AUTOMÁTICA
// =========================

export const fixedTechs = allTechs.slice(0, 10);

export const extraTechs = allTechs.slice(10);