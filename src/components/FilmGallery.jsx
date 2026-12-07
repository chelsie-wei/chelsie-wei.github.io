import { useEffect, useRef, useState } from 'react';

const photos = [
  {
    src: '/images/yyw_film1.JPEG',
    caption: 'Deer Island, near Boston. Shot on Kodak Portra 400 with Contax NX. April, 2024.',
    alt: 'A fishing pier juts into Boston Harbor at Deer Island. A person in an orange jacket holds a fishing rod at the far end, with rippling water and a pale, cloud-streaked sky beyond.',
    position: 'film-photo-one',
  },
  {
    src: '/images/yyw_film2.JPEG',
    caption: 'Brooklyn Heights, New York. Shot on Portra 800 with Contax NX. November, 2023.',
    alt: 'From above, a jogger passes Blankstreet Coffee on a sidewalk scattered with yellow leaves, with parked cars along the curb and tree branches shading the storefront.',
    position: 'film-photo-two',
  },
  {
    src: '/images/yyw_film3.JPEG',
    caption: 'On the beach in Provincetown, Cape Cod. Shot on Ektar 100 with Contax NX. May 2024.',
    alt: 'Two people, one in a bright red jacket, stand on a wide sandy beach facing blue water, with a sailboat and stone breakwater in the distance.',
    position: 'film-photo-three',
  },
  {
    src: '/images/yyw_film4.JPEG',
    caption: 'On the beach in Provincetown, Cape Cod. Shot on Ektar 100 with Contax NX. May 2024.',
    alt: 'A person in a mauve jacket crouches with their back to the camera on a sunlit, pebbly beach, facing clear blue water rippling at the shore.',
    position: 'film-photo-four',
  },
  {
    src: '/images/yyw_film5.JPEG',
    caption: 'Newport Cliff Walk in Newport, Rhode Island. Shot on Ektar 100 with Contax NX. May 2024.',
    alt: 'Dark blue waves break into white foam against jagged coastal rocks streaked with bright green algae.',
    position: 'film-photo-five',
    },
    {
    src: '/images/yyw_film6.jpg',
    caption: '17th-Century English Village in Plimoth Patuxet Museums, Plymouth, Massachusetts. Shot on Ektar 100 with Contax NX. May, 2024.',
    alt: 'Two people walk downhill along a sandy lane lined with rough wooden fences and thatched cottages, with blue water visible beyond the trees.',
    position: 'film-photo-six',
    },
    {
    src: '/images/yyw_film7.JPEG',
    caption: 'Deer Island, near Boston. Shot on Kodak Portra 400 with a Contax NX. April, 2024.',
    alt: 'A person crouches on a pebbly shore near Deer Island beside a still pool reflecting blue sky and clouds. Sunlit boulders and grass dotted with yellow flowers fill the foreground.',
    position: 'film-photo-seven',
    },
];

export default function FilmGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (selectedPhoto && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selectedPhoto]);

  function closePhoto() {
    dialogRef.current.close();
  }

  return (
    <>
      <div className="film-background">
        {photos.map((photo) => (
          <figure
            className={`film-photo ${photo.position}`}
            key={photo.src}
            >
            <button
                className="film-photo-button"
                type="button"
                aria-label={`Open photo: ${photo.caption}`}
                onClick={() => setSelectedPhoto(photo)}
            >
                <img src={photo.src} alt={photo.alt} />
            </button>
            </figure>
        ))}
      </div>

      <dialog
        className="film-dialog"
        ref={dialogRef}
        aria-label="Enlarged photograph"
        onClose={() => setSelectedPhoto(null)}
      >
        {selectedPhoto && (
          <>
            <button
              className="film-dialog-close"
              type="button"
              onClick={closePhoto}
              autoFocus
            >
              Close ×
            </button>

            <figure>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
              />

              <figcaption>
                {selectedPhoto.caption}
              </figcaption>
            </figure>
          </>
        )}
      </dialog>
    </>
  );
}