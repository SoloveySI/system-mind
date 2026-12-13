import { Link } from "react-router-dom";
import { useStats } from "../hooks/useStats";
import { formatDate, formatDuration } from "../utils/format";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { ScoreLineChart } from "../components/charts/ScoreLineChart";
import { BlockBarChart } from "../components/charts/BlockBarChart";
import catWow from "../assets/cat-wow.png";

const scoreClass = (score: number) =>
  score >= 80 ? "is-high" : score >= 50 ? "is-mid" : "is-low";

export const CabinetPage = () => {
  const { stats, loading, error, reload } = useStats();
  const empty = stats !== null && stats.summary.attempts === 0;

  return (
    <>
      <Header />
      <main className="rt-main rt-section">
        <div className="rt-wrap">
          <div className="rt-head">
            <h2>Личный кабинет</h2>
            <p className="rt-lead rt-cabinet-lead">
              История ваших тренировок на этом устройстве.
            </p>
          </div>

          {loading && <p className="rt-empty">Загружаем статистику…</p>}

          {error && (
            <div className="rt-empty">
              <p>{error}</p>
              <button type="button" className="rt-btn" onClick={reload}>
                Попробовать снова
              </button>
            </div>
          )}

          {empty && (
            <div className="rt-empty">
              <img
                className="rt-empty-cat"
                src={catWow}
                alt=""
                aria-hidden="true"
              />
              <p>Пока нет ни одной попытки.</p>
              <Link className="rt-btn" to="/#blocks">
                Выбрать упражнение
              </Link>
            </div>
          )}

          {stats && !empty && (
            <>
              <div className="rt-stat-grid">
                <div className="rt-stat">
                  <span className="rt-stat-num">{stats.summary.attempts}</span>
                  <span className="rt-stat-label">Попыток</span>
                </div>
                <div className="rt-stat">
                  <span className="rt-stat-num">
                    {stats.summary.correct}
                    <small> из {stats.summary.attempts}</small>
                  </span>
                  <span className="rt-stat-label">Без ошибок</span>
                </div>
                <div className="rt-stat">
                  <span className="rt-stat-num">
                    {stats.summary.averageScore}%
                  </span>
                  <span className="rt-stat-label">Средний результат</span>
                </div>
                <div className="rt-stat">
                  <span className="rt-stat-num">
                    {formatDuration(stats.summary.totalSeconds)}
                  </span>
                  <span className="rt-stat-label">Время на тренировках</span>
                </div>
                <div className="rt-stat">
                  <span className="rt-stat-num">
                    {stats.summary.uniqueExercises}
                  </span>
                  <span className="rt-stat-label">Разных упражнений</span>
                </div>
              </div>

              <div className="rt-panels">
                <section className="rt-panel">
                  <h3>Динамика результатов</h3>
                  <p className="rt-hint-text">
                    Последние {Math.min(20, stats.history.length)} попыток
                  </p>
                  <ScoreLineChart attempts={stats.history.slice(-20)} />
                </section>
                <section className="rt-panel">
                  <h3>Результат по блокам</h3>
                  <p className="rt-hint-text">
                    Средний процент правильных ответов
                  </p>
                  <BlockBarChart byBlock={stats.byBlock} />
                </section>
              </div>

              <section className="rt-panel">
                <h3>Последние попытки</h3>
                <ul className="rt-attempts">
                  {[...stats.history]
                    .reverse()
                    .slice(0, 10)
                    .map((a) => (
                      <li key={a.id} className="rt-attempt">
                        <div>
                          <strong>{a.title}</strong>
                          <span className="rt-attempt-meta">
                            {a.block} · {formatDate(a.createdAt)} ·{" "}
                            {formatDuration(a.timeSpentSeconds)}
                          </span>
                        </div>
                        <span
                          className={`rt-score-badge ${scoreClass(a.score)}`}
                        >
                          {a.score}%
                        </span>
                      </li>
                    ))}
                </ul>
              </section>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};
