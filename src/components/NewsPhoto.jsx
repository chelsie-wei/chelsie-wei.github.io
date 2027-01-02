import { useRef } from 'react';

export default function NewsPhoto({ src, alt, caption }) {
  const dialogRef = useRef(null);

  return (
    <>
      <button
        type="button"
        className="news-photo-button"
        aria-label={`Open photo: ${alt}`}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current.showModal()}
      >
        <img src="/images/Nuvola_apps_digikam.png" alt="" />
      </button>

      <dialog
        ref={dialogRef}
        className="expanded-image-dialog"
        aria-label="News photograph"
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