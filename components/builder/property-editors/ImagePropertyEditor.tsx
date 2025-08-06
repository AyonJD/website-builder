'use client';

import { ImageSection } from '@/types/builder';

interface ImagePropertyEditorProps {
  section: ImageSection;
  onUpdate: (sectionId: string, updates: Partial<ImageSection>) => void;
}

export default function ImagePropertyEditor({ section, onUpdate }: ImagePropertyEditorProps) {
  const { props } = section;

  const updateProps = (newProps: Partial<typeof props>) => {
    onUpdate(section.id, {
      props: { ...props, ...newProps }
    });
  };

  return (
    <div className="space-y-4">
      {/* Image Source */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Image URL
        </label>
        <input
          type="url"
          value={props.src}
          onChange={(e) => updateProps({ src: e.target.value })}
          placeholder="https://example.com/image.jpg"
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Alt Text */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Alt Text
        </label>
        <input
          type="text"
          value={props.alt}
          onChange={(e) => updateProps({ alt: e.target.value })}
          placeholder="Describe the image"
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Dimensions */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            Width (px)
          </label>
          <input
            type="number"
            value={props.width}
            onChange={(e) => updateProps({ width: parseInt(e.target.value) || 0 })}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            Height (px)
          </label>
          <input
            type="number"
            value={props.height}
            onChange={(e) => updateProps({ height: parseInt(e.target.value) || 0 })}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Object Fit */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Object Fit
        </label>
        <select
          value={props.objectFit}
          onChange={(e) => updateProps({ objectFit: e.target.value as any })}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="cover">Cover</option>
          <option value="contain">Contain</option>
          <option value="fill">Fill</option>
          <option value="none">None</option>
          <option value="scale-down">Scale Down</option>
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