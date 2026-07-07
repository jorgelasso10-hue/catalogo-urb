import type { Producto } from "./tipos";

/**
 * ================================================================
 *  TUS PRODUCTOS O SERVICIOS.
 *  Cada ficha sigue la "anatomía del que vende" (ver CLAUDE.md):
 *   paraQuien  → el trabajo que resuelve (Christensen, HBR 2005)
 *   beneficio  → resultado, no característica (StoryBrand)
 *   caracteristicas → SOLO 3 que importan (Iyengar, las mermeladas)
 *   precioAntes → ancla (Ariely) · facilidades → quita el miedo al gasto
 *   bono       → la oferta apilada (Hormozi)
 *   escasez    → honesta, por tiempo o unidades (Cialdini)
 *   prueba     → prueba social (Cialdini)
 *  Borra los de ejemplo y pon los tuyos. Deja máximo 3-6 por categoría.
 * ================================================================
 */
export const PRODUCTOS: Producto[] = [
  {
    slug: "comfort-flex-negro",
    nombre: "Comfort Flex — Negro mate",
    categoria: "Tenis",
    imagen: "/productos/comfort-flex-negro.png",
    paraQuien: "Para quien está de pie o caminando todo el día y no quiere sacrificar comodidad por estilo.",
    beneficio: "Comodidad a cada paso, sin importar cuántas horas los traigas puestos.",
    caracteristicas: ["Suela EVA ultra ligera", "Plantilla de memory foam", "Tallas del 23 al 29 MX"],
    precio: "$599",
    bono: "Envíos gratis a todo el país.",
    garantia: "Garantía contra defecto de fabricación.",
    destacado: true,
  },
  {
    slug: "comfort-flex-negro-blanco",
    nombre: "Comfort Flex — Negro con suela blanca",
    categoria: "Tenis",
    imagen: "/productos/comfort-flex-negro-blanco.png",
    paraQuien: "Para quien está de pie o caminando todo el día y no quiere sacrificar comodidad por estilo.",
    beneficio: "Comodidad a cada paso, con un contraste que se ve más fresco y casual.",
    caracteristicas: ["Suela EVA ultra ligera", "Plantilla de memory foam", "Tallas del 23 al 29 MX"],
    precio: "$599",
    bono: "Envíos gratis a todo el país.",
    garantia: "Garantía contra defecto de fabricación.",
  },
  {
    slug: "comfort-flex-azul",
    nombre: "Comfort Flex — Azul marino",
    categoria: "Tenis",
    imagen: "/productos/comfort-flex-azul.png",
    paraQuien: "Para quien está de pie o caminando todo el día y no quiere sacrificar comodidad por estilo.",
    beneficio: "Comodidad a cada paso, en un color que combina con todo.",
    caracteristicas: ["Suela EVA ultra ligera", "Plantilla de memory foam", "Tallas del 23 al 29 MX"],
    precio: "$599",
    bono: "Envíos gratis a todo el país.",
    garantia: "Garantía contra defecto de fabricación.",
  },
];

/** Productos de una categoría, con el destacado primero. */
export function productosPorCategoria(categoria: string): Producto[] {
  return PRODUCTOS.filter((p) => p.categoria === categoria).sort(
    (a, b) => Number(b.destacado ?? false) - Number(a.destacado ?? false)
  );
}

/** Busca un producto por su slug (para la ficha individual). */
export function productoPorSlug(slug: string): Producto | undefined {
  return PRODUCTOS.find((p) => p.slug === slug);
}
