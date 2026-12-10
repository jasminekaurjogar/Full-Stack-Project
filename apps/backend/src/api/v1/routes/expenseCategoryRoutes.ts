import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { expenseCategorySchema } from "../validations/expenseCategoryValidation";
import * as expenseCategoryController from "../controllers/expenseCategoryController";

// This file lists the expense category urls.
// A matching request is checked, then sent to the controller.

const router: Router = express.Router();

router.get("/expense-categories", expenseCategoryController.getExpenseCategories);
router.get("/expense-categories/:id", expenseCategoryController.getExpenseCategory);

router.post(
  "/expense-categories",
  validateRequest(expenseCategorySchema),
  expenseCategoryController.createExpenseCategory,
);

router.put(
  "/expense-categories/:id",
  validateRequest(expenseCategorySchema),
  expenseCategoryController.updateExpenseCategory,
);

router.delete(
  "/expense-categories/:id",
  expenseCategoryController.deleteExpenseCategory,
);

export default router;
