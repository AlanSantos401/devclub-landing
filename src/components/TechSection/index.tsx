import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Arena } from "./Arena";

export function TechSection() {
  const [spawnSignal, setSpawnSignal] = useState(0);

  function startRain() {
    setSpawnSignal((value) => value + 1);
  }

  return (
    <section
      className="
        relative
        min-h-[400px]
        overflow-hidden
        py-10
        mb-6
      "
    >
      {/* Universo */}
      <Arena spawnSignal={spawnSignal} />

      {/* Conteúdo */}
      <div
        className="
          relative
          z-20
          mx-auto
          flex
          items-center
          justify-between
          gap-20
          px-6
        "
      >
        <div className="max-w-xl">
          <span
            className="
              text-xs
              font-semibold
              uppercase
              tracking-[3px]
             text-white/70
            "
          >
            APRENDA AS PRINCIPAIS
          </span>

          <h2
            className="
              mt-4
              text-5xl
              font-black
              leading-tight
              text-white
            "
          >
            Tecnologias do <br /><span className="text-primary dark:text-purple">Mercado</span>
          </h2>

          <p
            className="
              mt-4
              text-base
              leading-8
              text-zinc-400
            "
          >
            Do ZERO, de forma didática <br />
             com os MELHORES do mercado.
          </p>

          <button
            type="button"
            onClick={startRain}
             className="flex items-center  mt-6 justify-center gap-2 text-black bg-primary hover:bg-primary-hover dark:bg-purple dark:hover:bg-purple-hover p-3 px-4 transiction rounded-md cursor-pointer"
          >
            Ver todas tecnologias
            <ArrowRight
              className="
                transition-transform
                group-hover:translate-x-1 w-6 h-4
              "
            />
          </button>
        </div>
      </div>
    </section>
  );
}
