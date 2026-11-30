import { useEffect, useRef, useState } from "react";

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

export default function DemoCifrado() {
  const [texto, setTexto] = useState(TEXTO_INICIAL);
  const { cifrado, descifrado, error } = useCifradoLocal(texto);

  return (
    <div>
      <label htmlFor="lab-texto" className="block text-sm text-white/75">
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
      <p className="mt-2 break-words text-base text-white">{descifrado || " "}</p>
    </div>
  );
}
