import Link from "next/link";
import { proyectosReales } from "../data/onilabs";
import ProjectBadges from "./ProjectBadges";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";

export default function FeaturedProjects() {
  const proyectosDestacados = proyectosReales
    .filter((proyecto) => proyecto.estado !== "proximamente" && !proyecto.sinSoporte)
    .slice(0, 4);

  return (
    <section id="proyectos" className="w-full bg-background py-16 sm:py-20 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-8">
          <Reveal blur>
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
              Lo que hemos hecho
            </p>
          </Reveal>
          <Reveal blur delay={90}>
            <h2 className="mb-4 text-2xl sm:text-4xl md:text-5xl lg:text-4xl font-bold text-text-primary">
              Proyectos
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mx-auto max-w-2xl text-base sm:text-lg text-text-secondary leading-relaxed">
              Trabajos para clientes y proyectos propios, donde probamos las ideas que nos dan curiosidad.
            </p>
          </Reveal>
        </div>

        <Reveal className="sm:hidden space-y-5">
          {proyectosDestacados.map((proyecto) => (
            <a
              key={proyecto.id}
              href={proyecto.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-xl border border-border bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-surface">
                <ProjectVisual
                  proyecto={proyecto}
                  sizes="(max-width: 639px) calc(100vw - 3rem), 1px"
                  showBadges={false}
                  decorative
                />
              </div>
              <div className="flex min-h-[52px] items-center justify-between gap-4 px-4 py-3">
                <div className="min-w-0">
                  <ProjectBadges proyecto={proyecto} />
                  <h3 className="mt-2 font-bold leading-tight text-text-primary">
                    {proyecto.nombre}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-text-secondary">
                    {proyecto.descripcion}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xl text-primary transition-transform duration-hover-in ease-hover group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </div>
            </a>
          ))}
        </Reveal>

        {/* Grid */}
        <div className="hidden sm:grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-6">
          {proyectosDestacados.map((proyecto, i) => (
            <Reveal
              key={proyecto.id}
              delay={i * 110}
              className="bg-white rounded-2xl border border-border overflow-hidden flex flex-col hover-lift"
              style={{ boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)" }}
            >
              {/* Image */}
              <div className="relative w-full overflow-hidden bg-surface border-b border-border aspect-[4/3] lg:aspect-video">
                <ProjectVisual
                  proyecto={proyecto}
                  sizes="(max-width: 767px) 100vw, (max-width: 1280px) 50vw, 640px"
                  showBadges={false}
                  decorative
                />
              </div>

              {/* Content */}
              <div className="p-6 lg:p-5 flex flex-col flex-grow">
                <ProjectBadges proyecto={proyecto} />
                <h3 className="mt-3 text-xl font-bold text-text-primary mb-3 leading-tight">
                  {proyecto.nombre}
                </h3>
                <p className="text-text-secondary text-sm mb-6 lg:mb-4 leading-relaxed flex-grow">
                  {proyecto.descripcion}
                </p>
                <div>
                  {proyecto.url && !proyecto.sinSoporte ? (
                    <a
                      href={proyecto.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors duration-hover-in ease-hover"
                    >
                      Ver proyecto
                      <span aria-hidden="true" className="transition-transform duration-hover-in ease-hover group-hover/link:translate-x-0.5">&rarr;</span>
                    </a>
                  ) : (
                    <span className="inline-block text-text-muted text-sm font-medium py-2 px-5 rounded-md bg-surface">
                      {proyecto.sinSoporte ? "Sin soporte activo" : "Próximamente"}
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-10 sm:mt-12 lg:mt-8 flex justify-center">
          <Reveal delay={150}>
            <Link
              href="/proyectos"
              className="bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-12 rounded-full hover-press text-sm uppercase tracking-wider inline-block"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.12)" }}
            >
              Ver más proyectos
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
