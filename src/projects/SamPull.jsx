import ExpandableImage from '../components/ExpandableImage';

export default function SamPull() {
  return (
    <article className="project-article">
      <p>
        <span className="muted-text">
          Project done for Tufts Music 141 Electronic Musical Instrument Design with Morgan Schmidt, Rylie Kim, & Charlie Krebs. Details incoming.
        </span>
      </p>

      <ExpandableImage
        src="/images/emid_door.JPG" 
        alt="Describe what the image shows"
        width="400px"
      />
    </article>
  );
}