// src/data/portadas-unsplash.js
// Portadas de proyectos con fotos de Unsplash (licencia libre).
// Se enlazan directo al servidor de Unsplash, que entrega la foto recortada a 800x450.
// La clave es el nombre del archivo del proyecto, igual que en portadas.js.

const unsplash = (foto) =>
  `https://images.unsplash.com/${foto}?auto=format&fit=crop&crop=entropy&w=800&h=450&q=70`;

export const portadasUnsplash = {
  'order-to-delivery': {
    src: unsplash('photo-1793934914834-9f9d91b80b6a'), // Diosming, Unsplash
    alt: {
      es: 'Pasillo de un centro de distribución con estanterías llenas de cajas',
      en: 'Distribution center aisle with racks full of crates',
    },
  },
  'ejemplo-banca': {
    src: unsplash('photo-1654263937079-f63a3ea4d48b'), // Nathana Rebouças, Unsplash
    alt: {
      es: 'Persona pagando con tarjeta de crédito en un terminal',
      en: 'Person paying with a credit card at a terminal',
    },
  },
  'ejemplo-retail': {
    src: unsplash('photo-1604719312566-8912e9227c6a'), // Franki Chamaki, Unsplash
    alt: {
      es: 'Pasillo de supermercado con góndolas llenas de productos',
      en: 'Supermarket aisle with fully stocked shelves',
    },
  },
};
