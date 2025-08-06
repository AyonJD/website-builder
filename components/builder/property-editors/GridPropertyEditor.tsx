'use client';

import { GridSection } from '@/types/builder';
import { v4 as uuidv4 } from 'uuid';

interface GridPropertyEditorProps {
  section: GridSection;
  onUpdate: (sectionId: string, updates: Partial<GridSection>) => void;
}

export default function GridPropertyEditor({ section, onUpdate }: GridPropertyEditorProps) {
  const { props } = section;

  const updateProps = (newProps: Partial<typeof props>) => {
    onUpdate(section.id, {
      props: { ...props, ...newProps }
    });
  };

  const addGridItem = () => {
    const newItem = {
      id: uuidv4(),
      backgroundColor: '#f3f4f6',
      padding: 16,
      borderRadius: 8,
    };
    
    updateProps({
      items: [...props.items, newItem]
    });
  };

  const removeGridItem = (itemId: string) => {
    updateProps({
      items: props.items.filter(item => item.id !== itemId)
    });
  };

  const updateGridItem = (itemId: string, updates: any) => {
    updateProps({
      items: props.items.map(item =>
        item.id === itemId ? { ...item, ...updates } : item
      )
    });
  };

  return (
    <div className="space-y-4">
      {/* Columns */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Columns: {props.columns}
        </label>
        <input
          type="range"
          min="1"
          max="6"
          value={props.columns}
          onChange={(e) => updateProps({ columns: parseInt(e.target.value) })}
          className="w-full"
        />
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

      {/* Grid Items */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="block text-xs font-medium text-gray-700">
            Grid Items ({props.items.length})
          </label>
          <button
            onClick={addGridItem}
            className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Add Item
          </button>
        </div>
        
        <div className="space-y-3 max-h-40 overflow-y-auto">
          {props.items.map((item, index) => (
            <div key={item.id} className="border border-gray-200 rounded p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-600">Item {index + 1}</span>
                <button
                  onClick={() => removeGridItem(item.id)}
                  className="text-red-600 hover:text-red-700 text-xs"
                >
                  Remove
                </button>
              </div>
              
              <div className="text-xs text-gray-500 italic">
                Grid items can contain sections (drag elements here)
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Background</label>
                  <input
                    type="color"
                    value={item.backgroundColor || '#f3f4f6'}
                    onChange={(e) => updateGridItem(item.id, { backgroundColor: e.target.value })}
                    className="w-full h-6 border border-gray-300 rounded"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Padding</label>
                  <input
                    type="number"
                    value={item.padding}
                    onChange={(e) => updateGridItem(item.id, { padding: parseInt(e.target.value) })}
                    className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Border Radius</label>
                  <input
                    type="number"
                    value={item.borderRadius}
                    onChange={(e) => updateGridItem(item.id, { borderRadius: parseInt(e.target.value) })}
                    className="w-full px-2 py-1 text-xs border border-gray-300 rounded"
                    min="0"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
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