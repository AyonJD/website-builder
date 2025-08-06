'use client';

import { useState } from 'react';
import { Section } from '@/types/builder';
import AddSectionPanel from './AddSectionPanel';
import PropertiesPanel from './PropertiesPanel';

interface SidebarProps {
  selectedSection: Section | null;
  onAddSection: (type: any, index?: number, parentId?: string, gridConfig?: { columns: number; rows: number }) => void;
  onUpdateSection: (sectionId: string, updates: Partial<Section>) => void;
  draggingElementType?: string | null;
}

export default function Sidebar({ selectedSection, onAddSection, onUpdateSection, draggingElementType }: SidebarProps) {
  const [activeTab, setActiveTab] = useState<'add' | 'properties'>('add');

  return (
    <div className="h-full flex flex-col">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('add')}
          className={`flex-1 py-3 px-4 text-sm font-medium ${
            activeTab === 'add'
              ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Add Elements
        </button>
        <button
          onClick={() => setActiveTab('properties')}
          className={`flex-1 py-3 px-4 text-sm font-medium ${
            activeTab === 'properties'
              ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Properties
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'add' && (
          <AddSectionPanel 
            onAddSection={onAddSection} 
            draggingElementType={draggingElementType}
          />
        )}
        {activeTab === 'properties' && (
          <PropertiesPanel 
            selectedSection={selectedSection}
            onUpdateSection={onUpdateSection}
          />
        )}
      </div>
    </div>
  );
}