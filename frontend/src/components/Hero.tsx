import { Link } from "react-router-dom";
import heroImg from "../assets/hero.jpg";

export const Hero = () => (
  <section className="rt-hero" id="top">
    <div className="rt-wrap">
      <div className="rt-hero-panel">
        <div className="rt-hero-text">
          <p className="rt-eyebrow">онлайн-практикумы</p>
          <h1>
            Тренируйте
            <em>системное и аналитическое мышление</em>
          </h1>
          <p className="rt-lead">
            Короткие практические упражнения на память, критическое и системное
            мышление, работу с данными и быструю диагностику ситуаций. Выберите
            блок и начните с любого упражнения.
          </p>
          <div className="rt-cta-row">
            <a className="rt-cta" href="#blocks">
              Выбрать упражнение
            </a>
            <Link className="rt-cta rt-outline" to="/cabinet">
              Мой прогресс
            </Link>
          </div>
        </div>
        <div className="rt-hero-art">
          <img src={heroImg} alt="Сеть связанных идей под лупой" />
        </div>
      </div>
    </div>
  </section>
);
