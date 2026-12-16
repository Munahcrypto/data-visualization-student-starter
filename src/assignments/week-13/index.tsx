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
