import { Request, Response, NextFunction } from "express";
import { StatsService } from "../services/stats.service.js";

export class StatsController {
  static async getMine(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await StatsService.getStats(res.locals.userId);
      return res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  }
}
