'use client';

import { TextSection as TextSectionType } from '@/types/builder';

interface TextSectionProps {
  section: TextSectionType;
  onUpdate: (sectionId: string, updates: Partial<TextSectionType>) => void;
  isPreviewMode?: boolean;
}

export default function TextSection({ section, onUpdate, isPreviewMode = false }: TextSectionProps) {
  const { props } = section;

  const handleContentChange = (content: string) => {
    onUpdate(section.id, {
      props: { ...props, content }
    });
  };

  return (
    <div
      style={{
        marginTop: `${props.marginTop}px`,
        marginBottom: `${props.marginBottom}px`,
        paddingTop: `${props.paddingTop}px`,
        paddingBottom: `${props.paddingBottom}px`,
        paddingLeft: `${props.paddingLeft}px`,
        paddingRight: `${props.paddingRight}px`,
      }}
    >
      <div
        contentEditable={!isPreviewMode}
        suppressContentEditableWarning
        onBlur={!isPreviewMode ? (e) => handleContentChange(e.currentTarget.textContent || '') : undefined}
        onClick={(e) => e.stopPropagation()} // Prevent triggering section selection when editing text
        style={{
          fontSize: `${props.fontSize}px`,
          fontWeight: props.fontWeight,
          color: props.color,
          textAlign: props.textAlign,
          lineHeight: props.lineHeight,
          outline: 'none',
          minHeight: '1em',
        }}
        className={!isPreviewMode ? "focus:bg-blue-50 focus:bg-opacity-30 rounded px-1 py-1 transition-colors" : ""}
      >
        {props.content}
      </div>
    </div>
  );
}