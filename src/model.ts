export type Mode = "molecule" | "nanoparticle";
export type Parameters = {
  mode: Mode;
  molecularWeight: number;
  chainLength: number;
  group: string;
  pKa: number;
  logKow: number;
  particleSize: number;
  zeta: number;
  coating: string;
  dissolved: number;
  ph: number;
  doc: number;
  ec: number;
  calcium: number;
  sodium: number;
  diameter: number;
  srl: number;
  surface: number;
  density: number;
  suberin: number;
  lignin: number;
};

export const defaults: Parameters = {
  mode: "molecule",
  molecularWeight: 300,
  chainLength: 6,
  group: "neutral",
  pKa: 4.5,
  logKow: 2.5,
  particleSize: 40,
  zeta: -25,
  coating: "bare",
  dissolved: 10,
  ph: 6.5,
  doc: 15,
  ec: 1.2,
  calcium: 2,
  sodium: 5,
  diameter: 0.5,
  srl: 120,
  surface: 180,
  density: 0.25,
  suberin: 30,
  lignin: 20,
};

export const barrierMeta = [
  {
    name: "Soil availability",
    short: "Availability",
    description:
      "Sorption and aggregation reduce the fraction available to reach the root.",
    tip: "Try lowering hydrophobicity or dissolved organic carbon. For particles, explore size and surface coating.",
  },
  {
    name: "Root surface",
    short: "Root entry",
    description:
      "Size, ionization, and root architecture regulate entry across the root surface.",
    tip: "Try a smaller contaminant, change soil pH, or increase specific root length and root surface area.",
  },
  {
    name: "Endodermis",
    short: "Endodermis",
    description:
      "Suberin, lignin, and root tissue density restrict radial passage toward the stele.",
    tip: "Try reducing suberin or lignin and observe the effect on transport into the vascular tissue.",
  },
  {
    name: "Xylem transport",
    short: "Translocation",
    description: "Retention in root tissue can limit movement into the shoot.",
    tip: "Explore hydrophobicity and ionization. For nanoparticles, compare intact particle transport with the dissolved fraction.",
  },
];

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

