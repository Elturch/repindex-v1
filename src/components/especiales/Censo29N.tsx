import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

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

type MunicipioSin2023 = { ine?: string; nombre: string };
type ProvinciaCenso = { prov: string; provincia: string; dif: number; pct: number; faros: number };
type FaroCenso = { ine: string; nombre: string; provincia: string; prov: string; censo23: number; censo26: number; dif: number; pct: number };
export type DatosCenso29N = {
  oficial: { censo23_residentes: number; censo26_residentes: number; censo23_exterior: number; censo26_exterior: number; censo23_total: number; censo26_total: number; nuevos_electores: number; fuente: string; url: string };
  nacional: { censo23?: number; crecen: number; bajan: number };
  cobertura: { con_ambos: number; municipios: number; sin_2023: MunicipioSin2023[] };
  provincias: ProvinciaCenso[];
  faros: FaroCenso[];
  faros_total: number;
  nota: string;
  criterio: string;
  fuente: string;
  metodo_municipal: string;
  enlaces: { medio: string; url: string }[];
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

type FilaMunicipal = { ine: string; municipio: string; prov: string; censo_23J: number | null; censo_29N: number | null; diferencia: number | null; pct: number | null };

export function csvCensoMunicipal(filas: FilaMunicipal[]) {
  const campo = (valor: string | number | null) => {
    const texto = valor == null ? "" : typeof valor === "number" ? String(valor).replace(".", ",") : valor;
    return /[;"\r\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto;
  };
  return ["ine;municipio;prov;censo_23J;censo_29N;diferencia;pct", ...filas.map(f => [f.ine, f.municipio, f.prov, f.censo_23J, f.censo_29N, f.diferencia, f.pct].map(campo).join(";"))].join("\r\n");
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
  const [descargando, setDescargando] = useState(false);
  const [errorDescarga, setErrorDescarga] = useState(false);

  const descargar = async () => {
    setDescargando(true);
    setErrorDescarga(false);
    try {
      const { data: filas, error } = await (supabase as any).rpc("elec29n_censo_filas");
      if (error || !Array.isArray(filas) || filas.length === 0) throw new Error("Sin datos municipales");
      const url = URL.createObjectURL(new Blob(["\uFEFF", csvCensoMunicipal(filas)], { type: "text/csv;charset=utf-8" }));
      const enlace = document.createElement("a");
      enlace.href = url;
      enlace.download = "censo-29N-municipios.csv";
      document.body.appendChild(enlace);
      enlace.click();
      enlace.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setErrorDescarga(true);
    } finally {
      setDescargando(false);
    }
  };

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
  const { oficial } = data;
  if (![oficial.censo23_residentes, oficial.censo26_residentes, oficial.censo23_exterior, oficial.censo26_exterior, oficial.censo23_total, oficial.censo26_total, oficial.nuevos_electores].every(Number.isFinite) || !oficial.url) return null;
  const censo26 = oficial.censo26_residentes;
  const censo23 = oficial.censo23_residentes;
  const diferencia = censo26 - censo23;
  const porcentaje = diferencia / censo23 * 100;
  const diferenciaExterior = oficial.censo26_exterior - oficial.censo23_exterior;
  const porcentajeExterior = diferenciaExterior / oficial.censo23_exterior * 100;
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
    <div className="py-5" style={{ borderTop: `3px solid ${C.ink}`, borderBottom: `1px solid ${C.rule}` }}>
      <div>
        <div className="font-bold leading-none" style={{ fontFamily: HEAD, fontSize: "clamp(48px,8vw,88px)", color: C.ochre }}>{conSigno(diferencia)}</div>
        <p className="text-lg md:text-xl mt-3 max-w-3xl" style={{ fontFamily: SERIF }}>electores residentes en España más que el 23-J ({conSigno(porcentaje, 2)} %): de {entero(censo23)} a {entero(censo26)}.</p>
      </div>
      <p className="mt-3 leading-relaxed" style={{ fontFamily: SERIF }}>Residentes en el extranjero: de {entero(oficial.censo23_exterior)} a {entero(oficial.censo26_exterior)} ({conSigno(diferenciaExterior)}, {conSigno(porcentajeExterior, 2)} %). Su voto se cuenta días después, en el escrutinio general.</p>
      <p className="mt-3 leading-relaxed" style={{ fontFamily: SERIF }}>En total, {entero(oficial.censo26_total)} electores ({conSigno(oficial.censo26_total - oficial.censo23_total)} desde el 23-J). {entero(oficial.nuevos_electores)} votan por primera vez en unas generales.</p>
      <p className="text-sm mt-2" style={{ color: C.muted }}>Votar por primera vez no es lo mismo que el aumento neto: el censo también pierde electores (fallecimientos, bajas).</p>
      <a className="block underline text-sm mt-3 break-words" href={oficial.url} target="_blank" rel="noopener">Fuente: {oficial.fuente}</a>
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
      {data.metodo_municipal && <p className="mt-2">{data.metodo_municipal}</p>}
      {data.enlaces?.length > 0 && <ul className="mt-2 space-y-1">{data.enlaces.map(enlace => <li key={enlace.url}><a className="underline break-words" href={enlace.url} target="_blank" rel="noopener">{enlace.medio}</a></li>)}</ul>}
      <p className="mt-2">Municipios leídos: {entero(data.cobertura.con_ambos)} de {entero(data.cobertura.municipios)}{lecturaEnCurso ? " · lectura en curso" : ""}</p>
      {sin2023.map(m => <p className="mt-1" key={m.ine ?? m.nombre}>{m.nombre}: municipio nuevo, sin dato del 23-J</p>)}
      {actualizado && <p className="mt-2">Actualizado: {actualizado}</p>}
      <p className="mt-3">Un crecimiento del censo no indica a quién votarán los nuevos electores ni por qué ha crecido; solo indica dónde hay más electores que en 2023.</p>
    </aside>
    <div className="mt-5">
      <Button variant="outline" className="h-auto whitespace-normal text-left justify-start" onClick={descargar} disabled={descargando}><Download aria-hidden="true" className="shrink-0" />{descargando ? "Descargando…" : "Descargar los datos de los 8.132 municipios (CSV)"}</Button>
      <p className="text-sm mt-2" style={{ color: C.muted }}>Cualquiera puede comprobar cada fila en la web oficial de resultados del Ministerio del Interior.</p>
      {errorDescarga && <p role="alert" className="text-sm mt-2" style={{ color: C.red }}>No se han podido descargar los datos. Inténtalo de nuevo.</p>}
    </div>
  </div>;
}
