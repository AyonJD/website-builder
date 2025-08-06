// Core section types
export type SectionType = 'text' | 'grid' | 'image' | 'spacer' | 'container';

// Base section interface
export interface BaseSection {
  id: string;
  type: SectionType;
  order: number;
  customCSS?: string;
  parentId?: string; // For nested sections
}

// Text section specific properties
export interface TextSectionProps {
  content: string;
  fontSize: number;
  fontWeight: 'normal' | 'bold' | 'light' | 'medium' | 'semibold';
  color: string;
  textAlign: 'left' | 'center' | 'right' | 'justify';
  lineHeight: number;
  marginTop: number;
  marginBottom: number;
  paddingTop: number;
  paddingBottom: number;
  paddingLeft: number;
  paddingRight: number;
}

// Grid section specific properties
export interface GridSectionProps {
  columns: number;
  rows: number;
  gap: number;
  items: GridItem[];
  marginTop: number;
  marginBottom: number;
  paddingTop: number;
  paddingBottom: number;
  paddingLeft: number;
  paddingRight: number;
}

export interface GridItem {
  id: string;
  backgroundColor?: string;
  padding: number;
  borderRadius: number;
  // Grid items can now contain sections instead of just text
}

// Image section specific properties
export interface ImageSectionProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectFit: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  borderRadius: number;
  marginTop: number;
  marginBottom: number;
  paddingTop: number;
  paddingBottom: number;
  paddingLeft: number;
  paddingRight: number;
}

// Spacer section specific properties
export interface SpacerSectionProps {
  height: number;
  backgroundColor?: string;
}

// Container section specific properties
export interface ContainerSectionProps {
  backgroundColor?: string;
  borderRadius: number;
  padding: number;
  margin: number;
  minHeight: number;
  direction: 'vertical' | 'horizontal';
  gap: number;
  justifyContent: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
  alignItems: 'flex-start' | 'center' | 'flex-end' | 'stretch';
}

// Section union types
export interface TextSection extends BaseSection {
  type: 'text';
  props: TextSectionProps;
}

export interface GridSection extends BaseSection {
  type: 'grid';
  props: GridSectionProps;
}

export interface ImageSection extends BaseSection {
  type: 'image';
  props: ImageSectionProps;
}

export interface SpacerSection extends BaseSection {
  type: 'spacer';
  props: SpacerSectionProps;
}

export interface ContainerSection extends BaseSection {
  type: 'container';
  props: ContainerSectionProps;
}

export type Section = TextSection | GridSection | ImageSection | SpacerSection | ContainerSection;

// Builder state
export interface BuilderState {
  sections: Section[];
  selectedSectionId: string | null;
  isDragging: boolean;
  isPreviewMode: boolean;
  lastSaved?: Date;
}

// Section template for creating new sections
export interface SectionTemplate {
  type: SectionType;
  label: string;
  icon: string;
  defaultProps: any;
}

// Property editor types
export interface PropertyEditorProps {
  section: Section;
  onUpdate: (sectionId: string, updates: Partial<Section>) => void;
}