import { prisma } from "../config/prisma.js";

type Json = Record<string, any>;

interface Attempt {
  id: number;
  taskId: number | null;
  title: string;
  block: string;
  score: number;
  isCorrect: boolean;
  timeSpentSeconds: number;
  createdAt: Date | string | null;
}

export class StatsService {
  // Собирает статистику гостя: общие числа, средний результат по блокам и историю последних попыток
  static async getStats(userId: number) {
    const rows = await prisma.user_submissions.findMany({
      where: { user_id: userId },
      orderBy: { id: "asc" },
      include: {
        tasks: {
          select: {
            id: true,
            title: true,
            categories: { select: { id: true, title: true } },
          },
        },
      },
    });

    const attempts: Attempt[] = rows.map(
      (r: (typeof rows)[number]): Attempt => {
        const answer = (r.user_answer ?? {}) as Json;
        return {
          id: r.id,
          taskId: r.task_id,
          title: r.tasks?.title ?? "Упражнение удалено",
          block: r.tasks?.categories?.title ?? "Без блока",
          score: r.score ?? 0,
          isCorrect: r.is_correct,
          timeSpentSeconds:
            typeof answer.timeSpentSeconds === "number"
              ? answer.timeSpentSeconds
              : 0,
          createdAt: r.created_at,
        };
      },
    );

    const total = attempts.length;
    const sumScores = attempts.reduce((sum, a) => sum + a.score, 0);

    // Средний результат по каждому блоку
    const blocks = new Map<string, { attempts: number; sum: number }>();
    for (const a of attempts) {
      const b = blocks.get(a.block) ?? { attempts: 0, sum: 0 };
      b.attempts += 1;
      b.sum += a.score;
      blocks.set(a.block, b);
    }

    return {
      summary: {
        attempts: total,
        correct: attempts.filter((a) => a.isCorrect).length,
        averageScore: total ? Math.round(sumScores / total) : 0,
        totalSeconds: attempts.reduce((sum, a) => sum + a.timeSpentSeconds, 0),
        uniqueExercises: new Set(attempts.map((a) => a.taskId)).size,
      },
      byBlock: [...blocks.entries()].map(([block, b]) => ({
        block,
        attempts: b.attempts,
        averageScore: Math.round(b.sum / b.attempts),
      })),
      // Последние 30 попыток по порядку (для графика)
      history: attempts.slice(-30),
    };
  }
}
