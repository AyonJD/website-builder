'use client';

import { Section } from '@/types/builder';
import TextSection from './sections/TextSection';
import GridSection from './sections/GridSection';
import ImageSection from './sections/ImageSection';
import SpacerSection from './sections/SpacerSection';

interface PreviewModeProps {
  sections: Section[];
  onExitPreview: () => void;
}

export default function PreviewMode({ sections, onExitPreview }: PreviewModeProps) {
  const renderSection = (section: Section) => {
    const commonProps = {
      section,
      onUpdate: () => {}, // No updates in preview mode
      isPreviewMode: true,
    };

    switch (section.type) {
      case 'text':
        return <TextSection key={section.id} {...commonProps} />;
      case 'grid':
        return <GridSection key={section.id} {...commonProps} />;
      case 'image':
        return <ImageSection key={section.id} {...commonProps} />;
      case 'spacer':
        return <SpacerSection key={section.id} {...commonProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Preview Header */}
      <div className="sticky top-0 z-50 bg-gray-900 text-white px-6 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Preview Mode</span>
          </div>
          <span className="text-xs text-gray-400">
            This is how your website will look to visitors
          </span>
        </div>
        
        <button
          onClick={onExitPreview}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-medium transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
          Back to Editor
        </button>
      </div>

      {/* Preview Content */}
      <div className="max-w-4xl mx-auto">
        {sections.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📄</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Empty Page
            </h2>
            <p className="text-gray-600">
              Add some sections in the editor to see your content here
            </p>
          </div>
        ) : (
          <div className="py-8">
            {sections
              .sort((a, b) => a.order - b.order)
              .map((section) => (
                <div
                  key={section.id}
                  style={section.customCSS ? { cssText: section.customCSS } : undefined}
                >
                  {renderSection(section)}
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}