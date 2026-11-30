import { useEffect, useRef, useState } from "react";

// Mis Servicios groups reports into H3 cells and only publishes a cell once
// three different devices report it. This is a flat hex grid, not real H3.
const R = 20;
const W = Math.sqrt(3) * R;
const COLUMNAS = 8;
const FILAS = 5;
const QUORUM = 3;
const ANCHO = W * COLUMNAS + W / 2 + 4;
const ALTO = 1.5 * R * (FILAS - 1) + 2 * R + 4;

const CELDAS = Array.from({ length: COLUMNAS * FILAS }, (_, i) => {
  const fila = Math.floor(i / COLUMNAS);
  const columna = i % COLUMNAS;
  const x = W * columna + (fila % 2 ? W : W / 2) + 2;
  const y = 1.5 * R * fila + R + 2;
  const puntos = [0, 1, 2, 3, 4, 5]
    .map((k) => {
      const a = (Math.PI / 180) * (60 * k - 30);
      return `${(x + R * Math.cos(a)).toFixed(1)},${(y + R * Math.sin(a)).toFixed(1)}`;
    })
    .join(" ");
  return { i, x, y, puntos };
});

const RELLENO = ["fill-transparent", "fill-accent-light/30", "fill-accent-light/60", "fill-accent-light"];

const MOVIMIENTO = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -COLUMNAS, ArrowDown: COLUMNAS };

function mensaje(n) {
  if (n === null) return "Toca una zona del mapa para reportar un corte.";
  if (n >= QUORUM) return "Zona confirmada: tres vecinos reportaron. Así aparece en el mapa público.";
  return `Reporte guardado en la zona, no en tu punto exacto. Van ${n} de ${QUORUM}.`;
}

export default function DemoHexagonos() {
  const svgRef = useRef(null);
  const celdasRef = useRef([]);
  const [conteos, setConteos] = useState({});
  const [ultima, setUltima] = useState(null);
  const [ping, setPing] = useState(null);
  const [foco, setFoco] = useState(Math.floor((COLUMNAS * FILAS) / 2));

  useEffect(() => {
    if (!ping) return undefined;
    const t = setTimeout(() => setPing(null), 700);
    return () => clearTimeout(t);
  }, [ping]);

  function reportar(celda, evento) {
    let x = celda.x;
    let y = celda.y;
    // Pointer reports show a ping where you tapped; the cell is all that is kept.
    if (evento && svgRef.current) {
      const p = new DOMPoint(evento.clientX, evento.clientY).matrixTransform(
        svgRef.current.getScreenCTM().inverse(),
      );
      x = p.x;
      y = p.y;
    }
    setConteos((prev) => ({ ...prev, [celda.i]: Math.min((prev[celda.i] ?? 0) + 1, QUORUM) }));
    setUltima(celda.i);
    setPing({ x, y, key: Date.now() });
    setFoco(celda.i);
  }

  function teclado(evento, celda) {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      reportar(celda);
      return;
    }
    const paso = MOVIMIENTO[evento.key];
    if (!paso) return;
    evento.preventDefault();
    const siguiente = celda.i + paso;
    if (siguiente < 0 || siguiente >= CELDAS.length) return;
    setFoco(siguiente);
    celdasRef.current[siguiente]?.focus();
  }

  return (
    <div>
      <p className="text-sm text-white/75">
        Simula a tres vecinos: toca tres veces la misma zona. Tu punto exacto nunca se guarda.
      </p>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${ANCHO.toFixed(1)} ${ALTO.toFixed(1)}`}
        className="mt-4 w-full touch-manipulation select-none rounded-lg bg-black/30 p-2"
        aria-label="Mapa de zonas"
        role="group"
      >
        {CELDAS.map((celda) => {
          const n = conteos[celda.i] ?? 0;
          return (
            <g key={celda.i}>
              <polygon
                ref={(el) => (celdasRef.current[celda.i] = el)}
                points={celda.puntos}
                role="button"
                tabIndex={celda.i === foco ? 0 : -1}
                aria-label={`Zona ${celda.i + 1}: ${n} de ${QUORUM} reportes`}
                onClick={(e) => reportar(celda, e)}
                onKeyDown={(e) => teclado(e, celda)}
                className={`${RELLENO[n]} cursor-pointer stroke-white/20 [stroke-width:1] transition-[fill] duration-200 hover:stroke-white/60 focus-visible:outline-none focus-visible:stroke-white focus-visible:[stroke-width:2]`}
              />
              {n > 0 && (
                <text
                  x={celda.x}
                  y={celda.y + 3.5}
                  textAnchor="middle"
                  className={`pointer-events-none text-[10px] font-semibold ${n >= QUORUM ? "fill-text-primary" : "fill-white/85"}`}
                >
                  {n >= QUORUM ? "✓" : `${n}/${QUORUM}`}
                </text>
              )}
            </g>
          );
        })}
        {ping && (
          <circle
            key={ping.key}
            cx={ping.x}
            cy={ping.y}
            r="4"
            className="pointer-events-none fill-white origin-center [transform-box:fill-box] motion-safe:animate-ping"
          />
        )}
      </svg>

      <div className="mt-4 flex items-start justify-between gap-4">
        <p aria-live="polite" className="text-base text-white">
          {mensaje(ultima === null ? null : conteos[ultima])}
        </p>
        <button
          type="button"
          onClick={() => {
            setConteos({});
            setUltima(null);
          }}
          className="shrink-0 rounded-sm text-sm text-white/75 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
        >
          Reiniciar
        </button>
      </div>
    </div>
  );
}
