import type { NicheAIResponse, TrendItem, ToolItem } from '../types';

export const mockNicheResponses: Record<string, NicheAIResponse> = {
  futbol: {
    info_nicho: {
      nombre: 'Análisis Táctico de Fútbol en 60 Segundos',
      descripcion: 'Videos cortos desglosando jugadas, tácticas y estrategias de partidos recientes usando herramientas visuales y datos estadísticos.',
      sub_nicho_ia: 'Tácticas de equipos femeninos + datos IA en tiempo real (nicho desatendido por los canales grandes)',
      plataformas_ideales: ['TikTok', 'Instagram Reels', 'YouTube Shorts'],
    },
    metricas: { viralidad: 85, competencia: 72, dificultad: 40 },
    pipeline_produccion: [
      {
        titulo: 'Guion y Gancho',
        orden: 1,
        herramientas_sugeridas: [
          { nombre: 'ChatGPT', rol: 'Estructura de guion táctico', url: 'https://chat.openai.com' },
          { nombre: 'SofaScore', rol: 'Datos y estadísticas', url: 'https://sofascores.com' },
        ],
        prompt_copiable: 'Eres un analista táctico de fútbol que explica jugadas complejas en 60 segundos para TikTok. Genera un guion que: 1) Abra con un hook tipo "Esto es lo que realmente pasó en [jugada]" 2) Use datos concretos 3) Termine con un CTA de interacción. El partido es: [inserte partido]. La jugada: [inserte jugada].',
        hook_viral: '¿Crees que fue falta? Esto es lo que dicen los datos...',
        descripcion_paso: 'Escribe el guion usando el prompt de IA. Márcate un máximo de 120 palabras para 60 segundos. Identifica el momento exacto del partido.'
      },
      {
        titulo: 'Assets Visuales y Voz',
        orden: 2,
        herramientas_sugeridas: [
          { nombre: 'ElevenLabs', rol: 'Voiceover profesional', url: 'https://elevenlabs.io' },
          { nombre: 'Canva', rol: 'Superposiciones tácticas', url: 'https://canva.com' },
        ],
        prompt_copiable: 'Genera un voiceover con tono de narrador deportivo en español neutro. Usa énfasis en los momentos clave. Texto: [pegar guion]. Voz sugerida: "Antonio" (tono medio, enérgico).',
        hook_viral: 'Solo el 10% de los aficionados notaron este detalle táctico...',
        descripcion_paso: 'Genera el voiceover en ElevenLabs. Crea superposiciones de flechas y círculos en Canva para señalar jugadores clave.'
      },
      {
        titulo: 'Edición y Subtítulos',
        orden: 3,
        herramientas_sugeridas: [
          { nombre: 'CapCut', rol: 'Edición y efectos', url: 'https://capcut.com' },
          { nombre: 'Opus Clip', rol: 'Recorte de highlights', url: 'https://opusclip.com' },
        ],
        prompt_copiable: 'Estilo de edición: cortes rápidos (cada 2-3s), zoom en el jugador clave, subtítulos en amarillo/negro. Música: electrónica de fondo baja. Duración: 55-60 segundos.',
        hook_viral: '3 movimientos que definieron el partido (y nadie los vio)',
        descripcion_paso: 'Importa el clip del partido, superpón el voiceover, añade subtítulos automáticos y corrige. Exporta en 9:16.'
      },
    ],
    modelos_monetizacion: [
      { titulo: 'Ebook "Tácticas Virales"', descripcion: 'Guía de 50 jugadas explicadas para video', tipo: 'producto_digital' },
      { titulo: 'SofíaScore Afiliado', descripcion: 'Comisión por cada registro con tu link', tipo: 'afiliado', link_afiliado_sugerido: 'https://sofascores.com/ref', roi_estimado: '$200-500/mes' },
    ],
  },

  finanzas: {
    info_nicho: {
      nombre: 'Finanzas Personales para Gen Z',
      descripcion: 'Educación financiera en clips de 30-60 segundos explicando inversiones, ahorro y cripto para jóvenes.',
      sub_nicho_ia: 'Finanzas para estudiantes universitarios latinoamericanos (con ejemplos en USD y moneda local)',
      plataformas_ideales: ['TikTok', 'Instagram Reels'],
    },
    metricas: { viralidad: 72, competencia: 58, dificultad: 35 },
    pipeline_produccion: [
      {
        titulo: 'Concepto y Guion',
        orden: 1,
        herramientas_sugeridas: [
          { nombre: 'ChatGPT', rol: 'Guion educativo', url: 'https://chat.openai.com' },
          { nombre: 'Google Trends', rol: 'Tópicos financieros trending', url: 'https://trends.google.com' },
        ],
        prompt_copiable: 'Eres un educador financiero para TikTok. Explica [concepto financiero] en 45 segundos para una audiencia de 18-24 años. Usa analogías con cosas cotidianas como café, rappi o Netflix. Incluye un call-to-action al final.',
        hook_viral: 'Dejé de comprar café por un mes y esto pasó con mis inversiones...',
        descripcion_paso: 'Identifica el concepto financiero del día. Escribe el guion enfocado en una sola idea. La atención es limitada.'
      },
      {
        titulo: 'Assets y Visualización',
        orden: 2,
        herramientas_sugeridas: [
          { nombre: 'ElevenLabs', rol: 'Voz didáctica', url: 'https://elevenlabs.io' },
          { nombre: 'Flourish', rol: 'Gráficos animados', url: 'https://flourish.studio' },
        ],
        prompt_copiable: 'Voz: tono amigable, didáctico, ritmo medio. Evita tecnicismos. Texto: [pegar guion]. Incluye pausas después de cada concepto clave.',
        hook_viral: 'El 80% de los estudiantes no sabe esto sobre sus intereses...',
        descripcion_paso: 'Genera voiceover. Prepara gráficos de barras animados mostrando el crecimiento de una inversión vs gasto diario.'
      },
      {
        titulo: 'Post-producción',
        orden: 3,
        herramientas_sugeridas: [
          { nombre: 'CapCut', rol: 'Edición rápida', url: 'https://capcut.com' },
          { nombre: 'Rev', rol: 'Subtítulos', url: 'https://rev.com' },
        ],
        prompt_copiable: 'Edición dinámica con texto en pantalla para cada número importante. Usa verde para cifras positivas, rojo para negativas. Música lofi de fondo.',
        hook_viral: 'La regla del 50/30/20 que nadie te enseña en la universidad...',
        descripcion_paso: 'Sincroniza voz con gráficos. Añade subtítulos destacando cifras clave. Exporta sin logos de agua.'
      },
    ],
    modelos_monetizacion: [
      { titulo: 'Plantilla de Presupuesto', descripcion: 'Notion/Google Sheets template', tipo: 'producto_digital', roi_estimado: '$100-300/mes' },
      { titulo: 'Broker Afiliado', descripcion: 'eToro o XTB por registro', tipo: 'afiliado', link_afiliado_sugerido: 'https://etoro.com/ref', roi_estimado: '$300-800/mes' },
    ],
  },

  historia: {
    info_nicho: {
      nombre: 'Datos Históricos Curiosos',
      descripcion: 'Videos cortos revelando datos históricos poco conocidos con un enfoque visual y narrativo impactante.',
      sub_nicho_ia: 'Historias de personajes históricos olvidados del siglo XIX en Latinoamérica',
      plataformas_ideales: ['TikTok', 'YouTube Shorts'],
    },
    metricas: { viralidad: 65, competencia: 45, dificultad: 30 },
    pipeline_produccion: [
      {
        titulo: 'Investigación y Guion',
        orden: 1,
        herramientas_sugeridas: [
          { nombre: 'Claude', rol: 'Research histórico', url: 'https://claude.ai' },
          { nombre: 'Wikipedia API', rol: 'Fuentes', url: 'https://en.wikipedia.org' },
        ],
        prompt_copiable: 'Eres un historiador que cuenta historias en 60 segundos. Encuentra 3 datos curiosos sobre [tema/personaje] que sean sorprendentes pero verificables. Estructura: hook impactante, dato 1, dato 2, reflexión final, CTA.',
        hook_viral: 'Lo que no te enseñaron en la escuela sobre [personaje]...',
        descripcion_paso: 'Investiga 3 fuentes diferentes. Verifica los datos. Escribe el guion con gancho emocional.'
      },
      {
        titulo: 'Narración y Audio',
        orden: 2,
        herramientas_sugeridas: [
          { nombre: 'ElevenLabs', rol: 'Voz narrativa', url: 'https://elevenlabs.io' },
          { nombre: 'Epidemic Sound', rol: 'Música de época', url: 'https://epidemicsound.com' },
        ],
        prompt_copiable: 'Voz: tono misterioso pero académico, ritmo pausado. Usa silencios dramáticos de 1 segundo antes del dato clave.',
        hook_viral: 'Este personaje hizo [algo increíble] y nadie lo recuerda...',
        descripcion_paso: 'Genera la narración. Busca música instrumental que evoque la época histórica.'
      },
      {
        titulo: 'Edición Visual',
        orden: 3,
        herramientas_sugeridas: [
          { nombre: 'CapCut', rol: 'Edición', url: 'https://capcut.com' },
          { nombre: 'Leonardo.ai', rol: 'Imágenes históricas IA', url: 'https://leonardo.ai' },
        ],
        prompt_copiable: 'Estilo: fotos históricas con zoom lento (Ken Burns), texto en blanco sobre fondo semitransparente negro. Sin música estridente. Transiciones suaves de 0.5s.',
        hook_viral: 'La historia real es más increíble que la ficción...',
        descripcion_paso: 'Genera imágenes IA del personaje si no hay fotos reales. Aplica efecto Ken Burns. Sincroniza voz con imágenes.'
      },
    ],
    modelos_monetizacion: [
      { titulo: 'Libro Digital', descripcion: '50 datos históricos que parecen mentira', tipo: 'producto_digital', roi_estimado: '$150-400/mes' },
    ],
  },

  'sin cara': {
    info_nicho: {
      nombre: 'Contenido de Alto Valor Sin Rostro',
      descripcion: 'Canales educativos y de entretenimiento que usan voz en off, animaciones y screen recording sin mostrar al creador.',
      sub_nicho_ia: 'Tutoriales de herramientas IA con screen recording + voz sobre escrita (maximalista en producción, mínimo en presencia)',
      plataformas_ideales: ['YouTube Shorts', 'TikTok'],
    },
    metricas: { viralidad: 80, competencia: 55, dificultad: 25 },
    pipeline_produccion: [
      {
        titulo: 'Planificación',
        orden: 1,
        herramientas_sugeridas: [
          { nombre: 'ChatGPT', rol: 'Ideas y guion', url: 'https://chat.openai.com' },
          { nombre: 'AnswerThePublic', rol: 'Preguntas frecuentes', url: 'https://answerthepublic.com' },
        ],
        prompt_copiable: 'Genera 10 ideas de videos cortos sobre [tema] donde el creador NO aparece en cámara. Cada idea debe: 1) Resolver un problema específico 2) Usar screen recording 3) Tener un gancho en los primeros 3 segundos.',
        hook_viral: 'Haz esto en 30 segundos y ahorrarás 10 horas a la semana...',
        descripcion_paso: 'Selecciona la mejor idea del listado. Define el flujo de pantallas que vas a grabar.'
      },
      {
        titulo: 'Grabación y Voz',
        orden: 2,
        herramientas_sugeridas: [
          { nombre: 'OBS Studio', rol: 'Screen recording', url: 'https://obsproject.com' },
          { nombre: 'Murf.ai', rol: 'Voz IA realista', url: 'https://murf.ai' },
        ],
        prompt_copiable: 'Voz: enérgica, ritmo rápido, como si estuvieras enseñando a un amigo. No uses jerga técnica. Texto: [pegar guion].',
        hook_viral: 'No necesitas mostrar tu cara para ganar dinero en internet...',
        descripcion_paso: 'Graba la pantalla en 4K. Genera la voz en off. Ajusta el ritmo de la grabación al audio.'
      },
      {
        titulo: 'Edición Final',
        orden: 3,
        herramientas_sugeridas: [
          { nombre: 'DaVinci Resolve', rol: 'Edición profesional', url: 'https://blackmagicdesign.com' },
          { nombre: 'Submagic', rol: 'Subtítulos automáticos', url: 'https://submagic.co' },
        ],
        prompt_copiable: 'Añade subtítulos grandes en la parte inferior. Cursor highlights visibles. Zoom al 150% en acciones clave. Música: lofi beat suave.',
        hook_viral: 'El método silencioso de crear contenido viral (sin mostrar tu cara)',
        descripcion_paso: 'Edita los silencios de la grabación. Añade subtítulos. Exporta en 9:16 para Shorts/Reels.'
      },
    ],
    modelos_monetizacion: [
      { titulo: 'Curso "Faceless Creator"', descripcion: 'Guía completa para crear contenido sin rostro', tipo: 'producto_digital', roi_estimado: '$500-2000/mes' },
      { titulo: 'Herramientas IA Afiliados', descripcion: 'Murf, Submagic, Leonardo commissions', tipo: 'afiliado', roi_estimado: '$200-600/mes' },
    ],
  },

  default: {
    info_nicho: {
      nombre: 'Cocina Rápida y Saludable',
      descripcion: 'Recetas de menos de 5 minutos con ingredientes accesibles, enfocadas en audiencia joven que quiere comer bien sin tiempo.',
      sub_nicho_ia: 'Cocina "despensa cero": recetas con solo 3 ingredientes que ya tienes en casa (reduce la fricción de compra)',
      plataformas_ideales: ['TikTok', 'Instagram Reels', 'YouTube Shorts'],
    },
    metricas: { viralidad: 75, competencia: 65, dificultad: 20 },
    pipeline_produccion: [
      {
        titulo: 'Concepto y Guion',
        orden: 1,
        herramientas_sugeridas: [
          { nombre: 'ChatGPT', rol: 'Ideas de recetas', url: 'https://chat.openai.com' },
          { nombre: 'Pinterest', rol: 'Referencias visuales', url: 'https://pinterest.com' },
        ],
        prompt_copiable: 'Eres un chef de TikTok especializado en recetas de menos de 5 minutos con ingredientes básicos. Genera un guion para: [nombre de la receta]. Incluye: hook de apertura (problema), paso a paso rápido, resultado final, CTA.',
        hook_viral: '¿Solo tienes 5 minutos? Esto es más saludable que un pedido de Rappi...',
        descripcion_paso: 'Elige la receta. Verifica que todos los ingredientes sean accesibles. Escribe el guion en máximo 80 palabras.'
      },
      {
        titulo: 'Producción Visual',
        orden: 2,
        herramientas_sugeridas: [
          { nombre: 'CapCut', rol: 'Edición rápida', url: 'https://capcut.com' },
          { nombre: 'ElevenLabs', rol: 'Voz en off', url: 'https://elevenlabs.io' },
        ],
        prompt_copiable: 'Voz: tono enérgico, ritmo rápido. Sincronizar con cada paso de la receta. Usa frases cortas y directas.',
        hook_viral: 'La cena más rápida y saludable de tu vida (sin mensualidad)',
        descripcion_paso: 'Graba en plano cenital (desde arriba). Iluminación natural. Cada paso = 3-5 segundos.'
      },
      {
        titulo: 'Post-producción',
        orden: 3,
        herramientas_sugeridas: [
          { nombre: 'CapCut', rol: 'Edición', url: 'https://capcut.com' },
          { nombre: 'Submagic', rol: 'Subtítulos automáticos', url: 'https://submagic.co' },
        ],
        prompt_copiable: 'Edición rápida: corta cada 2-3 segundos. Texto superpuesto con ingredientes y tiempos. Música: uptemp beat. Subtítulos descriptivos: "Paso 1: Corta la cebolla"',
        hook_viral: 'De la nevera a la mesa en 5 minutos (sin drama)',
        descripcion_paso: 'Acelera los clips de cocción (time-lapse). Sincroniza música con el primer corte. Añade los ingredientes como stickers.'
      },
    ],
    modelos_monetizacion: [
      { titulo: 'Ebook "50 Recetas en 5 Minutos"', descripcion: 'PDF descargable con fotos y pasos', tipo: 'producto_digital', roi_estimado: '$100-300/mes' },
      { titulo: 'Utensilios de Cocina Afiliados', descripcion: 'Amazon Associates - ollas, sartenes, gadgets', tipo: 'afiliado', roi_estimado: '$150-400/mes' },
      { titulo: 'Membresía "Menú Semanal IA"', descripcion: '$5/mes por menús personalizados generados con IA', tipo: 'membresia' },
    ],
  },
};

