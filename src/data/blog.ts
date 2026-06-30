export interface ArticuloBlog {
  id: string;
  titulo: string;
  slug: string;
  resumen: string;
  contenido: string;
  imagen: string;
  categoria: string;
  fechaPublicacion: string;
  tiempoLectura: number;
}

export const articulos: ArticuloBlog[] = [
  {
    id: '1',
    slug: 'beneficios-snacks-naturales',
    titulo: 'Los 7 beneficios de reemplazar snacks procesados por naturales',
    resumen: 'Descubre por qué cambiar tus snacks cotidianos por opciones naturales puede transformar tu salud y energía.',
    imagen: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    categoria: 'Salud',
    fechaPublicacion: '2026-06-10',
    tiempoLectura: 5,
    contenido: `
Los snacks forman parte de nuestra rutina diaria, pero no todos son iguales. Los snacks procesados suelen contener altas cantidades de azúcar, sodio, grasas trans y conservantes que, consumidos de forma habitual, afectan negativamente nuestra salud.

## 1. Mayor energía sostenida
Los snacks naturales como nueces, semillas y frutas deshidratadas liberan energía de manera gradual, evitando los picos y caídas bruscas de glucosa.

## 2. Mejor digestión
Las opciones naturales son ricas en fibra, lo que favorece el tránsito intestinal y contribuye a una microbiota intestinal saludable.

## 3. Aporte real de nutrientes
A diferencia de los snacks ultraprocesados, los naturales proporcionan vitaminas, minerales y antioxidantes esenciales.

## 4. Control del peso
Al ser más nutritivos y saciar mejor el apetito, los snacks naturales ayudan a evitar el consumo excesivo de calorías vacías.

## 5. Reducción de inflamación
Los snacks ricos en omega-3, polifenoles y antioxidantes como las semillas de chía o las bayas reducen la inflamación crónica.

## 6. Mejor concentración
Un snack natural a media mañana o tarde mantiene el cerebro activo y mejora el rendimiento cognitivo.

## 7. Impacto positivo en el planeta
Los productos naturales y orgánicos requieren menos procesamiento industrial, lo que se traduce en menor huella de carbono.

**Conclusión:** Hacer el cambio no tiene que ser abrupto. Empieza reemplazando un snack procesado al día por una opción natural y notarás la diferencia en pocas semanas.
    `.trim(),
  },
  {
    id: '2',
    slug: 'quinua-superalimento-andino',
    titulo: 'Quinua: el superalimento andino que el mundo redescubrió',
    resumen: 'La quinua ha conquistado los mercados internacionales, pero en Perú siempre fue protagonista. Conoce todo sobre este grano milenario.',
    imagen: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80',
    categoria: 'Ingredientes',
    fechaPublicacion: '2026-06-01',
    tiempoLectura: 4,
    contenido: `
La quinua (*Chenopodium quinoa*) es originaria de los Andes y fue cultivada por las civilizaciones precolombinas durante más de 5,000 años. Hoy la NASA la considera uno de los alimentos más completos para misiones espaciales.

## ¿Por qué es tan especial?

La quinua es uno de los pocos alimentos vegetales que contiene **todos los aminoácidos esenciales**, lo que la convierte en una proteína completa comparable a la carne o el huevo. Además:

- **Alto contenido proteico:** 14-18g por cada 100g
- **Sin gluten:** apta para celíacos
- **Rica en hierro, calcio y magnesio**
- **Índice glucémico bajo:** ideal para diabéticos
- **Alta en fibra:** favorece la saciedad

## Variedades peruanas

Perú es el principal productor mundial de quinua. Las variedades más reconocidas son:

- **Quinua blanca:** sabor suave, la más comercializada
- **Quinua roja:** mayor contenido de antioxidantes
- **Quinua negra:** la más rica en antocianinas

## ¿Cómo incorporarla?

En Naturin's usamos quinua en nuestras barras energéticas y mezclas de snacks. También puedes incorporarla como sustituto del arroz, en ensaladas, sopas o incluso en postres.

La quinua no es una moda pasajera: es el regreso a la sabiduría ancestral andina.
    `.trim(),
  },
  {
    id: '3',
    slug: 'snacks-saludables-oficina',
    titulo: '5 snacks naturales perfectos para la oficina',
    resumen: 'Mantén tu energía y concentración durante la jornada laboral con estas opciones prácticas, deliciosas y 100% naturales.',
    imagen: 'https://images.unsplash.com/photo-1534938665420-4193effeacc4?w=800&q=80',
    categoria: 'Tips',
    fechaPublicacion: '2026-05-20',
    tiempoLectura: 3,
    contenido: `
La oficina puede ser un campo minado para la alimentación saludable: máquinas de snacks procesados, reuniones con dulces y la tentación del delivery. Pero con un poco de planificación, puedes mantener una alimentación consciente durante toda la jornada.

## 1. Mix de frutos secos y semillas
Una pequeña porción de almendras, nueces, semillas de girasol y pasas es el snack perfecto. Aporta energía, grasas saludables y proteínas que te mantienen activo durante horas.

## 2. Barras energéticas naturales
Busca barras con pocos ingredientes y que no tengan azúcares añadidos. Las nuestras con quinua, avena y miel son ideales para llevar en el bolsillo.

## 3. Chips de vegetales deshidratados
Los chips de betarraga, camote o espinaca son crujientes, sabrosos y mucho más nutritivos que las papas fritas convencionales.

## 4. Maíz tostado (cancha)
Un clásico peruano que es perfecto como snack de oficina: fácil de transportar, alto en fibra y sin grasas artificiales.

## 5. Frutas deshidratadas
Mango, fresa, piña o manzana deshidratadas son dulces de forma natural y conservan gran parte de sus vitaminas y minerales.

## Tip final
Prepara tus snacks el domingo para toda la semana. Así evitas las decisiones impulsivas cuando el hambre te ataca.
    `.trim(),
  },
  {
    id: '4',
    slug: 'como-leer-etiquetas-alimentos',
    titulo: 'Cómo leer las etiquetas de alimentos y no caer en trampas de marketing',
    resumen: 'Las empresas usan términos engañosos para hacer que sus productos parezcan más saludables. Aprende a descifrar las etiquetas.',
    imagen: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=800&q=80',
    categoria: 'Educación',
    fechaPublicacion: '2026-05-05',
    tiempoLectura: 6,
    contenido: `
"Sin azúcar", "light", "natural", "orgánico", "bajo en grasa"... estas frases aparecen en cientos de productos, pero ¿realmente significan lo que pensamos?

## 1. La trampa del "sin azúcar"
Un producto puede ser "sin azúcar añadida" pero tener azúcares naturales o edulcorantes artificiales como aspartamo o sucralosa que pueden tener sus propios efectos en el metabolismo.

## 2. "Bajo en grasa" no significa saludable
Cuando reducen la grasa, generalmente aumentan el azúcar o el sodio para compensar el sabor. La grasa de buena calidad (aceite de oliva, aguacate, nueces) es esencial.

## 3. Aprende a leer los ingredientes
Los ingredientes se listan en orden descendente por peso. Si el azúcar, el aceite de palma o la sal aparecen entre los primeros 3 ingredientes, ten precaución.

## 4. El octógono peruano
En Perú, el octógono negro indica cuando un producto tiene exceso de sodio, azúcar, grasas saturadas o grasas trans. Es una herramienta valiosa: úsala.

## 5. Nombres del azúcar
El azúcar puede esconderse bajo más de 50 nombres: jarabe de maíz de alta fructosa, maltosa, dextrosa, jarabe de arroz, néctar de agave... Aprende a identificarlos.

## Conclusión
La regla más simple: si un producto tiene más de 5 ingredientes y no reconoces la mayoría, probablemente no sea la mejor opción. En Naturin's trabajamos con listas de ingredientes cortas y transparentes.
    `.trim(),
  },
];

export function getArticuloPorSlug(slug: string): ArticuloBlog | undefined {
  return articulos.find((a) => a.slug === slug);
}
