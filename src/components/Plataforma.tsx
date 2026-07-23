import { ArrowRight, Bot, Brain, Check, Headset, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { SiGooglemeet } from "react-icons/si";
import platformImg from "../assets/plataforma.png"

const benefits = [
  {
    title: "Acompanhamento da nova Recrutadora semanalmente",
    icon: SiGooglemeet,
  },
  {
    title: "Terapeuta focado em ALTA PERFORMANCE",
    icon: Brain,
  },
  {
    title: "Mentorias semanais com os melhores profissionais",
    icon: HeartHandshake,
  },
  {
    title: "Dezenas de Agentes de IA para te ajudar 24h por dia",
    icon: Bot,
  },
  {
    title: "Suporte humano 7 dias por semana",
    icon: Headset,
  },
  {
    title: "A maior e melhor comunidade de tecnologia do Brasil",
    icon: Users,
  },
  {
    title: "Vagas de emprego exclusivas",
    icon: ShieldCheck,
  },
];

const benificios = [
  "Plataforma de Ensino",
  "Cursos organizados por trilhas e formações",
  "Comunidade de alunos",
  "Club Agents",
  "Playground de Treinamento",
  "Mural da fama dos alunos destaques"
]

export default function Plataformas() {
  return (
    <section
      className="
      w-full
      px-8
      py-2
      overflow-hidden
      bg-black
      "
    >
      <div
        className="
          flex flex-col gap-3 mt-6
          "
      >
        <h2 className="text-white/70 mt-4">TUDO QUE VOCE PRECISA</h2>

        <h2
          className="
            text-white
            text-4xl
            font-semibold
            leading-tight
            mb-4
            "
        >
          <span className="text-primary dark:text-purple">Além</span> do{" "}
          <span className="text-primary dark:text-purple">código</span> para <br /> evoluir mais
          rápido.
        </h2>
      </div>
      <div className="flex w-full justify-center gap-5 mb-4">
        {benefits.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="
          group
          relative
          w-[170px]
          h-[140px]
          rounded-2xl
          cursor-grab
          border
          border-primary/20
          dark:border-purple/20
          overflow-hidden
          flex
          flex-col
          items-center
          justify-center
          transition-all
          duration-500
          hover:border-primary/40
          dark:hover:border-purple/40
          hover:shadow-[0_0_20px_rgba(34,197,94,.15)]
          dark:hover:shadow-[0_0_20px_rgba(90,14,168,.15)]
        "
            >
              <div
                className="
            absolute
            inset-0
            rounded-2xl
            shadow-[inset_0_0_20px_rgba(34,197,94,.08)]
            dark:shadow-[inset_0_0_20px_rgba(90,14,168,.08)]
            group-hover:shadow-[inset_0_0_30px_rgba(34,197,94,.18)]
            dark:group-hover:shadow-[inset_0_0_35px_rgba(90,14,168,.18)]
            transition-all
            duration-500
          "
              />

              <Icon className="text-primary dark:text-purple  mb-4" size={30} />

              <p className="text-center text-sm text-white/80 px-3 leading-5">{item.title}</p>
            </div>
          );
        })}
      </div>

      <div className=" flex mt-8">
        <div
          className=" w-160
          flex flex-col gap-3
          "
        >
          <h2 className="text-white/70 mt-4">UMA PLATAFORMA MORDERNA</h2>

          <h2
            className="
            text-white
            text-4xl
            font-semibold
            leading-tight
            mb-4
            "
          >
            Tudo em um só lugar para <br />
            <span className="text-primary dark:text-purple">acelerar</span> seu progresso
          </h2>

          {benificios.map((item) => (
            <div key={item} className="flex items-center gap-4">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/90 dark:bg-purple/90">
                <Check className="w-4 h-4 text-white/70" strokeWidth={3}/>
              </div>
              <span className="text-lg text-white/70">
                {item}
              </span>
            </div>
          ))}

           <button
          type="button"
          className="w-60 flex items-center justify-center gap-2 text-black bg-primary hover:bg-primary-hover dark:bg-purple dark:hover:bg-purple-hover p-2 px-3 mt-6 transiction rounded-md cursor-pointer"
        >
          Quero ser Aluno <ArrowRight className="w-7 h-5" />{" "}
        </button>
        </div>
        <div className="w-full">
          <img src={platformImg} alt="foto-plataforma" />
        </div>
      </div>
    </section>
  );
}
