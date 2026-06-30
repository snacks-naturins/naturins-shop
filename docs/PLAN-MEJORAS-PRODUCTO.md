# Plan de Mejoras — Ficha de Producto & Descuentos

**Versión:** 1.0  
**Fecha:** 2026-06-29  
**Proyecto:** naturins-shop (React 19 + Vite + Tailwind v4)  
**Referencia visual:** Metro, Rappi, Falabella — adaptado a snacks naturales peruanos

---

## Motivación

La página actual `ProductoDetalle.tsx` es funcional pero mínima:
- Una sola imagen
- Nombre, precio, stock, botón agregar
- Sin información nutricional ni de ingredientes
- Sin descuentos visibles
- Sin productos relacionados

Para un producto alimenticio natural, el cliente necesita **confiar** antes de comprar.
La ficha de producto es el principal punto de conversión — enriquecerla impacta directamente en ventas.

---

## Resumen de fases

| Fase | Descripción | Impacto | Esfuerzo | Estado |
|------|-------------|---------|----------|--------|
| **F1** | Descuentos desde PromocionLote | Alto | Bajo | ⏳ Pendiente |
| **F2** | Ficha nutricional e ingredientes | Muy alto | Medio | ⏳ Pendiente |
| **F3** | Galería de imágenes múltiples | Alto | Bajo | ⏳ Pendiente |
| **F4** | Productos similares / relacionados | Alto | Bajo | ⏳ Pendiente |
| **F5** | Reseñas de clientes | Medio | Alto | ⏳ Pendiente |

---

## Fase F1 — Descuentos desde PromocionLote

> **Objetivo:** Mostrar precio tachado + badge de descuento cuando el producto tiene una `PromocionLote` activa.  
> **Por qué primero:** El backend ya tiene la entidad `PromocionLote`; solo falta exponerla en la API pública.

### Modelo actual en el backend

La entidad `PromocionLote` ya existe:
```
PromocionLote:
  id, loteId, descripcion, tipoDescuento (PORCENTAJE / MONTO_FIJO),
  valorDescuento (BigDecimal), fechaInicio, fechaFin, activa (boolean)
```

### Cambios backend necesarios

**1. Nuevo DTO `PromocionPublicaResponse`** en `model/dto/ecommerce/public/`:
```java
public record PromocionPublicaResponse(
    String id,
    String descripcion,
    String tipoDescuento,       // "PORCENTAJE" | "MONTO_FIJO"
    BigDecimal valorDescuento,
    String fechaFin
) {}
```

**2. Agregar `promocion` a `PresentacionPublicaResponse`:**
```java
public record PresentacionPublicaResponse(
    String id,
    String nombre,
    BigDecimal precioVenta,
    BigDecimal stockDisponible,
    PromocionPublicaResponse promocion   // null si no hay promoción activa
) {}
```

**3. En `PublicServiceImpl`:** al mapear cada presentación, buscar la promoción activa de cualquier lote DISPONIBLE de esa presentación:
```java
// PromocionLoteRepository.findActivaPorPresentacion(presentacionId, hoy)
// → busca PromocionLote donde lote.presentacion.id = :id AND activa = true AND hoy BETWEEN fechaInicio AND fechaFin
// → retorna la primera encontrada (la de mejor descuento, o simplemente la primera)
```

**4. Nuevo método en `PromocionLoteRepository`:**
```java
@Query("SELECT p FROM PromocionLote p WHERE p.lote.presentacionProducto.id = :presentacionId " +
       "AND p.activa = true AND :hoy BETWEEN p.fechaInicio AND p.fechaFin " +
       "ORDER BY p.valorDescuento DESC")
List<PromocionLote> findActivasPorPresentacion(
    @Param("presentacionId") String presentacionId,
    @Param("hoy") LocalDate hoy
);
```

### Cambios frontend

