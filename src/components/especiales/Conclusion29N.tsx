import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const C = {
  paper: "var(--paper)", card: "var(--card)", ink: "var(--ink)", ink2: "var(--ink2)", muted: "var(--muted)",
  rule: "var(--line)", hair: "var(--hair)", olive: "var(--ok)", ochre: "var(--warn)", red: "var(--bad)",
};
const SERIF = "'Source Serif 4', Georgia, 'Times New Roman', serif";
const HEAD = "'Libre Caslon Text', Georgia, serif";
const SANS = "'Libre Franklin', 'Franklin Gothic Medium', 'Helvetica Neue', Arial, sans-serif";

const formato = (n: number, decimales = 0) => {
  const [unidades, dec] = Math.abs(n).toLocaleString("es-ES", { useGrouping: false, minimumFractionDigits: decimales, maximumFractionDigits: decimales }).split(",");
  return `${n < 0 ? "−" : ""}${unidades.replace(/\B(?=(\d{3})+(?!\d))/g, ".")}${dec ? `,${dec}` : ""}`;
};
const entero = (n: number) => formato(n);
const conSigno = (n: number, decimales = 0) => `${n > 0 ? "+" : ""}${formato(n, decimales)}`;
const num = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const pts = (a?: number | null, b?: number | null) => num(a) && num(b) ? conSigno(b - a, 1) : "—";
const pct = (v?: number | null) => num(v) ? `${formato(v, 1)} %` : "—";
const normal = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const FUERZA: Record<string, string> = { PP: "PP", PSOE: "PSOE", VOX: "Vox", IZQ: "Izquierda estatal" };

type Cifra = { k: string; etiqueta: string; v23: number; v26: number; votos: number; nota?: string };
type Banda = { tramo: string; municipios: number; part23: number; part26: number; dPP: number; dPSOE: number; dVOX: number; dIZQ: number; salf26: number };
type Ciudad = { ine: string; municipio: string; provincia: string; electores26: number; part23: number; part26: number; pp23: number; pp26: number; psoe23: number; psoe26: number; vox23: number; vox26: number; izq23: number; izq26: number; aviso?: string | null };
export type FilaConclusion = Ciudad & { electores23: number | null; salf26: number | null; primera23: string | null; primera26: string | null };
type DatosConclusion = { titular: string; frase: string; cifras: Cifra[]; bandas: Banda[]; ciudades: Ciudad[]; claves: string[]; avisos: string[]; metodo: string; fuentes: { medio: string; url: string }[]; corte: string; mesas: number; ts?: string };
type Acierto = { ranking: { quien: string; tipo: string; fecha?: string; error_medio: number }[]; fuente_oficial?: { medio: string; url: string }; nota?: string };

const COLUMNAS_CSV: [keyof FilaConclusion, string][] = [
  ["ine", "ine"], ["municipio", "municipio"], ["provincia", "provincia"], ["electores23", "electores_23J"], ["electores26", "electores_29N"],
  ["part23", "participacion_23J"], ["part26", "participacion_29N"], ["pp23", "pp_23J"], ["pp26", "pp_29N"], ["psoe23", "psoe_23J"], ["psoe26", "psoe_29N"],
  ["vox23", "vox_23J"], ["vox26", "vox_29N"], ["izq23", "izquierda_estatal_23J"], ["izq26", "izquierda_estatal_29N"], ["salf26", "salf_29N"],
  ["primera23", "primera_fuerza_23J"], ["primera26", "primera_fuerza_29N"], ["aviso", "aviso"],
];

