import { useEffect, useState } from 'react';

type Metric = 'cpi' | 'inflation' | 'rate' | 'retail';
type Point = { year: number; cpi: number; inflation: number; rate: number; retail: number };

const metrics: { key: Metric; name: string; unit: string; color: string; note: string }[] = [
  { key: 'cpi', name: 'Consumer Price Index', unit: 'Index', color: '#38bdf8', note: 'Annual average CPI (1982–84 = 100)' },
  { key: 'inflation', name: 'Inflation', unit: '%', color: '#c4a1ff', note: 'Change in annual average CPI from prior year' },
  { key: 'rate', name: 'Federal Funds Rate', unit: '%', color: '#34d399', note: 'Annual average effective rate' },
  { key: 'retail', name: 'Retail & Food Services Sales', unit: '$B', color: '#fbbf77', note: 'Average monthly sales, nominal USD billions' },
];

const periods = [
  { name: 'Full timeline', start: 1970, end: 2025 },
  { name: '1970s inflation', start: 1970, end: 1985 },
  { name: 'Financial crisis', start: 2005, end: 2013 },
  { name: 'COVID-19', start: 2018, end: 2022 },
  { name: 'Post-pandemic', start: 2022, end: 2025 },
];

const valid = (n: number) => Number.isFinite(n);
function mean(values: number[]) {
  const usable = values.filter(valid);
  return usable.length ? usable.reduce((sum, n) => sum + n, 0) / usable.length : NaN;
}
function format(n: number, metric: Metric) {
  if (!valid(n)) return 'N/A';
  if (metric === 'retail') return '$' + n.toFixed(1) + 'B';
  return n.toFixed(1) + (metric === 'rate' || metric === 'inflation' ? '%' : '');
}
function cells(line: string) {
  return line.split(',').map(s => s.trim().replace(/^"|"$/g, ''));
}
function parseData(csv: string): Point[] {
  const lines = csv.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  const header = cells(lines[0]);
  const indexes = ['observation_date', 'CPIAUCSL', 'FEDFUNDS', 'RSAFS'].map(h => header.indexOf(h));
  if (indexes.some(i => i < 0)) throw new Error('The FRED CSV has unexpected column names.');
  const years = new Map<number, Map<number, number[]>>();
  for (const line of lines.slice(1)) {
    const row = cells(line);
    const rawDate = row[indexes[0]] || '';
    const iso = /^(\d{4})-(\d{1,2})-\d{1,2}$/.exec(rawDate);
    const us = /^(\d{1,2})\/\d{1,2}\/(\d{4})$/.exec(rawDate);
    if (!iso && !us) continue;
    const year = Number(iso ? iso[1] : us![2]);
    const month = Number(iso ? iso[2] : us![1]);
    if (month < 1 || month > 12) continue;
    const values = indexes.slice(1).map(i => {
      const s = row[i];
      return s && s !== '.' && s.toLowerCase() !== 'na' ? Number(s) : NaN;
    });
    if (!years.has(year)) years.set(year, new Map());
    years.get(year)!.set(month, values);
  }
  const annual = new Map<number, number[]>();
  years.forEach((months, year) => {
    const rows = Array.from(months.values());
    annual.set(year, [0, 1, 2].map(i =>
      rows.length === 12 && rows.every(r => valid(r[i])) ? mean(rows.map(r => r[i])) : NaN
    ));
  });
  return Array.from(annual.keys()).sort((a, b) => a - b).map(year => {
    const [cpi, rate, retail] = annual.get(year)!;
    const previous = annual.get(year - 1)?.[0] ?? NaN;
    return { year, cpi, rate, retail: retail / 1000,
      inflation: valid(cpi) && valid(previous) && previous > 0 ? (cpi / previous - 1) * 100 : NaN };
  }).filter(p => p.year >= 1970 && p.year <= 2025);
}

