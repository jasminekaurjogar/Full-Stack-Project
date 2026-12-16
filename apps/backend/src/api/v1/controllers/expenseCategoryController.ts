import { Request, Response, NextFunction } from "express";
import * as expenseCategoryService from "../services/expenseCategoryService";
import { successResponse } from "../models/responseModel";

// The controller reads the request and calls the service.
// It does not talk to the database itself.
// dbUserId is set by requireClerkUser.

function getDbUserId(res: Response): number {
  return Number(res.locals.dbUserId);
}

export async function getExpenseCategories(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const categories =
      await expenseCategoryService.fetchAllExpenseCategories(getDbUserId(res));
    res
      .status(200)
      .json(successResponse(categories, "Expense categories retrieved"));
  } catch (error) {
    next(error);
  }
}

export async function getExpenseCategory(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const category = await expenseCategoryService.fetchExpenseCategoryById(
      Number.parseInt(String(req.params.id)),
      getDbUserId(res),
    );

    if (!category) {
      res.status(404).json({ message: "That category is not on the list." });
      return;
    }

    res
      .status(200)
      .json(successResponse(category, "Expense category retrieved"));
  } catch (error) {
    next(error);
  }
}

export async function createExpenseCategory(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const category = await expenseCategoryService.createExpenseCategory(
      getDbUserId(res),
      req.body,
    );
    res
      .status(201)
      .json(successResponse(category, "Expense category created"));
  } catch (error) {
    next(error);
  }
}

export async function updateExpenseCategory(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const category = await expenseCategoryService.updateExpenseCategory(
      Number.parseInt(String(req.params.id)),
      getDbUserId(res),
      req.body,
    );

    if (!category) {
      res.status(404).json({ message: "That category is not on the list." });
      return;
    }

    res
      .status(200)
      .json(successResponse(category, "Expense category updated"));
  } catch (error) {
    next(error);
  }
}

export async function deleteExpenseCategory(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const deleted = await expenseCategoryService.deleteExpenseCategory(
      Number.parseInt(String(req.params.id)),
      getDbUserId(res),
    );

    if (!deleted) {
      res.status(404).json({ message: "That category is not on the list." });
      return;
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
