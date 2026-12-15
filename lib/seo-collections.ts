import type { Product } from "./store";

export type SeoCollection = {
  slug: string;
  label: string;
  heading: string;
  title: string;
  description: string;
  introduction: string;
  categories?: readonly string[];
  material?: "oro18" | "plata925";
};

export const SEO_COLLECTIONS: readonly SeoCollection[] = [
  {
    slug: "anillos", label: "Anillos", heading: "Anillos en Encarnación",
    title: "Anillos para dama y caballero en Encarnación",
    description: "Encontrá anillos de distintos diseños y materiales en Dela Rosa Joyería, Encarnación. Consultá talles, disponibilidad y precios por WhatsApp.",
    introduction: "Descubrí anillos para regalar, celebrar una fecha especial o completar tu estilo. Compará los diseños y materiales del catálogo; nuestro equipo puede orientarte sobre el talle y la disponibilidad en el local.",
    categories: ["Anillos", "Anillo dama", "Anillo caballero", "Anillos alianzas oro 18 k", "Anillos compromiso oro 18 k", "Anillo oro 18 k"],
  },
  {
    slug: "alianzas-y-compromiso", label: "Alianzas y compromiso", heading: "Alianzas y anillos de compromiso en Encarnación",
    title: "Alianzas y anillos de compromiso en Encarnación",
    description: "Conocé la selección de alianzas y anillos de compromiso en Dela Rosa Joyería, Encarnación, Paraguay. Consultá talles, diseños y materiales.",
    introduction: "Encontrá opciones para una propuesta o una unión especial. Explorá las alianzas y anillos de compromiso identificados como tales en nuestro catálogo, y consultá medidas, acabado, características del oro y disponibilidad con el equipo.",
    categories: ["Anillos alianzas oro 18 k", "Anillos compromiso oro 18 k"],
  },
  {
    slug: "aros", label: "Aros y argollas", heading: "Aros y argollas en Encarnación",
    title: "Aros, argollas y aretes en Encarnación",
    description: "Explorá aros, argollas y aretes de Dela Rosa Joyería en Encarnación, Paraguay. Elegí tu diseño favorito y consultá el precio.",
    introduction: "Desde aros discretos de uso diario hasta argollas y diseños para ocasiones especiales, elegí la pieza que combine con tu estilo. Revisá las fotos y el material de cada modelo antes de consultar.",
    categories: ["Aros", "Aros de oro 18 k"],
  },
  {
    slug: "cadenas", label: "Cadenas y collares", heading: "Cadenas y collares en Encarnación",
    title: "Cadenas y collares para dama y caballero en Encarnación",
    description: "Descubrí cadenas y collares para dama y caballero en Dela Rosa Joyería. Catálogo en línea y atención personalizada en Encarnación.",
    introduction: "Elegí cadenas y collares según su estilo, material y diseño. Si buscás una medida concreta o una cadena para combinar con un dije, consultá con nuestro equipo por WhatsApp.",
    categories: ["Cadenas", "Cadena dama", "Cadena caballero", "Cadena mujer"],
  },
  {
    slug: "pulseras", label: "Pulseras", heading: "Pulseras en Encarnación",
    title: "Pulseras para dama y caballero en Encarnación",
    description: "Conocé las pulseras de Dela Rosa Joyería en Encarnación. Diferentes diseños y materiales para uso diario o regalar.",
    introduction: "Encontrá pulseras para combinar con tus joyas o hacer un regalo especial. Compará las piezas del catálogo y consultá las medidas, material y precio antes de elegir.",
    categories: ["Pulseras", "Pulsera dama", "Pulsera caballero"],
  },
  {
    slug: "relojes", label: "Relojes", heading: "Relojes en Encarnación",
    title: "Relojería: relojes para dama y caballero en Encarnación",
    description: "Explorá relojes para dama, caballero y otros modelos en Dela Rosa Joyería y Relojería, Encarnación, Paraguay.",
    introduction: "Conocé modelos de relojería para distintos estilos y ocasiones. En las fichas del catálogo podés comparar los diseños y consultar las características, garantía y disponibilidad con nuestro equipo.",
    categories: ["Relojes", "Reloj dama", "Reloj caballero", "Reloj infantil"],
  },
  {
    slug: "dijes", label: "Dijes y colgantes", heading: "Dijes y colgantes en Encarnación",
    title: "Dijes y colgantes en Encarnación",
    description: "Explorá dijes y colgantes en Dela Rosa Joyería de Encarnación, Paraguay. Consultá por tu diseño favorito.",
    introduction: "Personalizá una cadena con un dije que represente algo especial. Compará los diseños de nuestra selección y consultá las dimensiones y compatibilidad con tu cadena.",
    categories: ["Dijes"],
  },
  {
    slug: "oro-18k", label: "Joyas de oro 18K", heading: "Joyas de oro 18K en Encarnación",
    title: "Joyas de oro 18 quilates en Encarnación",
    description: "Consultá la selección de piezas identificadas como oro 18K en el catálogo de Dela Rosa Joyería, Encarnación.",
    introduction: "Explorá piezas del catálogo identificadas específicamente como oro de 18 quilates. Esta selección no incluye enchapados ni joyas de plata bañadas en oro. Consultá las características y disponibilidad de cada pieza.",
    material: "oro18",
  },
  {
    slug: "plata-925", label: "Joyas de plata 925", heading: "Joyas de plata 925 en Encarnación",
    title: "Joyas de plata 925 en Encarnación",
    description: "Descubrí joyas identificadas como plata 925 en el catálogo de Dela Rosa Joyería, Encarnación, Paraguay.",
    introduction: "Elegí piezas de plata 925 según su diseño y categoría. Las joyas con baño de oro se distinguen según el material informado en el catálogo. Consultá por el cuidado, medidas y disponibilidad de cada pieza.",
    material: "plata925",
  },
];

function normalize(s: string) {
  return (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function getSeoCollection(slug: string) {
  return SEO_COLLECTIONS.find((collection) => collection.slug === slug);
}
export function seoCollectionHref(slug: string) { return `/joyas/${slug}`; }

export function collectionProducts(products: Product[], collection: SeoCollection) {
  return products.filter((product) => {
    if (collection.categories) return collection.categories.some((category) => normalize(category) === normalize(product.category));
    const material = normalize(product.material);
    // Never infer precious metal purity from product names or plated finishes.
    if (collection.material === "oro18") return /^oro 18\s*(k|kt|kilates|quilates)$/.test(material);
    if (collection.material === "plata925") return /^plata 925(?: italiana| nacional)?$/.test(material);
    return false;
  });
}
export function availableSeoCollections(products: Product[]) {
  return SEO_COLLECTIONS.filter((collection) => collectionProducts(products, collection).length > 0);
}
