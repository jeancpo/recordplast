export type Product = {
  id: string;
  name: string;
  description: string;
  details: string[];
  icon: string; // nombre del ícono SVG interno
};

export const products: Product[] = [
  {
    id: 'bolsas-impresion',
    name: 'Bolsas con impresión',
    description: 'Bolsas de plástico personalizadas con el logo o diseño de tu empresa.',
    details: ['Impresión a uno o dos colores', 'Ideal para marcas y comercios', 'Tamaños a convenir'],
    icon: 'bag-print',
  },
  {
    id: 'bolsas-unicolor',
    name: 'Bolsas unicolor',
    description: 'Bolsas de plástico en color sólido, sin impresión.',
    details: ['Colores disponibles según stock', 'Económicas y funcionales', 'Para uso general'],
    icon: 'bag-solid',
  },
  {
    id: 'bolsas-papeleria',
    name: 'Bolsas para papelería y comercios',
    description: 'Bolsas diseñadas para tiendas de papelería, librerías y comercios al detalle.',
    details: ['Resistentes para documentos y cuadernos', 'Presentación cuidada', 'Medidas estándar de comercio'],
    icon: 'bag-shop',
  },
  {
    id: 'bolsas-alta-densidad',
    name: 'Bolsas de alta densidad',
    description: 'Bolsas resistentes, de tacto más firme y menor espesor.',
    details: ['Buena resistencia a la tracción', 'Uso en comercios y supermercados', 'Textura lisa y brillante'],
    icon: 'bag-high',
  },
  {
    id: 'bolsas-baja-densidad',
    name: 'Bolsas de baja densidad',
    description: 'Bolsas más gruesas, suaves y elásticas, de mayor resistencia a cargas pesadas.',
    details: ['Tacto suave y flexible', 'Resistentes a perforaciones', 'Para cargas más pesadas'],
    icon: 'bag-low',
  },
  {
    id: 'bolsas-basura',
    name: 'Bolsas para basura y papelera',
    description: 'Bolsas de plástico para residuos domésticos, de oficina y papelera.',
    details: ['Diferentes capacidades', 'Cierre fácil', 'Uso diario y comercial'],
    icon: 'bag-trash',
  },
  {
    id: 'otros-plasticos',
    name: 'Otros productos de plástico',
    description: 'Línea adicional de productos de plástico según necesidad del cliente.',
    details: ['Consulta disponibilidad', 'Fabricación bajo pedido', 'Medidas personalizables'],
    icon: 'bag-other',
  },
];

export const densityComparison = {
  title: 'Alta densidad vs. baja densidad',
  intro:
    'Ambas son bolsas de plástico, pero su textura y resistencia las hacen aptas para usos diferentes.',
  rows: [
    {
      feature: 'Textura',
      high: 'Más firme, lisa y brillante.',
      low: 'Más suave, flexible y elástica.',
    },
    {
      feature: 'Resistencia',
      high: 'Buena resistencia a la tracción para cargas ligeras y medias.',
      low: 'Mayor resistencia a cargas pesadas y perforaciones.',
    },
    {
      feature: 'Usos típicos',
      high: 'Comercios, supermercados, ropa ligera, papelería.',
      low: 'Basura, residuos, cargas voluminosas y pesadas.',
    },
  ],
};
