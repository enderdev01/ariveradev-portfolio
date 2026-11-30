import { useRef, useState } from "react";

// Species ids from Gardencode's flora engine; a few of its 19 flowers.
const FLORES = [
  { id: "rose", nombre: "Rosa" },
  { id: "cantuta", nombre: "Cantuta" },
  { id: "amancaes", nombre: "Amancaes" },
  { id: "sunflower", nombre: "Girasol" },
  { id: "orchid", nombre: "Orquídea" },
  { id: "cherry_blossom", nombre: "Cerezo" },
];

export default function DemoGardencode() {
  const marcoRef = useRef(null);
  const [flor, setFlor] = useState(FLORES[0].id);
  const [dedicatoria, setDedicatoria] = useState("Para ti, que haces florecer mis días");

  function elegir(id) {
    setFlor(id);
    marcoRef.current?.contentWindow?.postMessage({ flor: id }, window.location.origin);
  }

  return (
    <div>
      <div role="group" aria-label="Elige una flor" className="flex flex-wrap gap-1.5">
        {FLORES.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={f.id === flor}
            onClick={() => elegir(f.id)}
            className={`min-h-[36px] rounded-full px-3 text-xs font-semibold transition-colors duration-hover-in ease-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light ${
              f.id === flor ? "bg-accent-light text-text-primary" : "bg-white/10 text-white/80 hover:bg-white/15 hover:text-white"
            }`}
          >
            {f.nombre}
          </button>
        ))}
      </div>

      <div className="relative mt-4 overflow-hidden rounded-lg bg-[#F9FAFC]">
        <iframe
          ref={marcoRef}
          src={`/lab/gardencode/index.html?flor=${FLORES[0].id}`}
          title="Flor de Gardencode floreciendo"
          className="block aspect-square w-full border-0 sm:aspect-[4/3]"
        />
        {dedicatoria.trim() && (
          <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#F9FAFC] via-[#F9FAFC]/90 to-transparent px-4 pb-3 pt-8 text-center font-serif text-sm italic sm:text-base text-text-primary">
            {dedicatoria}
          </p>
        )}
      </div>

      <label htmlFor="lab-dedicatoria" className="mt-4 block text-sm text-white/75">
        Tu dedicatoria
      </label>
      <input
        id="lab-dedicatoria"
        type="text"
        maxLength={90}
        value={dedicatoria}
        onChange={(e) => setDedicatoria(e.target.value)}
        className="mt-2 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-base text-white caret-accent-light placeholder:text-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
        placeholder="Escribe algo para quien la va a recibir"
      />
    </div>
  );
}
