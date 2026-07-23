import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Carlos Henrique",
    role: "Frontend Developer",
    company: "Mercado Livre",
    image: 11,
    text: "Depois de 5 meses estudando consegui meu primeiro emprego como desenvolvedor.",
  },
  {
    id: 2,
    name: "Amanda Souza",
    role: "React Developer",
    company: "Nubank",
    image: 31,
    text: "Mudou completamente minha carreira. Hoje trabalho remotamente.",
  },
  {
    id: 3,
    name: "João Pedro",
    role: "Full Stack",
    company: "iFood",
    image: 7,
    text: "Nunca imaginei trabalhar com programação. Hoje vivo disso.",
  },
  {
    id: 4,
    name: "Mariana Lima",
    role: "Backend",
    company: "Stone",
    image: 41,
    text: "Consegui meu emprego antes mesmo de terminar a formação.",
  },
  {
    id: 5,
    name: "Lucas Silva",
    role: "React Native",
    company: "PicPay",
    image: 52,
    text: "As mentorias fizeram toda diferença.",
  },
  {
    id: 6,
    name: "Gabriel Alves",
    role: "Node.js",
    company: "Inter",
    image: 61,
    text: "Passei em três processos seletivos no mesmo mês.",
  },
  {
    id: 7,
    name: "Fernanda Rocha",
    role: "Frontend",
    company: "XP",
    image: 5,
    text: "Hoje ganho mais que no meu antigo emprego.",
  },
  {
    id: 8,
    name: "Ricardo Costa",
    role: "Full Stack",
    company: "C6 Bank",
    image: 15,
    text: "Meu portfólio ficou profissional e consegui minha vaga.",
  },
  {
    id: 9,
    name: "Juliana Martins",
    role: "React",
    company: "Loft",
    image: 38,
    text: "A comunidade acelerou muito meu aprendizado.",
  },
  {
    id: 10,
    name: "Thiago Mendes",
    role: "Software Engineer",
    company: "Google",
    image: 53,
    text: "Hoje trabalho em uma empresa que sempre sonhei.",
  },
];

export default function Alunos() {
  const [index, setIndex] = useState(0);

  const current = testimonials[index];

  const next = () => {
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 < 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section
      className="w-full
      px-8
      py-2
      overflow-hidden
      bg-black"
    >
      <div
        className="
    flex
    items-center
    justify-between
    gap-12
    rounded-md
    border
    border-primary/20
    dark:border-purple/20
    px-8
    py-6
  "
      >

        <div className="w-[220px] shrink-0">
          <span className="text-primary dark:text-purple text-5xl font-bold">+25.000</span>

          <p className="mt-2 text-white/70">
            Alunos já transformaram
            <br />
            suas vidas com o DevClub
          </p>
        </div>

        <div className="flex -space-x-2 shrink-0">
          {[11, 5, 3, 4, 7].map((img) => (
            <img
              key={img}
              src={`https://i.pravatar.cc/40?img=${img}`}
              className="h-14 w-14 rounded-full border-2 border-zinc-900"
              alt="avatar"
            />
          ))}
        </div>

        <div className="mx-8 h-40 border-l border-white/10" />

        <div
          className="
      flex-1
      min-w-[500px]
      max-w-[700px]
    "
        >
          <div className="flex gap-4">
            <Quote
              className="
          h-10
          w-10
          shrink-0
          text-primary
          dark:text-purple
        "
            />

            {/* ALTURA FIXA */}
            <div className="min-h-[90px]">
              <p className="w-[300px] text-xl text-white">{current.text}</p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <img
              src={`https://i.pravatar.cc/120?img=${current.image}`}
              alt={current.name}
              className="h-16 w-16 rounded-full object-cover"
            />

            <div>
              <h3 className="font-semibold text-white">{current.name}</h3>

              <p className="text-zinc-400">
                {current.role}
                <span className="mx-2">•</span>
                {current.company}
              </p>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 gap-4">
          <button
          type="button"
            onClick={prev}
            className="
        flex h-10 w-12 items-center justify-center
        rounded-md
        bg-white/5
        cursor-pointer
        transition
        hover:bg-primary/30
        dark:hover:bg-purple/30
        hover:text-black
      "
          >
            <ChevronLeft />
          </button>

          <button
          type="button"
            onClick={next}
            className="
        flex h-10 w-12 items-center justify-center
        rounded-md
        bg-white/5
        transition
        cursor-pointer
        hover:bg-primary/30
        dark:hover:bg-purple/30
        hover:text-black
      "
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
