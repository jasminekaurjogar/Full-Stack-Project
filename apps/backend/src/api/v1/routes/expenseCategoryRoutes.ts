import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { requireClerkUser } from "../middleware/requireClerkUser";
import { expenseCategorySchema } from "../validations/expenseCategoryValidation";
import * as expenseCategoryController from "../controllers/expenseCategoryController";

// This file lists the expense category urls.
// Clerk must be signed in before the controller runs.

const router: Router = express.Router();

router.get(
  "/expense-categories",
  requireClerkUser,
  expenseCategoryController.getExpenseCategories,
);
router.get(
  "/expense-categories/:id",
  requireClerkUser,
  expenseCategoryController.getExpenseCategory,
);

router.post(
  "/expense-categories",
  requireClerkUser,
  validateRequest(expenseCategorySchema),
  expenseCategoryController.createExpenseCategory,
);

router.put(
  "/expense-categories/:id",
  requireClerkUser,
  validateRequest(expenseCategorySchema),
  expenseCategoryController.updateExpenseCategory,
);

router.delete(
  "/expense-categories/:id",
  requireClerkUser,
  expenseCategoryController.deleteExpenseCategory,
);

export default router;
