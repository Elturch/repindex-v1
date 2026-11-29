import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const SELLADO: [string, string, number][] = [
  ["PP", "PP", 127], ["PSOE", "PSOE", 119], ["VOX", "Vox", 63], ["FA", "Frente Amplio", 7], ["ERC", "ERC", 11],
  ["JUNTS", "Junts", 5], ["BILDU", "EH Bildu", 7], ["PNV", "PNV", 3], ["BNG", "BNG", 2], ["CC", "Coalición Canaria", 1],
  ["CFV", "Compromís-Front Valencià", 3], ["ADELANTE", "Adelante Andalucía", 2],
];

type Fila = { quien: string; fecha?: string; tipo: string; pp?: number; psoe?: number; vox?: number; fa?: number; error_medio?: number; fuente?: string; url?: string };
type Datos = { oficial?: { escrutado?: number; pct?: Record<string, number>; escanos?: Record<string, number>; ts?: string } | null; fuente_oficial?: { medio: string; url: string }; nota?: string; ranking?: Fila[] };

const n = (v: number | undefined | null, d = 1) => (v == null || !Number.isFinite(v) ? "—" : v.toLocaleString("es-ES", { maximumFractionDigits: d }));

export function escanosBienRepartidos(oficial: Record<string, number>): number {
  return SELLADO.reduce((s, [k, , p]) => s + Math.min(p, oficial[k] ?? 0), 0);
}

export function Acierto29N() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<Datos | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!open) return;
    let vivo = true;
    const cargar = async () => {
      const { data: d, error: e } = await (supabase as any).rpc("elec29n_acierto");
      if (!vivo) return;
      if (e) setError(true); else { setError(false); setData(d as Datos); }
    };
    cargar();
    const t = setInterval(cargar, 60_000);
    return () => { vivo = false; clearInterval(t); };
  }, [open]);

  const of = data?.oficial;
  const ranking = data?.ranking ?? [];
  const idx = ranking.findIndex((r) => r.tipo === "repindex");
  const rep = idx >= 0 ? ranking[idx] : undefined;
  const wiki = ranking.find((r) => r.tipo === "encuesta" && r.url)?.url;
  const th = "px-2 py-1 text-left font-semibold";
  const td = "px-2 py-1";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" className="block mx-auto mt-3 text-sm underline underline-offset-4 opacity-80 hover:opacity-100">¿Cuánto acertamos?</button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>El sobre sellado frente a las grandes encuestadoras</DialogTitle></DialogHeader>
        {!data && !error && <p className="text-sm">Cargando…</p>}
        {(error || (data && !of)) && <p>Aún no hay datos oficiales suficientes</p>}
        {of && (
          <div className="space-y-6 text-sm">
            {rep && <div className="text-center">
              <div className="text-5xl font-bold">Puesto {idx + 1} de {ranking.length}</div>
              <p className="mt-2">Error medio de nuestro pronóstico sellado: {n(rep.error_medio, 2)} puntos (con el {n(of.escrutado)} % contado).</p>
            </div>}
            <div className="overflow-x-auto"><table className="w-full border-collapse">
              <thead><tr className="border-b"><th className={th}>#</th><th className={th}>Quién</th><th className={th}>PP</th><th className={th}>PSOE</th><th className={th}>Vox</th><th className={th}>FA</th><th className={th}>Error medio</th></tr></thead>
              <tbody>
                <tr className="border-b font-bold"><td className={td}></td><td className={td}>Recuento oficial provisional</td>
                  {["PP", "PSOE", "VOX", "FA"].map((k) => <td key={k} className={td}>{n(of.pct?.[k])}</td>)}<td className={td}></td></tr>
                {ranking.map((r, i) => (
                  <tr key={i} className="border-b" style={r.tipo === "repindex" ? { background: "#fdf3d0", fontWeight: 600 } : undefined}>
                    <td className={td}>{i + 1}</td>
                    <td className={td}>{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.quien}</a> : r.quien}{r.fecha ? <span className="opacity-60"> · {r.fecha}</span> : null}</td>
                    <td className={td}>{n(r.pp)}</td><td className={td}>{n(r.psoe)}</td><td className={td}>{n(r.vox)}</td><td className={td}>{n(r.fa)}</td><td className={td}>{n(r.error_medio, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table></div>
            {of.escanos && <div>
              <h3 className="font-bold mb-2">Escaños: nuestro sobre frente al reparto oficial provisional</h3>
              <div className="overflow-x-auto"><table className="w-full border-collapse">
                <thead><tr className="border-b"><th className={th}>Partido</th><th className={th}>Pronóstico sellado</th><th className={th}>Reparto oficial ahora</th></tr></thead>
                <tbody>{SELLADO.map(([k, nom, p]) => <tr key={k} className="border-b"><td className={td}>{nom}</td><td className={td}>{p}</td><td className={td}>{of.escanos?.[k] ?? "—"}</td></tr>)}</tbody>
              </table></div>
              <p className="mt-2 font-semibold">Escaños bien repartidos: {escanosBienRepartidos(of.escanos)} de 350.</p>
            </div>}
            <div className="text-xs space-y-1 opacity-80 border-t pt-3">
              {data?.nota && <p>{data.nota}</p>}
              <p>El reparto y los porcentajes oficiales son provisionales hasta que se cuente todo; el resultado definitivo llega con el escrutinio general.</p>
              <p>Para cada encuestadora usamos su última encuesta publicada antes del 29-N.</p>
              {data?.fuente_oficial && <p><a className="underline" href={data.fuente_oficial.url} target="_blank" rel="noopener noreferrer">{data.fuente_oficial.medio}</a></p>}
              {wiki && <p><a className="underline" href={wiki} target="_blank" rel="noopener noreferrer">Encuestas: recopilación pública de encuestas publicadas</a></p>}
              <p><a className="underline" href="/especiales/elecciones/apuesta-29n">Pronóstico sellado: La Apuesta RepIndex · 29-N</a></p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
