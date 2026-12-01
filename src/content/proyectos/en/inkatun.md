---
titulo: Inkatún — BI for a university help desk
resumen: A professional rebuild of a business intelligence pipeline for a university help desk with ~70,000 tickets, plus an extended analysis using statistics and machine learning.
orden: 1
estado: In progress
etiquetas: [SQL, MariaDB, Python, Power BI, Machine Learning]
metricas:
  - valor: "~70K"
    etiqueta: real tickets (2019–2026)
  - valor: "0.733"
    etiqueta: predictive model AUC
  - valor: "3"
    etiqueta: database schemas
# repositorio: https://github.com/barrareyesjose/REPO-NAME   ← uncomment when you publish the code
---

## Context

During my internship I built Power BI dashboards for a university help desk running on
osTicket. The system serves the whole institution and holds **~70,000 real tickets from
2019 to 2026**.

The original version worked, but all the logic lived in Power Query: hard to maintain,
audit and automate. This project rebuilds it the way a professional data team would.

> To protect the institution's information, the public version uses **15,000 synthetic
> tickets** generated with Python (Faker), with realistic status distributions based on
> ticket age. I didn't invent numbers to make the results look better: if an indicator is
> low in reality, it stays low.

## The problem

- Business logic was spread across Power Query steps, with no version control.
- SLA compliance wasn't being measured.
- Two quality indicators (ISO 9001) depended on surveys stored in another source (Google Sheets).
- Semester cut-offs were calculated by hand.

## Architecture

The core principle: **business logic lives in SQL, orchestration in Python and
presentation in Power BI**.

| Layer | What it contains |
|---|---|
| Source (read-only) | Ticket tables from the help desk system |
| Staff | Support staff data (a single model, validated against the sources) |
| Analytics | Views, stored procedures and automation tables |

- **Database:** MariaDB with three separate schemas.
- **SLA:** a Python script that calculates compliance in **business hours** (excluding
  weekends and holidays) and stores the result in the same database for Power BI.
- **Semester snapshots:** the `sp_snapshot_indicadores` procedure freezes the indicators
  at the end of each semester, scheduled with Task Scheduler.
- **Reports:** PDF with traffic-light indicators (fpdf2) and a simulated email delivery (`.eml`).
- **Power BI:** an *Indicators* page with semester-over-semester trends and a
  *Dashboard* for the current semester with monthly progress.

## Extended analysis

On top of the data I built four Python notebooks:

1. **EDA:** exploring volume, statuses, resolution times and topics.
2. **Statistical tests:** Mann-Whitney U and Spearman correlation.
3. **NLP and clustering** on the free-text answers of the satisfaction surveys.
4. **Predictive model:** Random Forest + Gradient Boosting, with a **final AUC of 0.733
   (+9.3 points over the baseline)** and full explainability with SHAP.

<!-- PENDING: add 2 or 3 concrete findings from the analysis here
     (for example, which features weighed most in the model according to SHAP)
     and, once you have them, screenshots of the Power BI dashboard. -->

## What I learned

- **Validate with real data before designing.** Ticket volume, the status catalog
  (7 statuses in reality), the survey topic mapping and SLA types were all different from
  the initial assumptions.
- **Silent errors are dangerous.** I replaced a process that "finished fine" with no data
  with explicit validations and clear error messages.
- **Keep it simple where things are ambiguous.** The SLA calculation was kept as simple as
  possible so it's easy to explain and maintain.

## Status

The full backend (schemas, views, procedures, automation and reports) is finished and
tested in a real environment. The Power BI layer is under construction.

**Tools:** MariaDB · SQL · Python (Faker, fpdf2, Random Forest, Gradient Boosting, SHAP) · Power BI · DAX