export function csvConclusion(filas: Partial<FilaConclusion>[]) {
  const campo = (valor: unknown) => {
    const texto = valor == null ? "" : typeof valor === "number" ? String(valor).replace(".", ",") : String(valor);
    return /[;"\r\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto;
  };
  return [COLUMNAS_CSV.map(c => c[1]).join(";"), ...filas.map(f => COLUMNAS_CSV.map(([k]) => campo(f[k])).join(";"))].join("\r\n");
}

function useRpc<T>(nombre: string) {
  const [data, setData] = useState<T | null>(null);
  useEffect(() => {
    let activo = true;
    (async () => {
      try {
        const { data: json, error } = await (supabase as any).rpc(nombre);
        if (activo) setData(!error && json ? json as T : null);
      } catch { if (activo) setData(null); }
    })();
    return () => { activo = false; };
  }, [nombre]);
  return data;
}

function BotonCenso({ children, activo = false, onClick, expanded }: { children: React.ReactNode; activo?: boolean; onClick: () => void; expanded?: boolean }) {
  return <button type="button" aria-pressed={expanded == null ? activo : undefined} aria-expanded={expanded} onClick={onClick} className="text-left" style={{ color: C.ink, background: "transparent", border: 0, borderTop: `2px solid ${activo ? C.ochre : C.ink}`, padding: 0 }}>{children}</button>;
}

type Col = "municipio" | "provincia" | "electores26" | "part" | "pp" | "psoe" | "vox" | "izq" | "vox26";
const valorCol = (c: Ciudad, col: Col): number | string => {
  switch (col) {
    case "municipio": return c.municipio; case "provincia": return c.provincia; case "electores26": return c.electores26;
    case "part": return c.part26 - c.part23; case "pp": return c.pp26 - c.pp23; case "psoe": return c.psoe26 - c.psoe23;
    case "vox": return c.vox26 - c.vox23; case "izq": return c.izq26 - c.izq23; case "vox26": return c.vox26;
  }
};
const COLS: [Col, string, boolean][] = [["municipio", "Ciudad", false], ["provincia", "Provincia", false], ["electores26", "Electores", true], ["part", "Participación", true], ["pp", "PP", true], ["psoe", "PSOE", true], ["vox", "Vox", true], ["izq", "Izquierda", true], ["vox26", "Vox 2026 %", true]];
const ORDEN_CIFRA: Record<string, Col> = { PP: "pp", PSOE: "psoe", VOX: "vox", IZQ: "izq", part: "part" };

function Celdas({ c }: { c: Ciudad }) {
  return <>
    <td className="py-2 text-right">{num(c.electores26) ? entero(c.electores26) : "—"}</td>
    <td className="py-2 text-right whitespace-nowrap">{pct(c.part23)} → {pct(c.part26)}</td>
    <td className="py-2 text-right">{pts(c.pp23, c.pp26)}</td><td className="py-2 text-right">{pts(c.psoe23, c.psoe26)}</td>
    <td className="py-2 text-right">{pts(c.vox23, c.vox26)}</td><td className="py-2 text-right">{pts(c.izq23, c.izq26)}</td>
  </>;
}

const tabla = { fontFamily: SANS, fontSize: 13, color: C.ink, borderCollapse: "collapse" as const };
const h3 = { fontFamily: HEAD, fontSize: 22, color: C.ink };

export function Conclusion29N() {
  const data = useRpc<DatosConclusion>("elec29n_conclusion_publico");
  const acierto = useRpc<Acierto>("elec29n_acierto");
  const [orden, setOrden] = useState<{ columna: Col; ascendente: boolean }>({ columna: "electores26", ascendente: false });
  const [activa, setActiva] = useState<string | null>(null);
  const [todas, setTodas] = useState(false);
  const [busca, setBusca] = useState("");
  const [filas, setFilas] = useState<FilaConclusion[] | null>(null);
  const [cargando, setCargando] = useState(false);
  const [errorFilas, setErrorFilas] = useState(false);

  const cargarFilas = async (): Promise<FilaConclusion[] | null> => {
    if (filas) return filas;
    setCargando(true); setErrorFilas(false);
    try {
      const { data: json, error } = await (supabase as any).rpc("elec29n_conclusion_filas");
      if (error || !Array.isArray(json) || json.length === 0) throw new Error("sin filas");
      setFilas(json); return json;
    } catch { setErrorFilas(true); return null; } finally { setCargando(false); }
  };

  useEffect(() => { if (busca.trim().length >= 2 && !filas && !cargando && !errorFilas) void cargarFilas(); }, [busca]); // eslint-disable-line react-hooks/exhaustive-deps

  const descargar = async () => {
    const f = await cargarFilas();
    if (!f) return;
    const url = URL.createObjectURL(new Blob(["\uFEFF", csvConclusion(f)], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = "29N-vs-23J-municipios.csv";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const ciudades = useMemo(() => {
    const lista = [...(data?.ciudades ?? [])];
    return lista.sort((a, b) => {
      const av = valorCol(a, orden.columna), bv = valorCol(b, orden.columna);
      const r = typeof av === "string" || typeof bv === "string" ? String(av).localeCompare(String(bv), "es") : (num(av) ? av : -Infinity) - (num(bv) ? bv : -Infinity);
      return r * (orden.ascendente ? 1 : -1);
    });
  }, [data, orden]);

  const coincidencias = useMemo(() => {
    const q = normal(busca.trim());
    if (q.length < 2 || !filas) return [];
    return filas.filter(f => normal(f.municipio ?? "").includes(q)).slice(0, 20);
  }, [busca, filas]);

  if (!data?.titular) return null;
  const ordenar = (columna: Col) => { setActiva(null); setOrden(o => ({ columna, ascendente: o.columna === columna ? !o.ascendente : false })); };
  const pulsarCifra = (k: string) => { const col = ORDEN_CIFRA[k]; if (!col) return; setActiva(k); setOrden({ columna: col, ascendente: false }); };

  const partes = data.titular.split("3,7 millones");
  const ranking = acierto?.ranking ?? [];
  const puesto = ranking.findIndex(r => r.tipo === "repindex") + 1;
  const maxError = Math.max(0.01, ...ranking.map(r => r.error_medio || 0));
  const visibles = todas ? ciudades : ciudades.slice(0, 15);
  const cabecera = (extra?: string) => <thead><tr style={{ borderBottom: `2px solid ${C.ink}` }}>
    {COLS.map(([col, et, n]) => <th key={col} className={`py-2 ${n ? "text-right" : ""}`} aria-sort={orden.columna === col ? orden.ascendente ? "ascending" : "descending" : "none"}>
      <button type="button" className={n ? "w-full text-right" : "text-left"} style={{ color: C.ink, background: "transparent", border: 0 }} onClick={() => ordenar(col)}>{et}{orden.columna === col ? orden.ascendente ? " ↑" : " ↓" : " ↕"}</button>
    </th>)}{extra && <th className="py-2 text-left">{extra}</th>}</tr></thead>;
  const corte = data.corte ? new Date(data.corte).toLocaleString("es-ES", { timeZone: "Europe/Madrid", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).replace(",", "") : "—";

  return <div style={{ color: C.ink }}>
    <div className="text-center my-6">
      <p style={{ fontFamily: HEAD, fontSize: "clamp(30px, 5vw, 52px)", lineHeight: 1.1, color: C.ink }}>
        {partes.length === 2 ? <>{partes[0]}<span style={{ color: C.ochre }}>3,7 millones</span>{partes[1]}</> : data.titular}
      </p>
      <p className="mt-4 mx-auto max-w-3xl" style={{ fontFamily: SERIF, fontSize: 19 }}>{data.frase}</p>
    </div>

    {data.cifras?.length > 0 && <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 my-8">
      {data.cifras.map(c => {
        const contenido = <div className="pt-2" style={{ fontFamily: SANS }}>
          <span className="block text-sm font-semibold">{c.etiqueta}</span>
          <span className="block text-sm">{pct(c.v23)} → {pct(c.v26)}</span>
          <span className="block" style={{ fontFamily: HEAD, fontSize: 24 }}>{pts(c.v23, c.v26)} puntos</span>
          {num(c.votos) && <span className="block text-sm">{conSigno(c.votos)} {c.k === "part" ? "votantes" : "votos"}</span>}
          {c.nota && <span className="block text-xs mt-1" style={{ color: C.muted }}>{c.nota}</span>}
        </div>;
        return ORDEN_CIFRA[c.k] ? <BotonCenso key={c.k} activo={activa === c.k} onClick={() => pulsarCifra(c.k)}>{contenido}</BotonCenso>
          : <div key={c.k} style={{ borderTop: `2px solid ${C.ink}` }}>{contenido}</div>;
      })}
    </div>}

    {puesto > 0 && <section className="my-10">
      <h3 style={h3}>Entre las grandes encuestadoras</h3>
      <p className="mt-2" style={{ fontFamily: HEAD, fontSize: 28 }}>El pronóstico sellado de RepIndex quedó en el puesto {puesto} de {ranking.length}</p>
      <ul className="mt-4 space-y-2" style={{ fontFamily: SANS, fontSize: 14 }}>
        {ranking.map(r => { const rep = r.tipo === "repindex"; return <li key={r.quien} className="grid items-center gap-3" style={{ gridTemplateColumns: "minmax(110px, 200px) 1fr auto", fontWeight: rep ? 700 : 400 }}>
          <span>{r.quien}</span>
          <span style={{ height: 10, background: C.hair }}><span className="block h-full" style={{ width: `${(r.error_medio || 0) / maxError * 100}%`, background: rep ? C.ochre : C.muted }} /></span>
          <span className="text-right whitespace-nowrap">{num(r.error_medio) ? formato(r.error_medio, 2) : "—"} puntos</span>
        </li>; })}
      </ul>
      <p className="mt-3 text-xs" style={{ color: C.muted, fontFamily: SANS }}>Error medio: la media de lo que se separó cada uno del recuento oficial en PP, PSOE, Vox y Frente Amplio. De cada encuestadora, su última encuesta publicada antes del 29-N.</p>
      {acierto?.nota && <p className="mt-1 text-xs" style={{ color: C.muted, fontFamily: SANS }}>{acierto.nota}</p>}
      {acierto?.fuente_oficial?.url && <a className="text-xs underline" href={acierto.fuente_oficial.url} target="_blank" rel="noopener noreferrer">Fuente: {acierto.fuente_oficial.medio}</a>}
    </section>}

    {data.bandas?.length > 0 && <section className="my-10">
      <h3 style={h3}>Por tamaño de municipio</h3>
      <div className="overflow-x-auto mt-3"><table className="w-full min-w-[760px]" style={tabla}>
        <thead><tr style={{ borderBottom: `2px solid ${C.ink}` }}>{["Tramo", "Municipios", "Participación 2023 → 2026", "PP", "PSOE", "Vox", "Izquierda estatal", "SALF 2026"].map((t, i) => <th key={t} className={`py-2 ${i ? "text-right" : "text-left"}`}>{t}</th>)}</tr></thead>
        <tbody>{data.bandas.map(b => <tr key={b.tramo} style={{ borderBottom: `1px solid ${C.rule}` }}>
          <td className="py-2">{b.tramo}</td><td className="py-2 text-right">{entero(b.municipios)}</td>
          <td className="py-2 text-right">{pct(b.part23)} → {pct(b.part26)}</td>
          {[b.dPP, b.dPSOE, b.dVOX, b.dIZQ].map((d, i) => <td key={i} className="py-2 text-right">{num(d) ? conSigno(d, 1) : "—"}</td>)}
          <td className="py-2 text-right">{pct(b.salf26)}</td>
        </tr>)}</tbody>
      </table></div>
      <p className="text-xs mt-1" style={{ color: C.muted, fontFamily: SANS }}>Diferencias en puntos entre 2023 y 2026.</p>
    </section>}

    {ciudades.length > 0 && <section className="my-10">
      <h3 style={h3}>Las {ciudades.length} ciudades de más de 100.000 electores</h3>
      <div className="overflow-x-auto mt-3"><table className="w-full min-w-[860px]" style={tabla}>
        {cabecera()}
        <tbody>{visibles.map(c => <tr key={c.ine} style={{ borderBottom: `1px solid ${C.rule}` }}>
          <td className="py-2">{c.municipio}{c.aviso && <span title={c.aviso} aria-label={c.aviso}> *</span>}</td><td className="py-2">{c.provincia}</td>
          <Celdas c={c} /><td className="py-2 text-right">{pct(c.vox26)}</td>
        </tr>)}</tbody>
      </table></div>
      {ciudades.length > 15 && <button type="button" className="underline text-sm mt-3" style={{ color: C.ink, background: "transparent", border: 0 }} aria-expanded={todas} onClick={() => setTodas(v => !v)}>{todas ? "Ver 15" : `Ver las ${ciudades.length}`}</button>}
    </section>}

    <section className="my-10">
      <h3 style={h3}>Busca tu municipio</h3>
      <input type="search" aria-label="Busca tu municipio" value={busca} onChange={e => setBusca(e.target.value)} placeholder="Escribe al menos dos letras" className="mt-3 w-full max-w-md px-3 py-2" style={{ fontFamily: SANS, border: `1px solid ${C.ink}`, background: C.paper, color: C.ink }} />
      {busca.trim().length >= 2 && (cargando ? <p className="text-sm mt-2" style={{ color: C.muted }}>Cargando municipios…</p>
        : errorFilas ? <p className="text-sm mt-2" style={{ color: C.muted }}>No se han podido cargar los municipios.</p>
        : coincidencias.length === 0 ? <p className="text-sm mt-2" style={{ color: C.muted }}>Ningún municipio coincide.</p>
        : <div className="overflow-x-auto mt-3"><table className="w-full min-w-[900px]" style={tabla}>
          <thead><tr style={{ borderBottom: `2px solid ${C.ink}` }}>{["Municipio", "Provincia", "Electores", "Participación", "PP", "PSOE", "Vox", "Izquierda", "Vox 2026 %", "Primera fuerza"].map((t, i) => <th key={t} className={`py-2 ${i > 1 && i < 9 ? "text-right" : "text-left"}`}>{t}</th>)}</tr></thead>
          <tbody>{coincidencias.map(f => <tr key={f.ine} style={{ borderBottom: `1px solid ${C.rule}` }}>
            <td className="py-2">{f.municipio}{f.aviso && <span className="block text-xs" style={{ color: C.muted }}>{f.aviso}</span>}</td><td className="py-2">{f.provincia}</td>
            <Celdas c={f} /><td className="py-2 text-right">{pct(f.vox26)}</td>
            <td className="py-2 whitespace-nowrap">{f.primera23 ? FUERZA[f.primera23] ?? f.primera23 : "—"} → {f.primera26 ? FUERZA[f.primera26] ?? f.primera26 : "—"}</td>
          </tr>)}</tbody>
        </table></div>)}
    </section>

    {data.claves?.length > 0 && <ul className="my-8 list-disc pl-6 space-y-2" style={{ fontFamily: SERIF, fontSize: 17 }}>{data.claves.map(k => <li key={k}>{k}</li>)}</ul>}

    <aside className="p-5 mt-8 text-sm leading-relaxed" style={{ background: C.card, borderTop: `2px solid ${C.ink}`, borderLeft: `3px solid ${C.olive}` }}>
      {data.metodo && <p>{data.metodo}</p>}
      {data.avisos?.length > 0 && <ul className="mt-2 list-disc pl-5 space-y-1">{data.avisos.map(a => <li key={a}>{a}</li>)}</ul>}
      {data.fuentes?.length > 0 && <ul className="mt-2 space-y-1">{data.fuentes.map(f => <li key={f.url}><a className="underline break-words" href={f.url} target="_blank" rel="noopener">{f.medio}</a></li>)}</ul>}
      <p className="mt-2">Corte: {num(data.mesas) ? formato(data.mesas, 2) : "—"} % de las mesas, {corte}</p>
    </aside>

    <div className="mt-6">
      <Button type="button" variant="outline" onClick={descargar} disabled={cargando} className="rounded-none" style={{ fontFamily: SANS }}>
        <Download className="mr-2 h-4 w-4" />{cargando ? "Preparando…" : "Descargar los datos de los 8.130 municipios (CSV)"}
      </Button>
      {errorFilas && <p className="text-sm mt-2" style={{ color: C.red }}>No se ha podido generar el archivo.</p>}
    </div>
  </div>;
}
