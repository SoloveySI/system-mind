// Одна попытка пользователя
export interface Attempt {
  id: number;
  taskId: number | null;
  title: string;
  block: string;
  score: number;
  isCorrect: boolean;
  timeSpentSeconds: number;
  createdAt: string | null;
}

// Статистика гостя: общие числа, средние по блокам и история попыток
export interface Stats {
  summary: {
    attempts: number;
    correct: number;
    averageScore: number;
    totalSeconds: number;
    uniqueExercises: number;
  };
  byBlock: { block: string; attempts: number; averageScore: number }[];
  history: Attempt[];
}
