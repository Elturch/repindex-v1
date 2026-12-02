import { useMemo, useState } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, ReferenceLine, CartesianGrid, Legend } from "recharts";

/* La noche electoral, hora a hora: línea de tiempo de la jornada (09:00–03:00)
   y evolución de los escaños proyectados desde los primeros datos oficiales.
   Los hitos de la tarde vienen de fuentes oficiales; los de la noche se calculan
   con el historial del propio panel (datos del Ministerio del Interior). */

type Any = any;
type Hito = { ts: string; label: string; dato: string; fuente: string; url?: string; propio?: boolean; fase: "jornada" | "recuento" };

const SANS = "'Libre Franklin', 'Franklin Gothic Medium', 'Helvetica Neue', Arial, sans-serif";
const INTERIOR_RES = "https://resultados.29neleccionesgenerales.es";

// Hitos de la jornada (antes del recuento), con su fuente.
const JORNADA: Hito[] = [
  { ts: "2026-11-29T08:00:00Z", label: "Abren los colegios", dato: "Empieza la votación en 61.033 mesas (todas constituidas a las 10:28, con 35.953.542 electores).", fuente: "LOREG, art. 84 · Ministerio del Interior", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672", fase: "jornada" },
  { ts: "2026-11-29T13:00:00Z", label: "Participación: 45,74 %", dato: "45,74 % (16.448.547 votantes), 5,26 puntos más que el 23-J.", fuente: "Ministerio del Interior · avance de participación", url: INTERIOR_RES, fase: "jornada" },
  { ts: "2026-11-29T17:00:00Z", label: "Participación: 68,15 %, récord", dato: "68,15 % (24.484.981 votantes), 15,02 puntos más que el 23-J: la más alta a esa hora en unas generales.", fuente: "Ministerio del Interior · avance de participación", url: INTERIOR_RES, fase: "jornada" },
  { ts: "2026-11-29T17:16:20Z", label: "Sellamos quién acude más", dato: "Con la participación de las 18:00 sellamos qué electorados acudían más, antes de cerrar las urnas.", fuente: "RepIndex · sobre sellado con huella SHA-256", propio: true, fase: "jornada" },
  { ts: "2026-11-29T19:00:00Z", label: "Cierran las urnas", dato: "Cierran los colegios en la Península, Baleares, Ceuta y Melilla; en Canarias, a las 21:00.", fuente: "Ministerio del Interior · manual de mesas del 29-N", url: "https://www.interior.gob.es/opencms/es/detalle/articulo/El-Gobierno-aprueba-el-manual-de-funcionamiento-de-las-mesas-electorales-en-la-jornada-del-29-N/", fase: "jornada" },
];

const T0 = Date.parse("2026-11-29T08:00:00Z"); // 09:00 Madrid
const T1 = Date.parse("2026-11-30T02:00:00Z"); // 03:00 Madrid
const C0 = Date.parse("2026-11-29T20:00:00Z"); // 21:00 Madrid

const hm = (ms: number) => new Date(ms).toLocaleTimeString("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit" });
const n1 = (x: number) => x.toLocaleString("es-ES", { maximumFractionDigits: 2 });

