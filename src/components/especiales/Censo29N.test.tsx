import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { rpc } }));
import { Censo29N } from "./Censo29N";

const datos = {
  oficial: { censo26_residentes: 35_953_542, censo26_exterior: 2_663_407 },
  nacional: { censo23: 35_146_062, crecen: 2_365, bajan: 2_639 },
  cobertura: { con_ambos: 1, municipios: 1, sin_2023: [] },
  provincias: [{ prov: "28", provincia: "Madrid", dif: 807_480, pct: 2.3, faros: 1 }],
  faros: [{ ine: "28001", nombre: "Municipio oficial", provincia: "Madrid", prov: "28", censo23: 100, censo26: 110, dif: 10, pct: 10 }],
  faros_total: 1,
  nota: "Datos oficiales del Ministerio del Interior. Solo restas y porcentajes: no hay estimaciones ni interpretaciones.",
  criterio: "Municipios cuyo censo ha crecido un 10 % o más.",
  fuente: "Ministerio del Interior",
  actualizado: "2026-11-29T12:30:00Z",
};

afterEach(() => { cleanup(); rpc.mockReset(); });
describe("El censo 29-N", () => {
  it("muestra la diferencia nacional calculada y la nota oficial", async () => {
    rpc.mockResolvedValue({ data: datos, error: null });
    render(<Censo29N />);
    expect(await screen.findByText("+807.480")).toBeInTheDocument();
    expect(screen.getByText(/Datos oficiales del Ministerio del Interior/)).toBeInTheDocument();
    expect(screen.getByText(/de 35\.146\.062 a 35\.953\.542/)).toBeInTheDocument();
    expect(screen.getByText("2.365")).toBeInTheDocument();
  });
});
