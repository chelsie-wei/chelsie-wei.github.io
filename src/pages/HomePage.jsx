import Portrait from '../components/Portrait';
import ProjectThumbnail from '../components/ProjectThumbnail';
import SiteNotice from '../components/SiteNotice';
import NewsPhoto from '../components/NewsPhoto';

function ProjectCollage() {
  return (
    <div className="home-projects" aria-label="Selected projects">

      <a
        className="home-project home-project-tall"
        href="/projects/spell-bot"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source
            src="/images/ur3e.mp4"
            type="video/mp4"
          />
        </video>

        <span className="home-project-title">
          Spell-Bot
        </span>
      </a>

      <a
        className="home-project"
        href="/projects/my-room"
      >
        <ProjectThumbnail
          modelUrl="/models/keys.glb"
          spinObjectName="Circle"
        />
        <span className="home-project-title">
          3D Modeling
        </span>
      </a>

      <a
        className="home-project"
        href="/projects/sam-pull"
      >
        <img
          src="/images/SamPull.JPG"
          alt=""
        />
        <span className="home-project-title">
          The Sam-pull
        </span>
      </a>
    </div>
  );
}

export default function HomePage({
  noticeVisible,
  onDismissNotice,
}) {
  return (
    <div className="research-layout">
      <main className="main-column">
        <div className="home-showcase">
          <Portrait />
          <ProjectCollage />
        </div>
        <p></p>
        
        {noticeVisible && (
          <SiteNotice onDismiss={onDismissNotice} />
        )}
        <section
          className="section"
          aria-labelledby="about-heading"
        >
          <h1 id="about-heading">.about</h1>

          {<div className="intro-copy">
              <p>
                Hi! I am a second-year master's student at Tufts University
                Department of Computer Science. 
              </p>

              <p>I am affiliated with{' '}
                <a href="https://jayl.in/">
                  Tufts AI, Design, and Accessibility (TADA) Lab
                </a>
                {' '}and{' '}
                <a href="https://alexfoundation.org/">
                  Pepperberg Comparative Cognition Lab
                </a>.</p>

              <p>
                Previously, I completed my undergraduate studies in{' '}
                <a href="https://as.tufts.edu/international-literary-and-visual-studies/about">
                  Comparative Literature
                </a>
                {' '}and{' '}
                <a href="https://as.tufts.edu/psychology/academics/undergraduate-programs/babs-cognitive-and-brain-science">
                  Cognitive &amp; Brain Science
                </a>
                {' '}at Tufts, where I learned broadly about human thought and
                intentionality. While there, I worked with EEG and eyetracking at{' '}
                <a href="https://sites.tufts.edu/emotiononthebrain/personnel/heatherurry/">
                  Urry Lab.
                </a> I completed my undergraduate honors thesis in Comparative Literature.
              </p>

              <div className="research-keywords">
                <strong>
                  <span aria-hidden="true">research keywords </span>
                  <span className="sr-only">Research keywords</span>
                </strong>
                Human–computer interaction · Accessible AI ·
                Embodied cognition · Physical AI
                <div className="profile-links">
                <a href="./YY_Chelsie_Wei_CV_Dec26.pdf">Curriculum Vitae</a>
                {' · '}
                <a href="https://github.com/chelsie-wei">GitHub</a>
                {' · '}
                <a href="mailto:ywei05@tufts.edu">Email</a>
                
              </div>
              </div>
              </div>}
        </section>

        {<section className="section">
          <h2>.research</h2>

          <p>
            I am interested in how individuals of different capacities — humans
            and non-humans — experience the world. I am fortunate to be working directly
            with several advisors and mentors.
          </p>

        </section>}
      </main>

      {<aside className="news-column" aria-labelledby="news-heading">
         <h2 id="news-heading">.news</h2>
         <div className="news-item">
          <div className="news-date-row">
           <span className="news-date">Nov 2026</span>

           <NewsPhoto
            src="/images/codesigners.JPG"
            alt="The photo shows a selfie of five people who are part of team 7 at the Harvard Learning Differences Hackathon. Two are wearing a hat that says AI + Learning Differences Initative, and four are holding certificates of participation. These people are standing before a backdrop that says Harvard Graduate School of Education."
            caption="We had a blast at the hackathon (Missing: Chai), November 2026."
          />
           </div>
           <p>
             Participated in the "AI + Learning Differences" hackathon and met wonderful
             co-designers from <a href="https://www.perkins.org/">Perkins</a> and <a href="https://www.gse.harvard.edu/">HGSE</a>. :)
           </p>
         </div>

         <div className="news-item">
           <span className="news-date">July 2026</span>
           <p>
             My work with ClAIrVuE was awarded Audience Choice Award at{' '}
             <a href="https://now.tufts.edu/2026/07/26/tufts-startup-clairvue-wins-audience-choice-award-malsi-day">
               MALSI Day
             </a>. Congrats everyone!
           </p>
         </div>

         <div className="news-item">
           <span className="news-date">June 2026</span>
           <p>
             Joining ClAIrVuE, a lab spin-off from{' '}
             <a href="https://sites.tufts.edu/mallidi/">Mallidi group</a>,
             as summer research analyst
           </p>
         </div>

         <div className="news-item">
           <span className="news-date">January 2025</span>
           <p>I started my master's at Tufts in Computer Science 🐘</p>
         </div>
         <div className="news-item">
          <div className="news-date-row">
           <span className="news-date">March 2024</span>
           <NewsPhoto
            src="/images/nemla_photo.JPG"
            alt="The photo shows a person standing next to an academic research poster."
            caption="At NeMLA, March 2024."
          />
           </div>
           <p>
             I presented my undergraduate thesis at the{' '}
             <a href="https://www.nemla.org/index.html">Northeast MLA conference</a>
             {' '}in Boston and talked about my experience in this{' '}
             <a href="https://www.nemla.org/content/dam/www/nemla/newsletters/NeMLA_Newsletter_2025_Winter.pdf">
               newsletter
             </a>!
           </p>
         </div>
       </aside>}
    </div>
  );
}