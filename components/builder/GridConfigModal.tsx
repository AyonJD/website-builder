'use client';

import { useState } from 'react';

interface GridConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (columns: number, rows: number) => void;
}

export default function GridConfigModal({ isOpen, onClose, onConfirm }: GridConfigModalProps) {
  const [columns, setColumns] = useState(2);
  const [rows, setRows] = useState(2);

  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm(columns, rows);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-96">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Configure Grid</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Columns: {columns}
            </label>
            <input
              type="range"
              min="1"
              max="6"
              value={columns}
              onChange={(e) => setColumns(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1</span>
              <span>6</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rows: {rows}
            </label>
            <input
              type="range"
              min="1"
              max="6"
              value={rows}
              onChange={(e) => setRows(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1</span>
              <span>6</span>
            </div>
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Preview:</p>
            <div 
              className="grid gap-2"
              style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
            >
              {Array.from({ length: columns * rows }).map((_, index) => (
                <div 
                  key={index} 
                  className="bg-white border border-gray-200 rounded p-2 text-xs text-center text-gray-500 min-h-[40px] flex items-center justify-center"
                >
                  Cell {index + 1}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            Create Grid
          </button>
        </div>
      </div>
    </div>
  );
}