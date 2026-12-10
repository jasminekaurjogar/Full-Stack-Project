import { Request, Response, NextFunction } from "express";
import * as expenseCategoryService from "../services/expenseCategoryService";
import { successResponse } from "../models/responseModel";

// The controller reads the request and calls the service.
// It does not talk to the database itself.

export async function getExpenseCategories(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const categories =
      await expenseCategoryService.fetchAllExpenseCategories();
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
      req.body,
    );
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
    await expenseCategoryService.deleteExpenseCategory(
      Number.parseInt(String(req.params.id)),
    );
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
