type Json = Record<string, any>;

// Случайный порядок элементов (алгоритм Фишера-Йейтса)[cite: 3]
function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const current = a[i];
    const target = a[j];
    if (current !== undefined && target !== undefined) {
      a[i] = target;
      a[j] = current;
    }
  }
  return a;
}

// Убирает из настроек упражнения правильные ответы, чтобы их нельзя было подсмотреть в браузере[cite: 3].
// Для разметки (факт или мнение) ещё и перемешивает предложения: порядок каждый раз новый[cite: 3].
export function stripAnswers(content: unknown): unknown {
  if (!content || typeof content !== "object") return content;

  const c = structuredClone(content) as Json;

  switch (c.template) {
    case "memory_flash":
      c.rounds?.forEach((round: Json) =>
        round.questions?.forEach((q: Json) => delete q.answer),
      );
      break;
    case "classify":
      c.items?.forEach((item: Json) => delete item.answer);
      if (Array.isArray(c.items)) c.items = shuffle(c.items);
      break;
    case "choice":
      delete c.correct;
      delete c.explanation;
      break;
  }

  return c;
}
