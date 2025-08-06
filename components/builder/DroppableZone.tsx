'use client';

import { ReactNode } from 'react';
import { useDroppable } from '@dnd-kit/core';

interface DroppableZoneProps {
  id: string;
  children: ReactNode;
  className?: string;
  isOver?: boolean;
  type?: 'container' | 'grid-item' | 'main';
}

export default function DroppableZone({ 
  id, 
  children, 
  className = '', 
  type = 'main' 
}: DroppableZoneProps) {
  const { isOver, setNodeRef } = useDroppable({
    id,
    data: {
      type,
      accepts: ['section'], // What types of items this zone accepts
    },
  });

  return (
    <div
      ref={setNodeRef}
      className={`${className} ${
        isOver 
          ? 'bg-blue-50 border-2 border-blue-300 border-dashed' 
          : ''
      } transition-colors`}
    >
      {children}
      
      {/* Visual drop indicator */}
      {isOver && (
        <div className="absolute inset-0 bg-blue-100 bg-opacity-50 rounded-lg flex items-center justify-center pointer-events-none z-10">
          <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            Drop here
          </div>
        </div>
      )}
    </div>
  );
}