import { describe, it, expect } from "vitest";
import { escanosBienRepartidos } from "./Acierto29N";
describe("escanosBienRepartidos", () => {
  it("suma el mínimo entre pronóstico y oficial", () => {
    expect(escanosBienRepartidos({ PP: 130, PSOE: 110, VOX: 63 })).toBe(127 + 110 + 63);
  });
});
