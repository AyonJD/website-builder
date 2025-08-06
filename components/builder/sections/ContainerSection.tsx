'use client';

import { ContainerSection as ContainerSectionType, Section } from '@/types/builder';
import SectionRenderer from '../SectionRenderer';
import AddSectionButton from '../AddSectionButton';
import DroppableZone from '../DroppableZone';

interface ContainerSectionProps {
  section: ContainerSectionType;
  onUpdate: (sectionId: string, updates: Partial<ContainerSectionType>) => void;
  childSections: Section[];
  selectedSectionId: string | null;
  onSelectSection: (sectionId: string | null) => void;
  onAddSection: (type: any, index?: number, parentId?: string) => void;
  onUpdateSection: (sectionId: string, updates: Partial<Section>) => void;
  onDeleteSection: (sectionId: string) => void;
  isPreviewMode?: boolean;
}

export default function ContainerSection({
  section,
  childSections,
  selectedSectionId,
  onSelectSection,
  onAddSection,
  onUpdateSection,
  onDeleteSection,
  isPreviewMode = false,
}: ContainerSectionProps) {
  const { props } = section;

  const containerStyle = {
    backgroundColor: props.backgroundColor,
    borderRadius: `${props.borderRadius}px`,
    padding: `${props.padding}px`,
    margin: `${props.margin}px`,
    minHeight: `${props.minHeight}px`,
    display: 'flex',
    flexDirection: props.direction === 'horizontal' ? 'row' : 'column',
    gap: `${props.gap}px`,
    justifyContent: props.justifyContent,
    alignItems: props.alignItems,
  } as React.CSSProperties;

  const sortedChildSections = childSections.sort((a, b) => a.order - b.order);

  const handleContainerClick = (e: React.MouseEvent) => {
    // Stop propagation to prevent parent containers from being selected
    e.stopPropagation();
  };

  return (
    <DroppableZone 
      id={`container-${section.id}`} 
      type="container" 
      className="relative group"
    >
      <div 
        style={containerStyle} 
        className="w-full h-full"
        onClick={handleContainerClick}
      >
      {!isPreviewMode && sortedChildSections.length === 0 && (
        <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-8 text-gray-500">
          <div className="text-center">
            <div className="text-3xl mb-2">📦</div>
            <p className="text-sm font-medium">Container</p>
            <p className="text-xs">Drop sections here or click + to add</p>
          </div>
        </div>
      )}

      {/* Child sections */}
      {!isPreviewMode && (
        <>
          {/* Add section button at the beginning */}
          <div className="flex-shrink-0">
            <AddSectionButton 
              onAddSection={onAddSection} 
              index={0}
              parentId={section.id}
            />
          </div>

          {sortedChildSections.map((childSection, index) => (
            <div key={childSection.id} className="flex-shrink-0">
              <SectionRenderer
                section={childSection}
                isSelected={selectedSectionId === childSection.id}
                onSelect={() => onSelectSection(childSection.id)}
                onUpdate={onUpdateSection}
                onDelete={onDeleteSection}
              />
              {/* Add section button after each child */}
              <AddSectionButton 
                onAddSection={onAddSection} 
                index={index + 1}
                parentId={section.id}
              />
            </div>
          ))}
        </>
      )}

      {/* Preview mode rendering */}
      {isPreviewMode && sortedChildSections.map((childSection) => (
        <div key={childSection.id}>
          <SectionRenderer
            section={childSection}
            isSelected={false}
            onSelect={() => {}}
            onUpdate={() => {}}
            onDelete={() => {}}
            isPreviewMode={true}
          />
        </div>
      ))}

      {/* Drop zone overlay for drag and drop (will be implemented with DND Kit) */}
      {!isPreviewMode && (
        <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
          <div className="absolute inset-0 border-2 border-blue-400 border-dashed rounded-lg bg-blue-50 bg-opacity-20 flex items-center justify-center">
            <span className="text-blue-600 font-medium text-sm">Drop sections here</span>
          </div>
        </div>
        )}
      </div>
    </DroppableZone>
  );
}