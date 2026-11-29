import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const C = {
  paper: "var(--paper)",
  card: "var(--card)",
  ink: "var(--ink)",
  ink2: "var(--ink2)",
  muted: "var(--muted)",
  rule: "var(--line)",
  hair: "var(--hair)",
  olive: "var(--ok)",
  ochre: "var(--warn)",
  red: "var(--bad)",
};
const SERIF = "'Source Serif 4', Georgia, 'Times New Roman', serif";
const HEAD = "'Libre Caslon Text', Georgia, serif";
const SANS = "'Libre Franklin', 'Franklin Gothic Medium', 'Helvetica Neue', Arial, sans-serif";
const CENSO_23_OFICIAL = 35_146_062;

type MunicipioSin2023 = { ine?: string; nombre: string };
type ProvinciaCenso = { prov: string; provincia: string; dif: number; pct: number; faros: number };
type FaroCenso = { ine: string; nombre: string; provincia: string; prov: string; censo23: number; censo26: number; dif: number; pct: number };
export type DatosCenso29N = {
  oficial: { censo26_residentes: number; censo26_exterior: number };
  nacional: { censo23?: number; crecen: number; bajan: number };
  cobertura: { con_ambos: number; municipios: number; sin_2023: MunicipioSin2023[] };
  provincias: ProvinciaCenso[];
  faros: FaroCenso[];
  faros_total: number;
  nota: string;
  criterio: string;
  fuente: string;
  actualizado?: string;
};
type Filtro = "crecen" | "bajan" | "faros";
type ColumnaFaro = "nombre" | "provincia" | "censo23" | "censo26" | "dif" | "pct";

const formato = (n: number, decimales = 0) => {
  const [unidades, dec] = Math.abs(n).toLocaleString("es-ES", { useGrouping: false, minimumFractionDigits: decimales, maximumFractionDigits: decimales }).split(",");
  return `${n < 0 ? "−" : ""}${unidades.replace(/\B(?=(\d{3})+(?!\d))/g, ".")}${dec ? `,${dec}` : ""}`;
};
const entero = (n: number) => formato(n);
const conSigno = (n: number, decimales = 0) => `${n > 0 ? "+" : ""}${formato(n, decimales)}`;

export function censo23Comparable(data: DatosCenso29N) {
  const completo = data.cobertura.con_ambos === data.cobertura.municipios - data.cobertura.sin_2023.length;
  return completo && typeof data.nacional.censo23 === "number" ? data.nacional.censo23 : CENSO_23_OFICIAL;
}

export function useCenso29N() {
  const [data, setData] = useState<DatosCenso29N | null>(null);
  useEffect(() => {
    let activo = true;
    const leer = async () => {
      try {
        const { data: json, error } = await (supabase as any).rpc("elec29n_censo_publico");
        if (activo) setData(!error && json ? json as DatosCenso29N : null);
      } catch {
        if (activo) setData(null);
      }
    };
    void leer();
    const intervalo = setInterval(leer, 300_000);
    return () => { activo = false; clearInterval(intervalo); };
  }, []);
  return data;
}

function BotonCenso({ children, activo = false, onClick, className = "", expanded }: { children: React.ReactNode; activo?: boolean; onClick: () => void; className?: string; expanded?: boolean }) {
  return <button type="button" aria-pressed={expanded == null ? activo : undefined} aria-expanded={expanded} onClick={onClick} className={`text-left ${className}`} style={{ color: C.ink, background: "transparent", border: 0, borderTop: `2px solid ${activo ? C.ochre : C.ink}`, padding: 0 }}>
    {children}
  </button>;
}

