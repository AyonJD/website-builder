'use client';

import { Section } from '@/types/builder';
import SectionRenderer from './SectionRenderer';
import AddSectionButton from './AddSectionButton';
import DroppableZone from './DroppableZone';

interface CanvasProps {
  sections: Section[];
  selectedSectionId: string | null;
  onSelectSection: (sectionId: string | null) => void;
  onAddSection: (type: any, index?: number, parentId?: string, gridConfig?: { columns: number; rows: number }) => void;
  onUpdateSection: (sectionId: string, updates: Partial<Section>) => void;
  onDeleteSection: (sectionId: string) => void;
  getChildSections: (parentId: string) => Section[];
  getGridItemSections: (gridItemId: string) => Section[];
  draggingSectionId?: string | null;
}

export default function Canvas({
  sections,
  selectedSectionId,
  onSelectSection,
  onAddSection,
  onUpdateSection,
  onDeleteSection,
  getChildSections,
  getGridItemSections,
  draggingSectionId,
}: CanvasProps) {
  const handleCanvasClick = (e: React.MouseEvent) => {
    // Only deselect if clicking on the canvas itself, not child elements
    if (e.target === e.currentTarget) {
      onSelectSection(null);
    }
  };

  return (
    <DroppableZone id="main-canvas" type="main" className="max-w-4xl mx-auto py-8 px-4 min-h-screen relative">
      <div onClick={handleCanvasClick}>
        {sections.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🎨</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Start Building Your Website
          </h2>
          <p className="text-gray-600 mb-8">
            Add your first section to get started
          </p>
          <AddSectionButton onAddSection={onAddSection} index={0} />
        </div>
      ) : (
        <div className="space-y-1">
          {/* Add section button at the top */}
          <AddSectionButton onAddSection={onAddSection} index={0} />
          
          {sections
            .sort((a, b) => a.order - b.order)
            .map((section, index) => (
              <div key={section.id}>
                <SectionRenderer
                  section={section}
                  isSelected={selectedSectionId === section.id}
                  onSelect={() => onSelectSection(section.id)}
                  onUpdate={onUpdateSection}
                  onDelete={onDeleteSection}
                  childSections={getChildSections(section.id)}
                  selectedSectionId={selectedSectionId}
                  onSelectSection={onSelectSection}
                  onAddSection={onAddSection}
                  onUpdateSection={onUpdateSection}
                  onDeleteSection={onDeleteSection}
                  getGridItemSections={getGridItemSections}
                  isDragging={draggingSectionId === section.id}
                />
                {/* Add section button after each section */}
                <AddSectionButton onAddSection={onAddSection} index={index + 1} />
              </div>
            ))}
          </div>
        )}
      </div>
    </DroppableZone>
  );
}