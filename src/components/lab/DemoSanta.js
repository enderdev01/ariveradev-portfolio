import { useState } from "react";

const SITIO = "https://santaleetucarta.lat";
const LIMITE = 240;

// Same rules santaleetucarta.lat applies before a letter reaches the film.
const LETRA_OK = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 .,;:¡!¿?'"()\-\n]*$/;
const NOMBRE_OK = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?: [A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)?$/;
const DATOS_PERSONALES = [
  [/\d[\d\s-]{6,}\d/, "un número de teléfono o documento"],
  [/@|https?:|www\./i, "un correo o una página web"],
  [/\b(calle|av\.?|avenida|jr\.?|jir[oó]n|psje|pasaje|mz\.?|manzana|lote|urb\.?|urbanizaci[oó]n|dpto\.?|departamento \d)\b/i, "una dirección"],
];

function revisar(nombre, carta) {
  if (nombre.trim() && !NOMBRE_OK.test(nombre.trim().replace(/\s+/g, " ")))
    return "Escribe solo el primer nombre (sin apellidos, números ni símbolos).";
  if (!LETRA_OK.test(carta)) return "Usa solo letras y signos de puntuación (los emojis no entran en el papel de Santa).";
  const dato = DATOS_PERSONALES.find(([re]) => re.test(carta));
  if (dato) return `Por seguridad, quita ${dato[1]} de la carta: la película se comparte.`;
  return "";
}

export default function DemoSanta() {
  const [nombre, setNombre] = useState("Sofía");
  const [carta, setCarta] = useState("Querido Santa, este año aprendí a montar bicicleta. ¿Cómo están los renos?");
  const problema = revisar(nombre, carta);

  return (
    <div>
      <video
        controls
        playsInline
        preload="none"
        poster={`${SITIO}/media/ejemplo-sofia.jpg`}
        src={`${SITIO}/media/ejemplo-sofia.mp4`}
        className="aspect-video w-full rounded-lg bg-black"
        aria-label="Película de ejemplo: Santa lee la carta de Sofía"
      />

      <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)]">
        <div>
          <label htmlFor="lab-nombre" className="block text-sm text-white/75">
            Nombre
          </label>
          <input
            id="lab-nombre"
            type="text"
            maxLength={20}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="mt-2 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-base text-white caret-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
          />
        </div>
        <div>
          <label htmlFor="lab-carta" className="block text-sm text-white/75">
            La carta
          </label>
          <textarea
            id="lab-carta"
            rows={2}
            maxLength={LIMITE}
            value={carta}
            onChange={(e) => setCarta(e.target.value)}
            aria-describedby="lab-carta-aviso"
            className="mt-2 w-full resize-none rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-base text-white caret-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
          />
        </div>
      </div>

      <p id="lab-carta-aviso" aria-live="polite" className={`mt-2 text-sm ${problema ? "text-amber-300" : "text-white/60"}`}>
        {problema || `${LIMITE - carta.length} letras disponibles. Así entra en el papel de la película:`}
      </p>

      <div
        className={`font-mano mt-3 min-h-[7rem] rounded-lg bg-[radial-gradient(130%_90%_at_30%_20%,#f6ecd8,#efe2c6_55%,#e4d4b4)] px-5 py-4 text-xl leading-snug text-[#3a2a1a]`}
      >
        <p className="whitespace-pre-line break-words">{carta || " "}</p>
        <p className="mt-2 text-right">{nombre.trim() || " "}</p>
      </div>

      <a
        href={`${SITIO}/escribir`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block rounded-sm text-sm font-semibold text-accent-light underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
      >
        Pide la película de verdad, es gratis
      </a>
    </div>
  );
}