export const mockTrends: TrendItem[] = [
  {
    id: '1',
    title: 'Green Screen Storytime',
    growth: '+450%',
    niche: 'Historias personales, anécdotas de trabajo',
    script: '¿Alguna vez te pasó que [situación increíble]? Pues a mí me pasó y te juro que no lo invento. Ponte el green screen con una foto随机 y te cuento...',
    platform: 'TikTok',
    tags: ['Green Screen', 'Storytelling', 'Humor'],
  },
  {
    id: '2',
    title: 'Expectativa vs Realidad',
    growth: '+320%',
    niche: 'Cualquier nicho (comedia, trabajo, estudio)',
    script: 'Expectativa: [ideal]. Realidad: [situación real]. 3 clips paralelos mostrando el contraste.',
    platform: 'Instagram Reels',
    tags: ['Comparación', 'Humor', 'Formato dúo'],
  },
  {
    id: '3',
    title: 'Lo Que No Sabías De...',
    growth: '+280%',
    niche: 'Educación, historia, ciencia',
    script: 'Seguro crees que [creencia popular] pero la verdad es que [dato real]. Aquí te explico por qué...',
    platform: 'YouTube Shorts',
    tags: ['Educativo', 'Datos Curiosos', 'Mito vs Realidad'],
  },
  {
    id: '4',
    title: 'POV: El Último en Reírse',
    growth: '+510%',
    niche: 'Comedia escénica, actuación',
    script: 'POV: [situación cotidiana exagerada]. Música dramática de fondo. Reacción exagerada al final.',
    platform: 'TikTok',
    tags: ['POV', 'Actuación', 'Comedia física'],
  },
  {
    id: '5',
    title: 'Speedrun Tutorial',
    growth: '+230%',
    niche: 'Tecnología, cocina, DIY',
    script: 'Te enseño [habilidad] en 30 segundos. 1. [Paso 1] 2. [Paso 2] 3. [Paso 3]. Sin rodeos.',
    platform: 'YouTube Shorts',
    tags: ['Tutorial', 'Speedrun', 'DIY'],
  },
  {
    id: '6',
    title: 'El Plot Twist Final',
    growth: '+390%',
    niche: 'Historias, cine, reseñas',
    script: '[Setup de historia normal] ...pero al final [plot twist impactante]. Música cambia drásticamente.',
    platform: 'TikTok',
    tags: ['Plot Twist', 'Narrativa', 'Enganche'],
  },
  {
    id: '7',
    title: 'Duet Challenge Musical',
    growth: '+560%',
    niche: 'Música, baile, reacción',
    script: 'Dueto con [canción viral]. Mi parte: [tu actuación]. La otra parte: [edición creativa].',
    platform: 'TikTok',
    tags: ['Duet', 'Música', 'Colaboración'],
  },
  {
    id: '8',
    title: 'Day in a Life Acelerado',
    growth: '+190%',
    niche: 'Productividad, trabajo remoto, rutinas',
    script: 'Mi día en 30 segundos: 6am [clip], 9am [clip], 12pm [clip], 6pm [clip]. Time-lapse con música motivacional.',
    platform: 'Instagram Reels',
    tags: ['Rutina', 'Time-lapse', 'Productividad'],
  },
];