**`src/types/producto.types.ts`** — agregar:
```typescript
export interface PromocionPublica {
  id: string;
  descripcion: string;
  tipoDescuento: 'PORCENTAJE' | 'MONTO_FIJO';
  valorDescuento: number;
  fechaFin: string;
}
```

**`ProductoDetalle.tsx`** — lógica de precio con descuento:
```typescript
function calcularPrecioFinal(precio: number, promo: PromocionPublica | null): number {
  if (!promo) return precio;
  if (promo.tipoDescuento === 'PORCENTAJE') return precio * (1 - promo.valorDescuento / 100);
  return Math.max(0, precio - promo.valorDescuento);
}
```

**UI del precio:**
```
[Badge rojo "-20%"]
S/ 11.92   ~~S/ 14.90~~
Oferta válida hasta: 30 jun 2026
```

---

## Fase F2 — Ficha nutricional e ingredientes

> **Objetivo:** Mostrar tabla nutricional, ingredientes, alérgenos y certificaciones directamente en la ficha.  
> **Por qué importa:** Para snacks naturales, esto es el principal argumento de compra. Es la diferencia entre "parece rico" y "voy a comprarlo".

### Cambios backend necesarios

**1. Nuevos campos en la entidad `Producto.java`:**
```java
// Información nutricional (por porción)
@Column(columnDefinition = "TEXT")
private String ingredientes;

@Column(length = 100)
private String pesoNeto;              // ej: "250g", "500g"

@Column(length = 100)
private String porcionRecomendada;    // ej: "30g (1 puñado)"

private Integer caloriasXPorcion;     // kcal
private BigDecimal proteinasXPorcion; // g
private BigDecimal carbohidratosXPorcion; // g
private BigDecimal grasasXPorcion;    // g
private BigDecimal fibrasXPorcion;    // g

@Column(columnDefinition = "TEXT")
private String alergenos;             // ej: "Contiene maní. Puede contener trazas de gluten."

// Certificaciones como JSON array o string separado por comas
@Column(length = 300)
private String certificaciones;       // ej: "Sin Gluten,Sin Conservantes,Vegano,Kosher"
```

**2. Agregar campos a `ProductoPublicoResponse`:**
```java
public record ProductoPublicoResponse(
    String id,
    String nombre,
    String descripcion,
    String urlImagen,
    String nombreCategoria,
    // --- NUEVO ---
    String ingredientes,
    String pesoNeto,
    String porcionRecomendada,
    Integer caloriasXPorcion,
    BigDecimal proteinasXPorcion,
    BigDecimal carbohidratosXPorcion,
    BigDecimal grasasXPorcion,
    BigDecimal fibrasXPorcion,
    String alergenos,
    String certificaciones,           // separado por comas → frontend splitea
    // --- FIN NUEVO ---
    List<PresentacionPublicaResponse> presentaciones
) {}
```

**3. Agregar campos a `UpdateProductoRequest`** (para gestionar desde el ERP):
```java
String ingredientes;
String pesoNeto;
String porcionRecomendada;
Integer caloriasXPorcion;
BigDecimal proteinasXPorcion;
BigDecimal carbohidratosXPorcion;
BigDecimal grasasXPorcion;
BigDecimal fibrasXPorcion;
String alergenos;
String certificaciones;
```

**4. Migración de base de datos:** Hibernate `ddl-auto=update` agrega las columnas automáticamente en dev.

### Cambios frontend

**`src/types/producto.types.ts`** — extender `ProductoPublico`:
```typescript
export interface ProductoPublico {
  id: string;
  nombre: string;
  descripcion?: string;
  urlImagen?: string;
  nombreCategoria: string;
  ingredientes?: string;
  pesoNeto?: string;
  porcionRecomendada?: string;
  caloriasXPorcion?: number;
  proteinasXPorcion?: number;
  carbohidratosXPorcion?: number;
  grasasXPorcion?: number;
  fibrasXPorcion?: number;
  alergenos?: string;
  certificaciones?: string;          // "Sin Gluten,Sin Conservantes,Vegano"
  presentaciones: PresentacionPublica[];
}
```