function Chart({ points, metric, year, onYear }: {
  points: Point[]; metric: typeof metrics[number]; year: number; onYear: (year: number) => void;
}) {
  const vals = points.map(p => p[metric.key]).filter(valid);
  const min = Math.min(0, ...vals), max = Math.max(1, ...vals) * 1.08;
  const left = 55, right = 500, top = 16, bottom = 190;
  const first = points[0].year, last = points[points.length - 1].year;
  const x = (yr: number) => left + (yr - first) / Math.max(1, last - first) * (right - left);
  const y = (v: number) => bottom - (v - min) / (max - min) * (bottom - top);
  let path = '', connected = false;
  points.forEach(p => {
    if (!valid(p[metric.key])) { connected = false; return; }
    path += (connected ? 'L' : 'M') + x(p.year) + ',' + y(p[metric.key]) + ' ';
    connected = true;
  });
  const active = points.find(p => p.year === year);
  const ticks = Array.from(new Set([first, Math.round(first + (last-first)/4), Math.round((first+last)/2), Math.round(last-(last-first)/4), last]));
  return <article className="et-card">
    <div className="et-chart-head"><div><h3>{metric.name}</h3><small>{metric.note}</small></div>
      <span style={{ color: metric.color }}>{metric.unit}</span></div>
    <svg viewBox="0 0 520 225" role="img" aria-label={metric.name + ' by year'} style={{ width: '100%', display: 'block' }}>
      {[0, 1, 2, 3, 4].map(i => {
        const v = min + (max-min)*i/4, yy = y(v);
        return <g key={i}><line x1={left} x2={right} y1={yy} y2={yy} stroke="#29435f" strokeDasharray="3 5"/>
          <text x={left-8} y={yy+4} textAnchor="end" fontSize="10" fill="#a9bfd8">{v.toFixed(1)}</text></g>;
      })}
      {ticks.map(t => <text key={t} x={x(t)} y="214" fill="#a9bfd8" fontSize="11" textAnchor="middle">{t}</text>)}
      <path d={path} fill="none" stroke={metric.color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
      {vals.length === 1 && points.filter(p => valid(p[metric.key])).map(p => <circle key={p.year} cx={x(p.year)} cy={y(p[metric.key])} r="4" fill={metric.color}/>)}
      {active && <g><line x1={x(year)} x2={x(year)} y1={top} y2={bottom} stroke="#e2e8f0" strokeDasharray="4 4"/>
        {valid(active[metric.key]) && <circle cx={x(year)} cy={y(active[metric.key])} r="5.5" fill={metric.color} stroke="white" strokeWidth="2"/>}</g>}
      {!vals.length && <text x="278" y="105" textAnchor="middle" fill="#cad9eb" fontSize="14">No complete annual data in this period</text>}
      {points.map((p, i) => {
        const a = i === 0 ? left : (x(points[i-1].year)+x(p.year))/2;
        const b = i === points.length - 1 ? right : (x(points[i+1].year)+x(p.year))/2;
        return <rect key={p.year} x={a} y={top} width={Math.max(1,b-a)} height={bottom-top} fill="transparent"
          onMouseEnter={() => onYear(p.year)} onClick={() => onYear(p.year)} style={{cursor:'crosshair'}}/>;
      })}
    </svg>
    <div className="et-readout">{year} <strong style={{color:metric.color}}>{active ? format(active[metric.key],metric.key) : 'N/A'}</strong></div>
  </article>;
}

export function Week13() {
  const [data, setData] = useState<Point[]>([]);
  const [error, setError] = useState('');
  const [periodIndex, setPeriod] = useState(0);
  const [selectedYear, setYear] = useState<number | null>(null);
  const [comparison, setComparison] = useState(2);

  useEffect(() => {
    let cancelled = false;
    fetch(import.meta.env.BASE_URL + 'data/economic-fred.csv')
      .then(r => { if (!r.ok) throw new Error('Unable to load the FRED CSV.'); return r.text(); })
      .then(csv => {
        const points = parseData(csv);
        if (!points.some(p => valid(p.cpi))) throw new Error('No complete annual CPI measurements found.');
        if (!cancelled) setData(points);
              })
      .catch(e => { if (!cancelled) setError(String(e.message || e)); });
    return () => { cancelled = true; };
  }, []);

  const period = periods[periodIndex];
  const within = (p: Point, i: number) => p.year >= periods[i].start && p.year <= periods[i].end;
  const points = data.filter(p => within(p,periodIndex));
  const compare = data.filter(p => within(p,comparison));
  const cpiPoints = points.filter(p => valid(p.cpi));
  const inflationPoints = points.filter(p => valid(p.inflation));
  const peak = inflationPoints.reduce<Point | undefined>((best,p) => !best || p.inflation > best.inflation ? p : best, undefined);
  const latest = [...points].reverse().find(p => valid(p.cpi)) || points[points.length-1];
  const current = points.find(p => p.year === selectedYear) || latest;
  const change = cpiPoints.length > 1 ? (cpiPoints[cpiPoints.length-1].cpi / cpiPoints[0].cpi - 1) * 100 : NaN;

  return <div className="et-app"><style>{`
    .et-app{background:#071321;color:#f3f8ff;min-height:100vh;padding:30px;font-family:Inter,Arial,sans-serif;box-sizing:border-box}
    .et-inner{max-width:1220px;margin:auto}.et-app h1{font-size:clamp(28px,4vw,46px);letter-spacing:-1.4px;margin:9px 0}
    .et-app h2{font-size:24px;margin:0 0 12px}.et-app h3{font-size:15px;margin:0 0 7px}.et-app p{color:#b2c5db;line-height:1.6;margin:8px 0}
    .et-app small{color:#a9bfd8;line-height:1.45}.et-kicker{font-size:12px;letter-spacing:1px;font-weight:700;color:#38bdf8}
    .et-controls{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0}.et-app button,.et-app select{background:#142740;color:#fff;border:1px solid #395572;padding:10px 13px;border-radius:8px;font:inherit;cursor:pointer}
    .et-app button[aria-pressed=true]{background:#1767c3;border-color:#60a5fa}.et-app button:focus-visible,.et-app select:focus-visible{outline:3px solid #fbbf77;outline-offset:2px}
    .et-card{background:#10233a;border:1px solid #2a4665;border-radius:14px;padding:17px;min-width:0}.et-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:16px 0}
    .et-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:16px 0}.et-value{font-size:clamp(20px,3vw,32px);font-weight:bold;margin:10px 0 3px}
    .et-chart-head,.et-readout,.et-year{display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}.et-readout{background:#1b3553;border-radius:7px;padding:10px;font-size:13px}
    .et-app a{color:#7dd3fc}.et-section{margin-top:16px}.et-comparison{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}
    .et-compare{background:#172d48;padding:15px;border-radius:9px}.et-compare p{display:flex;justify-content:space-between;gap:10px}
    @media(max-width:850px){.et-grid,.et-comparison{grid-template-columns:1fr}.et-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.et-app{padding:16px}}
  `}</style><main className="et-inner">
    <div className="et-kicker">U.S. ECONOMIC INDICATORS · FRED</div>
    <h1>Economic <span style={{color:'#38bdf8'}}>Time Machine</span></h1>
    <p>Explore consumer prices, inflation, interest rates and retail sales across major economic periods.</p>
    {error ? <div className="et-card" role="alert">{error}</div> : !data.length ? <div className="et-card">Loading historical data…</div> : <>
      <nav className="et-controls" aria-label="Historical periods">{periods.map((p,i) => <button key={p.name} aria-pressed={periodIndex===i}
        onClick={() => {setPeriod(i);setYear(null);}}>{p.name}</button>)}</nav>
      {!current ? <div className="et-card">No observations for this period.</div> : <>
        <section className="et-card et-year"><div><div className="et-kicker">{period.start}–{period.end} · HISTORICAL LENS</div><h2>{period.name}</h2>
          <small>Hover over any chart or select a year to highlight all four indicators.</small></div>
          <label>Selected year {' '}<select value={current.year} onChange={e=>setYear(Number(e.target.value))}>{points.map(p=><option key={p.year} value={p.year}>{p.year}</option>)}</select></label></section>
        <div className="et-kpis">{metrics.map(m=><div className="et-card" key={m.key}><small>{m.name}</small><div className="et-value" style={{color:m.color}}>{format(current[m.key],m.key)}</div><small>{current.year}</small></div>)}</div>
        <div className="et-grid">{metrics.map(m=><Chart key={m.key} points={points} metric={m} year={current.year} onYear={setYear}/>)}</div>
        <section className="et-card et-section"><div className="et-kicker">PERIOD INSIGHTS</div><h2>What changed?</h2>
          <p>{valid(change) ? `Between ${cpiPoints[0].year} and ${cpiPoints[cpiPoints.length-1].year}, the CPI changed by ${change.toFixed(1)}%.` : 'Insufficient complete CPI years for a change calculation.'}
          {' '}{peak ? `The highest annual inflation in this window was ${peak.inflation.toFixed(1)}% in ${peak.year}.` : 'Annual inflation is unavailable for this period.'}</p>
          <small>These are descriptive observations, not evidence of causation.</small></section>
        <section className="et-card et-section"><h2>Compare economic periods</h2><label>Compare with {' '}<select value={comparison} onChange={e=>setComparison(Number(e.target.value))}>
          {periods.map((p,i)=><option key={p.name} value={i}>{p.name}</option>)}</select></label>
          <div className="et-comparison">{[{name:period.name,rows:points},{name:periods[comparison].name,rows:compare}].map((g,i)=><div className="et-compare" key={i}><h3>{g.name}</h3>
            {metrics.filter(m=>m.key==='inflation'||m.key==='rate'||m.key==='retail').map(m=><p key={m.key}><span>{m.name} (mean)</span><strong style={{color:m.color}}>{format(mean(g.rows.map(p=>p[m.key])),m.key)}</strong></p>)}
            <small>Averages use available complete annual observations.</small></div>)}</div></section>
      </>}
      <section className="et-card et-section"><h2>Data & methodology</h2><p>Source: Federal Reserve Bank of St. Louis (FRED): <a href="https://fred.stlouisfed.org/series/CPIAUCSL">CPIAUCSL</a>, <a href="https://fred.stlouisfed.org/series/FEDFUNDS">FEDFUNDS</a>, and <a href="https://fred.stlouisfed.org/series/RSAFS">RSAFS</a>.</p>
        <small>Monthly observations are aggregated into annual averages only when all 12 months are available for that series. Inflation is the percentage change in annual average CPI. Retail is nominal average monthly sales in billions of dollars, not total consumption or inflation-adjusted spending. Missing values are shown as N/A and gaps, never zero-filled.</small></section>
    </>}
  </main></div>;
}
export default Week13;
