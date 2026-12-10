<p className="economic-muted" style={{ margin: 0 }}>
            {period.description}
          </p>
        </section>

        <div className="economic-kpis">
          {[
            {
              label: 'CPI Change to Selected Year',
              value: `${cpiChange.toFixed(1)}%`,
              color: '#38bdf8',
            },
            {
              label: 'Selected Inflation',
              value: formatValue(current.inflation, 'inflation'),
              color: '#c4a1ff',
            },
            {
              label: 'Selected Policy Rate',
              value: formatValue(current.rate, 'rate'),
              color: '#34d399',
            },
            {
              label: 'Retail sales ($ millions)',
              value: formatValue(current.retail, 'retail'),
              color: '#fbbf77',
            },
          ].map(item => (
            <div className="economic-kpi" key={item.label}>
              <div className="economic-kpi-label">
                {item.label}
              </div>
              <div
                className="economic-kpi-value"
                style={{ color: item.color }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>

        <section className="economic-panel">
          <div className="economic-eyebrow">
            SELECTED YEAR
          </div>
          <h2 style={{ margin: '8px 0' }}>
            {current.year}
          </h2>
          <p className="economic-muted" style={{ margin: 0 }}>
            Hover over a chart or select a year below to highlight
            the same year on all four charts.
          </p>
        </section>

        <label>Explore year: <select className="economic-select" value={current.year} onChange={e=>setSelectedYear(Number(e.target.value))}>{filtered.map(p=><option key={p.year}>{p.year}</option>)}</select></label>
        <div className="economic-grid">
          {metrics.map(item => (
            <Chart
              key={item.key}
              points={filtered}
              metric={item.key}
              selectedYear={current.year}
              onSelect={setSelectedYear}
            />
          ))}
        </div>

        <section className="economic-panel">
          <div className="economic-eyebrow">
            AUTOMATED ECONOMIC INSIGHTS
          </div>
          <h2>What changed during this period?</h2>
          <p className="economic-muted">{insight}</p>
          <p className="economic-note">
            Descriptive statistics from annual FRED observations; associations do not establish causation.
          </p>
        </section>

        <section className="economic-panel">
          <div className="economic-eyebrow">
            HISTORICAL COMPARISON LAB
          </div>
          <h2>Compare economic periods</h2>
          <p className="economic-muted">
            Compare average inflation and policy
            rates across two historical windows.
          </p>

          <label style={{ cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={compare}
              onChange={event => setCompare(event.target.checked)}
            />
            {' '}Enable period comparison
          </label>

          {compare && (
            <>
              <div style={{ marginTop: 18 }}>
                <label htmlFor="second-period">
                  Comparison period:{' '}
                </label>
                <select
                  id="second-period"
                  className="economic-select"
                  value={secondPeriod}
                  onChange={event =>
                    setSecondPeriod(Number(event.target.value))
                  }
                >
                  {periods.map((item, i) => (
                    <option key={item.name} value={i}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="economic-compare-grid">
                {[
                  { name: period.name, points: filtered },
                  {
                    name: periods[secondPeriod].name,
                    points: comparisonPoints,
                  },
                ].map((item, i) => (
                  <div className="economic-compare-card" key={i}>
                    <h3>{item.name}</h3>
                    <p className="economic-muted">
                      Average inflation:{' '}
                      <strong style={{ color: '#c4a1ff' }}>
                        {average(item.points, 'inflation').toFixed(2)}%
                      </strong>
                    </p>
                    <p className="economic-muted">
                      Average policy rate:{' '}
                      <strong style={{ color: '#34d399' }}>
                        {average(item.points, 'rate').toFixed(2)}%
                      </strong>
                    </p>
                    <p className="economic-note">
                      {item.points.length} annual observations
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        <section className="economic-panel">
          <div className="economic-eyebrow">
            DATA TRANSPARENCY
          </div>
          <p className="economic-note">
            Source: <a style={{color:'#38bdf8'}} href="https://fred.stlouisfed.org/series/CPIAUCSL">CPIAUCSL</a>, <a style={{color:'#38bdf8'}} href="https://fred.stlouisfed.org/series/FEDFUNDS">FEDFUNDS</a>, and <a style={{color:'#38bdf8'}} href="https://fred.stlouisfed.org/series/RSAFS">RSAFS</a> via FRED. Annual means require 12 monthly observations. Inflation is the percentage change in annual mean CPI. Retail sales are nominal, in millions of dollars, and unavailable before 1992; missing observations are not estimated.
          </p>
        </section>
      </main>
    </div>
  );
}

export default Week13;
