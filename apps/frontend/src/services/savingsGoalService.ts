import type { SavingsGoal } from "../types/SavingsGoal";
import * as savingsGoalRepo from "../apis/savingsGoalRepo";

// Business rules. The hook will call these. The page should not
// talk to the repository itself.

export async function getGoals(
  sessionToken: string | null
): Promise<SavingsGoal[]> {
  return savingsGoalRepo.getAllGoals(sessionToken);
}

export async function tryCreateGoal(
  name: string,
  targetText: string,
  note: string,
  sessionToken: string
): Promise<{ ok: true; goal: SavingsGoal } | { ok: false; message: string }> {
  const targetNumber = Number(targetText);

  if (name.trim() === "") {
    return { ok: false, message: "Please enter a goal name." };
  }

  if (Number.isNaN(targetNumber) || targetNumber <= 0) {
    return { ok: false, message: "Please enter a target greater than 0." };
  }

  if (note.trim() === "") {
    return { ok: false, message: "Please enter a short description." };
  }

  try {
    const goal = await savingsGoalRepo.addGoal({
      name: name.trim(),
      target: targetNumber,
      note: note.trim(),
    }, sessionToken);
    return { ok: true, goal: goal };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not save the savings goal.";
    return { ok: false, message: message };
  }
}

export async function deleteGoal(
  id: number,
  sessionToken: string
): Promise<SavingsGoal[]> {
  return savingsGoalRepo.removeGoal(id, sessionToken);
}

export async function tryAddMoney(
  goal: SavingsGoal,
  amountText: string,
  sessionToken: string
): Promise<{ ok: true; goal: SavingsGoal } | { ok: false; message: string }> {
  const amount = Number(amountText);

  if (Number.isNaN(amount) || amount <= 0) {
    return { ok: false, message: "Please enter an amount greater than 0." };
  }

  const updatedGoal: SavingsGoal = {
    ...goal,
    saved: goal.saved + amount,
  };

  try {
    const goalFromServer = await savingsGoalRepo.updateGoal(updatedGoal, sessionToken);
    return { ok: true, goal: goalFromServer };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not update the savings goal.";
    return { ok: false, message: message };
  }
}

export async function tryUpdateGoal(
  goal: SavingsGoal,
  name: string,
  targetText: string,
  note: string,
  sessionToken: string
): Promise<{ ok: true; goal: SavingsGoal } | { ok: false; message: string }> {
  const targetNumber = Number(targetText);

  if (name.trim() === "") {
    return { ok: false, message: "Please enter a goal name." };
  }

  if (Number.isNaN(targetNumber) || targetNumber <= 0) {
    return { ok: false, message: "Please enter a target greater than 0." };
  }

  const updatedGoal: SavingsGoal = {
    ...goal,
    name: name.trim(),
    target: targetNumber,
    note: note.trim(),
  };

  try {
    const goalFromServer = await savingsGoalRepo.updateGoal(updatedGoal, sessionToken);
    return { ok: true, goal: goalFromServer };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not update the savings goal.";
    return { ok: false, message: message };
  }
}

export async function completeGoal(
  goal: SavingsGoal,
  sessionToken: string
): Promise<SavingsGoal> {
  const updatedGoal: SavingsGoal = {
    ...goal,
    saved: goal.target,
  };

  return savingsGoalRepo.updateGoal(updatedGoal, sessionToken);
}

export function getGoalTotals(goals: SavingsGoal[]) {
  let totalSaved = 0;
  let totalTarget = 0;

  for (let i = 0; i < goals.length; i++) {
    totalSaved = totalSaved + goals[i].saved;
    totalTarget = totalTarget + goals[i].target;
  }

  let totalPercent = 0;
  if (totalTarget > 0) {
    totalPercent = Math.round((totalSaved / totalTarget) * 100);
  }

  return { totalSaved, totalTarget, totalPercent };
}
