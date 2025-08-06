'use client';

import { useState } from 'react';
import { sectionTemplates } from '@/lib/section-templates';
import { SectionType } from '@/types/builder';
import GridConfigModal from './GridConfigModal';
import DraggableElement from './DraggableElement';

interface AddSectionPanelProps {
  onAddSection: (type: SectionType, index?: number, parentId?: string, gridConfig?: { columns: number; rows: number }) => void;
  draggingElementType?: string | null;
}

export default function AddSectionPanel({ onAddSection, draggingElementType }: AddSectionPanelProps) {
  const [showGridModal, setShowGridModal] = useState(false);

  const handleSectionAdd = (type: SectionType) => {
    if (type === 'grid') {
      setShowGridModal(true);
    } else {
      console.log('Left sidebar: Adding section:', type); // Debug log
      onAddSection(type);
    }
  };

  const handleGridConfirm = (columns: number, rows: number) => {
    onAddSection('grid', undefined, undefined, { columns, rows });
    setShowGridModal(false);
  };

  return (
    <>
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-4">Add Elements</h3>
        <div className="space-y-2">
          {sectionTemplates.map((template) => (
            <DraggableElement
              key={template.type}
              id={`element-${template.type}`}
              type={template.type}
              isDragging={draggingElementType === `element-${template.type}`}
            >
              <button
                onClick={() => handleSectionAdd(template.type)}
                className="w-full flex items-center gap-3 p-3 text-left bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors group cursor-grab active:cursor-grabbing"
              >
            <span className="text-2xl">{template.icon}</span>
            <div>
              <div className="font-medium text-gray-900 group-hover:text-blue-900">
                {template.label}
              </div>
              <div className="text-xs text-gray-500">
                {template.type === 'text' && 'Add text content'}
                {template.type === 'grid' && 'Create a grid layout'}
                {template.type === 'image' && 'Insert an image'}
                {template.type === 'spacer' && 'Add vertical spacing'}
                {template.type === 'container' && 'Container for nested sections'}
              </div>
            </div>
              </button>
            </DraggableElement>
          ))}
        </div>
      </div>

      <GridConfigModal
        isOpen={showGridModal}
        onClose={() => setShowGridModal(false)}
        onConfirm={handleGridConfirm}
      />
    </>
  );
}