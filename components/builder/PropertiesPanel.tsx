'use client';

import { Section } from '@/types/builder';
import TextPropertyEditor from './property-editors/TextPropertyEditor';
import GridPropertyEditor from './property-editors/GridPropertyEditor';
import ImagePropertyEditor from './property-editors/ImagePropertyEditor';
import SpacerPropertyEditor from './property-editors/SpacerPropertyEditor';
import ContainerPropertyEditor from './property-editors/ContainerPropertyEditor';

interface PropertiesPanelProps {
  selectedSection: Section | null;
  onUpdateSection: (sectionId: string, updates: Partial<Section>) => void;
}

export default function PropertiesPanel({ selectedSection, onUpdateSection }: PropertiesPanelProps) {
  if (!selectedSection) {
    return (
      <div className="p-4">
        <div className="text-center text-gray-500 mt-8">
          <div className="text-4xl mb-2">🎯</div>
          <p className="text-sm">Select an element to edit its properties</p>
        </div>
      </div>
    );
  }

  const renderPropertyEditor = () => {
    switch (selectedSection.type) {
      case 'text':
        return <TextPropertyEditor section={selectedSection as any} onUpdate={onUpdateSection} />;
      case 'grid':
        return <GridPropertyEditor section={selectedSection as any} onUpdate={onUpdateSection} />;
      case 'image':
        return <ImagePropertyEditor section={selectedSection as any} onUpdate={onUpdateSection} />;
      case 'spacer':
        return <SpacerPropertyEditor section={selectedSection as any} onUpdate={onUpdateSection} />;
      case 'container':
        return <ContainerPropertyEditor section={selectedSection as any} onUpdate={onUpdateSection} />;
      default:
        return <div className="text-sm text-gray-600">Unknown section type</div>;
    }
  };

  return (
    <div className="p-4">
      <h3 className="text-sm font-medium text-gray-900 mb-4">
        {selectedSection.type.charAt(0).toUpperCase() + selectedSection.type.slice(1)} Properties
      </h3>
      
      <div className="space-y-6">
        {/* Section-specific property editor */}
        {renderPropertyEditor()}
        
        {/* Custom CSS Input */}
        <div className="border-t border-gray-200 pt-4">
          <label className="block text-xs font-medium text-gray-700 mb-2">
            Custom CSS
          </label>
          <textarea
            value={selectedSection.customCSS || ''}
            onChange={(e) => onUpdateSection(selectedSection.id, { customCSS: e.target.value })}
            placeholder="Enter custom CSS..."
            className="w-full px-3 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
          />
        </div>
      </div>
    </div>
  );
}