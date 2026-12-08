import type { NextFunction, Request, Response } from "express";

// Checks name and budget before the controller talks to the service.
export function validateExpenseCategory(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const name = String(req.body.name ?? "").trim();
  const budget = Number(req.body.budget);

  if (name === "") {
    res.status(400).json({ error: "Please enter a category name." });
    return;
  }

  if (Number.isNaN(budget) || budget <= 0) {
    res.status(400).json({ error: "Please enter a budget greater than 0." });
    return;
  }

  req.body.name = name;
  req.body.budget = budget;
  req.body.description = String(req.body.description ?? "").trim();
  req.body.image = String(req.body.image ?? "/expenses/school-supplies.png");

  next();
}
