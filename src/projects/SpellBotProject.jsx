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

      <p></p>

      <p>
        A solo project working with UR3e robot arm with a closed-loop sensing system. I learned so much from this experience. 
        But before I say anything about that, here is the <a href='https://github.com/chelsie-wei/color-block-manipulator'>github repo</a> for more code and explanations.
      </p>
    </article>
  );
}