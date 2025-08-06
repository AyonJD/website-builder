'use client';

import { SpacerSection as SpacerSectionType } from '@/types/builder';

interface SpacerSectionProps {
  section: SpacerSectionType;
  onUpdate: (sectionId: string, updates: Partial<SpacerSectionType>) => void;
  isPreviewMode?: boolean;
}

export default function SpacerSection({ section, isPreviewMode = false }: SpacerSectionProps) {
  const { props } = section;

  return (
    <div
      style={{
        height: `${props.height}px`,
        backgroundColor: props.backgroundColor === 'transparent' ? 'transparent' : props.backgroundColor,
      }}
      className="w-full"
    >
      {/* Visual indicator for spacer in builder mode only */}
      {!isPreviewMode && (
        <div className="h-full w-full border-2 border-dashed border-gray-300 opacity-50 flex items-center justify-center">
          <span className="text-xs text-gray-400 font-medium">
            Spacer ({props.height}px)
          </span>
        </div>
      )}
    </div>
  );
}