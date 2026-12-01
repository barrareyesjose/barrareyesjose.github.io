---
titulo: Order-to-Delivery efficiency diagnosis
resumen: An efficiency diagnosis of a distribution center, from receiving to invoicing, built entirely in SQL on real, anonymized logistics data.
orden: 2
etiquetas: [SQL, PostgreSQL, DBeaver, Logistics]
metricas:
  - valor: "6"
    etiqueta: O2D flow tables
  - valor: "5"
    etiqueta: KPI pillars
  - valor: "100%"
    etiqueta: SQL
# repositorio: https://github.com/barrareyesjose/REPO-NAME   ← uncomment when you publish the code
---

## Context

During my internship at a distribution company I worked with operational queries on the
distribution center. Later, with authorized exports of the data, I rebuilt and deepened
that work into a full historical analysis.

The self-imposed challenge: **do it all in SQL**, without Power BI or Python, to show that
the analysis can be solved where the data lives.

## The data

Six tables loaded into PostgreSQL (managed with DBeaver) covering the entire
**Order-to-Delivery** flow: from the moment goods arrive until they are shipped and
invoiced. The data is real and anonymized.

## KPI framework

I organized the diagnosis into five pillars:

| Pillar | What it answers |
|---|---|
| Receiving | How well is incoming stock received? |
| Inventory health | Is stock healthy, available and within its shelf life? |
| Dispatch | Is the promise to the customer kept (OTIF, fill rate)? |
| Invoicing | Is what was shipped invoiced correctly? |
| O2D cycle time | How long does the whole flow take? |

Domain concepts I worked with: **OTIF**, **fill rate**, **backorder**, **shelf life**,
purchase orders (PO), advance shipping notices (ASN), license plate numbers (LPN) and
Chilean electronic tax documents (DTE).

## Data quality

Before measuring anything, the data had to be cleaned:

- Columns with mixed data types.
- Integers stored as text.
- Queries rewritten with **CTEs** to reuse intermediate calculations in a readable way.
- Python driver compatibility issues on Windows when loading the data.

<!-- PENDING: add the main findings here (for example, the OTIF or fill rate obtained,
     and where the bottleneck in the flow is) and 1 or 2 sample queries
     in ```sql code blocks. -->

**Tools:** PostgreSQL · DBeaver · SQL (CTEs, window functions, aggregations)
