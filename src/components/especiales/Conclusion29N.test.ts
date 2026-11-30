import { describe, it, expect, vi } from "vitest";
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
import { csvConclusion } from "./Conclusion29N";

describe("csvConclusion", () => {
  it("usa ; con cabecera en español, coma decimal y vacíos para nulos", () => {
    const csv = csvConclusion([{ ine: "28079", municipio: "Madrid", provincia: "Madrid", electores23: 1000, electores26: 1100, part23: 70.5, part26: 72.25, pp23: 40.1, pp26: 42, primera23: "PP", primera26: "PP", aviso: null }]);
    const [cab, fila] = csv.split("\r\n");
    expect(cab.split(";")[0]).toBe("ine");
    expect(cab).toContain("participacion_29N");
    expect(fila.split(";").slice(0, 7)).toEqual(["28079", "Madrid", "Madrid", "1000", "1100", "70,5", "72,25"]);
    expect(fila.endsWith(";")).toBe(true);
  });
  it("entrecomilla textos con punto y coma", () => {
    expect(csvConclusion([{ municipio: 'A;B "x"' }]).split("\r\n")[1]).toContain('"A;B ""x"""');
  });
});
