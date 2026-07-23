import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import {
  BarChart3,
  Bot,
  Brain,
  BrainCircuit,
  CodeXml,
  Headset,
  HeartHandshake,
  Layers2,
  Server,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import { useEffect, useRef } from "react";
import {
  SiClaude,
  SiCss,
  SiGooglemeet,
  SiHtml5,
  SiJavascript,
  SiN8N,
  SiNodedotjs,
  SiPowers,
  SiReact,
} from "react-icons/si";
import { TechSection } from "./TechSection";


gsap.registerPlugin(Draggable);

const courses = [
  {
    title: "Front End",
    icon: CodeXml,
  },
  {
    title: "Back End",
    icon: Server,
  },
  {
    title: "Full Stack",
    icon: Layers2,
  },
  {
    title: "Mobile",
    icon: Smartphone,
  },
  {
    title: "React",
    icon: SiReact,
  },
  {
    title: "Node.js",
    icon: SiNodedotjs,
  },
  {
    title: "JavaScript Completo",
    icon: SiJavascript,
  },
  {
    title: "HTML5",
    icon: SiHtml5,
  },
  {
    title: "CSS3",
    icon: SiCss,
  },
  {
    title: "Gestor de IA",
    icon: BrainCircuit,
  },
  {
    title: "IA e Automações",
    icon: Bot,
  },

  {
    title: "Claude & ClaudeCode",
    icon: SiClaude,
  },
  {
    title: "Trilha N8N",
    icon: SiN8N,
  },
  {
    title: "Análise de Dados",
    icon: BarChart3,
  },
  {
    title: "PoweBI",
    icon: SiPowers,
  },
];



export function Formacoes() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    const ctx = gsap.context(() => {
      let position = 0;
      let velocity = 0;

      const width = track.scrollWidth / 2;

      // força GPU
      gsap.set(track, {
        x: 0,
        force3D: true,
      });

      // movimento infinito
      const ticker = () => {
        position += velocity;

        if (position <= -width) {
          position += width;
        }

        if (position >= 0) {
          position -= width;
        }

        gsap.set(track, {
          x: position,
        });

        // atrito (inércia)
        velocity *= 0.92;

        // evita ficar atualizando valores minúsculos
        if (Math.abs(velocity) < 0.01) {
          velocity = 0;
        }
      };

      gsap.ticker.add(ticker);

      const wheel = (e: WheelEvent) => {
        e.preventDefault();

        velocity -= e.deltaY * 0.08;
      };

      wrapperRef.current?.addEventListener("wheel", wheel, {
        passive: false,
      });

      // Drag
      const draggable = Draggable.create(track, {
        type: "x",

        inertia: true,

        bounds: {
          minX: -width,
          maxX: 0,
        },

        onDrag() {
          position = this.x;
        },

        onThrowUpdate() {
          position = this.x;
        },
      })[0];

      return () => {
        gsap.ticker.remove(ticker);

        wrapperRef.current?.removeEventListener("wheel", wheel);

        draggable.kill();
      };
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="
      w-full
      mt-4
      py-2
      overflow-hidden
      bg-black
      "
    >
      <div
        className="
        flex
        flex-col
        w-full
        px-8
        "
      >
        <div
          className="
          flex flex-col gap-3
          "
        >
          <h2
            className="text-primary w-30 dark:text-purple  inline-flex
            items-center
            rounded-full
            border
            border-primary/20
            bg-primary/10
            dark:border-purple/20
            dark:bg-purple/10
            px-5
            py-2
            backdrop-blur"
          >
            Formações
          </h2>

          <h2
            className="
            text-white
            text-2xl
            font-semibold
            leading-tight
            "
          >
            Aprenda tudo do <span className="text-primary dark:text-purple">ZERO</span> ao{" "}
            <span className="text-primary dark:text-purple">AVANÇADO</span>
          </h2>
        </div>

        <div
          ref={wrapperRef}
          className="
  
    max-w-[1280px]
    mx-auto
    mt-6
    overflow-hidden
  "
        >
          <div
            ref={trackRef}
            className="
      flex
      gap-6
      w-max
      pb-5
    "
          >
            {[...courses, ...courses].map((course, index) => {
              const Icon = course.icon;

              return (
                <div
                  key={index}
                  className="
    group
    relative
    min-w-[160px]
    h-[130px]
    flex
    flex-col
    items-center
    justify-center
    rounded-2xl
    overflow-hidden
    cursor-grab
    border
    border-primary/15
    dark:border-purple/15
    transition-all
    duration-500

    hover:border-primary/40
    dark:hover:border-purple/40
    hover:shadow-[0_0_20px_rgba(34,197,94,.15)]
    dark:hover:hover:shadow-[0_0_20px_rgba(90,14,168,.15)]
  "
                >
                  <div
                    className="
      absolute
      inset-0
      rounded-2xl
      pointer-events-none
      shadow-[inset_0_0_20px_rgba(34,197,94,.08)]
      dark:shadow-[inset_0_0_20px_rgba(90,14,168,.08)]
      group-hover:shadow-[inset_0_0_30px_rgba(34,197,94,.18)]
      dark:group-hover:shadow-[inset_0_0_30px_rgba(90,14,168,.18)]
      transition-all
      duration-500
    "
                  />

                  {/* Luz vindo de cima */}
                  <div
                    className="
      absolute
      top-0
      left-1/2
      -translate-x-1/2
      w-20
      h-10
      bg-primary/30
      dark:bg-purple/30
      blur-2xl
      opacity-40
      group-hover:opacity-80
      transition-all
      duration-500
    "
                  />

                  <div
                    className="
      w-14
      h-14
      rounded-xl
      bg-primary/10
      dark:bg-purple/10
      flex
      items-center
      justify-center
      group-hover:bg-primary/20
      dark:group-hover:bg-purple/20
      transition
    "
                  >
                    <Icon size={25} className="text-primary dark:text-purple" />
                  </div>

                  <h3
                    className="
      mt-4
      text-sm
      font-semibold
      text-white
      whitespace-nowrap
      text-center
    "
                  >
                    {course.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
        <TechSection />

       
      </div>
    </section>
  );
}

export default Formacoes;
