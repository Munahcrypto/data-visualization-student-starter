# U.S. Economic Time Machine 3.0

### An Interactive Exploration of Inflation, Monetary Policy and Consumer Spending

**Munashe Dzauya Gwenzi**  
MS Financial Technology | Worcester Polytechnic Institute

[Live Interactive Dashboard](https://munahcrypto.github.io/data-visualization-student-starter/) · [Source Code](https://github.com/Munahcrypto/data-visualization-student-starter)

*Select Week 13 to explore the latest version.*

---

![U.S. Economic Time Machine Dashboard](docs/final-dashboard.png.png)

*The current dashboard brings four economic indicators together into a coordinated interactive experience.*

---

## The Story Behind the Project

Economic changes influence almost every financial decision we make, from household spending to borrowing and investment decisions. However, economic indicators are often presented separately, making it difficult to understand how they relate to one another.

As a graduate student in Financial Technology with a background in accounting and financial services, I wanted to bridge the gap between economic information and visual understanding.

The result is the U.S. Economic Time Machine, an interactive dashboard designed to help users explore economic trends, compare historical periods and understand relationships between key economic indicators.

## Project at a Glance

| Project Component | Description |
|---|---|
| Domain | Financial Analytics and Data Visualization |
| Timeline | 1970–2025 |
| Economic Indicators | Four |
| Historical Views | Five |
| Technologies | React, TypeScript, SVG and CSS |
| Deployment | GitHub Pages |
| Current Status | Polished Interactive Prototype |

## Understanding the Data

The dashboard brings together four economic indicators that provide different perspectives on economic conditions.

| Indicator | Analytical Purpose |
|---|---|
| Consumer Price Index | Explore changes in consumer price levels |
| Annual Inflation | Examine changes in the rate of price growth |
| Federal Funds Rate | Explore monetary policy conditions |
| Retail Spending | Examine changes in modeled retail activity |

The current dashboard uses 56 illustrative annual observations covering 1970–2025. These simulated observations support interaction design and visualization development and should not be interpreted as official historical economic statistics.

A historical dataset containing CPIAUCSL, FEDFUNDS and RSAFS has been added to the repository in preparation for verified data integration.

The intended data provider is [Federal Reserve Economic Data (FRED)](https://fred.stlouisfed.org/).

## From Concept to Creation

### 01 — Building the Foundation

**Week 10 | U.S. Economic Explorer**

![Economic Explorer](docs/week%2010.png)

My initial interactive prototype focused on consumer prices and annual inflation. I wanted users to move beyond simply reading a chart and actively explore changes across different historical periods.

This version introduced historical filters, interactive tooltips, linked highlighting and an economic snapshot.

The main limitation was that users could only explore two economic indicators, leaving opportunities for a more comprehensive analytical experience.

### 02 — Expanding the Analytical Experience

**Week 11 | Economic Time Machine 2.0**

![Economic Time Machine 2.0](docs/week%2011.png)

The second iteration expanded the dashboard from two indicators to four by introducing the Federal Funds Rate and retail spending.

I also introduced a coordinated multi-chart layout and historical period comparison. These additions allowed users to explore multiple economic indicators within the same environment.

This stage helped me understand the importance of maintaining visual consistency while introducing additional analytical functionality.

### 03 — Refining the Experience

**Week 13 | Economic Time Machine 3.0**

![Economic Time Machine 3.0](docs/final-dashboard.png.png)

The current iteration brings the previous ideas together into a more cohesive economic storytelling experience.

I refined the visual hierarchy, summary cards, selected-year information and historical comparison experience. I also introduced automatically calculated descriptive insights to help users interpret the selected illustrative observations.

The result is a dashboard that supports both overview and detailed exploration.

## Inside the Interactive Experience

### Historical Time Machine

Users can navigate between five economic views:

- Full Timeline
- 1970s Inflation
- 2008 Financial Crisis
- COVID-19
- Post-COVID

These filters allow users to focus on selected historical windows without manually searching through the entire timeline.

### Coordinated Visualizations

Four synchronized line charts allow users to examine economic indicators side by side.

Hovering over a chart highlights the corresponding year across all four visualizations, making comparisons easier and reducing the effort required to locate matching observations.

### Economic Summary Cards

The dashboard presents selected economic values through summary cards, providing an overview before users explore the detailed visualizations.

### Automated Economic Insights

The dashboard calculates descriptive summaries for the selected period, including changes in the illustrative CPI index and the highest modeled inflation rate.

### Historical Comparison Lab

Users can enable the comparison feature and select another historical period to compare average modeled inflation and policy rates.

This feature encourages comparative exploration rather than passive observation.

## Designing for the User

The project was guided by five analytical tasks:

1. Identify long-term economic trends.
2. Explore selected historical periods.
3. Compare multiple indicators within the same year.
4. Identify unusual changes and turning points.
5. Compare economic conditions across historical windows.

I selected line charts because they provide a clear representation of temporal changes. Consistent colors distinguish the indicators, while linked highlighting connects the visualizations.

| Visual Encoding | Design Purpose |
|---|---|
| Horizontal position | Time |
| Vertical position | Economic indicator value |
| Color | Distinguish economic indicators |
| Linked highlighting | Coordinate exploration across charts |
| Summary cards | Communicate key values |
| Historical filters | Support focused exploration |

The dark visual theme was selected to create a consistent financial analytics interface while maintaining contrast between the different economic indicators.

## Evaluation and Opportunities for Improvement

The iterative development process highlighted several opportunities to improve the user experience:

- Increase the readability of chart labels.
- Make comparison controls easier to discover.
- Provide clearer instructions for first-time users.
- Explain economic terminology for non-specialist audiences.
- Improve accessibility and responsiveness.

These considerations will guide the final refinement of the dashboard.

## Technical Implementation

The project was developed using React and TypeScript, with SVG-based charts and CSS styling.

React state management supports coordinated chart highlighting, historical filtering and comparison controls. Descriptive statistics are calculated dynamically from the selected observations.

GitHub provides version control and documents the development journey, while GitHub Pages makes the interactive project publicly accessible.

AI-assisted development supported visualization ideation, code refinement and troubleshooting.

## Reflection

One of the most important lessons from this project was that effective data visualization is not simply about creating attractive charts.

It requires understanding what users want to accomplish, selecting meaningful visual encodings and designing interactions that support exploration.

Moving from a two-chart prototype to a coordinated economic dashboard helped me develop practical skills in visual storytelling, financial analytics, interactive design and front-end development.

I also learned the importance of communicating data limitations clearly, particularly when developing financial visualizations that could influence interpretation and decision-making.

## What's Next?

The final development phase will focus on integrating and validating official FRED observations, improving navigation, refining chart readability and further evaluating the interactive experience.

The long-term vision is to develop this prototype into a reliable economic exploration tool that supports financial education and analytical decision-making.

---

## Explore the Project

**Live Dashboard:**  
https://munahcrypto.github.io/data-visualization-student-starter/

**GitHub Repository:**  
https://github.com/Munahcrypto/data-visualization-student-starter

**Economic Data Source:**  
https://fred.stlouisfed.org/

---

### About the Author

**Munashe Dzauya Gwenzi**

Graduate student in Financial Technology at Worcester Polytechnic Institute with a background in accounting and financial services and an interest in financial analytics, data visualization and technology-driven financial solutions.

*Developed as part of the Data Visualization course at Worcester Polytechnic Institute, 2026.*
