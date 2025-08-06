'use client';

import { ReactNode } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { SectionType } from '@/types/builder';

interface DraggableElementProps {
  id: string;
  type: SectionType;
  children: ReactNode;
  isDragging?: boolean;
}

export default function DraggableElement({ id, type, children, isDragging }: DraggableElementProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
  } = useDraggable({
    id,
    data: {
      type: 'element',
      sectionType: type,
    },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="cursor-grab active:cursor-grabbing"
    >
      {children}
    </div>
  );
}