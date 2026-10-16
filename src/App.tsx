import { useEffect, useId, useState, type ReactNode } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Beaker,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  FlaskConical,
  Leaf,
  Menu,
  Microscope,
  Plus,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Sparkles,
  Sprout,
  Trash2,
  Waves,
  X,
} from "lucide-react";
import {
  barrierMeta,
  defaults,
  scenarios,
  simulate,
  type Parameters,
} from "./model";

type Page = "lab" | "notebook" | "guide";
type Tab = "contaminant" | "soil" | "plant";
type Saved = {
  id: string;
  name: string;
  params: Parameters;
  hours: number;
  created: string;
};
const fmt = (n: number) => n.toFixed(1);

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  help,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  help?: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div className="slider-field">
      <div className="field-heading">
        <label htmlFor={id}>
          {label}
          {help && (
            <span className="help" tabIndex={0} role="img" aria-label={help}>
              <CircleHelp size={12} />
              <span className="tooltip">{help}</span>
            </span>
          )}
        </label>
        <output htmlFor={id}>
          {value}
          <span>{unit}</span>
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={
          {
            "--fill": `${((value - min) / (max - min)) * 100}%`,
          } as React.CSSProperties
        }
      />
      <div className="range-ends">
        <span>
          {min}
          {unit && ` ${unit}`}
        </span>
        <span>
          {max}
          {unit && ` ${unit}`}
        </span>
      </div>
    </div>
  );
}

function Select({
  label,
  value,
  children,
  onChange,
}: {
  label: string;
  value: string;
  children: ReactNode;
  onChange: (s: string) => void;
}) {
  const id = useId();
  return (
    <div className="select-field">
      <label htmlFor={id}>{label}</label>
      <div className="select-wrap">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {children}
        </select>
        <ChevronDown size={14} />
      </div>
    </div>
  );
}

function PlantDiagram({
  result,
  mode,
  selected,
  onSelect,
}: {
  result: ReturnType<typeof simulate>;
  mode: string;
  selected: number | null;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="transport-visual">
      <svg
        viewBox="0 0 720 300"
        role="img"
        aria-label="Illustration of contaminant movement from soil through roots to plant shoots"
      >
        <defs>
          <linearGradient id="soil" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#e6e8da" />
            <stop offset="1" stopColor="#f0eee5" />
          </linearGradient>
          <linearGradient id="leaf" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#3c7050" />
            <stop offset="1" stopColor="#8fa87a" />
          </linearGradient>
          <linearGradient id="leafLight" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#6e8e5b" />
            <stop offset="1" stopColor="#acc28b" />
          </linearGradient>
          <linearGradient id="rootGradient" x1="0" x2="1">
            <stop stopColor="#b29b75" />
            <stop offset=".5" stopColor="#d6c4a1" />
            <stop offset="1" stopColor="#9f835e" />
          </linearGradient>
          <marker
            id="arrowGreen"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path
              d="M0 0L10 5L0 10"
              fill="none"
              stroke="#648369"
              strokeWidth="1.6"
            />
          </marker>
          <pattern
            id="soilDots"
            width="33"
            height="29"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="6" cy="8" r="1" fill="#b5b59f" opacity=".4" />
            <circle cx="26" cy="22" r=".7" fill="#b5b59f" opacity=".5" />
          </pattern>
        </defs>
        <rect width="720" height="300" fill="#f7f9f3" />
        <circle cx="361" cy="103" r="87" fill="#edf1e4" />
        <path
          d="M0 164C105 156 184 170 271 162S423 157 501 164S639 159 720 163V300H0Z"
          fill="url(#soil)"
        />
        <path
          d="M0 164C105 156 184 170 271 162S423 157 501 164S639 159 720 163"
          fill="none"
          stroke="#b5bea3"
          strokeWidth="1.4"
        />
        <path d="M0 167H720V300H0Z" fill="url(#soilDots)" />
        <path
          d="M360 164C359 140 357 98 363 51"
          stroke="#6e8656"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M359 128C323 127 292 110 295 78C331 78 357 96 359 128Z"
          fill="url(#leaf)"
        />
        <path
          d="M360 106C393 108 426 83 425 55C391 53 362 75 360 106Z"
          fill="url(#leafLight)"
        />
        <path
          d="M363 73C340 73 320 56 324 32C351 34 367 52 363 73Z"
          fill="url(#leafLight)"
        />
        <path
          d="M365 54C390 53 401 34 399 15C377 19 364 33 365 54Z"
          fill="url(#leaf)"
        />
        <path
          d="M359 128L307 91M362 104L413 65M363 72L333 43M365 54L389 27"
          stroke="#c4d0aa"
          strokeWidth=".9"
          opacity=".55"
        />
        <g stroke="url(#rootGradient)" fill="none" strokeLinecap="round">
          <path
            d="M360 164C358 191 365 210 358 232S348 264 356 290"
            strokeWidth="10"
          />
          <path
            d="M359 183C340 198 325 204 309 226S279 249 259 257M361 196C387 202 405 226 422 241S452 255 469 259"
            strokeWidth="5"
          />
          <path
            d="M356 223C334 230 323 250 311 274M360 231C381 242 392 260 398 284M336 205L311 205L293 216M323 219L318 240L300 253M391 214L415 214L437 228M412 235L408 254L421 275M355 256L336 268L332 287"
            strokeWidth="2.5"
          />
          <path
            d="M285 247L270 244M297 235L289 226M313 253L323 264M379 248L369 268M432 248L445 243M400 270L415 278M338 272L325 273M352 280L367 288"
            strokeWidth="1.2"
          />
        </g>
        <path
          d="M360 233C366 212 358 191 361 167L361 132"
          stroke="#6b8d67"
          strokeWidth="2"
          strokeDasharray="4 5"
          fill="none"
          markerEnd="url(#arrowGreen)"
          opacity={0.3 + result.transmissions[3] * 0.7}
        />
        <g fill="#c28c54" opacity=".8">
          {[
            [84, 199],
            [116, 235],
            [160, 186],
            [184, 252],
            [226, 211],
            [273, 277],
            [493, 194],
            [530, 244],
            [591, 210],
            [628, 270],
            [668, 184],
            [70, 277],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={mode === "nanoparticle" ? 3.8 : 2.6}
            />
          ))}
        </g>
        <g fill="#668f74">
          {[
            [226, 238],
            [272, 208],
            [305, 185],
            [457, 212],
            [493, 264],
            [200, 280],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" />
          ))}
        </g>
        <path
          d="M170 218C214 206 256 202 302 207"
          stroke="#7e9776"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="5 5"
          markerEnd="url(#arrowGreen)"
        />
        <path
          d="M484 236C452 220 409 210 381 205"
          stroke="#7e9776"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="5 5"
          markerEnd="url(#arrowGreen)"
        />
        <g fontFamily="Arial, sans-serif">
          <text x="42" y="43" fontSize="10" fill="#8a9484" letterSpacing="1.7">
            THE UPTAKE PATHWAY
          </text>
          <text x="47" y="111" fontSize="12" fill="#526651">
            Soil solution
          </text>
          <text x="47" y="130" fontSize="10" fill="#87917e">
            {fmt(result.accessible)}% bioavailable
          </text>
          <path
            d="M119 140L145 177"
            stroke="#a3af97"
            fill="none"
            strokeWidth="1"
          />
          <text x="529" y="63" fontSize="12" fill="#526651">
            Into the shoot
          </text>
          <text x="529" y="82" fontSize="10" fill="#87917e">
            Via the xylem stream
          </text>
          <path
            d="M516 77L456 77L418 98"
            fill="none"
            stroke="#a3af97"
            strokeWidth="1"
          />
          <text x="539" y="144" fontSize="9" fill="#9ba38e" letterSpacing="1.4">
            ABOVE GROUND
          </text>
          <text x="539" y="183" fontSize="9" fill="#93977d" letterSpacing="1.4">
            RHIZOSPHERE
          </text>
        </g>
        {[
          { x: 242, y: 229 },
          { x: 312, y: 216 },
          { x: 360, y: 201 },
          { x: 361, y: 145 },
        ].map(({ x, y }, i) => (
          <g
            key={i}
            onClick={() => onSelect(i)}
            tabIndex={0}
            role="button"
            aria-label={`Inspect ${barrierMeta[i].name}`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(i);
              }
            }}
            className="svg-step"
          >
            <circle
              cx={x}
              cy={y}
              r="12"
              fill={
                selected === i || result.dominant === i ? "#b77b4b" : "#fffef9"
              }
              stroke="#ffffff"
              strokeWidth="3"
            />
            <text
              x={x}
              y={y + 3.5}
              textAnchor="middle"
              fontFamily="Arial"
              fontSize="10"
              fontWeight="bold"
              fill={
                selected === i || result.dominant === i ? "#fff" : "#5b7258"
              }
            >
              {i + 1}
            </text>
          </g>
        ))}
      </svg>
      <div className="diagram-legend">
        <span>
          <i className="dot sand" />{" "}
          {mode === "molecule" ? "Contaminant" : "Nanoparticle"}
        </span>
        <span>
          <i className="dot green" /> Available fraction
        </span>
        <span className="schematic">Illustrative · not to scale</span>
      </div>
    </div>
  );
}

