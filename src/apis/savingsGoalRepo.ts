import type { SavingsGoal } from "../types/SavingsGoal";

// Talks to the Express server. No form checks here.
const BASE_URL = "http://localhost:3000/api/v1/savings-goals";

type GoalsResponse = { data: SavingsGoal[]; message: string };
type GoalResponse = { data: SavingsGoal; message: string };

// Edit, delete, and add money still change this list on the page only.
let goals: SavingsGoal[] = [];

export async function getAllGoals(): Promise<SavingsGoal[]> {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Could not load savings goals.");
  }

  const json: GoalsResponse = await response.json();
  goals = json.data;
  return [...goals];
}

export async function addGoal(newGoal: {
  name: string;
  target: number;
  note: string;
}): Promise<SavingsGoal> {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newGoal),
  });

  const json: GoalResponse = await response.json();

  if (!response.ok) {
    throw new Error(json.message || "Could not save the savings goal.");
  }

  goals = [...goals, json.data];
  return json.data;
}

export function removeGoal(id: number): SavingsGoal[] {
  goals = goals.filter(function (goal) {
    return goal.id !== id;
  });
  return [...goals];
}

export function updateGoal(updatedGoal: SavingsGoal): SavingsGoal[] {
  goals = goals.map(function (goal) {
    if (goal.id === updatedGoal.id) {
      return updatedGoal;
    }
    return goal;
  });
  return [...goals];
}
