import ExpandableImage from '../components/ExpandableImage';
export default function SpellBotProject() {
  return (
    <article className="project-article">
      <ExpandableImage
        src="/images/puzzle_wall.JPG" 
        alt="A beige wall that hangs several items, including two completed jigsaw puzzles."
        caption="A wall in my apartment hangs two jigsaw puzzles my housemates and I completed."
        width="600px"
      />
      <h1>Spell-Bot (ex-Puzzle Player)</h1>

      <p>
        <span className="muted-text">
          Final solo class project done for Introduction to ROS, taught by Elaine Short. Spring 2026.
        </span>
      </p>

      <p>
        As a non-hardware person, I always had an inkling that I'd like to at least try doing something robot-related (I have no idea where that
        inkling came from!). So when I saw that <a href='https://aabl.cs.tufts.edu/'>Dr. Elaine Short</a> was offering a class on ROS that 
        appeared to require no serious prerequisites,
        I immediately signed up. My final project is an industrial robot arm Ur3e that picks up, using closed-loop 
        sensing, and spell out the letters T-U-F-T-S in their correct order. The idea derives from my original plan of coding a 
        robot that <em>can put together a puzzle</em>.
      </p>
      <ExpandableImage
        src="/images/setup.png" 
        alt="An image of my robot set up, including areas labeled Drop Location, Block Pick Location, Camera, and Robot Arm."
        caption="The set up of my robot arm work station."
        width="400px"
      />
    </article>
  );
}