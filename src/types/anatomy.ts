export type Language = 'en' | 'ar';
export type ThemeMode = 'dark' | 'light';
export type SexMode = 'male' | 'female';

export interface BiText {
  en: string;
  ar: string;
}

export type LayerId =
  | 'urinary'
  | 'vessels'
  | 'skeleton'
  | 'muscles'
  | 'surrounding'
  | 'nerves';

export interface LayerState {
  visible: boolean;
  opacity: number;
}

export type LayersConfig = Record<LayerId, LayerState>;

export type ViewPreset =
  | 'reset'
  | 'front'
  | 'back'
  | 'left'
  | 'right'
  | 'top'
  | 'bottom';

export type ClinicalVisualOverlay =
  | 'none'
  | 'stones'
  | 'hydronephrosis'
  | 'pkd';

export interface AnatomyStructure {
  id: string;
  layer: LayerId;
  sexSpecific?: SexMode;
  parentId?: string;
  name: BiText;
  latinTerm: string;
  shortDesc: BiText;
  location: BiText;
  dimensions: BiText;
  shape: BiText;
  relations: BiText;
  bloodSupply: BiText;
  venousDrainage: BiText;
  lymphaticDrainage: BiText;
  nerveSupply: BiText;
  function: BiText;
  clinicalNote: BiText;
  scaleComparison: BiText;
  /** 3D camera target & offset when selected */
  cameraTarget: [number, number, number];
  cameraPosition: [number, number, number];
  /** Label anchor in local/world coordinates */
  labelPosition: [number, number, number];
  /** Histology slide ID linked to this organ */
  histologyId?: string;
}

export interface GuidedTourStop {
  id: string;
  structureId: string;
  title: BiText;
  narration: BiText;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  clipRatio?: number;
  sexMode?: SexMode;
}

export interface NephronSegmentInfo {
  id: string;
  name: BiText;
  latinTerm: string;
  role: BiText;
  transport: BiText;
  osmolality: string;
  color: string;
}

export interface ClinicalCase {
  id: string;
  title: BiText;
  category: BiText;
  affectedStructureId: string;
  visualOverlay?: ClinicalVisualOverlay;
  summary: BiText;
  mechanism: BiText;
  keySigns: BiText;
  managementOverview: BiText;
}

export interface HistologyLayer {
  id: string;
  label: BiText;
  description: BiText;
  color: string;
}

export interface HistologySlide {
  id: string;
  title: BiText;
  subtitle: BiText;
  magnification: string;
  layers: HistologyLayer[];
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'tap3d';
  prompt: BiText;
  targetStructureId?: string;
  options?: BiText[];
  correctIndex?: number;
  explanation: BiText;
}

export interface FlashcardItem {
  id: string;
  term: BiText;
  latin: string;
  definition: BiText;
  structureId: string;
}
