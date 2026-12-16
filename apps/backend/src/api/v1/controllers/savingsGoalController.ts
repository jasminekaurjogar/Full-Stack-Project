import { Request, Response, NextFunction } from "express";
import * as savingsGoalService from "../services/savingsGoalService";
import { successResponse } from "../models/responseModel";

type RequestWithUserId = Request & {
  userId?: string | null;
};

// The controller reads the request and calls the service.
// It does not talk to the database itself.

export async function getSavingsGoals(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const requestWithUserId = req as RequestWithUserId;
    const goals = await savingsGoalService.fetchAllSavingsGoals(
      requestWithUserId.userId || null
    );
    res.status(200).json(successResponse(goals, "Savings goals retrieved"));
  } catch (error) {
    next(error);
  }
}

export async function createSavingsGoal(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const requestWithUserId = req as RequestWithUserId;

    if (!requestWithUserId.userId) {
      res.status(401).json({ message: "Please sign in to save a goal." });
      return;
    }

    const goal = await savingsGoalService.createSavingsGoal(
      requestWithUserId.userId,
      req.body
    );
    res.status(201).json(successResponse(goal, "Savings goal created"));
  } catch (error) {
    next(error);
  }
}

export async function updateSavingsGoal(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const requestWithUserId = req as RequestWithUserId;

    if (!requestWithUserId.userId) {
      res.status(401).json({ message: "Please sign in to update a goal." });
      return;
    }

    const goal = await savingsGoalService.updateSavingsGoal(
      requestWithUserId.userId,
      Number.parseInt(String(req.params.id)),
      req.body
    );
    res.status(200).json(successResponse(goal, "Savings goal updated"));
  } catch (error) {
    next(error);
  }
}

export async function deleteSavingsGoal(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const requestWithUserId = req as RequestWithUserId;

    if (!requestWithUserId.userId) {
      res.status(401).json({ message: "Please sign in to remove a goal." });
      return;
    }

    const goal = await savingsGoalService.deleteSavingsGoal(
      requestWithUserId.userId,
      Number.parseInt(String(req.params.id))
    );
    res.status(200).json(successResponse(goal, "Savings goal removed"));
  } catch (error) {
    next(error);
  }
}
