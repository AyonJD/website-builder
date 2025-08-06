'use client';

import { useState } from 'react';
import { sectionTemplates } from '@/lib/section-templates';
import { SectionType } from '@/types/builder';
import GridConfigModal from './GridConfigModal';

interface PositionedAddButtonProps {
  onAddSection: (type: SectionType, index?: number, parentId?: string, gridConfig?: { columns: number; rows: number }) => void;
  index: number;
  parentId?: string;
  position: 'above' | 'below';
}

export default function PositionedAddButton({ onAddSection, index, parentId, position }: PositionedAddButtonProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [showGridModal, setShowGridModal] = useState(false);

  const handleSectionAdd = (type: SectionType) => {
    if (type === 'grid') {
      setShowGridModal(true);
      setShowMenu(false);
    } else {
      console.log('Adding section:', type, 'at index:', index, 'parentId:', parentId); // Debug log
      onAddSection(type, index, parentId);
      setShowMenu(false);
    }
  };

  const handleGridConfirm = (columns: number, rows: number) => {
    onAddSection('grid', index, parentId, { columns, rows });
    setShowGridModal(false);
  };

  return (
    <>
      <div className={`relative flex justify-center ${position === 'above' ? 'pb-2' : 'py-2'}`}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
          className="flex items-center justify-center w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-colors group"
        >
          <svg
            className={`w-5 h-5 transition-transform ${showMenu ? 'rotate-45' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>

        {showMenu && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-10"
              onClick={() => setShowMenu(false)}
            />
            
            {/* Menu positioned based on button position */}
            <div className={`absolute ${position === 'above' ? 'bottom-12' : 'top-12'} z-20 bg-white rounded-lg shadow-xl border border-gray-200 p-2 min-w-48`}>
              <div className="text-xs font-medium text-gray-500 px-2 py-1 mb-1">
                Add Section {position === 'above' ? 'Above' : 'Below'}
              </div>
              {sectionTemplates.map((template) => (
                <button
                  key={template.type}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSectionAdd(template.type);
                  }}
                  className="w-full flex items-center gap-3 p-2 text-left hover:bg-gray-50 rounded-md transition-colors"
                >
                  <span className="text-lg">{template.icon}</span>
                  <div>
                    <div className="text-sm font-medium text-gray-900">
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
              ))}
            </div>
          </>
        )}
      </div>

      <GridConfigModal
        isOpen={showGridModal}
        onClose={() => setShowGridModal(false)}
        onConfirm={handleGridConfirm}
      />
    </>
  );
}