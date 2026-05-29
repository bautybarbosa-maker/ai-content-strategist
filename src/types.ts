export interface ToolSuggestion {
  nombre: string;
  rol: string;
  url: string;
}

export interface PipelinePhase {
  titulo: string;
  orden: number;
  herramientas_sugeridas: ToolSuggestion[];
  prompt_copiable: string;
  hook_viral: string;
  descripcion_paso: string;
}

export interface MonetizationModel {
  titulo: string;
  descripcion: string;
  tipo: 'afiliado' | 'producto_digital' | 'sponsor' | 'membresia';
  link_afiliado_sugerido?: string;
  roi_estimado?: string;
}

export interface NicheInfo {
  nombre: string;
  descripcion: string;
  sub_nicho_ia: string;
  plataformas_ideales: string[];
}

export interface NicheMetrics {
  viralidad: number;
  competencia: number;
  dificultad: number;
}

export interface NicheAIResponse {
  info_nicho: NicheInfo;
  metricas: NicheMetrics;
  pipeline_produccion: PipelinePhase[];
  modelos_monetizacion: MonetizationModel[];
}

export interface TrendItem {
  id: string;
  title: string;
  growth: string;
  niche: string;
  script: string;
  platform: string;
  tags: string[];
}

export interface ToolItem {
  id: string;
  name: string;
  description: string;
  category: string;
  price: string;
  url: string;
  role: string;
  featured: boolean;
}

export interface CreditInfo {
  used: number;
  total: number;
  tier: 'free' | 'pro';
  resetDate: string;
}
