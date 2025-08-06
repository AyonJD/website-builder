'use client';

import { GridSection as GridSectionType, Section } from '@/types/builder';
import SectionRenderer from '../SectionRenderer';
import PositionedAddButton from '../PositionedAddButton';
import DroppableZone from '../DroppableZone';

interface GridSectionProps {
  section: GridSectionType;
  onUpdate: (sectionId: string, updates: Partial<GridSectionType>) => void;
  isPreviewMode?: boolean;
  getGridItemSections?: (gridItemId: string) => Section[];
  selectedSectionId?: string | null;
  onSelectSection?: (sectionId: string | null) => void;
  onAddSection?: (type: any, index?: number, parentId?: string, gridConfig?: { columns: number; rows: number }) => void;
  onUpdateSection?: (sectionId: string, updates: Partial<Section>) => void;
  onDeleteSection?: (sectionId: string) => void;
}

export default function GridSection({ 
  section, 
  onUpdate, 
  isPreviewMode = false,
  getGridItemSections = () => [],
  selectedSectionId,
  onSelectSection = () => {},
  onAddSection = () => {},
  onUpdateSection = () => {},
  onDeleteSection = () => {},
}: GridSectionProps) {
  const { props } = section;

  return (
    <div
      style={{
        marginTop: `${props.marginTop}px`,
        marginBottom: `${props.marginBottom}px`,
        paddingTop: `${props.paddingTop}px`,
        paddingBottom: `${props.paddingBottom}px`,
        paddingLeft: `${props.paddingLeft}px`,
        paddingRight: `${props.paddingRight}px`,
      }}
    >
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${props.columns}, 1fr)`,
          gridTemplateRows: `repeat(${props.rows}, minmax(120px, auto))`,
          gap: `${props.gap}px`,
        }}
      >
        {props.items.map((item) => {
          const itemSections = getGridItemSections(item.id);
          
          return (
            <DroppableZone
              key={item.id}
              id={`grid-item-${item.id}`}
              type="grid-item"
              className="min-h-[120px] flex flex-col relative group border-2 border-dashed border-gray-200 hover:border-blue-300 transition-colors"
            >
              <div
                style={{
                  backgroundColor: item.backgroundColor,
                  padding: `${item.padding}px`,
                  borderRadius: `${item.borderRadius}px`,
                }}
                className="w-full h-full flex flex-col"
              >
              {/* Grid item content */}
              {!isPreviewMode && itemSections.length === 0 && (
                <div className="flex-1 flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <div className="text-2xl mb-2">➕</div>
                    <p className="text-xs">Click + to add content</p>
                  </div>
                </div>
              )}

              {/* Add section button at the top of grid item */}
              {!isPreviewMode && (
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <PositionedAddButton 
                    onAddSection={onAddSection} 
                    index={0}
                    parentId={item.id}
                    position="above"
                  />
                </div>
              )}

              {/* Render sections inside grid item */}
              <div className="flex-1 space-y-1">
                {itemSections
                  .sort((a, b) => a.order - b.order)
                  .map((itemSection, index) => (
                    <div key={itemSection.id}>
                      <SectionRenderer
                        section={itemSection}
                        isSelected={selectedSectionId === itemSection.id}
                        onSelect={() => onSelectSection(itemSection.id)}
                        onUpdate={onUpdateSection}
                        onDelete={onDeleteSection}
                        isPreviewMode={isPreviewMode}
                      />
                      {/* Add section button after each section in grid item */}
                      {!isPreviewMode && (
                        <PositionedAddButton 
                          onAddSection={onAddSection} 
                          index={index + 1}
                          parentId={item.id}
                          position="below"
                        />
                      )}
                    </div>
                  ))}

                {/* Add section button at the end if there are sections */}
                {!isPreviewMode && itemSections.length > 0 && (
                  <PositionedAddButton 
                    onAddSection={onAddSection} 
                    index={itemSections.length}
                    parentId={item.id}
                    position="below"
                  />
                )}
                </div>
              </div>
            </DroppableZone>
          );
        })}
      </div>
    </div>
  );
}