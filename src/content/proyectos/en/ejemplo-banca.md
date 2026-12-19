---
# ⚠ SAMPLE PROJECT (fictional): only to preview the grid with 3 projects.
#   Delete it (along with es/ejemplo-banca.md) before sharing the portfolio.
titulo: Default risk in consumer loans
resumen: Segmenting a consumer loan portfolio by default risk, with a dashboard for the collections team and early alerts for at-risk customers.
orden: 3
estado: Sample
etiquetas: [SQL, Python, Power BI, Finance]
metricas:
  - valor: "50K"
    etiqueta: loans analyzed
  - valor: "4"
    etiqueta: risk segments
  - valor: "12"
    etiqueta: months of history
---

## Context

Sample project using **synthetic data**. A consumer loan portfolio with 50,000 loans
and 12 months of payment history, used to identify which customers are most likely to
default and to prioritize collections work.

## Approach

- **SQL:** data model for customers, loans and payments; days-past-due and delinquency
  buckets (current, 1–30, 31–60, 60+ days).
- **Python:** customer segmentation into 4 risk groups based on payment behavior, debt
  level and tenure.
- **Power BI:** dashboard with monthly delinquency trends by segment, product and
  region, plus an early-alert list for collections.

## Results

<!-- Fictional project: no real results. -->

**Tools:** SQL · Python (pandas, scikit-learn) · Power BI · DAX
