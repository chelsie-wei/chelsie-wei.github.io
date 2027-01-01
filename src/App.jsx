import { useEffect, useRef, useState } from 'react';

import HoverLabel from './components/HoverLabel';
import HomePage from './pages/HomePage';
import MusicPage from './pages/MusicPage';
import ProjectsPage from './pages/ProjectsPage';

function getRoute() {
  const url = new URL(window.location.href);
  const redirectedPath = url.searchParams.get('redirect');

  // Restore a page redirected by GitHub Pages' 404 fallback.
  if (
    redirectedPath?.startsWith('/') &&
    !redirectedPath.startsWith('//')
  ) {
    window.history.replaceState(null, '', redirectedPath);
  }

  // Support previously shared links that contain #/.
  if (window.location.hash.startsWith('#/')) {
    window.history.replaceState(
      null,
      '',
      window.location.hash.slice(1)
    );
  }

  return window.location.pathname.replace(/^\/+|\/+$/g, '');
}

export default function App() {
  const [route, setRoute] = useState(getRoute);
  const main = useRef(null);
  const first = useRef(true);
  const [noticeVisible, setNoticeVisible] = useState(true);

  useEffect(() => {
    const update = () => setRoute(getRoute());

    window.addEventListener('popstate', update);
    window.addEventListener('hashchange', update);

    return () => {
      window.removeEventListener('popstate', update);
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

  function handleNavigation(event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const link = event.target.closest('a');

    if (
      !link ||
      link.hasAttribute('download') ||
      (link.target && link.target !== '_self')
    ) {
      return;
    }

    const href = link.getAttribute('href');

    // Leave in-page anchors and old hash links to their own handlers.
    if (!href || href.startsWith('#')) {
      return;
    }

    const url = new URL(link.href);

    if (url.origin !== window.location.origin) {
      return;
    }

    const isPage =
      url.pathname === '/' ||
      /^\/other\/?$/.test(url.pathname) ||
      /^\/projects(?:\/|$)/.test(url.pathname);

    if (!isPage) {
      return;
    }

    event.preventDefault();

    const destination = url.pathname + url.search + url.hash;
    const current =
      window.location.pathname +
      window.location.search +
      window.location.hash;

    if (destination !== current) {
      window.history.pushState(null, '', destination);
    }

    setRoute(getRoute());
  }

  const project =
    route === 'projects' || route.startsWith('projects/');

  return (
    <div className="wrapper" onClick={handleNavigation}>
      <a
        className="skip-link"
        href="#page-content"
        onClick={(event) => {
          event.preventDefault();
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
          href="/"
          label="Chinese name: Wèi Yíng Yíng 魏盈盈"
        >
          Chelsie Wei
        </HoverLabel>

        <nav aria-label="Main navigation">
          <ul className="navbar-ul">
            <li>
              <a
                href="/"
                aria-current={!route ? 'page' : undefined}
              >
                About
              </a>
            </li>

            <li>
              <a
                href="/other"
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
          <HomePage
            noticeVisible={noticeVisible}
            onDismissNotice={() => setNoticeVisible(false)}
          />
        ) : route === 'other' ? (
          <MusicPage />
        ) : project ? (
          <ProjectsPage route={route} />
        ) : (
          <section>
            <h1>Page not found</h1>
            <a href="/">Return to About</a>
          </section>
        )}
      </div>
    </div>
  );
}