function Chart({
  result,
  hours,
  baseline,
}: {
  result: ReturnType<typeof simulate>;
  hours: number;
  baseline: Saved | null;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const [visible, setVisible] = useState({ root: true, shoot: true });
  const past = baseline ? simulate(baseline.params, hours) : null;
  const yMax = Math.max(
    5,
    Math.ceil(Math.max(result.root, result.shoot, past?.shoot ?? 0) / 5) * 5,
  );
  const x = (n: number) => 43 + (n / hours) * 492;
  const y = (n: number) => 157 - (n / yMax) * 137;
  const line = (points: typeof result.points, key: "root" | "shoot") =>
    points
      .map((p, i) => `${i === 0 ? "M" : "L"}${x(p.time)},${y(p[key])}`)
      .join(" ");
  const active = hover === null ? null : result.points[hover];
  return (
    <>
      <div className="chart-legend">
        <button
          className={!visible.root ? "muted" : ""}
          onClick={() => setVisible((v) => ({ ...v, root: !v.root }))}
          aria-pressed={visible.root}
        >
          <i className="line root" />
          Root tissue
        </button>
        <button
          className={!visible.shoot ? "muted" : ""}
          onClick={() => setVisible((v) => ({ ...v, shoot: !v.shoot }))}
          aria-pressed={visible.shoot}
        >
          <i className="line shoot" />
          Shoot tissue
        </button>
        {baseline && (
          <span>
            <i className="line baseline" />
            Saved shoot
          </span>
        )}
      </div>
      <div className="chart-wrap">
        <svg
          viewBox="0 0 560 197"
          className="chart"
          role="img"
          aria-label={`Root and shoot accumulation over ${hours} hours; final root ${fmt(result.root)} percent and shoot ${fmt(result.shoot)} percent of initial dose`}
          onMouseLeave={() => setHover(null)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const chartX = ((e.clientX - rect.left) / rect.width) * 560;
            setHover(
              Math.max(0, Math.min(48, Math.round(((chartX - 43) / 492) * 48))),
            );
          }}
        >
          <defs>
            <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#719982" stopOpacity=".17" />
              <stop offset="1" stopColor="#719982" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <line
                x1="43"
                x2="535"
                y1={y((i * yMax) / 4)}
                y2={y((i * yMax) / 4)}
                stroke="#e9ede7"
                strokeDasharray={i === 0 ? undefined : "3 4"}
              />
              <text
                x="32"
                y={y((i * yMax) / 4) + 3}
                textAnchor="end"
                fontSize="9"
                fill="#8d968d"
              >
                {+((i * yMax) / 4).toFixed(1)}
              </text>
            </g>
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <text
              key={i}
              x={x((i * hours) / 4)}
              y="177"
              textAnchor="middle"
              fontSize="9"
              fill="#8d968d"
            >
              {(i * hours) / 4}h
            </text>
          ))}
          <text
            transform="translate(10,107) rotate(-90)"
            textAnchor="middle"
            fontSize="8"
            fill="#8d968d"
          >
            % OF INITIAL DOSE
          </text>
          {visible.root && (
            <>
              <path
                d={`${line(result.points, "root")}L535,157L43,157Z`}
                fill="url(#chartFill)"
              />
              <path
                d={line(result.points, "root")}
                stroke="#416d54"
                strokeWidth="2.5"
                fill="none"
              />
            </>
          )}
          {visible.shoot && (
            <path
              d={line(result.points, "shoot")}
              stroke="#c7925e"
              strokeWidth="2.5"
              fill="none"
            />
          )}
          {past && (
            <path
              d={line(past.points, "shoot")}
              stroke="#9499a4"
              strokeDasharray="5 4"
              strokeWidth="1.6"
              fill="none"
            />
          )}
          {active && (
            <g>
              <line
                x1={x(active.time)}
                x2={x(active.time)}
                y1="20"
                y2="157"
                stroke="#b2bdae"
                strokeDasharray="3 3"
              />
              {visible.root && (
                <circle
                  cx={x(active.time)}
                  cy={y(active.root)}
                  r="4"
                  fill="#416d54"
                  stroke="white"
                  strokeWidth="2"
                />
              )}
              {visible.shoot && (
                <circle
                  cx={x(active.time)}
                  cy={y(active.shoot)}
                  r="4"
                  fill="#c7925e"
                  stroke="white"
                  strokeWidth="2"
                />
              )}
            </g>
          )}
        </svg>
        {active && (
          <div className="chart-tooltip">
            {fmt(active.time)}h{" "}
            <span>
              Root {fmt(active.root)}% · Shoot {fmt(active.shoot)}%
            </span>
          </div>
        )}
      </div>
    </>
  );
}

