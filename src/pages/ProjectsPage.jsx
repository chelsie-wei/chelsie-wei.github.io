import { Component, lazy, Suspense } from 'react';
import { projects } from '../data/projects';
import MyRoomProject from '../projects/Blender';
import ProjectThumbnail from '../components/ProjectThumbnail';
import SpellBotProject from '../projects/SpellBotProject';
import SamPull from '../projects/SamPull';

const ModelViewer = lazy(() => import('../components/ModelViewer'));

// Show a fallback if the 3D viewer encounters an error.
class ViewerBoundary extends Component {
  state = {
    failed: false,
  };

  static getDerivedStateFromError() {
    return {
      failed: true,
    };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="viewer-message" role="alert">
          <p>
            The 3D scene could not load! It may require WebGL,
            or the selected model may be invalid.
          </p>

          <button onClick={() => this.setState({ failed: false })}>
            Try again :(
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function ProjectsPage({ route }) {
  const id = route.split('/')[1];
  const project = projects.find((p) => p.id === id);

  if (id === 'spell-bot') {
  return (
    <>
      <a href="/" className="back-link">
        ← Back to home
      </a>

      <ViewerBoundary key={id}>
        <SpellBotProject />
      </ViewerBoundary>
    </>
  );
}

  if (id === 'sam-pull') {
  return (
    <>
      <a href="/" className="back-link">
        ← Back to home
      </a>

      <ViewerBoundary key={id}>
        <SamPull />
      </ViewerBoundary>
    </>
  );
}

  if (id === 'my-room') {
  return (
    <>
      <a href="/" className="back-link">
        ← Back to home
      </a>

      <ViewerBoundary key={id}>
        <MyRoomProject />
      </ViewerBoundary>
    </>
  );

  // Unknown project URL.
  if (id && !project) {
    return (
      <section>
        <h1>Project not found</h1>
        <a href="/projects">All doodles</a>
      </section>
    );
  }
  
}
  // Individual project page.
  if (project) {
    return (
      <section className="project-detail">
        <a href="/" className="back-link">
          ← Back to home
        </a>

        <p className="eyebrow">Interactive walkthrough</p>

        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        <p className="demo-note">{project.note}</p>

        {(
            project.views ?? [
                {
                id: 'main',
                type: project.type,
                modelUrl: project.modelUrl,
                },
            ]
            ).map((view) => (
            <section className="section" key={view.id}>
                {view.title && <h2>{view.title}</h2>}
                {view.description && <p>{view.description}</p>}

                <ViewerBoundary key={`${project.id}-${view.id}`}>
                <Suspense
                    fallback={
                    <div className="viewer-message" role="status">
                        Loading 3D viewer…
                    </div>
                    }
                >
                    <ModelViewer
                    type={view.type}
                    modelUrl={view.modelUrl}
                    />
                </Suspense>
                </ViewerBoundary>
            </section>
        ))}

        <section className="section">
          <h2>About this demo</h2>

          <p>
            {project.type === 'room'
              ? 'Use the doorway view to inspect the room, or enter walk mode to explore inside. The sample room includes invisible collision boundaries for the walls and central furniture.'
              : 'Drag to rotate, scroll or pinch to zoom, and right-drag to pan. Reset view returns the camera to its starting position.'}
          </p>

          <p>
            You can preview your own .glb file locally using the file
            picker above. It stays in this browser tab; it is not
            uploaded or saved.
          </p>
        </section>
      </section>
    );
  }

  // Main Projects listing.
  return (
    <section>
      <h1>Doodles</h1>

      <p>
        Interactive experiments, small projects, and 3D explorations.
      </p>

      <p className="demo-note">
        Slowly importing my fun projects into this page :) 
      </p>

      <div className="project-grid">
        {projects.map((p) => (
          <a
            key={p.id}
            href={`/projects/${p.id}`}
            className="project-card"
          >
            {p.thumbnailModelUrl ? (
                <ProjectThumbnail modelUrl={p.thumbnailModelUrl} />
                ) : (
                <div className={`project-thumbnail ${p.type}`} aria-hidden="true">
                    {p.type === 'object' ? (
                    <div className="object-outline" />
                    ) : (
                    <div className="room-outline">
                        <span />
                    </div>
                    )}
                </div>
                )}

            <div className="project-card-copy">
              <span className="eyebrow">
                3D · {p.type === 'room' ? 'Walkthrough' : 'Orbit controls'}
              </span>

              <h2>
                {p.title} <span aria-hidden="true">↗</span>
              </h2>

              <p>{p.summary}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}