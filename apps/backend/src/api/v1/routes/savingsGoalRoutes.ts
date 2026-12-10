import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { savingsGoalSchema } from "../validations/savingsGoalValidation";
import * as savingsGoalController from "../controllers/savingsGoalController";

// This file lists the savings goal urls.
// A matching request is checked, then sent to the controller.

const router: Router = express.Router();

router.get("/savings-goals", savingsGoalController.getSavingsGoals);

router.post(
  "/savings-goals",
  validateRequest(savingsGoalSchema),
  savingsGoalController.createSavingsGoal
);

router.put(
  "/savings-goals/:id",
  validateRequest(savingsGoalSchema),
  savingsGoalController.updateSavingsGoal
);

export default router;