function loadSaved(): Saved[] {
  try {
    const raw = JSON.parse(
      localStorage.getItem("rhizolab-experiments") || "[]",
    );
    return Array.isArray(raw)
      ? raw.filter(
          (v) =>
            v &&
            typeof v.name === "string" &&
            typeof v.id === "string" &&
            typeof v.created === "string" &&
            [24, 72, 168].includes(v.hours) &&
            Object.keys(defaults).every(
              (k) =>
                typeof v.params?.[k] === typeof defaults[k as keyof Parameters],
            ),
        )
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [params, setParams] = useState<Parameters>({ ...defaults });
  const [tab, setTab] = useState<Tab>("contaminant");
  const [page, setPage] = useState<Page>("lab");
  const [hours, setHours] = useState(72);
  const [saved, setSaved] = useState<Saved[]>(loadSaved);
  const [modal, setModal] = useState<"save" | "scenarios" | null>(null);
  const [name, setName] = useState("");
  const [toast, setToast] = useState("");
  const [baseline, setBaseline] = useState<Saved | null>(null);
  const [scenario, setScenario] = useState<number | null>(null);
  const [selectedBarrier, setSelectedBarrier] = useState<number | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const result = simulate(params, hours);
  const insightIndex = selectedBarrier ?? result.dominant;
  const update = <K extends keyof Parameters>(key: K, value: Parameters[K]) =>
    setParams((p) => ({ ...p, [key]: value }));
  const slider = (
    key: keyof Parameters,
    label: string,
    min: number,
    max: number,
    step: number,
    unit?: string,
    help?: string,
  ) => (
    <Slider
      key={key}
      label={label}
      value={params[key] as number}
      min={min}
      max={max}
      step={step}
      unit={unit}
      help={help}
      onChange={(v) => update(key, v)}
    />
  );

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);
  useEffect(() => {
    if (modal) {
      const handle = (e: KeyboardEvent) => {
        if (e.key === "Escape") setModal(null);
      };
      document.addEventListener("keydown", handle);
      return () => document.removeEventListener("keydown", handle);
    }
  }, [modal]);

  function persist(next: Saved[]) {
    try {
      localStorage.setItem("rhizolab-experiments", JSON.stringify(next));
      setSaved(next);
      return true;
    } catch {
      setToast(
        "Browser storage is unavailable. Export your results to keep them.",
      );
      return false;
    }
  }
  function saveExperiment(e: React.FormEvent) {
    e.preventDefault();
    const entry = {
      id: crypto.randomUUID(),
      name:
        name.trim() ||
        `Experiment ${String(saved.length + 1).padStart(2, "0")}`,
      params: { ...params },
      hours,
      created: new Date().toISOString(),
    };
    if (persist([...saved, entry])) {
      setModal(null);
      setToast("Experiment saved to your notebook");
    }
  }
  function reset() {
    setParams({ ...defaults });
    setHours(72);
    setBaseline(null);
    setScenario(null);
    setSelectedBarrier(null);
    setToast("Parameters restored to the starting experiment");
  }
  function exportCsv() {
    const rows = [
      "RhizoLab — illustrative teaching model; not a validated prediction",
      "Parameter,Value",
      ...Object.entries(params).map(([k, v]) => `${k},${v}`),
      "",
      "Time (h),Root (% initial dose),Shoot (% initial dose),Total (% initial dose)",
      ...result.points.map(
        (p) =>
          `${p.time},${p.root.toFixed(4)},${p.shoot.toFixed(4)},${p.total.toFixed(4)}`,
      ),
    ];
    const url = URL.createObjectURL(
      new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "rhizolab-experiment.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setToast("Experiment data exported as CSV");
  }
  function changePage(next: Page) {
    setPage(next);
    setMobileNav(false);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "open" : ""}`}>
        <a
          href="#"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            changePage("lab");
          }}
        >
          <span className="brand-icon">
            <Sprout size={24} strokeWidth={1.8} />
          </span>
          rhizo<span className="brand-light">lab</span>
          <span className="brand-period">.</span>
        </a>
        <div className="sidebar-caption">A WORLD BELOW THE SURFACE</div>
        <div className="nav-label">YOUR WORKSPACE</div>
        <nav aria-label="Main navigation">
          <button
            onClick={() => changePage("lab")}
            className={page === "lab" ? "active" : ""}
          >
            <FlaskConical size={18} />
            The laboratory
            <span className="nav-active-dot" />
          </button>
          <button
            onClick={() => changePage("notebook")}
            className={page === "notebook" ? "active" : ""}
          >
            <BookOpen size={18} />
            Experiment notebook<span className="count">{saved.length}</span>
          </button>
          <button
            onClick={() => changePage("guide")}
            className={page === "guide" ? "active" : ""}
          >
            <Microscope size={18} />
            Model & field guide
          </button>
        </nav>
        <div className="sidebar-challenge">
          <div className="challenge-icon">
            <Sparkles size={19} />
          </div>
          <h3>Follow your curiosity.</h3>
          <p>One small change can reveal a whole new pathway.</p>
          <button
            onClick={() => {
              setModal("scenarios");
              setMobileNav(false);
            }}
          >
            Try a guided experiment <ArrowUpRight size={15} />
          </button>
          <div className="root-decoration">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="sidebar-bottom">
          <span className="model-badge">
            <span />
            Built for exploration
          </span>
          <p>A simplified model. A deeper understanding.</p>
          <span className="version">RHIZOLAB / VERSION 1.0</span>
        </div>
      </aside>
      {mobileNav && (
        <button
          className="nav-scrim"
          aria-label="Close navigation"
          onClick={() => setMobileNav(false)}
        />
      )}
      <div className="workspace">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="mobile-menu"
              aria-label="Open navigation"
              onClick={() => setMobileNav(true)}
            >
              <Menu size={20} />
            </button>
            <span>Workspace</span>
            <ChevronRight size={13} />
            <strong>
              {page === "lab"
                ? "The laboratory"
                : page === "notebook"
                  ? "Experiment notebook"
                  : "Model & field guide"}
            </strong>
          </div>
          <div className="topbar-right">
            <span className="live-dot" /> Interactive learning environment{" "}
            <span className="avatar">RL</span>
          </div>
        </header>
        <main>
          <div className="page-intro">
            <div>
              <div className="eyebrow">
                <span /> THE VIRTUAL CONTAMINANT LAB
              </div>
              <h1>
                {page === "lab" ? (
                  <>
                    From soil to <span>shoot.</span>
                  </>
                ) : page === "notebook" ? (
                  <>
                    Your experiment <span>notebook.</span>
                  </>
                ) : (
                  <>
                    A closer look <span>below.</span>
                  </>
                )}
              </h1>
              <p>
                {page === "lab"
                  ? "Discover how chemistry, soil, and roots shape the journey of a contaminant."
                  : page === "notebook"
                    ? "Keep your observations. Compare conditions. Find the connections."
                    : "Understand the pathways, assumptions, and ideas behind your experiments."}
              </p>
            </div>
            <div className="intro-actions">
              {page === "lab" ? (
                <>
                  <button
                    className="button secondary guide-button"
                    onClick={() => changePage("guide")}
                  >
                    <BookOpen size={16} />
                    Field guide
                  </button>
                  <button
                    className="button primary"
                    onClick={() => {
                      setName(
                        `Experiment ${String(saved.length + 1).padStart(2, "0")}`,
                      );
                      setModal("save");
                    }}
                  >
                    <Plus size={17} />
                    Save experiment
                  </button>
                </>
              ) : (
                <button
                  className="button primary"
                  onClick={() => changePage("lab")}
                >
                  <FlaskConical size={16} />
                  Back to the lab
                </button>
              )}
            </div>
          </div>

          {page === "lab" && (
            <>
              <div className="workspace-toolbar">
                <div className="workspace-title">
                  <span className="section-num">01</span> EXPLORATION WORKSPACE{" "}
                  <span className="toolbar-separator" />
                  <span className="live-tag">
                    <span />
                    Live simulation
                  </span>
                </div>
                <button
                  className="text-button"
                  onClick={() => setModal("scenarios")}
                >
                  Explore guided scenarios <ArrowRight size={15} />
                </button>
              </div>
              {scenario !== null && (
                <div className="scenario-banner">
                  <Sparkles size={18} />
                  <div>
                    <strong>{scenarios[scenario].title}</strong>
                    <span>{scenarios[scenario].prompt}</span>
                  </div>
                  <button
                    aria-label="Dismiss scenario"
                    onClick={() => setScenario(null)}
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
              {baseline && (
                <div className="compare-banner">
                  <BookOpen size={16} />
                  <span>
                    Comparing shoot accumulation with{" "}
                    <strong>{baseline.name}</strong>
                  </span>
                  <button onClick={() => setBaseline(null)}>
                    <X size={14} />
                    Clear
                  </button>
                </div>
              )}
              <div className="lab-layout">
                <section
                  className="card parameters"
                  aria-labelledby="parameter-title"
                >
                  <div className="card-heading">
                    <div>
                      <SlidersHorizontal size={17} />
                      <h2 id="parameter-title">Set the conditions</h2>
                    </div>
                    <button
                      className="icon-button"
                      onClick={reset}
                      title="Reset all parameters"
                      aria-label="Reset all parameters"
                    >
                      <RotateCcw size={16} />
                    </button>
                  </div>
                  <div className="mode-toggle" aria-label="Contaminant type">
                    <button
                      className={params.mode === "molecule" ? "selected" : ""}
                      aria-pressed={params.mode === "molecule"}
                      onClick={() => update("mode", "molecule")}
                    >
                      <Atom size={16} />
                      Molecule
                    </button>
                    <button
                      className={
                        params.mode === "nanoparticle" ? "selected" : ""
                      }
                      aria-pressed={params.mode === "nanoparticle"}
                      onClick={() => update("mode", "nanoparticle")}
                    >
                      <span className="nano-icon" aria-hidden="true">
                        ⁙
                      </span>
                      Nanoparticle
                    </button>
                  </div>
                  <div
                    className="parameter-tabs"
                    role="tablist"
                    aria-label="Parameter category"
                  >
                    {(["contaminant", "soil", "plant"] as Tab[]).map((t, i) => (
                      <button
                        key={t}
                        role="tab"
                        aria-selected={tab === t}
                        aria-controls={`panel-${t}`}
                        id={`tab-${t}`}
                        onClick={() => setTab(t)}
                        className={tab === t ? "active" : ""}
                      >
                        {
                          [
                            <Atom size={14} />,
                            <Waves size={14} />,
                            <Sprout size={14} />,
                          ][i]
                        }
                        {t === "contaminant"
                          ? "Contaminant"
                          : t === "soil"
                            ? "Soil"
                            : "Plant"}
                      </button>
                    ))}
                  </div>
                  <div
                    className="parameter-body"
                    role="tabpanel"
                    id={`panel-${tab}`}
                    aria-labelledby={`tab-${tab}`}
                  >
                    <div className="parameter-subheading">
                      <span>
                        {tab === "contaminant"
                          ? params.mode === "molecule"
                            ? "MOLECULAR PROPERTIES"
                            : "PARTICLE PROPERTIES"
                          : tab === "soil"
                            ? "THE SOIL ENVIRONMENT"
                            : "ROOT ARCHITECTURE & ANATOMY"}
                      </span>
                      <span>
                        {tab === "contaminant"
                          ? "01"
                          : tab === "soil"
                            ? "02"
                            : "03"}
                      </span>
                    </div>
                    {tab === "contaminant" &&
                      (params.mode === "molecule" ? (
                        <>
                          {slider(
                            "molecularWeight",
                            "Molecular size",
                            100,
                            1000,
                            10,
                            "Da",
                            "Molecular weight is used as a rough proxy for molecular size.",
                          )}
                          {slider(
                            "chainLength",
                            "Carbon chain length",
                            1,
                            20,
                            1,
                            "C",
                            "An independent chain-length descriptor; longer chains increase retention in this model.",
                          )}
                          <Select
                            label="Functional group"
                            value={params.group}
                            onChange={(v) => update("group", v)}
                          >
                            <option value="neutral">
                              Non-ionizing / neutral
                            </option>
                            <option value="hydroxyl">
                              Hydroxyl (non-ionizing here)
                            </option>
                            <option value="acid">Carboxyl (weak acid)</option>
                            <option value="amine">Amine (weak base)</option>
                          </Select>
                          {params.group !== "neutral" &&
                            params.group !== "hydroxyl" &&
                            slider(
                              "pKa",
                              "Dissociation constant (pKa)",
                              2,
                              12,
                              0.1,
                              undefined,
                              "Ionized fraction is calculated from pKa and soil pH using Henderson–Hasselbalch.",
                            )}
                          {slider(
                            "logKow",
                            "Hydrophobicity",
                            -2,
                            7,
                            0.1,
                            "log Kₒw",
                            "Higher values favor organic matter and root tissue partitioning.",
                          )}
                          <div className="speciation">
                            <span>
                              <i className="dot green" />
                              Ionized at pH {params.ph}
                            </span>
                            <strong>{Math.round(result.ionized * 100)}%</strong>
                          </div>
                        </>
                      ) : (
                        <>
                          {slider(
                            "particleSize",
                            "Particle diameter",
                            1,
                            200,
                            1,
                            "nm",
                          )}
                          {slider(
                            "zeta",
                            "Zeta potential",
                            -60,
                            60,
                            1,
                            "mV",
                            "Larger absolute potentials stabilize particles in this simplified model; positive charge also increases root surface retention.",
                          )}
                          <Select
                            label="Surface coating"
                            value={params.coating}
                            onChange={(v) => update("coating", v)}
                          >
                            <option value="bare">
                              Uncoated / bare surface
                            </option>
                            <option value="citrate">Citrate coating</option>
                            <option value="peg">PEG coating</option>
                          </Select>
                          {slider(
                            "dissolved",
                            "Dissolved fraction",
                            0,
                            100,
                            1,
                            "%",
                            "The dissolved fraction follows a separate, simplified ionic pathway. Element-specific chemistry is not represented.",
                          )}
                          <div className="speciation">
                            <span>
                              <i className="dot sand" />
                              Intact particles
                            </span>
                            <strong>{100 - params.dissolved}%</strong>
                          </div>
                        </>
                      ))}
                    {tab === "soil" && (
                      <>
                        {slider("ph", "Soil pH", 3, 10, 0.1)}
                        {slider(
                          "doc",
                          "Dissolved organic carbon",
                          0,
                          100,
                          1,
                          "mg/L",
                        )}
                        {slider(
                          "ec",
                          "Electrical conductivity",
                          0.1,
                          5,
                          0.1,
                          "dS/m",
                        )}
                        {slider("calcium", "Calcium (Ca²⁺)", 0, 10, 0.1, "mM")}
                        {slider(
                          "sodium",
                          "Sodium (Na⁺)",
                          0,
                          100,
                          1,
                          "mM",
                          "A representative major monovalent ion. EC represents additional ionic effects; these inputs are not a full speciation calculation.",
                        )}
                      </>
                    )}
                    {tab === "plant" && (
                      <>
                        {slider(
                          "diameter",
                          "Mean root diameter",
                          0.1,
                          2,
                          0.05,
                          "mm",
                        )}
                        {slider(
                          "srl",
                          "Specific root length",
                          10,
                          300,
                          5,
                          "m/g",
                        )}
                        {slider(
                          "surface",
                          "Root surface / dry mass",
                          20,
                          500,
                          10,
                          "cm²/g",
                        )}
                        {slider(
                          "density",
                          "Root tissue density",
                          0.05,
                          0.8,
                          0.01,
                          "g/cm³",
                        )}
                        {slider(
                          "suberin",
                          "Relative suberin abundance",
                          0,
                          100,
                          1,
                          "%",
                        )}
                        {slider(
                          "lignin",
                          "Relative lignin abundance",
                          0,
                          100,
                          1,
                          "%",
                        )}
                      </>
                    )}
                  </div>
                  <div className="parameter-hint">
                    <Sparkles size={15} />
                    <p>
                      Change one variable at a time.
                      <br />
                      <strong>Watch the pathway respond.</strong>
                    </p>
                  </div>
                </section>
                <div className="results-column">
                  <section className="card pathway-card">
                    <div className="card-heading">
                      <div>
                        <span className="mini-circle">
                          <Sprout size={15} />
                        </span>
                        <h2>The uptake pathway</h2>
                      </div>
                      <span className="subtle-tag">SOIL → ROOT → SHOOT</span>
                    </div>
                    <PlantDiagram
                      result={result}
                      mode={params.mode}
                      selected={selectedBarrier}
                      onSelect={(i) =>
                        setSelectedBarrier(i === selectedBarrier ? null : i)
                      }
                    />
                    <div className="barrier-grid">
                      {barrierMeta.map((b, i) => (
                        <button
                          key={b.name}
                          className={`barrier ${result.dominant === i ? "dominant" : ""} ${selectedBarrier === i ? "inspected" : ""}`}
                          onClick={() =>
                            setSelectedBarrier(i === selectedBarrier ? null : i)
                          }
                          aria-pressed={selectedBarrier === i}
                        >
                          <span className="barrier-top">
                            <span>0{i + 1}</span>
                            {result.dominant === i ? (
                              <span className="dominant-tag">DOMINANT</span>
                            ) : (
                              <ArrowRight size={12} />
                            )}
                          </span>
                          <strong>{b.short}</strong>
                          <div className="barrier-meter">
                            <span style={{ width: `${result.shares[i]}%` }} />
                          </div>
                          <span className="barrier-share">
                            {Math.round(result.shares[i])}% of resistance
                          </span>
                        </button>
                      ))}
                    </div>
                  </section>
                  <div className="lower-results">
                    <section className="card accumulation-card">
                      <div className="card-heading">
                        <div>
                          <h2>Uptake over time</h2>
                        </div>
                        <div
                          className="time-toggle"
                          aria-label="Simulation duration"
                        >
                          {[24, 72, 168].map((h) => (
                            <button
                              key={h}
                              aria-pressed={hours === h}
                              onClick={() => setHours(h)}
                              className={hours === h ? "active" : ""}
                            >
                              {h === 168 ? "7d" : `${h}h`}
                            </button>
                          ))}
                        </div>
                      </div>
                      <Chart
                        result={result}
                        hours={hours}
                        baseline={baseline}
                      />
                      <div className="chart-footer">
                        <span>Initial dose normalized to 100%</span>
                        <button onClick={exportCsv}>
                          <ArrowDownToLine size={13} />
                          Export data
                        </button>
                      </div>
                    </section>
                    <section className="insight-card">
                      <div className="insight-eyebrow">
                        <Sparkles size={14} />
                        {selectedBarrier === null
                          ? "WHAT’S LIMITING UPTAKE?"
                          : "PATHWAY UNDER THE LENS"}
                      </div>
                      <h3>{barrierMeta[insightIndex].name}</h3>
                      <p>{barrierMeta[insightIndex].description}</p>
                      <div className="insight-stat">
                        <strong>
                          {fmt(result.shoot)}
                          <small>%</small>
                        </strong>
                        <span>
                          of the initial dose
                          <br />
                          reaches the shoot at{" "}
                          {hours === 168 ? "7 days" : `${hours}h`}
                        </span>
                      </div>
                      <button onClick={() => changePage("guide")}>
                        Understand the model <ArrowUpRight size={14} />
                      </button>
                    </section>
                  </div>
                </div>
              </div>
              <div className="bottom-note">
                <span>
                  <CircleHelp size={14} />
                  <strong>A model for asking better questions.</strong> Results
                  are illustrative, not predictions for a specific contaminant
                  or plant.
                </span>
                <button onClick={() => changePage("guide")}>
                  Model assumptions <ArrowUpRight size={13} />
                </button>
              </div>
            </>
          )}

          {page === "notebook" && (
            <section className="notebook">
              <div className="workspace-toolbar">
                <div className="workspace-title">
                  <span className="section-num">02</span> SAVED EXPERIMENTS{" "}
                  <span className="notebook-total">{saved.length}</span>
                </div>
                <span className="small-muted">Saved in this browser</span>
              </div>
              {saved.length === 0 ? (
                <div className="empty-state card">
                  <BookOpen size={36} strokeWidth={1.3} />
                  <h2>Your next discovery belongs here.</h2>
                  <p>
                    Save an experiment in the laboratory to keep its conditions
                    and compare the results.
                  </p>
                  <button
                    className="button primary"
                    onClick={() => changePage("lab")}
                  >
                    Start exploring <ArrowRight size={16} />
                  </button>
                </div>
              ) : (
                <div className="saved-grid">
                  {saved.map((entry) => {
                    const r = simulate(entry.params, entry.hours);
                    return (
                      <article className="card saved-card" key={entry.id}>
                        <div className="saved-card-top">
                          <span className="saved-icon">
                            {entry.params.mode === "molecule" ? (
                              <Atom size={20} />
                            ) : (
                              <Beaker size={20} />
                            )}
                          </span>
                          <button
                            className="icon-button"
                            aria-label={`Delete ${entry.name}`}
                            onClick={() => {
                              persist(saved.filter((s) => s.id !== entry.id));
                              if (baseline?.id === entry.id) setBaseline(null);
                            }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <span className="eyebrow">
                          {entry.params.mode} · {entry.hours}H
                        </span>
                        <h2>{entry.name}</h2>
                        <p>
                          {new Date(entry.created).toLocaleDateString(
                            undefined,
                            { month: "short", day: "numeric", year: "numeric" },
                          )}
                        </p>
                        <div className="saved-metrics">
                          <div>
                            <strong>{fmt(r.shoot)}%</strong>
                            <span>Shoot accumulation</span>
                          </div>
                          <div>
                            <strong>{entry.params.ph}</strong>
                            <span>Soil pH</span>
                          </div>
                        </div>
                        <div className="saved-barrier">
                          Dominant barrier{" "}
                          <strong>{barrierMeta[r.dominant].name}</strong>
                        </div>
                        <div className="saved-actions">
                          <button
                            className="button secondary"
                            onClick={() => {
                              setBaseline(entry);
                              changePage("lab");
                            }}
                          >
                            Compare
                          </button>
                          <button
                            className="button primary"
                            onClick={() => {
                              setParams({ ...entry.params });
                              setHours(entry.hours);
                              setSelectedBarrier(null);
                              setScenario(null);
                              changePage("lab");
                              setToast(`Loaded ${entry.name}`);
                            }}
                          >
                            Load experiment <ArrowRight size={14} />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {page === "guide" && (
            <div className="guide-content">
              <div className="guide-lead">
                <div>
                  <span className="eyebrow">A TOOL FOR EXPLORATION</span>
                  <h2>Four barriers. One connected journey.</h2>
                  <p>
                    Contaminants must be available in soil solution, enter a
                    root, cross its internal tissues, and travel through the
                    xylem. Change a condition to explore which stage contributes
                    most to the modeled resistance.
                  </p>
                </div>
                <Sprout size={92} strokeWidth={1} />
              </div>
              <div className="guide-barriers">
                {barrierMeta.map((b, i) => (
                  <article className="card" key={b.name}>
                    <span className="section-num">0{i + 1}</span>
                    <h3>{b.name}</h3>
                    <p>{b.description}</p>
                    <div className="guide-tip">
                      <Sparkles size={14} />
                      <span>{b.tip}</span>
                    </div>
                  </article>
                ))}
              </div>
              <section className="card model-method">
                <div className="card-heading">
                  <div>
                    <Microscope size={18} />
                    <h2>Inside the teaching model</h2>
                  </div>
                  <span className="subtle-tag">HEURISTIC · UNCALIBRATED</span>
                </div>
                <div className="method-body">
                  <h3>What the numbers mean</h3>
                  <p>
                    Each barrier has a dimensionless transmission factor, T,
                    between 0 and 1. We express its relative resistance as
                    −ln(T) divided by the sum of all four resistances.
                    “Dominant” means the largest relative resistance; it does
                    not mean transport stops at that stage.
                  </p>
                  <div className="formula">
                    Relative resistanceᵢ = −ln(Tᵢ) / Σ −ln(Tⱼ)
                  </div>
                  <p>
                    The initial contaminant dose is normalized to 100%. The
                    available pool is 100 × soil availability. Total plant
                    uptake follows a first-order curve with rate 0.022 × root
                    entry × endodermal passage h⁻¹. A delayed fraction moves
                    into the shoot based on the xylem transmission factor. Root
                    + shoot never exceeds the available pool. The model does not
                    resolve desorption or a full soil mass balance.
                  </p>
                  <h3>Molecules and ionization</h3>
                  <p>
                    Molecular weight proxies size. Chain length and log Kₒw
                    affect retention; molecular size and neutral fraction affect
                    entry. Weak-acid and weak-base ionization use
                    Henderson–Hasselbalch with the selected pKa and soil pH.
                    Neutral and hydroxyl groups are treated as non-ionizing in
                    this pH range. Hydroxyl groups apply an illustrative 15%
                    reduction to membrane affinity to represent hydration; this
                    is a teaching assumption rather than a universal chemical
                    rule. Adjust log Kₒw independently to explore
                    hydrophobicity.
                  </p>
                  <h3>Nanoparticles and dissolved material</h3>
                  <p>
                    Size, zeta potential, coating, ionic conditions, and DOC
                    affect simplified aggregation and entry factors. PEG and
                    citrate stabilize particles relative to bare surfaces. The
                    dissolved percentage mixes a separate, more mobile ionic
                    pathway into each effective transmission factor. It is a
                    teaching approximation: particle and dissolved species are
                    not dynamically tracked or re-equilibrated.
                  </p>
                  <h3>Root traits and soil conditions</h3>
                  <p>
                    Specific root length, surface area per dry mass, and smaller
                    diameter increase an effective root-contact factor. Suberin,
                    lignin, and tissue density increase the endodermal barrier.
                    These traits are independently adjustable even though they
                    often covary in real roots. EC, Ca²⁺, and Na⁺ combine into a
                    heuristic ionic-effects index; it is not measured ionic
                    strength. Suberin and lignin percentages represent relative
                    abundance indices, not measured tissue composition.
                  </p>
                  <h3>Where this model stops</h3>
                  <p>
                    All coefficients are illustrative and have not been fitted
                    to experimental data. Temperature, transpiration,
                    species-specific transporters, metabolism, active uptake,
                    microbial activity, time-varying dissolution, and detailed
                    ion speciation are omitted. DOC can either stabilize or
                    destabilize particles in real systems; this model uses only
                    a simplified retention effect. Results cannot establish food
                    safety, field uptake, or regulatory risk.
                  </p>
                  <div className="guide-reference">
                    <BookOpen size={18} />
                    <div>
                      <strong>Suggested background reading</strong>
                      <p>
                        Briggs, Bromilow & Evans (1982),{" "}
                        <em>
                          Relationships between lipophilicity and root uptake
                          and translocation of non-ionised chemicals by barley.
                        </em>{" "}
                        Plant-particle interactions: Ma et al. (2010),{" "}
                        <em>
                          Engineered nanoparticles: their impact on the
                          environment and plants.
                        </em>{" "}
                        Chemosphere. These inform the teaching concepts; they do
                        not validate these equations.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
              <button
                className="button primary"
                onClick={() => changePage("lab")}
              >
                Put the ideas into practice <ArrowRight size={16} />
              </button>
            </div>
          )}
          <footer className="page-footer">
            <span>
              rhizolab. <i>Rooted in curiosity.</i>
            </span>
            <span>AN INTERACTIVE ENVIRONMENTAL SCIENCE LAB</span>
          </footer>
        </main>
      </div>
      {toast && (
        <div className="toast" role="status">
          <Check size={17} />
          {toast}
          <button
            aria-label="Dismiss notification"
            onClick={() => setToast("")}
          >
            <X size={14} />
          </button>
        </div>
      )}
      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div
            className={`modal ${modal === "scenarios" ? "scenario-modal" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === "Tab") {
                const focusable =
                  e.currentTarget.querySelectorAll<HTMLElement>(
                    "button, input",
                  );
                const first = focusable[0],
                  last = focusable[focusable.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                  e.preventDefault();
                  last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                  e.preventDefault();
                  first.focus();
                }
              }
            }}
          >
            <button
              className="modal-close icon-button"
              aria-label="Close dialog"
              onClick={() => setModal(null)}
            >
              <X size={20} />
            </button>
            {modal === "save" ? (
              <>
                <span className="modal-icon">
                  <BookOpen size={25} />
                </span>
                <span className="eyebrow">KEEP YOUR DISCOVERY</span>
                <h2 id="modal-title">A page in your notebook.</h2>
                <p>
                  Save these conditions and come back to compare your next
                  experiment.
                </p>
                <form onSubmit={saveExperiment}>
                  <label htmlFor="experiment-name">Experiment name</label>
                  <input
                    id="experiment-name"
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={80}
                    required
                  />
                  <div className="save-summary">
                    <span>
                      {params.mode === "molecule" ? "Molecule" : "Nanoparticle"}
                    </span>
                    <span>pH {params.ph}</span>
                    <span>{hours} hours</span>
                  </div>
                  <button className="button primary" type="submit">
                    <Save size={16} />
                    Save to notebook
                  </button>
                  <small>Stored locally in this browser.</small>
                </form>
              </>
            ) : (
              <>
                <span className="eyebrow">LET CURIOSITY LEAD</span>
                <h2 id="modal-title">Start with a good question.</h2>
                <p>
                  A few small experiments to help you see the bigger picture.
                </p>
                <div className="scenario-list">
                  {scenarios.map((s, i) => (
                    <button
                      key={s.title}
                      autoFocus={i === 0}
                      onClick={() => {
                        setParams({ ...defaults, ...s.params });
                        setHours(72);
                        setScenario(i);
                        setSelectedBarrier(null);
                        setBaseline(null);
                        setTab("contaminant");
                        setModal(null);
                        changePage("lab");
                      }}
                    >
                      <span className="scenario-index">0{i + 1}</span>
                      <div>
                        <span className="eyebrow">
                          {s.label.split(" · ")[1]}
                        </span>
                        <h3>{s.title}</h3>
                        <p>{s.description}</p>
                      </div>
                      <ArrowUpRight size={19} />
                    </button>
                  ))}
                </div>
                <div className="scenario-foot">
                  <Leaf size={15} />
                  Each scenario starts fresh. Save your current experiment
                  first.
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
