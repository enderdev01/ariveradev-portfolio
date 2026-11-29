import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Reveal from "./Reveal";
import { laboratorio } from "../data/onilabs";

const TEXTO_INICIAL = "La clave del wifi es tortuga123";

const aBase64 = (bytes) => btoa(String.fromCharCode(...bytes));

// Same idea Selnote is built on: AES-GCM in the browser with a key that never
// leaves this tab. The key is non-extractable and lives only in memory.
function useCifradoLocal(texto) {
  const llaveRef = useRef(null);
  const turnoRef = useRef(0);
  const [estado, setEstado] = useState({ cifrado: "", descifrado: "", error: false });

  useEffect(() => {
    const turno = ++turnoRef.current;

    async function cifrar() {
      try {
        const llave = (llaveRef.current ??= await crypto.subtle.generateKey(
          { name: "AES-GCM", length: 256 },
          false,
          ["encrypt", "decrypt"],
        ));
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const datos = new TextEncoder().encode(texto);
        const cifrado = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, llave, datos);
        const vuelta = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, llave, cifrado);
        // Typing fast fires overlapping encryptions; only the latest one wins.
        if (turno !== turnoRef.current) return;
        const bytes = new Uint8Array(iv.length + cifrado.byteLength);
        bytes.set(iv);
        bytes.set(new Uint8Array(cifrado), iv.length);
        setEstado({ cifrado: aBase64(bytes), descifrado: new TextDecoder().decode(vuelta), error: false });
      } catch {
        // crypto.subtle only exists on HTTPS or localhost.
        if (turno === turnoRef.current) setEstado({ cifrado: "", descifrado: "", error: true });
      }
    }

    cifrar();
  }, [texto]);

  return estado;
}

function DemoCifrado() {
  const [texto, setTexto] = useState(TEXTO_INICIAL);
  const { cifrado, descifrado, error } = useCifradoLocal(texto);

  return (
    <div className="rounded-2xl bg-text-primary p-6 sm:p-8 text-white shadow-[0_12px_32px_-12px_rgba(19,26,39,0.45)] selection:bg-accent-light selection:text-text-primary">
      <p className="text-sm font-semibold text-accent-light">Pruébalo: así cifra Selnote</p>

      <label htmlFor="lab-texto" className="mt-5 block text-sm text-white/75">
        Escribe algo privado
      </label>
      <textarea
        id="lab-texto"
        rows={2}
        maxLength={280}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        className="mt-2 w-full resize-none rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-base text-white caret-accent-light placeholder:text-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
        placeholder="Tu contraseña, una nota, lo que sea"
      />

      <p className="mt-5 text-sm text-white/75">Lo que vería un servidor</p>
      <p
        aria-label="Texto cifrado"
        className="mt-2 min-h-[4.5rem] break-all rounded-lg bg-black/30 px-3 py-2.5 font-mono text-[13px] leading-relaxed text-accent-light"
      >
        {error ? "Tu navegador no permite cifrar aquí." : cifrado}
      </p>

      <p className="mt-5 text-sm text-white/75">
        Y de vuelta, con la llave que solo existe en esta pestaña
      </p>
      <p className="mt-2 break-words text-base text-white">{descifrado || " "}</p>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-sm">
        <Link
          href="/proyectos/selnote-web"
          className="font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light rounded-sm"
        >
          Cómo funciona Selnote
        </Link>
        <a
          href="https://github.com/enderdev01/selnote-web"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/75 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light rounded-sm"
        >
          Ver código
        </a>
      </div>
    </div>
  );
}

export default function Lab() {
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
              Una de ellas la puedes probar aquí mismo.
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
                <a
                  href={experimento.codigo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  Ver código
                </a>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={120} className="lg:sticky lg:top-28 lg:self-start">
          <DemoCifrado />
        </Reveal>
      </div>
    </section>
  );
}