**`ProductoDetalle.tsx`** — nuevas secciones con tabs:

```
[ Descripción ]  [ Información Nutricional ]  [ Ingredientes ]

Tab "Información Nutricional":
┌──────────────────────────────────────┐
│  INFORMACIÓN NUTRICIONAL             │
│  Porción: 30g (1 puñado)             │
├──────────────────────────────────────┤
│  Energía          120 kcal           │
│  Proteínas        4.5 g              │
│  Carbohidratos    18.2 g             │
│  Grasas totales   3.8 g              │
│  Fibra dietaria   2.1 g              │
└──────────────────────────────────────┘

⚠️ Alérgenos: Contiene maní.

Tab "Ingredientes":
Maní tostado, miel de abeja, quinua inflada, coco rallado,
sal del Himalaya. Sin conservantes artificiales.
```

**Chips de certificaciones:**
```
[🌿 Sin Gluten] [✓ Sin Conservantes] [🌱 Vegano] [✡ Kosher]
```

---

## Fase F3 — Galería de imágenes múltiples

> **Objetivo:** Mostrar hasta 5 imágenes del producto con navegación entre ellas.

### Cambios backend

**Nuevo campo en `Producto.java`:**
```java
@ElementCollection
@CollectionTable(name = "producto_imagenes", joinColumns = @JoinColumn(name = "producto_id"))
@Column(name = "url_imagen")
private List<String> imagenesAdicionales = new ArrayList<>();
```

**Alternativa simple (sin tabla extra):**
```java
@Column(columnDefinition = "TEXT")
private String imagenesAdicionales; // JSON array guardado como string: ["url1","url2","url3"]
```

**En `ProductoPublicoResponse`:**
```java
List<String> imagenesAdicionales   // vacío si no hay, urlImagen es siempre la principal
```

### Cambios frontend

**`ProductoDetalle.tsx`** — componente galería:
```
┌─────────────────────────────────┐
│                                 │
│        [imagen principal]       │  ← imagen grande
│                                 │
└─────────────────────────────────┘
[ thumb1 ] [ thumb2 ] [ thumb3 ]    ← thumbnails clicables
```

Comportamiento:
- Click en thumbnail → cambia imagen principal
- Imagen principal con `cursor-zoom-in` → abre modal fullscreen
- En mobile: swipe horizontal entre imágenes

---

## Fase F4 — Productos similares / relacionados

> **Objetivo:** Mostrar 4 productos de la misma categoría al final de la ficha.  
> **Esfuerzo:** Solo frontend — la API pública ya devuelve todos los productos con su categoría.

### Cambios backend

Nuevo endpoint opcional (o reusar el existente):
```
GET /api/public/productos/similares/{productoId}?limite=4
→ Productos de la misma categoría, visibleEcommerce=true, excluyendo el producto actual
```

Alternativa sin endpoint nuevo: el frontend filtra en el array de productos ya cargados:
```typescript
const similares = todosProductos
  .filter(p => p.nombreCategoria === producto.nombreCategoria && p.id !== producto.id)
  .slice(0, 4);
```

### Cambios frontend

**`ProductoDetalle.tsx`** — sección final:
```
También te puede gustar
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[ProductCard] [ProductCard] [ProductCard] [ProductCard]
```

Usa el mismo `ProductCard` ya existente en `Productos.tsx`.

---

## Fase F5 — Reseñas de clientes

> **Objetivo:** Sistema de reviews con calificación (1-5 estrellas) y comentario de texto.  
> **Restricción:** Solo clientes que hayan comprado el producto pueden dejar reseña.

### Cambios backend

**Nueva entidad `ReviewProducto.java`:**
```java
@Entity
public class ReviewProducto {
    @Id UUID id;
    
    @ManyToOne Producto producto;
    @ManyToOne CuentaEcommerce cuenta;
    
    @Min(1) @Max(5)
    private int calificacion;
    
    @Size(max = 1000)
    private String comentario;
    
    private boolean verificado;     // true si el cliente realmente compró el producto
    private LocalDateTime fechaCreacion;
}
```

