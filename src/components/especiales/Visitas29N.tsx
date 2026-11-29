import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type TotalesVisitas = { visitas: number; minutos: number; ahora: number; movil?: number; desde?: string };
export const puedeContarVisita = (host: string) => !["localhost", "127.0.0.1", "[::1]"].includes(host) && !/^id-preview--.*\.lovable\.app$/i.test(host);
export const formatoVisitas = (n: number, dec = 0) => new Intl.NumberFormat("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: true }).format(n).replace(/\b(\d)(\d{3})\b/g, "$1.$2");
export const tiempoLectura = (minutos: number) => minutos < 120 ? `${formatoVisitas(minutos)} min` : `${formatoVisitas(minutos / 60, 1)} h`;

export function Visitas29N() {
  const [totales, setTotales] = useState<TotalesVisitas | null>(null);
  useEffect(() => {
    let activo = true;
    let sid: string | null = null;
    if (puedeContarVisita(window.location.hostname)) {
      try {
        sid = sessionStorage.getItem("elec29n-visita-sid") ?? crypto.randomUUID();
        sessionStorage.setItem("elec29n-visita-sid", sid);
      } catch { /* Sin almacenamiento de sesión no se cuenta una visita duplicable. */ }
    }
    const ping = async () => {
      if (!sid || document.visibilityState !== "visible") return;
      try {
        await (supabase as any).rpc("elec29n_visita_ping", { p_sid: sid, p_movil: window.innerWidth < 768, p_pagina: "noche-29n" });
      } catch { /* La medición no interrumpe el especial. */ }
    };
    const leer = async () => {
      try {
        const { data, error } = await (supabase as any).rpc("elec29n_visitas_totales");
        const t = Array.isArray(data) ? data[0] : data;
        const valido = !error && t && [t.visitas, t.minutos, t.ahora].every(n => typeof n === "number" && Number.isFinite(n) && n >= 0);
        if (activo) setTotales(valido ? t : null);
      } catch { if (activo) setTotales(null); }
    };
    void ping();
    void leer();
    const latido = sid ? setInterval(ping, 30_000) : null;
    const lectura = setInterval(leer, 60_000);
    const visible = () => { if (document.visibilityState === "visible") void ping(); };
    document.addEventListener("visibilitychange", visible);
    return () => {
      activo = false;
      if (latido) clearInterval(latido);
      clearInterval(lectura);
      document.removeEventListener("visibilitychange", visible);
    };
  }, []);
  if (!totales) return null;
  return <div className="overflow-x-auto px-2 pb-2 text-center"><p className="whitespace-nowrap" style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--muted)" }}>{formatoVisitas(totales.visitas)} {totales.visitas === 1 ? "visita" : "visitas"} · {tiempoLectura(totales.minutos)} de lectura · {formatoVisitas(totales.ahora)} leyendo ahora</p></div>;
}