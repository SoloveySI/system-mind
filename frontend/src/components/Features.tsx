import type { ReactNode } from "react";

const FEATURES: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Новый текст каждый раз",
    text: "Банк вариантов: при каждом заходе выпадает случайный кейс.",
    icon: (
      <>
        <path d="M3 7h3c3 0 4 2 6 5s3 5 6 5h3" />
        <path d="M3 17h3c1.5 0 2.5-.7 3.4-1.8" />
        <path d="M15 8.5C15.9 7.6 16.8 7 18 7h3" />
        <path d="M18 4l3 3-3 3" />
        <path d="M18 14l3 3-3 3" />
      </>
    ),
  },
  {
    title: "Таймер и проверка",
    text: "Время ограничено, а правильные ответы проверяет сервер.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    title: "Разбор ответов",
    text: "После упражнения видно, где ошибка и почему.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.5l2.7 2.7L16 9.5" />
      </>
    ),
  },
  {
    title: "Личный кабинет",
    text: "История попыток и графики прогресса без регистрации.",
    icon: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  },
];

// Четыре коротких преимущества платформы под первым экраном
export const Features = () => (
  <section className="rt-wrap rt-features" aria-label="Преимущества">
    {FEATURES.map((f) => (
      <div key={f.title} className="rt-feature">
        <div className="rt-feature-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {f.icon}
          </svg>
        </div>
        <h3>{f.title}</h3>
        <p>{f.text}</p>
      </div>
    ))}
  </section>
);
