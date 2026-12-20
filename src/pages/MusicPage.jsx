import FilmGallery from '../components/FilmGallery';
const performances = [
  {
    date: '2026-12-13',
    title: 'Longy HP Group: Membra Jesu nostri, Mov 1-4',
    location: 'Pickman Hall, Longy School of Music',
  },
  {
    date: '2026-12-01',
    title: 'Tufts Early Music Ensemble: Nova angeletta',
    location: 'Granoff Music Center',
  },
  {
    date: '2026-12-02',
    title: 'ὕδραυλις: Advent Vespers',
    location: "St.Paul's Church, Harvard Square",
  },
  {
    date: '2026-12-01',
    title: 'Music 181R: Performance and Culture (Harvard)',
    location: 'Paine Hall',
    note: "Appeared briefly with Maria Ivanova for T. Hume's 'Tobacco' & 'Spirit of Gambo'",
  },
  {
    date: '2026-09-13',
    title: 're:harmonia: Echoes of Tomorrow',
    location: 'University Lutheran Church, Harvard Square',
  },
  {
    date: '2026-09-14',
    title: 'Mus 130: Mus, Rel, Magic Early Mod Eur (Tufts)',
    location: 'Granoff',
    note: "Appeared briefly with Maria Ivanova for J. Dowland's 'Come, Heavy Sleep'",
  },
];

function MusicSchedule() {
  const sortedPerformances = [...performances].sort(
    (a, b) => b.date.localeCompare(a.date)
  );

  return (
    <div className="music-schedule">
      <div
        className="music-schedule-scroll"
        role="region"
        aria-label="Music performances"
        tabIndex={0}
      >
        <ul className="music-schedule-list">
          {sortedPerformances.map((performance) => (
            <li
              className="music-schedule-item"
              key={`${performance.date}-${performance.title}`}
            >
              <div className="music-schedule-details">
                <div className="music-schedule-row">
                  <time dateTime={performance.date}>
                    {new Date(
                      `${performance.date}T12:00:00`
                    ).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </time>

                  <strong>{performance.title}</strong>
                  <span>{performance.location}</span>
                </div>

                {performance.note && (
                  <small className="music-schedule-note">
                    {performance.note}
                  </small>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function MusicPage() {
  return (
    <div className="other-page">

      <FilmGallery />

      <article className="project-article other-content">
        <h2>.movies</h2>

        <p>
          I like watching movies :). So far, I've logged 763 movies on{' '}
          <a href="https://en.wikipedia.org/wiki/Letterboxd">
            Letterboxd
          </a>.
        </p>

        <p>
          The science fiction movie Dune: Part Three (2026) was my most recent watch,
          and I gave it 4 stars.
        </p>

        <p>
          My four favorite films are Dazed and Confused by Richard
          Linklater, One False Move by Carl Franklin, The Fall by Tarsem,
          and Princess Mononoke by Hayao Miyazaki.
        </p>

        <h2>.reading</h2>

        <p>
          When I attended NeMLA in 2024, I discovered autotheory /
          autofiction, which is a genre of writing that weaves personal
          experience and narrative with theory, philsophy, and other
          forms of knowledge ackquired traditionally through institutional
          settings; it is a form of deconstructive writing rooted in
          intersectional feminism.
        </p>

        <p>
          My favorite autotheory so far is <em>The Argonauts</em> by
          Maggie Nelson. I'm currently making my way through{' '}
          <em>The Future of Nostalgia</em> by Svetlana Boym.
        </p>

        <h2>.music</h2>

        <p>Outside of research, I also study the Viola da Gamba with Jane Hershey. Some lessons are funded graciously through
        the <a href='https://www.vdgsa.org/grants-and-programs'>Private Lesson Subsidy</a> program from Viola da Gamba Society of America.
      </p>

      <p>During my free time, I play with a couple Boston-based <a href='https://en.wikipedia.org/wiki/Early_music'>early music</a> groups, including 
      <a href='https://www.instagram.com/p/Dc6TeLDxvk2/'> re:harmonia</a>, <a href='https://ydraulis.com/'>ὕδραυλις</a>, and 
      the Tufts Early Music Ensemble.</p>

        <details className="schedule-toggle">
          <summary>Expand for my recent and future appearances:</summary>
          <MusicSchedule />
        </details>
      </article>
    </div>
  );
}