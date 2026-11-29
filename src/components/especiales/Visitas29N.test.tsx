import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { rpc } }));
import { puedeContarVisita, tiempoLectura, Visitas29N } from "./Visitas29N";

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); rpc.mockReset(); sessionStorage.clear(); });
describe("Visitas reales 29-N", () => {
  it.each(["localhost", "127.0.0.1", "[::1]", "id-preview--abc.lovable.app"])("no cuenta en %s", host => {
    expect(puedeContarVisita(host)).toBe(false);
  });
  it("cuenta en el dominio publicado", () => { expect(puedeContarVisita("repindex.ai")).toBe(true); });
  it("cambia de minutos a horas exactamente a los 120 minutos", () => {
    expect(tiempoLectura(119)).toBe("119 min");
    expect(tiempoLectura(120)).toBe("2,0 h");
    expect(tiempoLectura(150)).toBe("2,5 h");
  });
  it("lee al cargar y cada 60 segundos sin enviar pings en localhost", async () => {
    vi.useFakeTimers();
    rpc.mockResolvedValue({ data: { visitas: 1234, minutos: 150, ahora: 12 }, error: null });
    render(<Visitas29N />);
    await act(async () => { await Promise.resolve(); });
    expect(rpc.mock.calls.map(c => c[0])).toEqual(["elec29n_visitas_totales"]);
    await act(async () => { await vi.advanceTimersByTimeAsync(60_000); });
    expect(rpc.mock.calls.map(c => c[0])).toEqual(["elec29n_visitas_totales", "elec29n_visitas_totales"]);
  });
  it("oculta la medición si falla la lectura o faltan cifras", async () => {
    rpc.mockResolvedValue({ data: null, error: { message: "fallo" } });
    const { container } = render(<Visitas29N />);
    await act(async () => { await Promise.resolve(); });
    expect(container.childElementCount).toBe(0);
  });
});