# U.S. Economic Time Machine

### An Interactive Exploration of Inflation, Interest Rates and Consumer Spending

**Munashe Dzauya Gwenzi | MS Financial Technology | Worcester Polytechnic Institute**

[Explore the Live Dashboard](https://munahcrypto.github.io/data-visualization-student-starter/?example=13)

![Final Economic Dashboard](docs/completed-dashboard.png)

## Project Overview

As a Financial Technology graduate student, I wanted to explore how inflation, monetary policy and consumer spending have evolved across different economic periods in the United States.

My goal was to transform complex economic data into an interactive and accessible experience that allows users to identify historical trends, compare economic periods and investigate relationships between major economic indicators.

## Data Sources

The project uses historical data from Federal Reserve Economic Data (FRED).

| Indicator | Source |
|---|---|
| Consumer Price Index | [CPIAUCSL](https://fred.stlouisfed.org/series/CPIAUCSL) |
| Annual Inflation | Calculated from CPI |
| Federal Funds Rate | [FEDFUNDS](https://fred.stlouisfed.org/series/FEDFUNDS) |
| Retail and Food Services Sales | [RSAFS](https://fred.stlouisfed.org/series/RSAFS) |

Monthly observations are aggregated into annual averages when all twelve months are available. Missing observations are not replaced with artificial values.

## My Design Journey

The project evolved throughout the semester through sketching, experimentation, task analysis, validation and interactive visualization development.

### Week 10: Interactive Visualizations

![Week 10 Prototype](docs/week%2010.png)

[Explore Week 10](https://munahcrypto.github.io/data-visualization-student-starter/?example=10)

This stage focused on making visualizations more interactive and allowing users to explore information rather than simply observe static charts.

### Week 11: Economic Exploration

![Week 11 Prototype](docs/week%2011.png)

[Explore Week 11](https://munahcrypto.github.io/data-visualization-student-starter/?example=11)

I continued refining the dashboard layout, navigation and presentation of economic indicators.

### Week 13: Polished Draft

![Polished Draft](docs/final-dashboard.png.png)

The polished draft introduced coordinated charts, historical navigation and economic period comparisons using illustrative data. This prototype helped establish the foundation for the completed project.

## Completed Project

The final version replaces the illustrative data with real FRED observations and provides a coordinated economic analysis experience.

### Key Features

- Interactive historical period navigation
- Four synchronized economic visualizations
- Dynamic year selection
- Linked highlighting across charts
- Historical period comparisons
- Automatically calculated economic insights
- Responsive dashboard layout
- Transparent data sources and methodology

## Key Findings

The dashboard reveals how economic conditions have changed over time. Annual inflation reached approximately 13.5% in 1980, while the selected 2024 observations show inflation of 3.0% and an average federal funds rate of 5.1%.

These patterns provide historical context for understanding changes in prices, monetary policy and retail activity. However, the visualizations demonstrate descriptive relationships rather than causation.

## Technologies Used

- React
- TypeScript
- SVG
- CSS
- Vite
- GitHub Pages
- FRED economic data

## Reflection

Throughout this project, I learned that effective data visualization goes beyond creating visually attractive charts. It requires careful consideration of data quality, visual encoding, user interaction and the questions users want to answer.

AI-assisted development helped me experiment with different approaches, troubleshoot technical challenges and refine the dashboard. This project strengthened my ability to combine financial knowledge, data analysis and interactive visualization.

## Future Improvements

Future developments could include unemployment, real disposable income, inflation-adjusted spending and more advanced correlation analysis.

## Acknowledgments

Developed as part of the Data Visualization course at Worcester Polytechnic Institute, using the course starter repository provided by Curran Kelleher.
