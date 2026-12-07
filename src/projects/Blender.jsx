import { lazy, Suspense } from 'react';
import { useState } from 'react';
// import ProjectThumbnail from '../components/ProjectThumbnail';
import FloatingDonut from '../components/FloatingDonut';

const ModelViewer = lazy(() => import('../components/ModelViewer'));
const galleryItems = [
  { image: './images/donut1.JPG', caption: 'Rosetta Bakery, NYC' },
  { image: './images/donut2.JPG', caption: 'Dunkin, Somerville, MA' },
  { image: './images/donut3.JPG', caption: 'Borough Market, London' },
  { image: './images/donut4.JPG', caption: 'Gong cha, Somerville, MA' },
  { image: './images/donut5.jpg', caption: 'Donut Tree, Diamond Bar, CA' },
  { modelUrl: './models/donut.glb', caption: 'Blender donut (2022), My Computer' },
];

function ProjectGallery() {
  const [donutActive, setDonutActive] = useState(false);

  return (
    <div className="donut-grid">
      {galleryItems.map(({ image, modelUrl, caption }) => (
        <figure
          className="donut-tile"
          key={image ?? modelUrl}
          tabIndex={0}
          onMouseEnter={modelUrl ? () => setDonutActive(true) : undefined}
          onMouseLeave={modelUrl ? () => setDonutActive(false) : undefined}
          onFocus={modelUrl ? () => setDonutActive(true) : undefined}
          onBlur={modelUrl ? () => setDonutActive(false) : undefined}
        >
          <div className="donut-tile-media">
            {modelUrl ? (
              <FloatingDonut modelUrl={modelUrl} hovered={donutActive} />
            ) : (
              <img src={image} alt="Donuts" />
            )}
          </div>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function MyRoomProject() {
  return (
    <article className="project-article">
        <p>
            <span className="muted-text"> inspired by <a href="https://www.sophielwang.com/blog/donut">Sophia Wang's blog on an infamous donut</a></span>
        </p>
      <h1>Starting from the donut</h1>
      <p>
        During the spring of my sophomore year of college, I started learning Blender 
        from the wonderful tutorials of Andrew Price (<a href='https://www.youtube.com/watch?v=nIoXOplUvAw&t=1s'>Blender Guru</a>).
        Like many, the first object I created was <a href='https://www.reddit.com/r/BlenderDoughnuts/'>a donut</a>, and that took several days. Eventually I started experimenting with 3D
        objects for all sorts of things - school projects, random art attempts, logos, and even helping me sell my furniture :). 
      </p>

      <ProjectGallery />
      <p> This article walks through my progress with Blender over several self-paced projects; what I think Blender is useful for, what I learned along the way, and 
        what I would focus on if I were to start over. </p>

      <h2>Why Blender</h2>
      <ul className='article-list'>
        <li>tl;dr: Blender is a great 3D tool for anyone who's curious about digital 3D! But it takes some practice for what you learn to stick. Which, by the way, is a great place to start experimenting!
        </li>
      </ul>

      <p> I chose Blender because it's free and has pretty much everything you need, which might also be why many professional 3D modelers prefer
        other software - it looks good & well-rendered on your computer, but "it doesn't scale" (oh no!). Many Blender projects, including those featured in tutorials,
        exist only within the application. All sorts of issues you didn't deal with while modeling start to crop up once you try to export the object. I dealt with many of these issues when typing up this page.
      </p>

      <p>Blender also uses a complete different set of keyboard shortcuts than other softwares. To learn this software, I spent a lot of
        time recreating the same object over and over again. </p>

      <figure className="interactive-figure">
        <Suspense fallback={<p>Loading environment…</p>}>
          <ModelViewer
            type="room"
            modelUrl="./models/cbs_final.glb"
          />
        </Suspense>

        <figcaption>
          PSY 009 Introduction to Cognitive & Brain Science final project, "Man Living With Visual Agnosia" (2022)
        </figcaption>
      </figure>

      <p>
        This is not to take away the excellent and free Blender tutorials that exist on YouTube. Many wanting to learn the Blender software start their journey with modeling a donut. The donut is 
        part of a larger community of <em>Blender tutorials</em> on YouTube. Video tutorials online usually take the following forms:
      </p>

      <ul className="article-list">
        <li>A <em>Step-by-step</em> tutorial where a person talks you through each step of the process, including the keyboard shortcuts. This type of tutorial is usually meant to introduce learners to Blender's features.
        It's helpful when you're learning how to model in Blender because the software has its own shortcuts and features like <a href='https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/index.html'>Geometry Nodes</a>.</li>
        <li>A <em>How-I-made</em> tutorial where viewers can follow the creation process themselves without narration.
        Usually, videos are accompanied by keystroke visualizers. Since the 4.2 update in 2024, Blender has an official extension, 
        <a href='https://extensions.blender.org/add-ons/screencast-keys/'> Screencast Keys</a>, allowing users to show their keyboard and mouse inputs on screen. This really goes to show 
        the impact that video tutorials brought to this open-source community.</li>
        </ul>

     <p>After graduating myself from that fried dough, I followed a couple more <em>step-by-step</em> videos that
     allow one to practice <em>modeling</em> - brevel, boolean modifiers, subdivisions. </p>

     <figure className="image-pair">
      <div className="image-pair-grid">
        <img src="./images/cute_house.png" alt="3D render of a colorful, cartoon bedroom corner with pink walls, a blue bed, and a yellow shelf." />
        <img src="./images/living_room2.0.png" alt="3D render of a blue-lit living room corner with a dark sofa facing a wall-mounted TV, in a more realistic style." />
      </div>
      <figcaption>Isometric rooms, following tutorials of Roman (Polygon Runway) on YouTube </figcaption>
    </figure>

      <h2>To be continued</h2>
    </article>
  );
}