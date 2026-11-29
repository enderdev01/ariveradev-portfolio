import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-black py-24 sm:py-28">
      {/* Background image */}
      <div className="absolute inset-0 z-0 scale-105" aria-hidden="true">
        <Image
          src="/fondoHero1.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.85]"
        />
      </div>

      {/* Single gradient overlay */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/40 to-black/70"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center">
        {/* Tagline */}
        <p className="animate-fade-in-up stagger-1 hidden sm:inline-block text-base font-semibold tracking-widest uppercase text-accent-light mb-6 px-4 py-1.5 rounded-full border border-accent-light/30 bg-accent-light/10 backdrop-blur-sm">
          Laboratorio de programación
        </p>

        <h1 className="animate-fade-in-up stagger-2 text-[2.5rem] sm:text-5xl lg:text-[5.2rem] font-black leading-[1.04] sm:leading-[1.08] tracking-tight text-white mb-5 sm:mb-6">
          Hacemos software{" "}
          <br className="hidden sm:block" />
          <em className="font-medium not-italic text-accent-light">
            con curiosidad y cuidado
          </em>
        </h1>

        <p className="animate-fade-in-up stagger-3 text-base sm:text-lg md:text-xl text-white/75 max-w-2xl mx-auto mb-7 sm:mb-10 leading-relaxed font-light">
          Tiendas, webs, apps y APIs para negocios.
          <span>
            {" "}Y en el laboratorio, lo que nos da curiosidad:{" "}
            <span className="text-white font-semibold">
              notas cifradas sin servidor, un mapa que cuida tu ubicación y video con IA
            </span>
            .
          </span>
        </p>

        <div className="animate-fade-in-up stagger-4 flex justify-center items-center">
          <a
            href="#contactanos"
            className="group relative w-full max-w-xs sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-bold text-lg overflow-hidden hover-press hover:bg-primary-dark shadow-[0_2px_6px_rgba(0,0,0,0.25)] focus-visible:outline-white"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Cuéntanos tu idea
              <svg className="w-5 h-5 transition-transform duration-hover-in ease-hover group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>

          <Link
            href="/#proyectos"
            className="hidden sm:block ml-4 px-8 py-4 bg-white/5 border border-white/20 text-white rounded-full font-bold text-lg backdrop-blur-md hover-press hover:bg-white/10 hover:border-white/40 focus-visible:outline-white"
          >
            Ver lo que hicimos
          </Link>
        </div>

        {/* Nearshore proof: replaces the geography claim the headline used to
            carry. Peru does not observe DST, so the offset against US cities
            shifts by an hour across the year — hence the ranges. */}
        <div className="animate-fade-in-up stagger-4 mt-10 hidden sm:flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-white/70">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-light" aria-hidden="true" />
            Equipo nearshore en Perú
          </span>
          <span className="text-white/25" aria-hidden="true">/</span>
          <span>UTC−5</span>
          <span className="text-white/25" aria-hidden="true">/</span>
          <span>0–1 h con Nueva York</span>
          <span className="text-white/25" aria-hidden="true">/</span>
          <span>2–3 h con San Francisco</span>
        </div>
      </div>

    </section>
  );
}
