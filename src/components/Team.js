import Image from "next/image";
import Reveal from "./Reveal";
import { equipo } from "../data/onilabs";

export default function Team() {
  return (
    <section
      id="equipo"
      className="
        py-16
        w-full
        bg-gradient-to-b from-surface via-surface to-background
      "
    >
      <div className="w-full px-4 sm:px-8 lg:px-8 lg:max-w-7xl lg:mx-auto">
        <div className="text-center mb-10 sm:mb-12 lg:mb-8">
          <Reveal blur>
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
              Equipo
            </p>
          </Reveal>
          <Reveal blur delay={90}>
            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-4xl font-bold mb-4 text-text-primary">
              Las personas detrás
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mx-auto max-w-2xl text-base sm:text-lg text-text-secondary leading-relaxed">
              Somos un equipo chico en Lima. Estas son las personas que van a construir contigo.
            </p>
          </Reveal>
        </div>

        <Reveal className="sm:hidden space-y-3">
          {equipo.map((miembro) => (
            <article
              key={miembro.id}
              className="flex items-start gap-4 rounded-xl border border-border bg-background p-4 transition-[border-color,box-shadow,transform] duration-hover-in ease-hover hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-surface shadow-sm">
                <Image
                  src={miembro.imagen}
                  alt={miembro.nombre}
                  loading="lazy"
                  fill
                  sizes="80px"
                  className="object-cover object-center"
                />
              </div>
              <div className="min-w-0 flex-1 pt-1 text-left">
                <h3 className="font-bold leading-tight text-text-primary">
                  {miembro.nombre}
                </h3>
                {miembro.nombreReal && (
                  <p className="mt-0.5 text-sm font-medium text-text-secondary">
                    {miembro.nombreReal}
                  </p>
                )}
                <p className="mt-1 text-sm font-semibold text-accent-strong">
                  {miembro.rol}
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-text-secondary">
                  {miembro.bio}
                </p>
              </div>
            </article>
          ))}
        </Reveal>

        <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl lg:max-w-6xl mx-auto gap-8 lg:gap-6">
          {equipo.map((miembro, i) => (
            <Reveal
              key={miembro.id}
              delay={i * 110}
              className="
                group relative bg-background border border-border rounded-3xl
                p-8 lg:p-8
                flex flex-col items-center text-center
                shadow-sm overflow-hidden
                select-none cursor-default
                hover-lift
                hover:border-primary/50 hover:shadow-md
                focus-within:border-primary/50 focus-within:shadow-md
              "
            >
              <div className="relative z-10 w-36 h-36 lg:w-40 lg:h-40 mb-6">
                <div className="relative w-full h-full rounded-full overflow-hidden shadow-md bg-surface">
                  <Image
                    src={miembro.imagen}
                    alt={miembro.nombre}
                    loading="lazy"
                    width={208}
                    height={208}
                    sizes="(min-width: 1024px) 160px, 144px"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <h3 className="relative z-10 text-lg lg:text-xl font-bold text-text-primary mb-1">
                {miembro.nombre}
              </h3>

              {miembro.nombreReal && (
                <p className="relative z-10 text-sm text-text-secondary font-medium mb-1">
                  {miembro.nombreReal}
                </p>
              )}

              <p className="relative z-10 text-accent-strong mb-4 font-semibold text-sm lg:text-base">
                {miembro.rol}
              </p>

              <p className="relative z-10 text-text-secondary text-sm lg:text-base font-medium leading-relaxed">
                {miembro.bio}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
