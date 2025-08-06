'use client';

import { ImageSection as ImageSectionType } from '@/types/builder';

interface ImageSectionProps {
  section: ImageSectionType;
  onUpdate: (sectionId: string, updates: Partial<ImageSectionType>) => void;
  isPreviewMode?: boolean;
}

export default function ImageSection({ section }: ImageSectionProps) {
  const { props } = section;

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
      <img
        src={props.src}
        alt={props.alt}
        style={{
          width: `${props.width}px`,
          height: `${props.height}px`,
          objectFit: props.objectFit,
          borderRadius: `${props.borderRadius}px`,
          maxWidth: '100%',
        }}
        className="block"
      />
    </div>
  );
}