/** Heuristic, dimensionless teaching model. Coefficients are illustrative, not calibrated. */
export function simulate(p: Parameters, hours = 72) {
  const ionized =
    p.group === "acid"
      ? 1 / (1 + 10 ** (p.pKa - p.ph))
      : p.group === "amine"
        ? 1 / (1 + 10 ** (p.ph - p.pKa))
        : 0;
  const ionicStrength = p.ec / 5 + p.calcium / 10 + p.sodium / 100;
  const area = clamp(
    Math.sqrt(p.srl / 120) *
      Math.sqrt(p.surface / 180) *
      Math.sqrt(0.5 / p.diameter),
    0.15,
    3,
  );
  const tissue =
    (1 + p.suberin / 32 + p.lignin / 65) * (0.65 + p.density / 0.7);
  let availability: number, entry: number, passage: number, xylem: number;

  if (p.mode === "molecule") {
    const binding =
      10 ** ((p.logKow - 2) * 0.48) * (1 + p.doc / 30) * (1 - ionized * 0.65);
    availability = clamp(
      1 / (1 + binding * 0.23 + ionicStrength * 0.12),
      0.01,
      0.99,
    );
    const sizePenalty =
      Math.max(0, p.molecularWeight - 150) / 550 + p.chainLength / 35;
    const hydrationFactor = p.group === "hydroxyl" ? 0.85 : 1;
    const membraneAffinity =
      (0.35 + 0.65 * Math.exp(-((p.logKow - 2) ** 2) / 8)) * hydrationFactor;
    entry = clamp(
      (area * membraneAffinity) / (1 + sizePenalty + 2.8 * ionized),
      0.015,
      0.98,
    );
    passage = clamp(0.95 / (tissue * (1 + sizePenalty * 0.35)), 0.015, 0.98);
    xylem = clamp(
      0.82 /
        (1 +
          Math.max(0, p.logKow - 1.5) ** 1.5 * 0.36 +
          p.chainLength / 50 +
          ionized * 0.45),
      0.015,
      0.98,
    );
  } else {
    const dissolved = p.dissolved / 100;
    const stabilization =
      p.coating === "peg" ? 0.3 : p.coating === "citrate" ? 0.55 : 1;
    const chargeStability = 1 / (1 + Math.abs(p.zeta) / 13);
    const phDestabilization = 1 + Math.max(0, 6.5 - p.ph) * 0.08;
    const aggregation =
      (p.particleSize / 45) *
      ionicStrength *
      chargeStability *
      stabilization *
      phDestabilization;
    const particleAvailable =
      1 /
      (1 + aggregation * 2 + (p.doc / 100) * (p.coating === "bare" ? 1 : 0.4));
    availability = clamp(
      particleAvailable * (1 - dissolved) + dissolved * 0.88,
      0.01,
      0.99,
    );
    const particleEntry = clamp(
      (area * 0.6) /
        (1 + (p.particleSize / 18) ** 1.35 + Math.max(0, p.zeta) / 40),
      0.01,
      0.98,
    );
    entry = clamp(
      particleEntry * (1 - dissolved) + dissolved * Math.min(0.8, area * 0.65),
      0.01,
      0.98,
    );
    passage = clamp(
      (0.8 / (tissue * (1 + p.particleSize / 75))) * (1 - dissolved) +
        (dissolved * 0.85) / tissue,
      0.01,
      0.98,
    );
    xylem = clamp(
      (0.65 / (1 + p.particleSize / 25)) * (1 - dissolved) + dissolved * 0.75,
      0.01,
      0.98,
    );
  }

  const transmissions = [availability, entry, passage, xylem];
  const resistances = transmissions.map((t) => -Math.log(t));
  const resistanceSum = resistances.reduce((a, b) => a + b, 0);
  const shares = resistances.map((r) => (r / resistanceSum) * 100);
  const dominant = shares.indexOf(Math.max(...shares));
  const accessible = 100 * availability;
  const rate = 0.022 * entry * passage;
  const shootFraction = xylem * 0.62;
  const points = Array.from({ length: 49 }, (_, i) => {
    const time = (hours * i) / 48;
    const total = accessible * (1 - Math.exp(-rate * time));
    const shoot = total * shootFraction * (1 - Math.exp(-time / 20));
    return { time, root: total - shoot, shoot, total };
  });
  const last = points[points.length - 1];
  return {
    ionized,
    transmissions,
    shares,
    dominant,
    accessible,
    points,
    root: last.root,
    shoot: last.shoot,
    total: last.total,
  };
}

export const scenarios: {
  title: string;
  label: string;
  description: string;
  prompt: string;
  params: Partial<Parameters>;
}[] = [
  {
    title: "The pH switch",
    label: "01 · IONIZATION",
    description: "A weak acid in acidic soil. What changes as pH rises?",
    prompt:
      "Increase soil pH from 4 to 8. How does ionization change root entry?",
    params: { group: "acid", pKa: 5, ph: 4, logKow: 2.5 },
  },
  {
    title: "Small particle, big journey",
    label: "02 · NANOPARTICLES",
    description: "Explore how size and coating reshape particle transport.",
    prompt:
      "Increase particle size, then add a PEG coating. Which barrier responds most?",
    params: {
      mode: "nanoparticle",
      particleSize: 20,
      coating: "bare",
      dissolved: 5,
      calcium: 5,
    },
  },
  {
    title: "A root’s protective layer",
    label: "03 · ROOT TRAITS",
    description: "Compare a young, permeable root with a mature root.",
    prompt:
      "Increase suberin from 10% to 80%. Where does the largest resistance shift occur?",
    params: {
      suberin: 10,
      lignin: 10,
      density: 0.15,
      logKow: 1.5,
      molecularWeight: 180,
      chainLength: 2,
    },
  },
];
