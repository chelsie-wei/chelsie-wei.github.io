import HoverLabel from './HoverLabel';

const hotspots = [
  {
    key: 'chelsie',
    name: 'Chelsie',
    label: 'Chelsie'
  },
  {
    key: 'athena',
    name: 'Athena, the bird on the left',
    label: '🦜'
  },
  {
    key: 'griffin',
    name: 'Griffin, the bird on the right',
    label: '🦜'
  },
  {
    key: 'bandaid',
    name: "Band-aid on Chelsie's hand — proof that she hangs out with birds",
    label: 'band-aid: proof of birds'
  }
];

export default function Portrait() {
  return (
    <figure className="profile-figure">
      <div className="interactive-portrait">
        <img
          className="profile-picture"
          src="./headshot.jpg"
          width="1368"
          height="1824"
          alt="Chelsie with two African grey parrots: Athena on her shoulder on the left and Griffin on her hand on the right."
        />

        {hotspots.map(h => (
          <HoverLabel
            key={h.key}
            className={`portrait-hotspot hotspot-${h.key}`}
            label={h.label}
            aria-label={h.name}
          />
        ))}
      </div>

      <figcaption>
        Last updated 12/2026
      </figcaption>
    </figure>
  );
}