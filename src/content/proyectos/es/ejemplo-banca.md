---
# ⚠ PROYECTO DE EJEMPLO (ficticio): solo para ver cómo luce la grilla con 3 proyectos.
#   Bórralo (junto con en/ejemplo-banca.md) antes de compartir el portafolio.
titulo: Riesgo de mora en créditos de consumo
resumen: Segmentación de una cartera de créditos de consumo según riesgo de mora, con un dashboard para el área de cobranza y alertas tempranas de clientes en riesgo.
orden: 3
estado: Ejemplo
etiquetas: [SQL, Python, Power BI, Finanzas]
metricas:
  - valor: "50K"
    etiqueta: créditos analizados
  - valor: "4"
    etiqueta: segmentos de riesgo
  - valor: "12"
    etiqueta: meses de historial
---

## Contexto

Proyecto de ejemplo con **datos sintéticos**. Una cartera de créditos de consumo con
50.000 operaciones y 12 meses de historial de pagos, para identificar qué clientes tienen
más probabilidad de caer en mora y priorizar la gestión de cobranza.

## Enfoque

- **SQL:** modelo de datos de clientes, créditos y pagos; cálculo de días de atraso y
  tramos de mora (al día, 1–30, 31–60, +60 días).
- **Python:** segmentación de clientes en 4 grupos de riesgo según comportamiento de pago,
  nivel de endeudamiento y antigüedad.
- **Power BI:** dashboard con la evolución mensual de la mora por segmento, producto y
  región, y una lista de alertas tempranas para cobranza.

## Resultados

<!-- Proyecto ficticio: sin resultados reales. -->

**Herramientas:** SQL · Python (pandas, scikit-learn) · Power BI · DAX
