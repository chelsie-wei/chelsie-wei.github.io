import { useEffect, useRef, useState } from 'react';

import HoverLabel from './components/HoverLabel';
import HomePage from './pages/HomePage';
import MusicPage from './pages/MusicPage';
import ProjectsPage from './pages/ProjectsPage';

function getRoute() {
  return (
    window.location.hash.replace(/^#\/?/, '') ||
    (/^\/other\/?$/.test(window.location.pathname) ? 'other' : '')
  );
}

export default function App() {
  const [route, setRoute] = useState(getRoute);
  const main = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    const update = () => setRoute(getRoute());

    window.addEventListener('hashchange', update);

    return () => {
      window.removeEventListener('hashchange', update);
    };
  }, []);

  useEffect(() => {
    document.title =
      route === 'other'
        ? 'Other · Chelsie Wei'
        : route.startsWith('projects')
          ? 'Projects · Chelsie Wei'
          : 'Chelsie Wei';

    if (first.current) {
      first.current = false;
      return;
    }

    main.current?.focus();
    window.scrollTo(0, 0);
  }, [route]);

  const project = route.startsWith('projects');

  return (
    <div className="wrapper">
      <a
        className="skip-link"
        href="#page-content"
        onClick={(e) => {
          e.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>

      <header className="navbar container">
        <HoverLabel
          as="a"
          id="author-name"
          className="name-link"
          href="#/"
          label="Chinese name: Wèi Yíng Yíng 魏盈盈"
        >
          Chelsie Wei
        </HoverLabel>

        <nav aria-label="Main navigation">
          <ul className="navbar-ul">
            <li>
              <a
                href="#/"
                aria-current={!route ? 'page' : undefined}
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#/other"
                aria-current={route === 'other' ? 'page' : undefined}
              >
                Other
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <hr />

      <div
        id="page-content"
        className="container content"
        ref={main}
        tabIndex="-1"
      >
        {!route ? (
          <HomePage />
        ) : route === 'other' ? (
          <MusicPage />
        ) : project ? (
          <ProjectsPage route={route} />
        ) : (
          <section>
            <h1>Page not found</h1>
            <a href="#/">Return to About</a>
          </section>
        )}
      </div>
    </div>
  );
}