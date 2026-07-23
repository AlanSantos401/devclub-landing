import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";

gsap.registerPlugin(Draggable);

const logos = ["Google", "Amazon", "Microsoft", "Mercado Livre", "iFood", "Nubank", "Meta", "Inter", "PicPay", "C6 Bank", ];

export function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    const ctx = gsap.context(() => {
      let position = 0;
      let speed = 0.8;
      let targetSpeed = 0.8;

      const width = track.scrollWidth / 2;

      // força GPU
      gsap.set(track, {
        x: 0,
        force3D: true,
      });

      // movimento infinito
      const ticker = () => {
        position -= speed;

        if (Math.abs(position) >= width) {
          position = 0;
        }

        gsap.set(track, {
          x: position,
        });

        speed += (targetSpeed - speed) * 0.08;
      };

      gsap.ticker.add(ticker);

      // hover velocidade
      const enter = () => {
        targetSpeed = 0.25;
      };

      const leave = () => {
        targetSpeed = 0.8;
      };

      track.addEventListener("mouseenter", enter);

      track.addEventListener("mouseleave", leave);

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

        onPress() {
          targetSpeed = 0;
        },

        onRelease() {
          targetSpeed = 0.8;
        },
      })[0];

      return () => {
        gsap.ticker.remove(ticker);

        draggable.kill();

        track.removeEventListener("mouseenter", enter);

        track.removeEventListener("mouseleave", leave);
      };
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div className="flex w-full px-8 bg-black pt-8 ">
        <div className="w-full">
          {/* Badge */}

          <div
            className="
            inline-flex
            items-center
            gap-3
            rounded-full
            border
            border-primary/20
            bg-primary/10
            dark:border-purple/20
            dark:bg-purple/10
            px-5
            py-2
            backdrop-blur
            "
          >
            <Sparkles
              size={16}
              className="
              text-primary
              dark:text-purple
              fill-primary
              dark:fill-purple
              "
            />

            <span className="text-sm text-white">+25 MIL ALUNOS</span>

            <div className="flex -space-x-2">
              {[11, 5, 3, 4, 7].map((img) => (
                <img
                  key={img}
                  src={`https://i.pravatar.cc/40?img=${img}`}
                  className="
                      w-8
                      h-8
                      rounded-full
                      border-2
                      border-zinc-900
                      "
                  alt=""
                />
              ))}
            </div>
          </div>

          <h1
            className="
            text-text
            mt-5
            text-5xl
            font-semibold
            leading-tight
            tracking-tight
            "
          >
            Aprenda Programação
            <br />
            do <span className="text-primary dark:text-purple">ZERO</span> ao{" "}
            <span className="text-primary dark:text-purple">AVANÇADO</span>
            <br />e trabalhe nas maiores
            <br />
            empresas do mundo.
          </h1>

          <p
            className="
            mt-3
            max-w-xl
            text-lg
            leading-8
            text-zinc-400
            "
          >
            Formações completas, projetos reais, comunidade ativa, mentorias e tudo que você precisa
            para acelerar sua carreira como desenvolvedor.
          </p>

          <div
            className="
            mt-7
            flex
            flex-wrap
            gap-5
            "
          >
           <button
          type="button"
          className="flex items-center justify-center gap-2 text-black bg-primary hover:bg-primary-hover dark:bg-purple dark:hover:bg-purple-hover p-2 px-3 transiction rounded-md cursor-pointer"
        >
          Quero ser Aluno <ArrowRight className="w-6 h-4" />{" "}
        </button>

            <button
            type="button"
              className="
              px-4
              py-2
              border
              border-white
              hover:border-white/70
              rounded-md
              text-white
              hover:text-white/70
              transition
              cursor-pointer
              "
            >
              Ver formações
            </button>
          </div>


          <div className="mt-8 w-full flex flex-col items-center">
            <p
              className="
              text-md
              uppercase
              tracking-wider
              text-zinc-500
              "
            >
              ALUNOS NAS MAIORES EMPRESAS DO BRASIL E DO MUNDO
            </p>

            <div
              ref={wrapperRef}
              className="
              overflow-hidden
              w-[60%]
              py-2
              cursor-grab
              "
            >
              <div
                ref={trackRef}
                className="
                flex
                w-max
                gap-10
                select-none
                will-change-transform
                [transform:translate3d(0,0,0)]
                "
              >
                {[...logos, ...logos, ...logos].map((logo, index) => (
                  <span
                    key={index}
                    className="
                        text-4xl
                        font-semibold
                        text-zinc-500
                        whitespace-nowrap
                        "
                  >
                    {logo}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
