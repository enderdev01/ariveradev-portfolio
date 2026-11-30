import { useState } from "react";

// Mirrors Agent Notch's approval card: the agent asks, you answer from the notch.
const SOLICITUDES = [
  { herramienta: "Bash", detalle: "rm -rf node_modules && npm install" },
  { herramienta: "Edit", detalle: "src/components/Hero.js" },
  { herramienta: "WebFetch", detalle: "https://nextjs.org/docs" },
];

const RESULTADO = {
  permitir: "Permitido. El agente sigue con su trabajo.",
  denegar: "Denegado. El agente busca otra forma de hacerlo.",
};

export default function DemoNotch() {
  const [indice, setIndice] = useState(0);
  const [respuesta, setRespuesta] = useState(null);
  const solicitud = SOLICITUDES[indice];

  return (
    <div>
      <p className="text-sm text-white/75">
        Tu agente de IA pide permiso para hacer algo. Respondes desde el notch, sin cambiar de ventana.
      </p>

      <div className="mt-4 rounded-xl bg-black/30 px-3 pb-4">
        <div className="mx-auto w-full max-w-sm rounded-b-[1.75rem] bg-black px-5 pb-5 pt-4 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)]">
          {respuesta ? (
            <div className="py-3 text-center">
              <p aria-live="polite" className="text-base text-white">
                {RESULTADO[respuesta]}
              </p>
              <button
                type="button"
                onClick={() => {
                  setIndice((indice + 1) % SOLICITUDES.length);
                  setRespuesta(null);
                }}
                className="mt-3 rounded-sm text-sm font-semibold text-accent-light underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
              >
                Siguiente solicitud
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="relative h-6 w-6 rounded-full bg-white/15">
                  <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-amber-400" />
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-white">
                  Tu agente
                </span>
                <span className="text-xs text-white/75">mi-proyecto</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-white">{solicitud.herramienta}</p>
              <p className="mt-1.5 break-all rounded-lg bg-white/[0.07] px-3 py-2 font-mono text-[13px] text-white/90">
                {solicitud.detalle}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRespuesta("denegar")}
                  className="min-h-[40px] rounded-lg bg-white/10 text-sm font-semibold text-white transition-colors duration-hover-in ease-hover hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
                >
                  Denegar
                </button>
                <button
                  type="button"
                  onClick={() => setRespuesta("permitir")}
                  className="min-h-[40px] rounded-lg bg-accent-light text-sm font-semibold text-text-primary transition-opacity duration-hover-in ease-hover hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Permitir
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
