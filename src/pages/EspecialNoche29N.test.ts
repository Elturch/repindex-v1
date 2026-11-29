import { describe, expect, it } from "vitest";
import { claveSenado, escanosSenadoOficial } from "./EspecialNoche29N";

describe("Candidaturas oficiales del Senado", () => {
  it("incluye UPN-PP en el PP", () => {
    expect(claveSenado("PP")).toBe("PP");
    expect(claveSenado("UPN-PP")).toBe("PP");
    expect(escanosSenadoOficial([{ siglas: "PP", escanos: 10 }, { siglas: "UPN-PP", escanos: 2 }], "PP")).toBe(12);
  });
  it("incluye SDP, PSC y coaliciones PSOE en el PSOE", () => {
    for (const siglas of ["PSOE", "SDP", "PSC", "PSOE-SUMAR"]) expect(claveSenado(siglas)).toBe("PSOE");
    expect(escanosSenadoOficial([{ siglas: "PSOE", escanos: 10 }, { siglas: "SDP", escanos: 2 }, { siglas: "PSC", escanos: 3 }], "PSOE")).toBe(15);
  });
  it("no atribuye ERC-EH Bildu a ninguno de sus integrantes", () => {
    expect(claveSenado("ERC-EH BILDU")).toBeNull();
    for (const k of ["ERC", "BILDU"]) expect(escanosSenadoOficial([{ siglas: "ERC-EH BILDU", escanos: 4 }], k)).toBe(0);
  });
  it("mapea VOX", () => { expect(claveSenado("VOX")).toBe("VOX"); });
  it("mapea candidaturas JUNTS", () => { expect(claveSenado("JUNTS-JxCAT")).toBe("JUNTS"); });
  it("mapea PNV y EAJ", () => {
    expect(claveSenado("EAJ-PNV")).toBe("PNV");
    expect(claveSenado("EAJ")).toBe("PNV");
  });
  it("deja candidaturas desconocidas sin atribución y sin escaños para otro partido", () => {
    expect(claveSenado("OTRA")).toBeNull();
    expect(escanosSenadoOficial([{ siglas: "OTRA", escanos: 3 }], "VOX")).toBe(0);
  });
});