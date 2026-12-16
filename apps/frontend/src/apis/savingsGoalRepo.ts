import type { SavingsGoal } from "../types/SavingsGoal";

// Talks to the Express server. No form checks here.
const BASE_URL = "http://localhost:3000/api/v1/savings-goals";

type GoalsResponse = { data: SavingsGoal[]; message: string };
type GoalResponse = { data: SavingsGoal; message: string };

let goals: SavingsGoal[] = [];

function getHeaders(sessionToken: string | null, includeJson: boolean) {
  const headers: Record<string, string> = {};

  if (includeJson) {
    headers["Content-Type"] = "application/json";
  }

  if (sessionToken) {
    headers.Authorization = "Bearer " + sessionToken;
  }

  return headers;
}

export async function getAllGoals(
  sessionToken: string | null
): Promise<SavingsGoal[]> {
  const response = await fetch(BASE_URL, {
    headers: getHeaders(sessionToken, false),
  });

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
}, sessionToken: string): Promise<SavingsGoal> {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: getHeaders(sessionToken, true),
    body: JSON.stringify(newGoal),
  });

  const json: GoalResponse = await response.json();

  if (!response.ok) {
    throw new Error(json.message || "Could not save the savings goal.");
  }

  goals = [...goals, json.data];
  return json.data;
}

export async function removeGoal(
  id: number,
  sessionToken: string
): Promise<SavingsGoal[]> {
  const response = await fetch(BASE_URL + "/" + id, {
    method: "DELETE",
    headers: getHeaders(sessionToken, false),
  });

  const json: GoalResponse = await response.json();

  if (!response.ok) {
    throw new Error(json.message || "Could not remove the savings goal.");
  }

  goals = goals.filter(function (goal) {
    return goal.id !== id;
  });
  return [...goals];
}

export async function updateGoal(
  updatedGoal: SavingsGoal,
  sessionToken: string
): Promise<SavingsGoal> {
  const response = await fetch(BASE_URL + "/" + updatedGoal.id, {
    method: "PUT",
    headers: getHeaders(sessionToken, true),
    body: JSON.stringify({
      name: updatedGoal.name,
      target: updatedGoal.target,
      saved: updatedGoal.saved,
      image: updatedGoal.image,
      note: updatedGoal.note,
    }),
  });

  const json: GoalResponse = await response.json();

  if (!response.ok) {
    throw new Error(json.message || "Could not update the savings goal.");
  }

  goals = goals.map(function (goal) {
    if (goal.id === json.data.id) {
      return json.data;
    }
    return goal;
  });

  return json.data;
}