**Regla de negocio:** `verificado = true` si existe un `DetallePedido` donde:
- `pedido.cliente = cuenta.cliente`
- `presentacionProducto.producto = review.producto`
- `pedido.estado = ENTREGADO`

**Endpoints:**
```
POST /api/ecommerce/reviews                    ← JWT CLIENTE (solo si compró)
GET  /api/public/reviews/por-producto/{id}    ← sin auth, paginado
```

**DTOs:**
```java
// CreateReviewRequest: productoId, calificacion(1-5), comentario
// ReviewPublicaResponse: id, nombreCliente(solo primer nombre), calificacion, comentario,
//                        verificado, fechaCreacion
```

### Cambios frontend

**`ProductoDetalle.tsx`** — sección de reseñas:
```
Reseñas de clientes
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Calificación promedio: ★★★★☆ 4.2 (28 reseñas)

[★★★★★] Tonny H.  ✓ Compra verificada
"Excelente, muy rico el mix de frutos secos..."
hace 2 días

[★★★★☆] María L.  ✓ Compra verificada
"Buen producto, llegó bien empaquetado..."
hace 1 semana

[Escribir una reseña] ← solo visible si isAuthenticated()
```

---

## Wireframe de la página final

```
┌────────────────────────────────────────────────────────────┐
│  < Volver al catálogo                                      │
├────────────────────────┬───────────────────────────────────┤
│                        │  🏷️ Categoría                     │
│   [Imagen principal]   │  Nombre del producto              │
│                        │                                   │
│  [t1] [t2] [t3] [t4]  │  [-20%] ~~S/ 14.90~~  S/ 11.92   │
│  (thumbnails)          │  Oferta válida hasta: 30 jun      │
│                        │                                   │
│                        │  Presentación:                    │
│                        │  ○ 250g - S/ 11.92  ✓ 45 disp.  │
│                        │  ○ 500g - S/ 21.90  ✓ 12 disp.  │
│                        │                                   │
│                        │  [− 1 +]                          │
│                        │  [🛒 Agregar al carrito]          │
│                        │                                   │
│                        │  [🌿 Sin Gluten] [✓ Sin Cons.]    │
│                        │  [🌱 Vegano]                      │
├────────────────────────┴───────────────────────────────────┤
│  [ Descripción ] [ Nutrición ] [ Ingredientes ]            │
│  ──────────────────────────────────────────────            │
│  Tab activo: contenido aquí                                │
├────────────────────────────────────────────────────────────┤
│  También te puede gustar                                   │
│  [Card] [Card] [Card] [Card]                               │
├────────────────────────────────────────────────────────────┤
│  Reseñas (★★★★☆ 4.2 · 28 opiniones)                       │
│  [Review] [Review] [Review]                                │
│  [Ver todas] [Escribir reseña]                             │
└────────────────────────────────────────────────────────────┘
```

---

## Archivos a crear / modificar

### Backend (`naturins-erp-backend`)

| Archivo | Acción |
|---------|--------|
| `model/entity/producto/Producto.java` | Agregar campos nutricionales + certificaciones |
| `model/dto/ecommerce/public/PromocionPublicaResponse.java` | Nuevo DTO |
| `model/dto/ecommerce/public/PresentacionPublicaResponse.java` | Agregar campo `promocion` |
| `model/dto/ecommerce/public/ProductoPublicoResponse.java` | Agregar campos nutricionales |
| `repository/producto/PromocionLoteRepository.java` | Agregar `findActivasPorPresentacion()` |
| `services/servicesImpl/PublicServiceImpl.java` | Mapear promoción activa por presentación |
| `model/entity/ecommerce/ReviewProducto.java` | Nueva entidad (F5) |
| `model/dto/ecommerce/review/*` | DTOs de reviews (F5) |
| `controller/ReviewController.java` | Endpoints de reviews (F5) |

