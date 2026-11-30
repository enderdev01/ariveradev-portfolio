import { useRef, useState } from "react";
import Link from "next/link";
import Reveal from "./Reveal";
import DemoCifrado from "./lab/DemoCifrado";
import DemoGardencode from "./lab/DemoGardencode";
import DemoSanta from "./lab/DemoSanta";
import DemoHexagonos from "./lab/DemoHexagonos";
import DemoNotch from "./lab/DemoNotch";
import { laboratorio } from "../data/onilabs";

const DEMOS = [
  {
    id: "cifrado",
    nombre: "Selnote",
    titulo: "así cifra Selnote",
    proyecto: "/proyectos/selnote-web",
    codigo: "https://github.com/enderdev01/selnote-web",
    Demo: DemoCifrado,
  },
  {
    id: "gardencode",
    nombre: "Gardencode",
    titulo: "así florece tu dedicatoria en Gardencode",
    proyecto: "/proyectos/gardencode",
    codigo: "https://github.com/jorgelvl133/Garden-code",
    Demo: DemoGardencode,
  },
  {
    id: "santa",
    nombre: "Santa lee tu carta",
    titulo: "así llega tu carta a la película de Santa",
    proyecto: "/proyectos/santa-lee-tu-carta",
    codigo: null,
    Demo: DemoSanta,
  },
  {
    id: "hexagonos",
    nombre: "Mis Servicios",
    titulo: "así protege tu ubicación Mis Servicios",
    proyecto: "/proyectos/mis-servicios",
    codigo: "https://github.com/enderdev01/mis-servicios-donde",
    Demo: DemoHexagonos,
  },
  {
    id: "notch",
    nombre: "Agent Notch",
    titulo: "así apruebas permisos con Agent Notch",
    proyecto: "/proyectos/agent-notch",
    codigo: "https://github.com/enderdev01/agent-notch",
    Demo: DemoNotch,
  },
];

function PanelDemos({ activa, onCambiar }) {
  const demo = DEMOS.find((d) => d.id === activa);

  return (
    <div className="rounded-2xl bg-text-primary p-6 sm:p-8 text-white shadow-[0_12px_32px_-12px_rgba(19,26,39,0.45)] selection:bg-accent-light selection:text-text-primary">
      <div role="group" aria-label="Elige una demo" className="flex flex-wrap gap-2">
        {DEMOS.map((d) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={d.id === activa}
            onClick={() => onCambiar(d.id)}
            className={`min-h-[40px] rounded-full px-4 text-sm font-semibold transition-colors duration-hover-in ease-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light ${
              d.id === activa
                ? "bg-white text-text-primary"
                : "border border-white/15 text-white/75 hover:border-white/40 hover:text-white"
            }`}
          >
            {d.nombre}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm font-semibold text-accent-light">Pruébalo: {demo.titulo}</p>
      <div className="mt-4 min-h-[19rem]">
        <demo.Demo key={demo.id} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-sm">
        <Link
          href={demo.proyecto}
          className="font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light rounded-sm"
        >
          Cómo funciona {demo.nombre}
        </Link>
        {demo.codigo && (
          <a
            href={demo.codigo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/75 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light rounded-sm"
          >
            Ver código
          </a>
        )}
      </div>
    </div>
  );
}

export default function Lab() {
  const [activa, setActiva] = useState(DEMOS[0].id);
  const panelRef = useRef(null);

  function probar(id) {
    setActiva(id);
    // On mobile the panel sits below the list; bring it into view.
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current?.scrollIntoView({ block: "nearest", behavior: suave ? "smooth" : "auto" });
  }

  return (
    <section id="laboratorio" className="bg-baseEsp py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:px-8">
        <div>
          <Reveal blur>
            <h2 className="text-3xl font-bold text-text-primary text-balance sm:text-4xl">
              Lo que hacemos por curiosidad
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              En el laboratorio construimos cosas que nos dan curiosidad, y dejamos el código abierto.
              Varias las puedes probar aquí mismo.
            </p>
          </Reveal>

          <ul className="mt-10 border-t border-border">
            {laboratorio.map((experimento, i) => (
              <Reveal as="li" key={experimento.slug} delay={i * 70} className="border-b border-border py-5">
                <h3 className="text-lg font-semibold text-text-primary">
                  <Link
                    href={`/proyectos/${experimento.slug}`}
                    className="hover:text-primary transition-colors duration-hover-in ease-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                  >
                    {experimento.nombre}
                  </Link>
                </h3>
                <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-text-secondary sm:text-base">
                  {experimento.texto}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
                  {experimento.demo && (
                    <button
                      type="button"
                      onClick={() => probar(experimento.demo)}
                      className="rounded-sm text-text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Probar aquí
                    </button>
                  )}
                  <a
                    href={experimento.codigo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Ver código
                  </a>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={120} className="lg:sticky lg:top-28 lg:self-start">
          <div ref={panelRef} className="scroll-mt-28">
            <PanelDemos activa={activa} onCambiar={setActiva} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
