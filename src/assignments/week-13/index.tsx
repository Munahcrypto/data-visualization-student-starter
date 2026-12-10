import { useEffect, useMemo, useState } from 'react';

type Metric = 'cpi' | 'inflation' | 'rate' | 'retail';
type DataPoint = {
  year: number;
  cpi: number;
  inflation: number;
  rate: number;
  retail: number;
};

type Period = {
  name: string;
  start: number;
  end: number;
  description: string;
};

const periods: Period[] = [
  {
    name: 'Full Timeline',
    start: 1970,
    end: 2025,
    description: 'Explore long-term economic changes.',
  },
  {
    name: '1970s Inflation',
    start: 1970,
    end: 1985,
    description: 'Inflation accelerated and monetary policy tightened.',
  },
  {
    name: '2008 Financial Crisis',
    start: 2005,
    end: 2013,
    description: 'Financial instability led to sharp policy changes.',
  },
  {
    name: 'COVID-19',
    start: 2018,
    end: 2022,
    description: 'The pandemic disrupted spending and economic activity.',
  },
  {
    name: 'Post-COVID',
    start: 2020,
    end: 2025,
    description: 'Explore the inflation surge and policy response.',
  },
];

const metrics: {
  key: Metric;
  title: string;
  unit: string;
  color: string;
  description: string;
}[] = [
  {
    key: 'cpi',
    title: 'Consumer Price Index',
    unit: 'Index',
    color: '#38bdf8',
    description: 'Annual mean CPI · 1982–84 = 100',
  },
  {
    key: 'inflation',
    title: 'Annual Inflation',
    unit: '%',
    color: '#c4a1ff',
    description: 'Annual average CPI growth',
  },
  {
    key: 'rate',
    title: 'Federal Funds Rate',
    unit: '%',
    color: '#34d399',
    description: 'Annual mean effective federal funds rate',
  },
  {
    key: 'retail',
    title: 'Retail Spending',
    unit: '$ millions',
    color: '#fbbf77',
    description: 'Annual mean monthly retail and food services sales',
  },
];

// Annual means from monthly FRED observations; incomplete years are omitted.
function parseFred(csv: string): DataPoint[] {
  const groups = new Map<number, number[][]>();
  for (const line of csv.trim().split(/\r?\n/).slice(1)) {
    const [date, ...cells] = line.split(',');
    const year = Number(date.slice(0, 4));
    if (!Number.isFinite(year)) continue;
    const row = cells.map(v => v.trim() && v !== '.' ? Number(v) : NaN);
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year)!.push(row);
  }
  const mean = (rows: number[][], i: number) => {
    const vals = rows.map(r => r[i]).filter(Number.isFinite);
    return vals.length === 12 ? vals.reduce((a,b) => a+b,0)/12 : NaN;
  };
  return [...groups.keys()].sort((a,b)=>a-b).filter(y=>y>=1970 && y<=2025).map(year=>{
    const rows = groups.get(year)!;
    const cpi = mean(rows,0);
    const previous = mean(groups.get(year-1) || [],0);
    return {year,cpi,inflation:(cpi/previous-1)*100,rate:mean(rows,1),retail:mean(rows,2)};
  }).filter(p=>Number.isFinite(p.cpi) && Number.isFinite(p.inflation) && Number.isFinite(p.rate));
}

function formatValue(value: number, metric: Metric) {
  if (!Number.isFinite(value)) return "N/A";
  return `${value.toFixed(1)}${
    metric === 'inflation' || metric === 'rate' ? '%' : ''
  }`;
}

function average(points: DataPoint[], metric: Metric) {
  if (!points.length) return 0;
  return points.reduce((sum, point) => sum + point[metric], 0) /
    points.length;
}

function Chart({
  points,
  metric,
  selectedYear,
