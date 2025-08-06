'use client';

import { Section } from '@/types/builder';
import TextSection from './sections/TextSection';
import GridSection from './sections/GridSection';
import ImageSection from './sections/ImageSection';
import SpacerSection from './sections/SpacerSection';
import ContainerSection from './sections/ContainerSection';
import DraggableSection from './DraggableSection';

interface SectionRendererProps {
  section: Section;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (sectionId: string, updates: Partial<Section>) => void;
  onDelete: (sectionId: string) => void;
  childSections?: Section[];
  selectedSectionId?: string | null;
  onSelectSection?: (sectionId: string | null) => void;
  onAddSection?: (type: any, index?: number, parentId?: string, gridConfig?: { columns: number; rows: number }) => void;
  onUpdateSection?: (sectionId: string, updates: Partial<Section>) => void;
  onDeleteSection?: (sectionId: string) => void;
  getGridItemSections?: (gridItemId: string) => Section[];
  isPreviewMode?: boolean;
  isDragging?: boolean;
}

export default function SectionRenderer({
  section,
  isSelected,
  onSelect,
  onUpdate,
  onDelete,
  childSections = [],
  selectedSectionId,
  onSelectSection,
  onAddSection,
  onUpdateSection,
  onDeleteSection,
  getGridItemSections,
  isPreviewMode = false,
  isDragging = false,
}: SectionRendererProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Section clicked:', section.id, section.type); // Debug log
    onSelect();
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(section.id);
  };

  const renderSection = () => {
    switch (section.type) {
      case 'text':
        return <TextSection section={section} onUpdate={onUpdate} isPreviewMode={isPreviewMode} />;
      case 'grid':
        return (
          <GridSection 
            section={section} 
            onUpdate={onUpdate} 
            isPreviewMode={isPreviewMode}
            getGridItemSections={getGridItemSections}
            selectedSectionId={selectedSectionId}
            onSelectSection={onSelectSection}
            onAddSection={onAddSection}
            onUpdateSection={onUpdateSection}
            onDeleteSection={onDeleteSection}
          />
        );
      case 'image':
        return <ImageSection section={section} onUpdate={onUpdate} isPreviewMode={isPreviewMode} />;
      case 'spacer':
        return <SpacerSection section={section} onUpdate={onUpdate} isPreviewMode={isPreviewMode} />;
      case 'container':
        return (
          <ContainerSection 
            section={section} 
            onUpdate={onUpdate}
            childSections={childSections}
            selectedSectionId={selectedSectionId || null}
            onSelectSection={onSelectSection || (() => {})}
            onAddSection={onAddSection || (() => {})}
            onUpdateSection={onUpdateSection || (() => {})}
            onDeleteSection={onDeleteSection || (() => {})}
            isPreviewMode={isPreviewMode}
          />
        );
      default:
        return <div>Unknown section type</div>;
    }
  };

  const sectionContent = (
    <div
      className={`relative group ${
        isSelected
          ? 'ring-2 ring-blue-500 ring-opacity-75'
          : 'hover:ring-2 hover:ring-blue-300 hover:ring-opacity-50'
      } transition-all ${!isPreviewMode ? 'cursor-pointer' : ''}`}
      onClick={!isPreviewMode ? handleClick : undefined}
      style={section.customCSS ? { cssText: section.customCSS } : undefined}
    >
      {renderSection()}
      
      {/* Selection Controls */}
      {isSelected && !isPreviewMode && (
        <div className="absolute -top-8 left-0 flex items-center gap-2 z-10">
          <span className="px-2 py-1 text-xs font-medium text-white bg-blue-600 rounded">
            {section.type.charAt(0).toUpperCase() + section.type.slice(1)}
          </span>
          <button
            onClick={handleDelete}
            className="flex items-center justify-center w-6 h-6 text-white bg-red-600 rounded hover:bg-red-700 transition-colors"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );

  // Wrap in draggable if not in preview mode
  if (isPreviewMode) {
    return sectionContent;
  }

  return (
    <DraggableSection id={section.id} isDragging={isDragging}>
      {sectionContent}
    </DraggableSection>
  );
}