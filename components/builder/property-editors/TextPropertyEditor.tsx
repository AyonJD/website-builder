'use client';

import { TextSection } from '@/types/builder';

interface TextPropertyEditorProps {
  section: TextSection;
  onUpdate: (sectionId: string, updates: Partial<TextSection>) => void;
}

export default function TextPropertyEditor({ section, onUpdate }: TextPropertyEditorProps) {
  const { props } = section;

  const updateProps = (newProps: Partial<typeof props>) => {
    onUpdate(section.id, {
      props: { ...props, ...newProps }
    });
  };

  return (
    <div className="space-y-4">
      {/* Content */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Content
        </label>
        <textarea
          value={props.content}
          onChange={(e) => updateProps({ content: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
        />
      </div>

      {/* Font Size */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Font Size: {props.fontSize}px
        </label>
        <input
          type="range"
          min="12"
          max="72"
          value={props.fontSize}
          onChange={(e) => updateProps({ fontSize: parseInt(e.target.value) })}
          className="w-full"
        />
      </div>

      {/* Font Weight */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Font Weight
        </label>
        <select
          value={props.fontWeight}
          onChange={(e) => updateProps({ fontWeight: e.target.value as any })}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="light">Light</option>
          <option value="normal">Normal</option>
          <option value="medium">Medium</option>
          <option value="semibold">Semibold</option>
          <option value="bold">Bold</option>
        </select>
      </div>

      {/* Color */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Color
        </label>
        <input
          type="color"
          value={props.color}
          onChange={(e) => updateProps({ color: e.target.value })}
          className="w-full h-10 border border-gray-300 rounded-md"
        />
      </div>

      {/* Text Align */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Text Alignment
        </label>
        <div className="grid grid-cols-4 gap-1">
          {['left', 'center', 'right', 'justify'].map((align) => (
            <button
              key={align}
              onClick={() => updateProps({ textAlign: align as any })}
              className={`p-2 text-xs border rounded ${
                props.textAlign === align
                  ? 'bg-blue-100 border-blue-300 text-blue-700'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {align.charAt(0).toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Line Height */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Line Height: {props.lineHeight}
        </label>
        <input
          type="range"
          min="1"
          max="3"
          step="0.1"
          value={props.lineHeight}
          onChange={(e) => updateProps({ lineHeight: parseFloat(e.target.value) })}
          className="w-full"
        />
      </div>

      {/* Spacing */}
      <div className="space-y-3">
        <h4 className="text-xs font-medium text-gray-900">Spacing</h4>
        
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Margin Top</label>
            <input
              type="number"
              value={props.marginTop}
              onChange={(e) => updateProps({ marginTop: parseInt(e.target.value) || 0 })}
              className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Margin Bottom</label>
            <input
              type="number"
              value={props.marginBottom}
              onChange={(e) => updateProps({ marginBottom: parseInt(e.target.value) || 0 })}
              className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Padding Left</label>
            <input
              type="number"
              value={props.paddingLeft}
              onChange={(e) => updateProps({ paddingLeft: parseInt(e.target.value) || 0 })}
              className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Padding Right</label>
            <input
              type="number"
              value={props.paddingRight}
              onChange={(e) => updateProps({ paddingRight: parseInt(e.target.value) || 0 })}
              className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Padding Top</label>
            <input
              type="number"
              value={props.paddingTop}
              onChange={(e) => updateProps({ paddingTop: parseInt(e.target.value) || 0 })}
              className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Padding Bottom</label>
            <input
              type="number"
              value={props.paddingBottom}
              onChange={(e) => updateProps({ paddingBottom: parseInt(e.target.value) || 0 })}
              className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
}