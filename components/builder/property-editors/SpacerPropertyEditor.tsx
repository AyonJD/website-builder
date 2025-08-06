'use client';

import { SpacerSection } from '@/types/builder';

interface SpacerPropertyEditorProps {
  section: SpacerSection;
  onUpdate: (sectionId: string, updates: Partial<SpacerSection>) => void;
}

export default function SpacerPropertyEditor({ section, onUpdate }: SpacerPropertyEditorProps) {
  const { props } = section;

  const updateProps = (newProps: Partial<typeof props>) => {
    onUpdate(section.id, {
      props: { ...props, ...newProps }
    });
  };

  return (
    <div className="space-y-4">
      {/* Height */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Height: {props.height}px
        </label>
        <input
          type="range"
          min="10"
          max="200"
          value={props.height}
          onChange={(e) => updateProps({ height: parseInt(e.target.value) })}
          className="w-full"
        />
      </div>

      {/* Height Input */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Exact Height (px)
        </label>
        <input
          type="number"
          value={props.height}
          onChange={(e) => updateProps({ height: parseInt(e.target.value) || 10 })}
          min="10"
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Background Color */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Background Color
        </label>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={props.backgroundColor === 'transparent'}
              onChange={(e) => updateProps({ 
                backgroundColor: e.target.checked ? 'transparent' : '#ffffff' 
              })}
              className="rounded"
            />
            <label className="text-sm text-gray-600">Transparent</label>
          </div>
          
          {props.backgroundColor !== 'transparent' && (
            <input
              type="color"
              value={props.backgroundColor || '#ffffff'}
              onChange={(e) => updateProps({ backgroundColor: e.target.value })}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          )}
        </div>
      </div>

      {/* Preview */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Preview
        </label>
        <div
          className="w-full border border-gray-200 rounded"
          style={{
            height: `${Math.min(props.height, 100)}px`,
            backgroundColor: props.backgroundColor === 'transparent' ? 'transparent' : props.backgroundColor,
          }}
        >
          <div className="h-full w-full border-2 border-dashed border-gray-300 opacity-50 flex items-center justify-center">
            <span className="text-xs text-gray-400 font-medium">
              {props.height}px spacer
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}