export function NocheTimeline29N({ historia, color, name, sumas }: { historia: Any[]; color: (k: string) => string; name: (k: string) => string; sumas?: Any[] }) {
  const [sel, setSel] = useState<number | null>(null);

  // Solo proyecciones completas (con los grandes partidos ya repartidos).
  const puntos = useMemo(() => (historia ?? [])
    .filter((h) => h?.p?.PP && h?.p?.PSOE && h?.p?.VOX && (h.p.PP[1] + h.p.PSOE[1] + h.p.VOX[1]) >= 150)
    .map((h) => ({ t: Date.parse(h.ts), esc: Number(h.esc), PP: h.p.PP[1], PSOE: h.p.PSOE[1], VOX: h.p.VOX[1], s0: h.s?.[0], banda: Math.max(...Object.values(h.p as Record<string, number[]>).map((v) => v[2] - v[0])) }))
    .sort((a, b) => a.t - b.t), [historia]);

  const hitos: Hito[] = useMemo(() => {
    const out: Hito[] = [...JORNADA];
    const hs = (historia ?? []).filter((h) => h?.ts).map((h) => ({ ...h, t: Date.parse(h.ts) })).sort((a, b) => a.t - b.t);
    const primeros = hs.find((h) => Number(h.esc) > 0);
    if (primeros) out.push({ ts: primeros.ts, label: "Primeros datos de Interior", dato: `Primer envío oficial del recuento: ${n1(Number(primeros.esc))} % escrutado.`, fuente: "Ministerio del Interior", url: INTERIOR_RES, fase: "recuento" });
    const p0 = puntos[0];
    if (p0) out.push({ ts: new Date(p0.t).toISOString(), label: "Primera proyección completa", dato: `Con el ${n1(p0.esc)} % escrutado: PP ${p0.PP}, PSOE ${p0.PSOE}, Vox ${p0.VOX} escaños.`, fuente: "Proyección RepIndex con datos del Ministerio del Interior", propio: true, fase: "recuento" });
    const may = puntos.find((p) => (p.s0 ?? 0) >= 0.99);
    const sumaNombre = sumas?.[0]?.nombre ?? "PP + Vox";
    if (may) out.push({ ts: new Date(may.t).toISOString(), label: `${sumaNombre.replace(" + ", " y ")}, mayoría segura`, dato: `Con el ${n1(may.esc)} % escrutado, ${sumaNombre} supera los 176 escaños en el 99 % de las simulaciones.`, fuente: "Proyección RepIndex con datos del Ministerio del Interior", propio: true, fase: "recuento" });
    const mitad = puntos.find((p) => p.esc >= 50);
    if (mitad) out.push({ ts: new Date(mitad.t).toISOString(), label: "Mitad de los votos contados", dato: `${n1(mitad.esc)} % escrutado: PP ${mitad.PP}, PSOE ${mitad.PSOE}, Vox ${mitad.VOX}.`, fuente: "Ministerio del Interior", url: INTERIOR_RES, fase: "recuento" });
    const conc = puntos.find((p) => p.banda <= 1);
    if (conc) out.push({ ts: new Date(conc.t).toISOString(), label: "Reparto concluyente", dato: `Con el ${n1(conc.esc)} % escrutado queda menos de un escaño en el aire para cualquier partido.`, fuente: "Proyección RepIndex con datos del Ministerio del Interior", propio: true, fase: "recuento" });
    const cierre = hs.find((h) => Number(h.esc) >= 100);
    const fin = puntos[puntos.length - 1];
    if (cierre) out.push({ ts: cierre.ts, label: "Escrutinio cerrado", dato: fin ? `100 % de las mesas: PP ${fin.PP}, PSOE ${fin.PSOE}, Vox ${fin.VOX}. Falta el voto del exterior (4 de diciembre).` : "100 % de las mesas.", fuente: "Ministerio del Interior", url: INTERIOR_RES, fase: "recuento" });
    return out.sort((a, b) => Date.parse(a.ts) - Date.parse(b.ts));
  }, [historia, puntos, sumas]);

  if (!puntos.length) return null;

  // ---- Línea de tiempo horizontal (SVG propio, 09:00–03:00) ----
  const W = 1000, H = 210, PADX = 24, Y = 105;
  const x = (ms: number) => PADX + ((ms - T0) / (T1 - T0)) * (W - 2 * PADX);
  const horas = Array.from({ length: 19 }, (_, i) => T0 + i * 3600_000);
  const final = puntos[puntos.length - 1];
  const s = sel != null ? hitos[sel] : null;

  // Reparto de etiquetas en cuatro alturas (dos arriba, dos abajo) para que no se pisen.
  const anchoTxt = (h: Hito) => (hm(0).length + 3 + h.label.length) * 5.9;
  const NIV = [{ up: true, d: 26 }, { up: false, d: 40 }, { up: true, d: 50 }, { up: false, d: 64 }, { up: true, d: 74 }, { up: false, d: 88 }];
  const ocup: [number, number][][] = NIV.map(() => []);
  const niveles = hitos.map((h) => {
    const hx = x(Date.parse(h.ts)); const w = anchoTxt(h);
    const a = hx > W - 120 ? hx - w : hx < 120 ? hx : hx - w / 2; const b = a + w;
    let k = NIV.findIndex((_, j) => ocup[j].every(([p, q]) => b + 8 < p || a - 8 > q));
    if (k < 0) k = 0;
    ocup[k].push([a, b]);
    return NIV[k];
  });

  const chartData = puntos.map((p) => ({ t: p.t, PP: p.PP, PSOE: p.PSOE, VOX: p.VOX, esc: p.esc }));
  const hitosRecuento = hitos.map((h, i) => ({ ...h, i })).filter((h) => h.fase === "recuento");

  return (
    <div>
      <p className="mb-3" style={{ fontSize: 16, lineHeight: 1.5 }}>
        A las 21:11, con el {n1(puntos[0].esc)} % escrutado, la primera proyección completa ya daba al PP {puntos[0].PP} escaños; acabó con {final.PP}. La noche se decidió pronto: a las {(() => { const m = hitos.find((h) => h.label.includes("mayoría segura")); return m ? hm(Date.parse(m.ts)) : "—"; })()} la mayoría de {sumas?.[0]?.nombre ?? "PP + Vox"} ya era segura, y el resto fue afinar escaños hasta el cierre del escrutinio.
      </p>

      <div className="overflow-x-auto" role="group" aria-label="Línea de tiempo de la jornada electoral">
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", minWidth: 720, height: "auto", display: "block" }}>
          <rect x={x(T0)} y={Y - 3} width={x(Date.parse("2026-11-29T19:00:00Z")) - x(T0)} height={6} fill="var(--line)" />
          <rect x={x(Date.parse("2026-11-29T19:00:00Z"))} y={Y - 3} width={x(T1) - x(Date.parse("2026-11-29T19:00:00Z"))} height={6} fill="var(--ink)" />
          <text x={x(T0)} y={Y - 8} fontSize={9} fill="var(--muted)" style={{ fontFamily: SANS }}>VOTACIÓN</text>
          <text x={x(Date.parse("2026-11-29T19:00:00Z")) + 4} y={Y - 8} fontSize={9} fill="var(--muted)" style={{ fontFamily: SANS }}>RECUENTO</text>
          {horas.map((h) => (
            <g key={h}>
              <line x1={x(h)} x2={x(h)} y1={Y + 4} y2={Y + 10} stroke="var(--muted)" />
              {(new Date(h).getUTCHours() % 2 === 0) && <text x={x(h)} y={Y + 24} fontSize={11} textAnchor="middle" fill="var(--muted)" style={{ fontFamily: SANS }}>{hm(h).slice(0, 2)}h</text>}
            </g>
          ))}
          {hitos.map((h, i) => {
            const hx = x(Date.parse(h.ts)); const on = sel === i; const lv = niveles[i]; const up = lv.up; const dy = lv.d;
            return (
              <g key={h.ts + h.label} onClick={() => setSel(on ? null : i)} style={{ cursor: "pointer" }} role="button" tabIndex={0} aria-label={`${hm(Date.parse(h.ts))} · ${h.label}`} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setSel(on ? null : i); }}>
                <title>{`${hm(Date.parse(h.ts))} · ${h.label}\n${h.dato}\nFuente: ${h.fuente}`}</title>
                <line x1={hx} x2={hx} y1={up ? Y - dy : Y} y2={up ? Y : Y + dy} stroke="var(--warn)" strokeWidth={on ? 2 : 1} />
                <circle cx={hx} cy={Y} r={on ? 7 : 5} fill={h.propio ? "var(--paper)" : "var(--warn)"} stroke="var(--warn)" strokeWidth={2} />
                <text x={hx} y={up ? Y - dy - 5 : Y + dy + 12} fontSize={10.5} fontWeight={on ? 800 : 600} textAnchor={hx > W - 120 ? "end" : hx < 120 ? "start" : "middle"} fill="var(--ink)" style={{ fontFamily: SANS }}>{hm(Date.parse(h.ts))} · {h.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>Pulse un hito para ver el dato y su fuente. Punto relleno: dato oficial; punto hueco: cálculo de RepIndex.</p>
      {s && (
        <div className="mt-2 p-3" style={{ border: "1px solid var(--ink)", background: "var(--card)" }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 12, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--warn)" }}>{hm(Date.parse(s.ts))} · {s.label}</div>
          <div className="mt-1">{s.dato}</div>
          <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>Fuente: {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>{s.fuente}</a> : s.fuente}</div>
        </div>
      )}

      <h3 className="text-lg mt-6 mb-1" style={{ fontFamily: "'Libre Caslon Text', Georgia, serif" }}>Escaños proyectados, de las 21:00 al cierre</h3>
      <div className="h-64">
        <ResponsiveContainer>
          <LineChart data={chartData} margin={{ top: 28, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="var(--line)" strokeDasharray="2 4" />
            <XAxis dataKey="t" type="number" scale="time" domain={[C0, T1]} tickFormatter={(v) => hm(v)} ticks={[0, 1, 2, 3, 4, 5, 6].map((i) => C0 + i * 3600_000)} tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 180]} ticks={[0, 50, 100, 150, 176]} tick={{ fontSize: 11 }} />
            <Tooltip labelFormatter={(v) => { const p = chartData.find((d) => d.t === v); return `${hm(Number(v))}${p ? ` · ${n1(p.esc)} % escrutado` : ""}`; }} formatter={(v: Any, k: Any) => [`${v} escaños`, name(String(k))]} />
            <ReferenceLine y={176} stroke="var(--bad)" strokeDasharray="4 2" label={{ value: "Mayoría absoluta: 176", position: "insideTopRight", fontSize: 10, fill: "var(--bad)" }} />
            {hitosRecuento.map((h) => (
              <ReferenceLine key={h.i} x={Date.parse(h.ts)} stroke="var(--warn)" strokeDasharray="3 3" />
            ))}
            {(["PP", "PSOE", "VOX"] as const).map((k) => <Line key={k} dataKey={k} name={name(k)} stroke={color(k)} strokeWidth={2.5} dot={false} isAnimationActive={false} />)}
            <Legend wrapperStyle={{ fontSize: 11 }} formatter={(v) => name(String(v))} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs" style={{ color: "var(--muted)" }}>
        Líneas verticales: los hitos del recuento de la línea de tiempo. Proyección de RepIndex (escenario central) con cada envío del recuento del Ministerio del Interior. Antes de las 21:00 no hay recuento: la votación se sigue con los avances oficiales de participación. La proclamación oficial de electos la hacen las juntas electorales tras sumar el voto del exterior, que se cuenta el 4 de diciembre; no es un hito de la noche.
      </p>
    </div>
  );
}
