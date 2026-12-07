# Chelsie Wei — React portfolio

A separate migration of the supplied Jekyll website to React + Vite, with React Three Fiber / Three.js viewers. This folder is a complete replacement project, not files to paste into the existing Jekyll project. Your published GitHub site has not been changed.

## Run on your Mac

Install Node.js 22.12+ (Node 22 LTS is suitable). Extract the ZIP, then in Terminal:

```bash
cd /path/to/chelsie-react
npm ci
npm run dev
```

Open the localhost address printed by Vite, usually http://localhost:5173. Stop with Control+C. Do not double-click index.html or use `bundle exec jekyll serve`; JSX needs Vite.

For a production preview:

```bash
npm run build
npm run preview
```

The install is intentionally not included; `npm ci` recreates it from package-lock.json. The ZIP also includes `dist/`, the tested production build, for hosting.

## Files you will edit

| File | Purpose |
| --- | --- |
| src/App.jsx | Shared header, navigation, name tooltip, footer, route selection |
| src/pages/HomePage.jsx | About, research introduction and all supplied news |
| src/pages/MusicPage.jsx | Music, performances, recordings and upcoming |
| src/pages/ProjectsPage.jsx | Project listing and detail-page presentation |
| src/data/projects.js | Project titles, descriptions, viewer type and model paths |
| src/components/HoverLabel.jsx | React version of following-mouse labels; touch, focus and Escape handling |
| src/components/Portrait.jsx | Portrait, accessible hotspot names and displayed labels |
| src/components/ModelViewer.jsx | Lazy-loaded GLB viewer, orbit and walk controls |
| src/data/roomConfig.js | Room bounds, spawn point, walking speed, eye height, furniture collisions |
| src/styles.css | Consolidated styling, fonts and responsive columns |
| public/headshot.jpg | Original supplied portrait |
| public/assets/fonts/ | Original fonts and accompanying supplied font notices |
| public/CV_forthcoming.pdf | Original supplied CV |
| reference/hidden-projects-and-publications.html | Archived placeholder content, not rendered |

The Jekyll template, Liquid and Ruby dependencies are replaced by JSX components and Vite. No separate portrait.js script or SCSS imports are needed. Add new fonts with @font-face in src/styles.css. The visual direction, 240px portrait, Comfortaa name, Clear Sans text, lighter News paragraphs, original content and red links are retained. Malformed paragraphs and hidden closing tags were repaired. Font weights were corrected for regular italic.

The supplied music image was missing; no broken image is rendered. Placeholder performances are shown as “More to come.” Hidden publication/project drafts are kept only under reference/. The new 3D entries are clearly labeled demos, not actual research projects.

## Add a Blender object

1. In Blender, select the objects to include and export **glTF 2.0 → glTF Binary (.glb)**. Include materials/textures. Bake procedural materials when necessary; Blender-only shaders do not transfer directly.
2. Place the file at `public/models/my-object.glb`.
3. Edit an entry in src/data/projects.js:

```js
{
  id: 'my-object',
  title: 'My object',
  type: 'object',
  modelUrl: './models/my-object.glb',
  summary: 'Describe the project.',
  note: 'Add any relevant context.'
}
```

4. Object models are centered and fitted automatically. They are not auto-rotated, to avoid unnecessary motion.

## Add a walkable room

1. Export a `.glb` from Blender. Use metres; glTF converts Blender Z-up to Y-up. Keep the scene origin intentional and apply object transforms.
2. Add the file and a projects.js entry with `type: 'room'`.
3. Configure `src/data/roomConfig.js` to match the scene. Unlike an object, a room is not auto-centered or scaled. The sample uses an 8 × 8 metre room, Y-up, spawn `[0, 1.65, 2.7]`.
4. Bounds constrain X/Z movement. Add rectangular obstacles for furniture. This starter supports a flat floor and horizontal collisions; it does not infer walls from an arbitrary mesh, simulate gravity, or support stairs/uneven floors. Adapt collision configuration for each room before publishing. The config is currently shared by all room entries.
5. Inspect mode supports orbit controls. Walk mode uses mouse-look with pointer lock, WASD/arrow keys, and Escape to release the pointer. Reset restores the camera. Preset views and on-screen movement buttons are provided. Touch visitors should use Inspect mode for look controls; full touch walking/look is not yet implemented.

Both viewers have a local `.glb` picker. Files stay in memory in the browser tab, are not uploaded, and disappear on navigation/reload. To publish a model, use public/models and modelUrl instead. Plain GLBs with embedded assets are the simplest starting point. Compressed models may require additional decoder configuration and network access.

## Deploy to GitHub Pages — only after reviewing locally

1. Keep a backup of your existing repository. Create a separate branch for this migration.
2. Replace the Jekyll application files with this project's files, retaining `.git/`, your domain `CNAME` if you have one, and any custom assets you need. Do not copy node_modules/ or dist/ into source control. Remove conflicting old Pages deployment workflows.
3. Commit the React project including package-lock.json and .github/workflows/deploy.yml.
4. In GitHub Settings → Pages, set the source to **GitHub Actions**.
5. The provided workflow deploys pushes to `main` (and manual workflow runs). Merge/push only when you want to replace the live site. This task did not push or deploy to your GitHub repository.

Navigation uses hash routes such as `/#/music` and `/#/projects/room-demo`, which work on static Pages hosting without rewrite rules. `public/other/index.html` redirects the old `/other/` music link. If you later require clean URLs and stronger per-page search indexing, consider a static prerendering step or a framework with static export. The landing HTML includes a description and font preload, but content is client-rendered.

## Validation and limits

- `npm ci` completed and production build succeeded.
- Homepage, News columns, Projects navigation and Music page were checked in a browser.
- Collision logic verified: spawn valid; four outer walls, table and plant reject movement; an open path allows movement.
- The cloud browser reported WebGL disabled, so actual GPU rendering, GLB import, pointer-lock walking and camera interaction could not be visually verified here. Test those on your Mac before publishing.
- Three.js is loaded on project detail pages, not with the landing page. Its separate viewer bundle is still substantial, as expected for a 3D renderer.

## Credits

Original page design: Ankit Sultana, https://github.com/ankitsultana/researcher. The supplied GPL-3.0 LICENSE is retained. Original site text, portrait and supplied assets are preserved. React, Vite, Three.js, React Three Fiber and Drei retain their respective upstream licenses.
