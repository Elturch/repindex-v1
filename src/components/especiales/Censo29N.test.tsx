import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { rpc } }));
import { Censo29N, csvCensoMunicipal } from "./Censo29N";

const datos = {
  oficial: { censo23_residentes: 35_140_881, censo26_residentes: 35_953_542, censo23_exterior: 2_328_261, censo26_exterior: 2_663_407, censo23_total: 37_469_142, censo26_total: 38_616_949, nuevos_electores: 1_615_034, fuente: "Dosier oficial del Ministerio del Interior", url: "https://www.interior.gob.es/dosier.pdf" },
  nacional: { censo23: 35_146_062, crecen: 2_365, bajan: 2_639 },
  cobertura: { con_ambos: 1, municipios: 1, sin_2023: [] },
  provincias: [{ prov: "28", provincia: "Madrid", dif: 807_480, pct: 2.3, faros: 1 }],
  faros: [{ ine: "28001", nombre: "Municipio oficial", provincia: "Madrid", prov: "28", censo23: 100, censo26: 110, dif: 10, pct: 10 }],
  faros_total: 1,
  nota: "Datos oficiales del Ministerio del Interior. Solo restas y porcentajes: no hay estimaciones ni interpretaciones.",
  criterio: "Municipios cuyo censo ha crecido un 10 % o más.",
  fuente: "Ministerio del Interior",
  metodo_municipal: "Censo municipal obtenido del escrutinio provisional oficial.",
  enlaces: [{ medio: "Resultados oficiales", url: "https://resultados.29neleccionesgenerales.es" }],
  actualizado: "2026-11-29T12:30:00Z",
};

afterEach(() => { cleanup(); rpc.mockReset(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
describe("El censo 29-N", () => {
  it("muestra la diferencia nacional calculada y la nota oficial", async () => {
    rpc.mockResolvedValue({ data: datos, error: null });
    render(<Censo29N />);
    expect(await screen.findByText("+812.661")).toBeInTheDocument();
    expect(screen.getByText(/Datos oficiales del Ministerio del Interior/)).toBeInTheDocument();
    expect(screen.getByText(/de 35\.140\.881 a 35\.953\.542/)).toHaveTextContent("+2,31 %");
    expect(screen.getByText("2.365")).toBeInTheDocument();
  });
  it("calcula el crecimiento exterior exclusivamente desde el dosier", async () => {
    rpc.mockResolvedValue({ data: datos, error: null });
    render(<Censo29N />);
    expect(await screen.findByText(/Residentes en el extranjero: de 2\.328\.261 a 2\.663\.407/)).toHaveTextContent("+335.146, +14,39 %");
  });
  it("distingue el aumento total de los nuevos electores", async () => {
    rpc.mockResolvedValue({ data: datos, error: null });
    render(<Censo29N />);
    expect(await screen.findByText(/En total, 38\.616\.949 electores/)).toHaveTextContent("+1.147.807 desde el 23-J). 1.615.034");
  });
  it("enlaza la fuente del dosier y la comprobación municipal", async () => {
    rpc.mockResolvedValue({ data: datos, error: null });
    render(<Censo29N />);
    expect(await screen.findByRole("link", { name: /Fuente: Dosier oficial/ })).toHaveAttribute("href", datos.oficial.url);
    expect(screen.getByRole("link", { name: "Resultados oficiales" })).toHaveAttribute("href", datos.enlaces[0].url);
  });
  it("no sustituye cifras oficiales ausentes por la suma municipal", async () => {
    rpc.mockResolvedValue({ data: { ...datos, oficial: { ...datos.oficial, censo23_residentes: undefined } }, error: null });
    const { container } = render(<Censo29N />);
    await waitFor(() => expect(rpc).toHaveBeenCalled());
    expect(container).toBeEmptyDOMElement();
  });
  it("exporta las filas originales con punto y coma y decimales con coma", () => {
    expect(csvCensoMunicipal([{ ine: "01001", municipio: 'Villa; "Oficial"', prov: "01", censo_23J: 2090, censo_29N: 2180, diferencia: 90, pct: 4.31 }])).toBe('ine;municipio;prov;censo_23J;censo_29N;diferencia;pct\r\n01001;"Villa; ""Oficial""";01;2090;2180;90;4,31');
  });
  it("descarga los datos solo al pedirlos y con el nombre solicitado", async () => {
    rpc.mockImplementation(async (nombre: string) => ({ data: nombre === "elec29n_censo_publico" ? datos : [{ ine: "01001", municipio: "ALEGRÍA-DULANTZI", prov: "01", censo_23J: 2090, censo_29N: 2180, diferencia: 90, pct: 4.31 }], error: null }));
    const crear = vi.fn(() => "blob:censo");
    vi.stubGlobal("URL", { createObjectURL: crear, revokeObjectURL: vi.fn() });
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function () { expect(this.download).toBe("censo-29N-municipios.csv"); });
    render(<Censo29N />);
    const boton = await screen.findByRole("button", { name: /Descargar los datos/ });
    expect(rpc).not.toHaveBeenCalledWith("elec29n_censo_filas");
    fireEvent.click(boton);
    await waitFor(() => expect(click).toHaveBeenCalledOnce());
    expect(rpc).toHaveBeenCalledWith("elec29n_censo_filas");
    expect(crear).toHaveBeenCalledOnce();
  });
});