export function Censo29N() {
  const data = useCenso29N();
  const [filtro, setFiltro] = useState<Filtro>("faros");
  const [provincia, setProvincia] = useState<string | null>(null);
  const [todasProvincias, setTodasProvincias] = useState(false);
  const [todosFaros, setTodosFaros] = useState(false);
  const [orden, setOrden] = useState<{ columna: ColumnaFaro; ascendente: boolean }>({ columna: "pct", ascendente: false });

  const farosFiltrados = useMemo(() => {
    if (!data) return [];
    const lista = data.faros.filter(f => !provincia || f.prov === provincia);
    return lista.sort((a, b) => {
      const av = a[orden.columna];
      const bv = b[orden.columna];
      const comparacion = typeof av === "string" || typeof bv === "string" ? String(av).localeCompare(String(bv), "es") : av - bv;
      return comparacion * (orden.ascendente ? 1 : -1);
    });
  }, [data, provincia, orden]);

  if (!data?.oficial || !data.cobertura || !data.nacional) return null;
  const censo26 = data.oficial.censo26_residentes;
  const censo23 = censo23Comparable(data);
  const diferencia = censo26 - censo23;
  const porcentaje = censo23 ? diferencia / censo23 * 100 : 0;
  const provincias = Array.isArray(data.provincias) ? data.provincias : [];
  const maxDif = Math.max(1, ...provincias.map(p => Math.abs(p.dif)));
  const provinciasVisibles = todasProvincias ? provincias : provincias.slice(0, 12);
  const provinciaActiva = provincias.find(p => p.prov === provincia);
  const farosVisibles = todosFaros ? farosFiltrados : farosFiltrados.slice(0, 25);
  const sin2023 = Array.isArray(data.cobertura.sin_2023) ? data.cobertura.sin_2023 : [];
  const lecturaEnCurso = data.cobertura.con_ambos < data.cobertura.municipios - sin2023.length;
  const actualizado = data.actualizado ? new Date(data.actualizado).toLocaleTimeString("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit" }) : null;
  const ordenar = (columna: ColumnaFaro) => {
    setOrden(actual => ({ columna, ascendente: actual.columna === columna ? !actual.ascendente : columna === "nombre" || columna === "provincia" }));
    setTodosFaros(false);
  };
  const elegirProvincia = (prov: string) => {
    setProvincia(actual => actual === prov ? null : prov);
    setFiltro("faros");
    setTodosFaros(false);
  };
  const columnas: [ColumnaFaro, string, boolean][] = [
    ["nombre", "Municipio", false], ["provincia", "Provincia", false], ["censo23", "Censo 23-J", true],
    ["censo26", "Censo 29-N", true], ["dif", "Electores nuevos", true], ["pct", "Crecimiento %", true],
  ];

  return <div className="censo29n">
    <div className="grid lg:grid-cols-[minmax(0,1fr)_280px] gap-6 items-end py-5" style={{ borderTop: `3px solid ${C.ink}`, borderBottom: `1px solid ${C.rule}` }}>
      <div>
        <div className="font-bold leading-none" style={{ fontFamily: HEAD, fontSize: "clamp(48px,8vw,88px)", color: C.ochre }}>{conSigno(diferencia)}</div>
        <p className="text-lg md:text-xl mt-3 max-w-3xl" style={{ fontFamily: SERIF }}>electores residentes en España más que el 23-J ({conSigno(porcentaje, 2)} %): de {entero(censo23)} a {entero(censo26)}.</p>
      </div>
      <p className="text-sm leading-relaxed" style={{ fontFamily: SERIF, color: C.muted }}>Además, {entero(data.oficial.censo26_exterior)} españoles residentes en el extranjero; su voto se cuenta días después, en el escrutinio general.</p>
    </div>

    <div className="grid sm:grid-cols-3 gap-3 my-6" role="group" aria-label="Filtrar municipios del censo">
      <BotonCenso activo={filtro === "crecen"} onClick={() => { setFiltro("crecen"); setProvincia(null); }} className="p-4">
        <span className="block text-4xl font-bold" style={{ fontFamily: HEAD }}>{entero(data.nacional.crecen)}</span>
        <span className="block text-sm mt-1">municipios con más electores</span>
      </BotonCenso>
      <BotonCenso activo={filtro === "bajan"} onClick={() => { setFiltro("bajan"); setProvincia(null); }} className="p-4">
        <span className="block text-4xl font-bold" style={{ fontFamily: HEAD }}>{entero(data.nacional.bajan)}</span>
        <span className="block text-sm mt-1">con menos</span>
      </BotonCenso>
      <BotonCenso activo={filtro === "faros"} onClick={() => { setFiltro("faros"); setProvincia(null); }} className="p-4">
        <span className="block text-4xl font-bold" style={{ fontFamily: HEAD }}>{entero(data.faros_total)}</span>
        <span className="block text-sm mt-1">faros de la incógnita</span>
      </BotonCenso>
    </div>

    {provincias.length > 0 && <section aria-labelledby="censo-provincias-titulo" className="my-8">
      <h3 id="censo-provincias-titulo">El aumento, provincia a provincia</h3>
      <div className="mt-4">{provinciasVisibles.map(p => <button type="button" key={p.prov} onClick={() => elegirProvincia(p.prov)} aria-pressed={provincia === p.prov} aria-label={`Ver faros de ${p.provincia}`} className="grid grid-cols-[110px_minmax(70px,1fr)] sm:grid-cols-[150px_minmax(100px,1fr)_190px] gap-x-3 gap-y-1 items-center w-full py-2 text-left" style={{ color: C.ink, background: provincia === p.prov ? C.card : "transparent", border: 0, borderTop: `1px solid ${C.hair}` }}>
        <span className="text-sm font-semibold">{p.provincia}</span>
        <span className="block h-3" style={{ background: C.hair }}><span className="block h-full" style={{ width: `${Math.abs(p.dif) / maxDif * 100}%`, background: p.dif >= 0 ? C.ochre : C.red }} /></span>
        <span className="col-span-2 sm:col-span-1 text-xs sm:text-right" style={{ fontFamily: SANS, color: C.muted }}>{conSigno(p.dif)} ({conSigno(p.pct, 2)} %) · {entero(p.faros)} faros</span>
      </button>)}</div>
      {provincias.length > 12 && <button type="button" className="underline text-sm mt-3" style={{ color: C.ink, background: "transparent", border: 0 }} aria-expanded={todasProvincias} onClick={() => setTodasProvincias(v => !v)}>{todasProvincias ? "Ver menos" : `Ver las ${provincias.length}`}</button>}
    </section>}

    <section aria-labelledby="censo-faros-titulo" className="mt-8">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-3">
        <div><h3 id="censo-faros-titulo">Los faros de la incógnita</h3><p className="text-sm" style={{ color: C.muted }}>{data.criterio}</p></div>
        {provinciaActiva && <button type="button" className="text-xs px-3 py-1 rounded-full" style={{ color: C.ink, background: C.card, border: `1px solid ${C.rule}` }} onClick={() => { setProvincia(null); setTodosFaros(false); }}>Quitar filtro: {provinciaActiva.provincia} ×</button>}
      </div>
      {filtro !== "faros" ? <p className="py-5 text-lg" style={{ fontFamily: SERIF, borderTop: `1px solid ${C.rule}` }}>Solo detallamos los municipios que cumplen el criterio de faro de la incógnita</p> : <>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left">
            <thead><tr style={{ borderBottom: `2px solid ${C.ink}` }}>{columnas.map(([columna, etiqueta, numerica]) => <th key={columna} className={`py-2 ${numerica ? "text-right" : ""}`} aria-sort={orden.columna === columna ? orden.ascendente ? "ascending" : "descending" : "none"}>
              <button type="button" className={numerica ? "w-full text-right" : "text-left"} style={{ color: C.ink, background: "transparent", border: 0 }} onClick={() => ordenar(columna)}>{etiqueta}{orden.columna === columna ? orden.ascendente ? " ↑" : " ↓" : " ↕"}</button>
            </th>)}</tr></thead>
            <tbody>{farosVisibles.map(f => <tr key={f.ine} style={{ borderBottom: `1px solid ${C.hair}` }}>
              <td className="py-2 font-semibold">{f.nombre}</td><td>{f.provincia}</td><td className="text-right">{entero(f.censo23)}</td><td className="text-right">{entero(f.censo26)}</td><td className="text-right">{conSigno(f.dif)}</td><td className="text-right">{conSigno(f.pct, 2)} %</td>
            </tr>)}</tbody>
          </table>
        </div>
        {farosFiltrados.length > 25 && <button type="button" className="underline text-sm mt-3" style={{ color: C.ink, background: "transparent", border: 0 }} aria-expanded={todosFaros} onClick={() => setTodosFaros(v => !v)}>{todosFaros ? "Ver 25" : "Ver todos"}</button>}
      </>}
    </section>

    <aside className="p-5 mt-8 text-sm leading-relaxed" style={{ background: C.card, borderTop: `2px solid ${C.ink}`, borderLeft: `3px solid ${C.olive}` }}>
      <p className="font-bold">{data.nota}</p>
      <p className="mt-2">{data.criterio}</p>
      <p className="mt-2">{data.fuente}</p>
      <p className="mt-2">Municipios leídos: {entero(data.cobertura.con_ambos)} de {entero(data.cobertura.municipios)}{lecturaEnCurso ? " · lectura en curso" : ""}</p>
      {sin2023.map(m => <p className="mt-1" key={m.ine ?? m.nombre}>{m.nombre}: municipio nuevo, sin dato del 23-J</p>)}
      {actualizado && <p className="mt-2">Actualizado: {actualizado}</p>}
      <p className="mt-3">Un crecimiento del censo no indica a quién votarán los nuevos electores ni por qué ha crecido; solo indica dónde hay más electores que en 2023.</p>
    </aside>
  </div>;
}
