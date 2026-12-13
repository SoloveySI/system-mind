import { Link } from "react-router-dom";
import type { Block } from "../types/catalog";
import { plural } from "../utils/plural";
import catHmm from "../assets/cat-hmm.png";
import catSkeptic from "../assets/cat-skeptic.png";
import catWhy from "../assets/cat-why.png";
import catAha from "../assets/cat-aha.png";

// Каждому блоку свой кот с эмоцией в правом верхнем углу плитки
const CATS = [catHmm, catSkeptic, catWhy, catAha];

interface BlockCardProps {
  block: Block;
  index: number;
}

// Плитка блока целиком является ссылкой на страницу со всеми упражнениями блока
export const BlockCard = ({ block, index }: BlockCardProps) => {
  const count = block.tasks.length;

  return (
    <Link
      className={`rt-block rt-tone-${index % 4}`}
      to={`/blocks/${block.slug}`}
    >
      <div className="rt-block-headrow">
        <span className="rt-block-num">
          {String(index + 1).padStart(2, "0")}
        </span>
        <img
          className="rt-block-cat"
          src={CATS[index % CATS.length]}
          alt=""
          aria-hidden="true"
        />
      </div>
      <h3>{block.title}</h3>
      {block.description && <p>{block.description}</p>}
      <div className="rt-block-foot">
        <span>
          {count} {plural(count, ["упражнение", "упражнения", "упражнений"])}
        </span>
        <span className="rt-block-arrow" aria-hidden="true">
          →
        </span>
      </div>
    </Link>
  );
};
