import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { rpc } }));
import { horaJornada, ordenarTitulares, titularesVisibles, useFeedJornada29N, type TitularJornada } from "./FeedJornada29N";

afterEach(() => { cleanup(); vi.useRealTimers(); rpc.mockReset(); });
describe("Feed público 29-N", () => {
  it("sin pastillas reales coloca primero el feed y después el histórico", () => {
    expect(ordenarTitulares([], ["reciente", "anterior"], ["histórico"])).toEqual(["reciente", "anterior", "histórico"]);
  });
  it("con pastillas reales las coloca delante del feed y excluye el histórico", () => {
    expect(ordenarTitulares(["panel"], ["feed"], ["histórico"])).toEqual(["panel", "feed"]);
  });
  it("limita a seis titulares hasta expandir la lista", () => {
    const feed = Array.from({ length: 8 }, (_, id) => ({ id } as TitularJornada));
    expect(titularesVisibles(feed, false).map(t => t.id)).toEqual([0, 1, 2, 3, 4, 5]);
    expect(titularesVisibles(feed, true)).toEqual(feed);
  });
  it("muestra la hora en Madrid independientemente de la zona del lector", () => {
    expect(horaJornada("2026-11-29T09:20:00Z")).toBe("10:20");
  });
  it("lee al cargar y cada sesenta segundos y cancela al salir", async () => {
    vi.useFakeTimers();
    rpc.mockResolvedValue({ data: [], error: null });
    const { unmount } = renderHook(useFeedJornada29N);
    await act(async () => { await Promise.resolve(); });
    expect(rpc.mock.calls).toEqual([["elec29n_feed_publico"]]);
    await act(async () => { await vi.advanceTimersByTimeAsync(59_999); });
    expect(rpc).toHaveBeenCalledTimes(1);
    await act(async () => { await vi.advanceTimersByTimeAsync(1); });
    expect(rpc).toHaveBeenCalledTimes(2);
    unmount();
    await vi.advanceTimersByTimeAsync(60_000);
    expect(rpc).toHaveBeenCalledTimes(2);
  });
  it("retira el feed previo si falla una lectura posterior", async () => {
    vi.useFakeTimers();
    const data = [{ id: "publicado" }];
    rpc.mockResolvedValueOnce({ data, error: null }).mockResolvedValue({ data: null, error: { message: "error" } });
    const { result } = renderHook(useFeedJornada29N);
    await act(async () => { await Promise.resolve(); });
    expect(result.current).toEqual(data);
    await act(async () => { await vi.advanceTimersByTimeAsync(60_000); });
    expect(result.current).toEqual([]);
  });
});