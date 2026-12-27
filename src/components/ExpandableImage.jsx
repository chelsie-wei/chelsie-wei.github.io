import { useRef } from 'react';

export default function ExpandableImage({
  src,
  alt,
  caption,
  width = '100%',
  hoverShadow = false,
}) {
  const dialogRef = useRef(null);

  return (
    <>
      <figure
        className="expandable-image"
        style={{ width, maxWidth: '100%' }}
        >
        <button
            type="button"
            className={`expandable-image-button${hoverShadow ? ' has-hover-shadow' : ''}`}
            aria-label="Expand image"
            aria-haspopup="dialog"
            onClick={() => dialogRef.current.showModal()}
        >
            <img src={src} alt={alt} />
        </button>
        {caption && (
          <figcaption className="expandable-image-caption">
            {caption}
          </figcaption>
        )}
        </figure>

      <dialog
        ref={dialogRef}
        className="expanded-image-dialog"
        aria-label="Expanded image"
      >
        <button
          type="button"
          className="expanded-image-close"
          onClick={() => dialogRef.current.close()}
          autoFocus
        >
          Close ×
        </button>

        <img src={src} alt={alt} />

        {caption && (
          <p className="expanded-image-caption">
            {caption}
          </p>
        )}
      </dialog>
    </>
  );
}