import { Request, Response, NextFunction } from "express";
import * as savingsGoalService from "../services/savingsGoalService";
import { successResponse } from "../models/responseModel";

// The controller reads the request and calls the service.
// It does not talk to the database itself.

export async function getSavingsGoals(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const goals = await savingsGoalService.fetchAllSavingsGoals();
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
    const goal = await savingsGoalService.createSavingsGoal(req.body);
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
    const goal = await savingsGoalService.updateSavingsGoal(
      Number.parseInt(String(req.params.id)),
      req.body
    );
    res.status(200).json(successResponse(goal, "Savings goal updated"));
  } catch (error) {
    next(error);
  }
}
