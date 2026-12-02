import { Fragment, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export type FuenteJornada = { medio: string; url: string };
export type TitularJornada = {
  id: string | number;
  hora: string;
  titular: string;
  tipo: "oficial" | "participacion" | "jornada" | "candidatos" | "incidencia";
  fuentes: FuenteJornada[];
  cotejo: "oficial" | "dos_fuentes";
};

export function ordenarTitulares<T>(reales: T[], feed: T[], historicos: T[]): T[] {
  return [...reales, ...feed, ...(reales.length ? [] : historicos)];
}

export const titularesVisibles = (feed: TitularJornada[], todos: boolean) => todos ? feed : feed.slice(0, 6);
export const horaJornada = (hora: string) => new Date(hora).toLocaleTimeString("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit" });

export function useFeedJornada29N() {
  const [feed, setFeed] = useState<TitularJornada[]>([]);
  useEffect(() => {
    let activo = true;
    const leer = async () => {
      try {
        const { data, error } = await (supabase as any).rpc("elec29n_feed_publico");
        if (activo) setFeed(!error && Array.isArray(data) ? data : []);
      } catch { if (activo) setFeed([]); }
    };
    void leer();
    const intervalo = setInterval(leer, 60_000);
    return () => { activo = false; clearInterval(intervalo); };
  }, []);
  return feed;
}

export function FuentesJornada({ fuentes }: { fuentes: FuenteJornada[] }) {
  return <span className="elec-jornada-fuentes">Fuente: {fuentes.map((f, i) => <Fragment key={`${f.medio}-${f.url}`}>
    {i > 0 && " · "}<a className="underline" href={f.url} target="_blank" rel="noopener noreferrer">{f.medio}</a>
  </Fragment>)}</span>;
}

export function FeedJornada29N({ feed }: { feed: TitularJornada[] }) {
  const [todos, setTodos] = useState(false);
  if (!feed.length) return null;
  return <section className="elec-jornada" aria-labelledby="jornada-titulo">
    <h2 id="jornada-titulo">La jornada, minuto a minuto</h2>
    <ol className="elec-jornada-lista">{titularesVisibles(feed, todos).map(t => <li key={t.id}>
      <time className="elec-jornada-hora" dateTime={t.hora}>{horaJornada(t.hora)}</time>
      <div className="min-w-0">
        <p className="elec-jornada-titular">{t.titular}</p>
        <FuentesJornada fuentes={t.fuentes} />
        <span className="elec-jornada-cotejo">{t.cotejo === "oficial" ? "Dato oficial" : "Contrastado en dos medios"}</span>
      </div>
    </li>)}</ol>
    {feed.length > 6 && <Button variant="ghost" className="elec-jornada-mas" aria-expanded={todos} onClick={() => setTodos(v => !v)}>{todos ? "Ver menos" : "Ver más"}</Button>}
    <p className="elec-jornada-pie">Titulares redactados por RepIndex a partir de fuentes públicas enlazadas. Solo publicamos un dato si procede de una fuente oficial o lo confirman al menos dos medios independientes. No publicamos sondeos ni encuestas a pie de urna antes del cierre de los colegios en Canarias (21:00).</p>
  </section>;
}