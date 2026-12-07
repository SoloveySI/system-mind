import { Link } from "react-router-dom";
import { Logo } from "./Logo";

export const Header = () => (
  <header className="rt-header">
    <div className="rt-wrap">
      <Logo tagline />
      <nav className="rt-nav">
        <a href="/#blocks">Блоки упражнений</a>
        <Link to="/cabinet">Личный кабинет</Link>
        <a className="rt-nav-cta" href="/#blocks">
          Начать тренировку
        </a>
      </nav>
    </div>
  </header>
);