### Frontend (`naturins-shop`)

| Archivo | Acción |
|---------|--------|
| `src/types/producto.types.ts` | Agregar `PromocionPublica`, campos nutricionales a `ProductoPublico` |
| `src/pages/ProductoDetalle.tsx` | Refactor completo — galería, descuento, tabs, similares, reviews |
| `src/components/ui/StarRating.tsx` | Nuevo componente (F5) |
| `src/api/review.api.ts` | Nuevo — POST y GET reviews (F5) |

### ERP Angular (`naturins-erp-frontend`)

| Archivo | Acción |
|---------|--------|
| `features/inventario/pages/product-form/product-form.html` | Agregar campos nutricionales al formulario |
| `features/inventario/pages/product-form/product-form.ts` | Agregar campos al FormGroup y payload |
| `features/inventario/models/producto.model.ts` | Agregar campos nuevos a la interfaz |

---

## Checklist de implementación

```
FASE F1 — Descuentos PromocionLote
  [ ] F1.1 Backend: PromocionPublicaResponse DTO
  [ ] F1.2 Backend: findActivasPorPresentacion() en PromocionLoteRepository
  [ ] F1.3 Backend: PublicServiceImpl mapea promoción activa por presentación
  [ ] F1.4 Backend: PresentacionPublicaResponse agrega campo promocion
  [ ] F1.5 Frontend: producto.types.ts agrega PromocionPublica
  [ ] F1.6 Frontend: ProductoDetalle muestra precio tachado + badge descuento
  [ ] F1.7 Frontend: ProductCard en Productos.tsx también muestra badge de descuento

FASE F2 — Ficha nutricional e ingredientes
  [ ] F2.1 Backend: campos nutricionales en Producto.java + migración
  [ ] F2.2 Backend: ProductoPublicoResponse + UpdateProductoRequest actualizados
  [ ] F2.3 Frontend: ProductoDetalle.tsx con tabs (Descripción / Nutrición / Ingredientes)
  [ ] F2.4 Frontend: Tabla nutricional con filas coloreadas
  [ ] F2.5 Frontend: Chips de certificaciones (Sin Gluten, Vegano, etc.)
  [ ] F2.6 ERP Angular: product-form agrega sección "Info Nutricional"

FASE F3 — Galería de imágenes
  [ ] F3.1 Backend: imagenesAdicionales en Producto.java
  [ ] F3.2 Backend: ProductoPublicoResponse agrega imagenesAdicionales
  [ ] F3.3 Frontend: ProductoDetalle galería con thumbnails + modal fullscreen
  [ ] F3.4 ERP Angular: product-form permite agregar/quitar imágenes adicionales

FASE F4 — Productos similares
  [ ] F4.1 Frontend: ProductoDetalle sección "También te puede gustar"
  [ ] F4.2 Frontend: filtro por misma categoría excluyendo el producto actual
  [ ] F4.3 Backend (opcional): endpoint /similares/{id}?limite=4

FASE F5 — Reseñas
  [ ] F5.1 Backend: entidad ReviewProducto + repositorio
  [ ] F5.2 Backend: DTOs CreateReviewRequest + ReviewPublicaResponse
  [ ] F5.3 Backend: ReviewController + ReviewService con validación de compra
  [ ] F5.4 Frontend: sección de reseñas en ProductoDetalle
  [ ] F5.5 Frontend: StarRating component
  [ ] F5.6 Frontend: formulario para escribir reseña (solo si autenticado)
  [ ] F5.7 Frontend: review.api.ts
```

---

## Orden de implementación recomendado

```
F1 (descuentos)   → impacto inmediato, no requiere datos nuevos en BD
F2 (nutrición)    → más importante para conversión en snacks naturales
F4 (similares)    → solo frontend, sin backend
F3 (galería)      → requiere cargar imágenes adicionales desde el ERP
F5 (reviews)      → requiere base de clientes reales para ser útil
```

---

_Última actualización: 2026-06-29_
