'use client';

import { ReactNode } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  closestCorners,
} from '@dnd-kit/core';
import { Section } from '@/types/builder';
import SectionRenderer from './SectionRenderer';

interface DragDropContextProps {
  children: ReactNode;
  sections: Section[];
  onDragStart: (event: DragStartEvent) => void;
  onDragOver: (event: DragOverEvent) => void;
  onDragEnd: (event: DragEndEvent) => void;
  activeSection: Section | null;
  getChildSections: (parentId: string) => Section[];
  getGridItemSections: (gridItemId: string) => Section[];
}

export default function DragDropContext({
  children,
  sections,
  onDragStart,
  onDragOver,
  onDragEnd,
  activeSection,
  getChildSections,
  getGridItemSections,
}: DragDropContextProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Require 8px of movement before drag starts
      },
    })
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
    >
      {children}
      
      <DragOverlay>
        {activeSection ? (
          <div className="bg-white shadow-lg rounded-lg border-2 border-blue-500 opacity-90 transform rotate-2 p-4 max-w-xs">
            {activeSection.id === 'temp' ? (
              // Rendering preview for sidebar element
              <div className="flex items-center gap-3">
                <span className="text-2xl">
                  {activeSection.type === 'text' && '📝'}
                  {activeSection.type === 'grid' && '▦'}
                  {activeSection.type === 'image' && '🖼️'}
                  {activeSection.type === 'spacer' && '↕️'}
                  {activeSection.type === 'container' && '📦'}
                </span>
                <div>
                  <div className="font-medium text-gray-900">
                    {activeSection.type.charAt(0).toUpperCase() + activeSection.type.slice(1)}
                  </div>
                  <div className="text-xs text-gray-500">
                    Drag to add to canvas
                  </div>
                </div>
              </div>
            ) : (
              // Rendering preview for existing section
              <SectionRenderer
                section={activeSection}
                isSelected={false}
                onSelect={() => {}}
                onUpdate={() => {}}
                onDelete={() => {}}
                childSections={getChildSections(activeSection.id)}
                getGridItemSections={getGridItemSections}
                isPreviewMode={true} // Disable interactions in drag overlay
              />
            )}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}