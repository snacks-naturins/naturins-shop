export interface PromocionPublica {
  id: string;
  precioPromocion: number;
  fechaFin: string;
}

export interface PresentacionPublica {
  id: string;
  nombre: string;
  precioVenta: number;
  peso: number | null;
  unidadMedida: string | null;
  stockDisponible: number;
  promocion: PromocionPublica | null;
}

export interface ProductoPublico {
  id: string;
  nombre: string;
  descripcion: string | null;
  urlImagen: string | null;
  categoriaId: string;
  categoriaNombre: string;
  categoriaColor: string | null;
  // Información nutricional
  ingredientes: string | null;
  pesoNeto: string | null;
  porcionRecomendada: string | null;
  caloriasXPorcion: number | null;
  proteinasXPorcion: number | null;
  carbohidratosXPorcion: number | null;
  grasasXPorcion: number | null;
  fibrasXPorcion: number | null;
  alergenos: string | null;
  certificaciones: string | null;
  imagenesAdicionales: string[];
  presentaciones: PresentacionPublica[];
}

export interface CategoriaPublica {
  id: string;
  nombre: string;
  colorInterfaz: string | null;
  totalProductos: number;
}