export const mockTools: ToolItem[] = [
  { id: '1', name: 'CapCut', description: 'Editor de video todo-en-uno con plantillas virales pre-diseñadas para TikTok y Reels', category: 'Edición', price: 'Gratis', url: 'https://capcut.com', role: 'Edición y Subtítulos', featured: true },
  { id: '2', name: 'ElevenLabs', description: 'Voiceover IA hiperrealista con clonación de voz y 30+ idiomas', category: 'Voz', price: 'Freemium', url: 'https://elevenlabs.io', role: 'Voiceover', featured: true },
  { id: '3', name: 'Leonardo.ai', description: 'Generación de imágenes y assets visuales con IA para thumbnails y fondos', category: 'Imagen', price: 'Freemium', url: 'https://leonardo.ai', role: 'Assets Visuales', featured: true },
  { id: '4', name: 'Submagic', description: 'Subtítulos automáticos con estilos virales y emojis inteligentes', category: 'Automatización', price: 'Freemium', url: 'https://submagic.co', role: 'Subtítulos', featured: true },
  { id: '5', name: 'Opus Clip', description: 'Clip IA que extrae los mejores momentos de videos largos para Shorts/Reels', category: 'Automatización', price: 'Freemium', url: 'https://opus.pro', role: 'Recorte de Highlights', featured: false },
  { id: '6', name: 'Canva', description: 'Diseño de thumbnails, superposiciones y textos animados con plantillas', category: 'Edición', price: 'Freemium', url: 'https://canva.com', role: 'Diseño y Superposiciones', featured: true },
  { id: '7', name: 'Murf.ai', description: 'Generación de voz IA con énfasis personalizable y tonos variados', category: 'Voz', price: 'Freemium', url: 'https://murf.ai', role: 'Voiceover', featured: false },
  { id: '8', name: 'DaVinci Resolve', description: 'Editor profesional con herramientas de color grading y efectos visuales', category: 'Edición', price: 'Gratis', url: 'https://blackmagicdesign.com', role: 'Edición Avanzada', featured: false },
  { id: '9', name: 'OBS Studio', description: 'Grabación de pantalla y streaming en 4K sin marcas de agua', category: 'Automatización', price: 'Gratis', url: 'https://obsproject.com', role: 'Screen Recording', featured: false },
  { id: '10', name: 'Flourish', description: 'Creación de gráficos animados y visualizaciones de datos interactivas', category: 'Imagen', price: 'Freemium', url: 'https://flourish.studio', role: 'Gráficos Animados', featured: false },
  { id: '11', name: 'Epidemic Sound', description: 'Biblioteca de música y efectos de sonido libres de copyright para creadores', category: 'Edición', price: 'Freemium', url: 'https://epidemicsound.com', role: 'Música de Fondo', featured: false },
  { id: '12', name: 'Rev', description: 'Servicio de subtítulos y transcripciones con IA y revisión humana', category: 'Automatización', price: 'Freemium', url: 'https://rev.com', role: 'Subtítulos Profesionales', featured: false },
  { id: '13', name: 'ChatGPT', description: 'Asistente IA para guiones, ideas y optimización de contenido viral', category: 'Automatización', price: 'Freemium', url: 'https://chat.openai.com', role: 'Generación de Guion', featured: true },
  { id: '14', name: 'Claude', description: 'IA para análisis profundo de tendencias y research de contenido', category: 'Automatización', price: 'Freemium', url: 'https://claude.ai', role: 'Research y Análisis', featured: false },
  { id: '15', name: 'Hootsuite', description: 'Programación y análisis de publicación multi-plataforma', category: 'Automatización', price: 'Freemium', url: 'https://hootsuite.com', role: 'Publicación y Analytics', featured: false },
];
