import express, { Router } from "express";
import { requireAuth } from "@clerk/express";
import { validateRequest } from "../middleware/validate";
import { findOrCreateUser } from "../middleware/findOrCreateUser";
import { savingsGoalSchema } from "../validations/savingsGoalValidation";
import * as savingsGoalController from "../controllers/savingsGoalController";

// This file lists the savings goal urls.
// A matching request is checked, then sent to the controller.

const router: Router = express.Router();

router.get(
  "/savings-goals",
  findOrCreateUser,
  savingsGoalController.getSavingsGoals
);

router.post(
  "/savings-goals",
  requireAuth(),
  findOrCreateUser,
  validateRequest(savingsGoalSchema),
  savingsGoalController.createSavingsGoal
);

router.put(
  "/savings-goals/:id",
  requireAuth(),
  findOrCreateUser,
  validateRequest(savingsGoalSchema),
  savingsGoalController.updateSavingsGoal
);

router.delete(
  "/savings-goals/:id",
  requireAuth(),
  findOrCreateUser,
  savingsGoalController.deleteSavingsGoal
);

export default router;
