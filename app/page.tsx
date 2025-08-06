'use client';

import { useBuilder } from '@/hooks/useBuilder';
import { useEffect, useState } from 'react';
import BuilderLayout from '@/components/builder/BuilderLayout';
import Sidebar from '@/components/builder/Sidebar';
import Canvas from '@/components/builder/Canvas';
import PreviewMode from '@/components/builder/PreviewMode';
import SuccessNotification from '@/components/builder/SuccessNotification';
import DragDropContext from '@/components/builder/DragDropContext';
import { DragEndEvent, DragOverEvent, DragStartEvent } from '@dnd-kit/core';

export default function Home() {
  const builder = useBuilder();
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeSection, setActiveSection] = useState<any>(null);
  const [draggingSectionId, setDraggingSectionId] = useState<string | null>(null);
  const [draggingElementType, setDraggingElementType] = useState<string | null>(null);

  // Load saved project on mount
  useEffect(() => {
    builder.loadProject();
  }, []);

  const selectedSection = builder.sections.find(s => s.id === builder.selectedSectionId) || null;

  // Drag and drop handlers
  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    
    // Check if dragging from sidebar elements
    if (active.data.current?.type === 'element') {
      setDraggingElementType(active.id as string);
      const sectionType = active.data.current.sectionType;
      // Create a mock section for the drag overlay
      setActiveSection({
        id: 'temp',
        type: sectionType,
        props: {},
        order: 0,
      });
    } else {
      // Dragging existing section
      const section = builder.sections.find(s => s.id === active.id);
      setActiveSection(section);
      setDraggingSectionId(active.id as string);
    }
    
    builder.setDragging(true);
  };

  const handleDragOver = (event: DragOverEvent) => {
    // Handle drag over logic if needed
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    setActiveSection(null);
    setDraggingSectionId(null);
    setDraggingElementType(null);
    builder.setDragging(false);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // If dropping on the same element, do nothing
    if (activeId === overId) return;

    // Handle dragging from sidebar elements
    if (active.data.current?.type === 'element') {
      const sectionType = active.data.current.sectionType;
      
      // Create new section based on drop location
      if (overId === 'main-canvas') {
        // Dropped on main canvas
        if (sectionType === 'grid') {
          // For grid, we need to show the configuration modal
          // For now, create with default 2x2
          builder.addSection(sectionType, 0, undefined, { columns: 2, rows: 2 });
        } else {
          builder.addSection(sectionType, 0);
        }
      } else if (overId.startsWith('container-') || overId.startsWith('grid-item-')) {
        // Dropped on a container or grid item
        const newParentId = overId.replace('container-', '').replace('grid-item-', '');
        if (sectionType === 'grid') {
          builder.addSection(sectionType, 0, newParentId, { columns: 2, rows: 2 });
        } else {
          builder.addSection(sectionType, 0, newParentId);
        }
      }
      return;
    }

    // Handle existing section movement
    if (overId === 'main-canvas') {
      // Dropped on main canvas - move to top level
      builder.moveSection(activeId, undefined, 0);
    } else if (overId.startsWith('container-') || overId.startsWith('grid-item-')) {
      // Dropped on a container or grid item
      const newParentId = overId.replace('container-', '').replace('grid-item-', '');
      builder.moveSection(activeId, newParentId, 0);
    } else {
      // Dropped on another section - reorder
      const overSection = builder.sections.find(s => s.id === overId);
      if (overSection) {
        const newIndex = overSection.order;
        const activeSection = builder.sections.find(s => s.id === activeId);
        if (activeSection) {
          builder.moveSection(activeId, activeSection.parentId, newIndex);
        }
      }
    }
  };

  const handlePublish = async () => {
    // Save the project
    builder.saveProject();
    
    // Export the project as JSON file
    builder.exportProject();
    
    // Show success notification
    setShowSuccess(true);
    
    // In a real application, you would:
    // 1. Upload to a server/CDN
    // 2. Generate a public URL
    // 3. Show success message with the URL
    
    return Promise.resolve();
  };

  // Show preview mode
  if (builder.isPreviewMode) {
    return (
      <PreviewMode 
        sections={builder.sections}
        onExitPreview={builder.togglePreviewMode}
      />
    );
  }

  // Show builder mode
  return (
    <>
      <DragDropContext
        sections={builder.sections}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        activeSection={activeSection}
        getChildSections={builder.getChildSections}
        getGridItemSections={builder.getGridItemSections}
      >
        <BuilderLayout
          sidebar={
            <Sidebar
              selectedSection={selectedSection}
              onAddSection={builder.addSection}
              onUpdateSection={builder.updateSection}
              draggingElementType={draggingElementType}
            />
          }
          canvas={
            <Canvas
              sections={builder.getTopLevelSections()}
              selectedSectionId={builder.selectedSectionId}
              onSelectSection={builder.selectSection}
              onAddSection={builder.addSection}
              onUpdateSection={builder.updateSection}
              onDeleteSection={builder.deleteSection}
              getChildSections={builder.getChildSections}
              getGridItemSections={builder.getGridItemSections}
              draggingSectionId={draggingSectionId}
            />
          }
          onPreview={builder.togglePreviewMode}
          onPublish={handlePublish}
          lastSaved={builder.lastSaved}
          sectionsCount={builder.sections.length}
        />
      </DragDropContext>
      
      <SuccessNotification
        show={showSuccess}
        message="Website published successfully! JSON file downloaded."
        onClose={() => setShowSuccess(false)}
      />
    </>
  );
}