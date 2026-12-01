// src/i18n/proyectos.js
// Utilidades para leer los proyectos según el idioma.
//
// Los casos de estudio están separados por carpeta:
//   src/content/proyectos/es/inkatun.md   → /proyectos/inkatun/
//   src/content/proyectos/en/inkatun.md   → /en/proyectos/inkatun/
// Usa el MISMO nombre de archivo en ambos idiomas para que el botón ES/EN
// lleve a la traducción correcta.
import { getCollection } from 'astro:content';

/** Proyectos de un idioma, ordenados por el campo "orden". */
export async function proyectosDe(lang) {
  const todos = await getCollection('proyectos', (p) => p.id.startsWith(`${lang}/`));
  return todos.sort((a, b) => a.data.orden - b.data.orden);
}

/** Nombre del proyecto en la URL, sin la carpeta del idioma ('es/inkatun' → 'inkatun'). */
export function slugProyecto(proyecto) {
  return proyecto.id.replace(/^(es|en)\//, '');
}
