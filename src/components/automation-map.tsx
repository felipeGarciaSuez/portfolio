import { automationMap as m } from "@/content/now";
import type { Locale } from "@/lib/i18n";

/**
 * Mapa conceptual de cómo automatizo un proceso con un agente de IA.
 *
 * Dos dibujos con los mismos datos, y no uno que se achica: un SVG de ancho
 * fijo escalado a un teléfono deja el texto en 5 px. Desde `lg` va el SVG,
 * con los flujos animados; abajo de eso, la misma idea en una columna HTML.
 *
 * Todo es CSS y SMIL, sin JavaScript en el cliente. Los paquetes que viajan
 * por las líneas se esconden con prefers-reduced-motion (globals.css).
 */
export function AutomationMap({ lang }: { lang: Locale }) {
  return (
    <figure
      className="relative overflow-hidden rounded-2xl border border-line-strong bg-bg"
      aria-labelledby="mapa-ia-titulo"
    >
      {/* Halo de fondo: hace que el mapa se lea como una pieza propia. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-32 mx-auto h-96 max-w-3xl rounded-full opacity-[0.16] blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
        }}
      />

      <figcaption className="relative px-5 pt-7 sm:px-8 sm:pt-9">
        <p className="label text-accent">{m.eyebrow[lang]}</p>
        <h3
          id="mapa-ia-titulo"
          className="mt-3 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl"
        >
          {m.title[lang]}
        </h3>
        <p className="mt-2 max-w-2xl text-ink-2">{m.lede[lang]}</p>
      </figcaption>

      <div className="relative hidden px-6 pb-6 pt-2 lg:block">
        <MapSvg lang={lang} />
      </div>
      <div className="relative px-5 pb-7 pt-6 sm:px-8 lg:hidden">
        <MapStacked lang={lang} />
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop: SVG                                                        */
/* ------------------------------------------------------------------ */

const W = 1120;
const H = 580;

// Columnas
const LEFT_X = 32;
const COL_W = 232;
const RIGHT_X = 856;
const CORE = { x: 392, y: 110, w: 336, h: 310 };
const GATE = { x: 772, y: 150, w: 40, h: 240 };

const sourceY = (i: number) => 134 + i * 60;
const outputY = (i: number) => 134 + i * 68;
const LOOP_Y = 486;
const loopX = (i: number) => 175 + i * 198;

function MapSvg({ lang }: { lang: Locale }) {
  const sourcePaths = m.sources.map((_, i) => {
    const sy = sourceY(i) + 25;
    const ty = 190 + i * 40;
    return `M${LEFT_X + COL_W} ${sy} C${LEFT_X + COL_W + 70} ${sy} ${CORE.x - 70} ${ty} ${CORE.x} ${ty}`;
  });

  const outputPaths = m.outputs.map((_, i) => {
    const sy = 180 + i * 60;
    const ty = outputY(i) + 29;
    const gx = GATE.x + GATE.w;
    return `M${gx} ${sy} C${gx + 24} ${sy} ${RIGHT_X - 24} ${ty} ${RIGHT_X} ${ty}`;
  });

  const interfacePills = pillLayout(lang);
  const interfacePaths = interfacePills.map((p, i) => {
    const sx = p.x + p.w / 2;
    const tx = 470 + i * 90;
    return `M${sx} 68 C${sx} 92 ${tx} 86 ${tx} ${CORE.y}`;
  });

  const loopOutPath = `M470 ${CORE.y + CORE.h} C470 455 ${loopX(0) + 88} 450 ${loopX(0) + 88} ${LOOP_Y}`;
  const loopInPath = `M${loopX(3) + 88} ${LOOP_Y} C${loopX(3) + 88} 450 650 455 650 ${CORE.y + CORE.h}`;
  const coreToGate = `M${CORE.x + CORE.w} 270 L${GATE.x} 270`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-labelledby="mapa-ia-titulo mapa-ia-desc"
    >
      <desc id="mapa-ia-desc">
        {[
          `${m.usedFrom[lang]}: ${m.interfaces.map((i) => i[lang]).join(", ")}.`,
          `${m.contextLabel[lang]}: ${m.sources.map((s) => s.title[lang]).join(", ")}.`,
          `${m.agentName[lang]}, ${m.agentSub[lang]}: skills ${m.skillTree.map((f) => f.file).join(", ")}.`,
          `${m.gate[lang]}.`,
          `${m.outputsLabel[lang]}: ${m.outputs.map((o) => o.title[lang]).join(", ")}.`,
          `${m.loopLabel[lang]}: ${m.loop.map((s) => s.title[lang]).join(" → ")}.`,
        ].join(" ")}
      </desc>

      <defs>
        <pattern id="mapa-puntos" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" className="fill-line" />
        </pattern>
        <radialGradient id="mapa-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mapa-borde" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent)" />
          <stop offset="55%" stopColor="var(--color-accent-dim)" />
          <stop offset="100%" stopColor="var(--color-line-strong)" />
        </linearGradient>
        <linearGradient id="mapa-puerta" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.05" />
        </linearGradient>
        <marker
          id="mapa-flecha"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" className="fill-accent" />
        </marker>
        <radialGradient id="mapa-fade-g" cx="50%" cy="45%" r="65%">
          <stop offset="40%" stopColor="#fff" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
        <mask id="mapa-fade">
          <rect width={W} height={H} fill="url(#mapa-fade-g)" />
        </mask>
      </defs>

      {/* fondo de puntos, desvanecido hacia los bordes */}
      <rect width={W} height={H} fill="url(#mapa-puntos)" mask="url(#mapa-fade)" opacity="0.6" />
      <circle cx="560" cy="265" r="270" fill="url(#mapa-halo)" className="mapa-pulso" />

      {/* ---------------- conexiones (debajo de los nodos) ---------------- */}
      <g fill="none" strokeLinecap="round">
        {[...sourcePaths, ...interfacePaths, ...outputPaths].map((d) => (
          <path key={d} d={d} className="stroke-line-strong" strokeWidth="1.25" />
        ))}
        {[...sourcePaths, ...interfacePaths, ...outputPaths].map((d) => (
          <path key={`f-${d}`} d={d} className="mapa-flujo stroke-accent" strokeWidth="1.25" />
        ))}
        <path
          d={coreToGate}
          className="mapa-flujo stroke-accent"
          strokeWidth="2"
          markerEnd="url(#mapa-flecha)"
        />
        <path d={loopOutPath} className="stroke-accent-dim" strokeWidth="1.5" strokeDasharray="2 6" markerEnd="url(#mapa-flecha)" />
        <path d={loopInPath} className="stroke-accent-dim" strokeWidth="1.5" strokeDasharray="2 6" markerEnd="url(#mapa-flecha)" />
        {m.loop.slice(0, -1).map((_, i) => (
          <path
            key={`loop-${i}`}
            d={`M${loopX(i) + 176} ${LOOP_Y + 30} L${loopX(i + 1) - 4} ${LOOP_Y + 30}`}
            className="stroke-accent-dim"
            strokeWidth="1.5"
            markerEnd="url(#mapa-flecha)"
          />
        ))}
      </g>

      {/* paquetes que viajan: el contexto entra, el trabajo sale */}
      <g className="mapa-paquetes">
        {sourcePaths.map((d, i) => (
          <Packet key={`ps-${i}`} path={d} dur={3.2} begin={i * 0.55} />
        ))}
        {outputPaths.map((d, i) => (
          <Packet key={`po-${i}`} path={d} dur={2.2} begin={1.4 + i * 0.5} />
        ))}
        <Packet path={loopOutPath} dur={2.8} begin={0.8} />
        <Packet path={loopInPath} dur={2.8} begin={2.2} />
      </g>

      {/* ---------------- interfaces ---------------- */}
      <text x="560" y="24" textAnchor="middle" className="fill-ink-3 font-mono" fontSize="10.5" letterSpacing="1.6">
        {m.usedFrom[lang].toUpperCase()}
      </text>
      {interfacePills.map((p) => (
        <g key={p.key}>
          <rect x={p.x} y="34" width={p.w} height="34" rx="17" className="fill-surface stroke-line-strong" />
          <text
            x={p.x + p.w / 2}
            y="56"
            textAnchor="middle"
            className="fill-ink font-mono"
            fontSize="12.5"
          >
            {p.label}
          </text>
        </g>
      ))}

      {/* ---------------- contexto ---------------- */}
      <ColumnLabel x={LEFT_X} text={m.contextLabel[lang]} />
      {m.sources.map((s, i) => (
        <g key={s.title.es}>
          <rect
            x={LEFT_X}
            y={sourceY(i)}
            width={COL_W}
            height="50"
            rx="10"
            className="fill-surface stroke-line"
          />
          <circle cx={LEFT_X + 18} cy={sourceY(i) + 25} r="3.5" className="fill-accent" />
          <text x={LEFT_X + 32} y={sourceY(i) + 22} className="fill-ink" fontSize="14" fontWeight="500">
            {s.title[lang]}
          </text>
          <text x={LEFT_X + 32} y={sourceY(i) + 39} className="fill-ink-3" fontSize="11.5">
            {s.sub[lang]}
          </text>
        </g>
      ))}

      {/* ---------------- el agente ---------------- */}
      <rect
        x={CORE.x}
        y={CORE.y}
        width={CORE.w}
        height={CORE.h}
        rx="18"
        className="fill-surface"
        stroke="url(#mapa-borde)"
        strokeWidth="1.5"
      />
      <text x={CORE.x + 26} y={CORE.y + 32} className="fill-accent font-mono" fontSize="11" letterSpacing="1.8">
        {m.agentLabel[lang].toUpperCase()}
      </text>
      <circle cx={CORE.x + CORE.w - 28} cy={CORE.y + 28} r="5" className="fill-accent" />
      <circle cx={CORE.x + CORE.w - 28} cy={CORE.y + 28} r="5" className="mapa-anillo fill-none stroke-accent" />
      <text x={CORE.x + 26} y={CORE.y + 68} className="fill-ink" fontSize="32" fontWeight="600" letterSpacing="-0.8">
        {m.agentName[lang]}
      </text>
      <text x={CORE.x + 26} y={CORE.y + 90} className="fill-ink-2" fontSize="13">
        {m.agentSub[lang]}
      </text>

      {/* pila de skills */}
      <rect x="436" y="214" width="270" height="176" rx="10" className="fill-surface-2 stroke-line" opacity="0.45" />
      <rect x="426" y="222" width="276" height="176" rx="10" className="fill-surface-2 stroke-line" opacity="0.75" />
      <rect x="416" y="232" width="288" height="170" rx="10" className="fill-bg stroke-line-strong" />
      <text x="432" y="257" className="fill-accent font-mono" fontSize="12.5">
        skills/
      </text>
      <rect x="628" y="243" width="62" height="19" rx="9.5" className="fill-accent-bg stroke-accent-dim" />
      <text x="659" y="256" textAnchor="middle" className="fill-accent font-mono" fontSize="10">
        semver
      </text>
      {m.skillTree.map((f, i) => (
        <g key={f.file}>
          <text x="432" y={283 + i * 20} className="font-mono" fontSize="12">
            <tspan className="fill-ink-3">{i === m.skillTree.length - 1 ? "└─ " : "├─ "}</tspan>
            <tspan className="fill-ink">{f.file}</tspan>
          </text>
          <text x="688" y={283 + i * 20} textAnchor="end" className="fill-ink-3" fontSize="11">
            {f.note[lang]}
          </text>
        </g>
      ))}
      {chipLayout(lang).map(({ key, label, x, w }) => (
        <g key={key}>
          <rect x={x} y="369" width={w} height="20" rx="10" className="fill-surface stroke-line-strong" />
          <text x={x + w / 2} y="383" textAnchor="middle" className="fill-ink-2 font-mono" fontSize="10">
            {label}
          </text>
        </g>
      ))}

      {/* ---------------- control humano ---------------- */}
      <rect
        x={GATE.x}
        y={GATE.y}
        width={GATE.w}
        height={GATE.h}
        rx="20"
        fill="url(#mapa-puerta)"
        className="stroke-accent-dim"
      />
      <path
        d={`M${GATE.x + 13} ${GATE.y + 24} l5 5 l9 -10`}
        fill="none"
        className="stroke-accent"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        transform={`translate(${GATE.x + GATE.w / 2 + 4} ${GATE.y + GATE.h / 2 + 14}) rotate(-90)`}
        textAnchor="middle"
        className="fill-accent font-mono"
        fontSize="10.5"
        letterSpacing="1.8"
      >
        {m.gate[lang].toUpperCase()}
      </text>

      {/* ---------------- procesos ---------------- */}
      <ColumnLabel x={RIGHT_X} text={m.outputsLabel[lang]} />
      {m.outputs.map((o, i) => (
        <g key={o.title.es}>
          <rect
            x={RIGHT_X}
            y={outputY(i)}
            width={COL_W}
            height="58"
            rx="10"
            className="fill-surface stroke-line-strong"
          />
          <rect x={RIGHT_X} y={outputY(i) + 12} width="3" height="34" rx="1.5" className="fill-accent" />
          <text x={RIGHT_X + 18} y={outputY(i) + 23} className="fill-accent font-mono" fontSize="10" letterSpacing="1.2" opacity="0.75">
            {o.sub[lang].toUpperCase()}
          </text>
          <text x={RIGHT_X + 18} y={outputY(i) + 43} className="fill-ink" fontSize="14" fontWeight="500">
            {o.title[lang]}
          </text>
        </g>
      ))}

      {/* ---------------- ciclo de mejora ---------------- */}
      <text x="560" y="462" textAnchor="middle" className="fill-ink-3 font-mono" fontSize="10.5" letterSpacing="1.6">
        ↻ {m.loopLabel[lang].toUpperCase()}
      </text>
      <text x="352" y="446" textAnchor="middle" className="fill-ink-3" fontSize="11" fontStyle="italic">
        {m.loopOut[lang]}
      </text>
      <text x="770" y="446" textAnchor="middle" className="fill-ink-3" fontSize="11" fontStyle="italic">
        {m.loopIn[lang]}
      </text>
      {m.loop.map((step, i) => (
        <g key={step.title.es}>
          <rect
            x={loopX(i)}
            y={LOOP_Y}
            width="176"
            height="60"
            rx="10"
            className="fill-surface stroke-line"
          />
          <text x={loopX(i) + 14} y={LOOP_Y + 24} className="fill-accent font-mono" fontSize="11">
            {String(i + 1).padStart(2, "0")}
          </text>
          <text x={loopX(i) + 38} y={LOOP_Y + 24} className="fill-ink" fontSize="13" fontWeight="500">
            {step.title[lang]}
          </text>
          <text x={loopX(i) + 14} y={LOOP_Y + 45} className="fill-ink-3" fontSize="11.5">
            {step.sub[lang]}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * Las etiquetas de la pila de skills, una al lado de la otra. El ancho se
 * estima por cantidad de caracteres: la fuente es monoespaciada.
 */
/** Las interfaces arriba del núcleo, centradas. Ancho estimado: mono. */
function pillLayout(lang: Locale) {
  const widths = m.interfaces.map((i) => i[lang].length * 7.6 + 30);
  const gap = 12;
  const total = widths.reduce((sum, w) => sum + w, 0) + gap * (widths.length - 1);
  const start = 560 - total / 2;
  return m.interfaces.map((i, n) => ({
    key: i.es,
    label: i[lang],
    w: widths[n],
    x: start + widths.slice(0, n).reduce((sum, w) => sum + w + gap, 0),
  }));
}

function chipLayout(lang: Locale) {
  const widths = m.skillChips.map((chip) => chip[lang].length * 6.1 + 18);
  return m.skillChips.map((chip, i) => ({
    key: chip.es,
    label: chip[lang],
    w: widths[i],
    x: 432 + widths.slice(0, i).reduce((sum, w) => sum + w + 8, 0),
  }));
}

function ColumnLabel({ x, text }: { x: number; text: string }) {
  return (
    <text x={x} y="118" className="fill-ink-3 font-mono" fontSize="10.5" letterSpacing="1.6">
      {text.toUpperCase()}
    </text>
  );
}

/** Un punto que recorre una conexión. SMIL: no necesita JavaScript. */
function Packet({ path, dur, begin }: { path: string; dur: number; begin: number }) {
  return (
    <circle r="3" className="fill-accent" opacity="0">
      <animateMotion path={path} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
      <animate
        attributeName="opacity"
        values="0;1;1;0"
        keyTimes="0;0.1;0.85;1"
        dur={`${dur}s`}
        begin={`${begin}s`}
        repeatCount="indefinite"
      />
    </circle>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile: columna                                                     */
/* ------------------------------------------------------------------ */

function MapStacked({ lang }: { lang: Locale }) {
  return (
    <ol className="grid">
      <Stage label={m.usedFrom[lang]}>
        <ul className="flex flex-wrap gap-2">
          {m.interfaces.map((i) => (
            <li
              key={i.es}
              className="rounded-full border border-line-strong bg-surface px-3 py-1 font-mono text-xs text-ink"
            >
              {i[lang]}
            </li>
          ))}
        </ul>
      </Stage>

      <Stage label={m.contextLabel[lang]}>
        <ul className="grid gap-2">
          {m.sources.map((s) => (
            <li key={s.title.es} className="flex gap-2.5">
              <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              <span>
                <span className="block text-sm text-ink">{s.title[lang]}</span>
                <span className="block text-xs text-ink-3">{s.sub[lang]}</span>
              </span>
            </li>
          ))}
        </ul>
      </Stage>

      <Stage label={m.agentLabel[lang]} highlight>
        <p className="text-2xl font-semibold tracking-tight text-ink">{m.agentName[lang]}</p>
        <p className="text-sm text-ink-2">{m.agentSub[lang]}</p>
        <div className="mt-3 rounded-lg border border-line-strong bg-bg p-3 font-mono text-xs">
          <p className="text-accent">skills/</p>
          <ul className="mt-1.5 grid gap-1">
            {m.skillTree.map((f, i) => (
              <li key={f.file} className="flex justify-between gap-3">
                <span>
                  <span className="text-ink-3">{i === m.skillTree.length - 1 ? "└─ " : "├─ "}</span>
                  <span className="text-ink">{f.file}</span>
                </span>
                <span className="font-sans text-ink-3">{f.note[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      </Stage>

      <li className="relative flex justify-center py-1">
        <span className="rounded-full border border-accent-dim bg-accent-bg px-3 py-1 font-mono text-2xs uppercase tracking-[0.14em] text-accent">
          ✓ {m.gate[lang]}
        </span>
      </li>

      <Stage label={m.outputsLabel[lang]}>
        <ul className="grid gap-2">
          {m.outputs.map((o) => (
            <li key={o.title.es} className="rounded-md border-l-2 border-accent bg-surface/70 px-3 py-2">
              <p className="font-mono text-2xs uppercase tracking-[0.12em] text-accent-dim">{o.sub[lang]}</p>
              <p className="text-sm font-medium text-ink">{o.title[lang]}</p>
            </li>
          ))}
        </ul>
      </Stage>

      <Stage label={`↻ ${m.loopLabel[lang]}`} last>
        <ol className="grid grid-cols-2 gap-2">
          {m.loop.map((step, i) => (
            <li key={step.title.es} className="rounded-md border border-line bg-surface/70 p-2.5">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-0.5 text-sm font-medium leading-snug text-ink">{step.title[lang]}</p>
              <p className="text-xs text-ink-3">{step.sub[lang]}</p>
            </li>
          ))}
        </ol>
      </Stage>
    </ol>
  );
}

function Stage({
  label,
  highlight = false,
  last = false,
  children,
}: {
  label: string;
  highlight?: boolean;
  last?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className="relative">
      <div
        className={`rounded-xl border p-4 ${
          highlight ? "border-accent-dim bg-surface shadow-[0_0_40px_-12px_var(--color-accent)]" : "border-line bg-surface/40"
        }`}
      >
        <p className={`label mb-2.5 ${highlight ? "text-accent" : ""}`}>{label}</p>
        {children}
      </div>
      {!last && (
        <div className="flex justify-center" aria-hidden>
          <span className="mapa-flujo-v h-5 w-px" />
        </div>
      )}
    </li>
  );
}
