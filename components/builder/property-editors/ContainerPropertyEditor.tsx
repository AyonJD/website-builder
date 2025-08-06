'use client';

import { ContainerSection } from '@/types/builder';

interface ContainerPropertyEditorProps {
  section: ContainerSection;
  onUpdate: (sectionId: string, updates: Partial<ContainerSection>) => void;
}

export default function ContainerPropertyEditor({ section, onUpdate }: ContainerPropertyEditorProps) {
  const { props } = section;

  const updateProps = (newProps: Partial<typeof props>) => {
    onUpdate(section.id, {
      props: { ...props, ...newProps }
    });
  };

  return (
    <div className="space-y-4">
      {/* Background Color */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Background Color
        </label>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={!props.backgroundColor}
              onChange={(e) => updateProps({ 
                backgroundColor: e.target.checked ? undefined : '#f9fafb' 
              })}
              className="rounded"
            />
            <label className="text-sm text-gray-600">Transparent</label>
          </div>
          
          {props.backgroundColor && (
            <input
              type="color"
              value={props.backgroundColor}
              onChange={(e) => updateProps({ backgroundColor: e.target.value })}
              className="w-full h-10 border border-gray-300 rounded-md"
            />
          )}
        </div>
      </div>

      {/* Layout Direction */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Layout Direction
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => updateProps({ direction: 'vertical' })}
            className={`p-2 text-xs border rounded flex items-center justify-center gap-1 ${
              props.direction === 'vertical'
                ? 'bg-blue-100 border-blue-300 text-blue-700'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span>↕</span> Vertical
          </button>
          <button
            onClick={() => updateProps({ direction: 'horizontal' })}
            className={`p-2 text-xs border rounded flex items-center justify-center gap-1 ${
              props.direction === 'horizontal'
                ? 'bg-blue-100 border-blue-300 text-blue-700'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span>↔</span> Horizontal
          </button>
        </div>
      </div>

      {/* Gap */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Gap: {props.gap}px
        </label>
        <input
          type="range"
          min="0"
          max="50"
          value={props.gap}
          onChange={(e) => updateProps({ gap: parseInt(e.target.value) })}
          className="w-full"
        />
      </div>

      {/* Justify Content */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Justify Content
        </label>
        <select
          value={props.justifyContent}
          onChange={(e) => updateProps({ justifyContent: e.target.value as any })}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="flex-start">Start</option>
          <option value="center">Center</option>
          <option value="flex-end">End</option>
          <option value="space-between">Space Between</option>
          <option value="space-around">Space Around</option>
        </select>
      </div>

      {/* Align Items */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Align Items
        </label>
        <select
          value={props.alignItems}
          onChange={(e) => updateProps({ alignItems: e.target.value as any })}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="flex-start">Start</option>
          <option value="center">Center</option>
          <option value="flex-end">End</option>
          <option value="stretch">Stretch</option>
        </select>
      </div>

      {/* Border Radius */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Border Radius: {props.borderRadius}px
        </label>
        <input
          type="range"
          min="0"
          max="50"
          value={props.borderRadius}
          onChange={(e) => updateProps({ borderRadius: parseInt(e.target.value) })}
          className="w-full"
        />
      </div>

      {/* Spacing */}
      <div className="space-y-3">
        <h4 className="text-xs font-medium text-gray-900">Spacing</h4>
        
        <div>
          <label className="block text-xs text-gray-600 mb-1">Padding: {props.padding}px</label>
          <input
            type="range"
            min="0"
            max="100"
            value={props.padding}
            onChange={(e) => updateProps({ padding: parseInt(e.target.value) })}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-xs text-gray-600 mb-1">Margin: {props.margin}px</label>
          <input
            type="range"
            min="0"
            max="50"
            value={props.margin}
            onChange={(e) => updateProps({ margin: parseInt(e.target.value) })}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-xs text-gray-600 mb-1">Min Height: {props.minHeight}px</label>
          <input
            type="range"
            min="50"
            max="500"
            value={props.minHeight}
            onChange={(e) => updateProps({ minHeight: parseInt(e.target.value) })}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}