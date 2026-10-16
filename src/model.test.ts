import { describe, expect, it } from "vitest";
import { defaults, simulate, type Parameters } from "./model";

describe("teaching model", () => {
  it("starts with zero uptake and conserves the available pool for both contaminant types", () => {
    for (const mode of ["molecule", "nanoparticle"] as const) {
      for (const hours of [24, 72, 168]) {
        const r = simulate({ ...defaults, mode }, hours);
        expect(r.points[0].total).toBe(0);
        expect(r.total).toBeGreaterThan(0);
        expect(r.shares.reduce((a, b) => a + b, 0)).toBeCloseTo(100);
        for (const point of r.points) {
          expect(point.root + point.shoot).toBeCloseTo(point.total);
          expect(point.total).toBeLessThanOrEqual(r.accessible);
          expect(point.root).toBeGreaterThanOrEqual(0);
          expect(point.shoot).toBeGreaterThanOrEqual(0);
        }
      }
    }
  });
  it("responds to weak-acid and weak-base ionization in opposite pH directions", () => {
    const acid = { ...defaults, group: "acid", pKa: 5 };
    expect(simulate({ ...acid, ph: 5 }).ionized).toBeCloseTo(0.5);
    expect(simulate({ ...acid, ph: 8 }).ionized).toBeGreaterThan(
      simulate({ ...acid, ph: 4 }).ionized,
    );
    expect(simulate({ ...acid, ph: 8 }).transmissions[1]).toBeLessThan(
      simulate({ ...acid, ph: 4 }).transmissions[1],
    );
    const base = { ...defaults, group: "amine", pKa: 8 };
    expect(simulate({ ...base, ph: 5 }).ionized).toBeGreaterThan(
      simulate({ ...base, ph: 10 }).ionized,
    );
  });
  it("makes the endodermal barrier stronger as suberin increases", () => {
    const young = simulate({ ...defaults, suberin: 0 });
    const mature = simulate({ ...defaults, suberin: 100 });
    expect(mature.transmissions[2]).toBeLessThan(young.transmissions[2]);
    expect(mature.shoot).toBeLessThan(young.shoot);
  });
  it("distinguishes particle size, surface stabilization, and dissolved material", () => {
    const p: Parameters = { ...defaults, mode: "nanoparticle" };
    expect(simulate({ ...p, particleSize: 10 }).shoot).toBeGreaterThan(
      simulate({ ...p, particleSize: 150 }).shoot,
    );
    expect(simulate({ ...p, coating: "peg" }).accessible).toBeGreaterThan(
      simulate({ ...p, coating: "bare" }).accessible,
    );
    expect(simulate({ ...p, dissolved: 100 }).shoot).toBeGreaterThan(
      simulate({ ...p, dissolved: 0 }).shoot,
    );
  });
  it("keeps extreme supported settings finite, nonnegative, and bounded", () => {
    for (const mode of ["molecule", "nanoparticle"] as const) {
      for (const high of [true, false]) {
        const p: Parameters = {
          ...defaults,
          mode,
          molecularWeight: high ? 1000 : 100,
          chainLength: high ? 20 : 1,
          logKow: high ? 7 : -2,
          particleSize: high ? 200 : 1,
          zeta: high ? 60 : -60,
          dissolved: high ? 100 : 0,
          ph: high ? 10 : 3,
          doc: high ? 100 : 0,
          ec: high ? 5 : 0.1,
          calcium: high ? 10 : 0,
          sodium: high ? 100 : 0,
          diameter: high ? 2 : 0.1,
          srl: high ? 300 : 10,
          surface: high ? 500 : 20,
          density: high ? 0.8 : 0.05,
          suberin: high ? 100 : 0,
          lignin: high ? 100 : 0,
        };
        const r = simulate(p, 168);
        expect(Number.isFinite(r.total)).toBe(true);
        expect(r.total).toBeGreaterThanOrEqual(0);
        expect(r.total).toBeLessThanOrEqual(100);
        expect(r.transmissions.every((t) => t > 0 && t < 1)).toBe(true);
      }
    }
  });
});
