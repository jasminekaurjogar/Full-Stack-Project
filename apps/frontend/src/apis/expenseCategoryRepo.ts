import type { ExpenseCategory } from "../types/ExpenseCategory";

// Talks to the Express server. Sends the Clerk token so the API
// knows which user the rows belong to.
const BASE_URL = "http://localhost:3000/api/v1/expense-categories";

type CategoriesResponse = { data: ExpenseCategory[]; message: string };
type CategoryResponse = { data: ExpenseCategory; message: string };

function authHeaders(token: string): HeadersInit {
  return {
    "Content-Type": "application/json",
    Authorization: "Bearer " + token,
  };
}

export async function getAllCategories(
  token: string,
): Promise<ExpenseCategory[]> {
  const response = await fetch(BASE_URL, {
    headers: authHeaders(token),
  });

  if (response.status === 401) {
    throw new Error("Please sign in.");
  }

  if (!response.ok) {
    throw new Error("Could not load expense categories.");
  }

  const json: CategoriesResponse = await response.json();
  return json.data;
}

export async function createCategory(
  token: string,
  name: string,
  budget: number,
  description: string,
  image: string,
): Promise<ExpenseCategory> {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({
      name: name,
      budget: budget,
      description: description,
      image: image,
    }),
  });

  const json: CategoryResponse = await response.json();

  if (!response.ok) {
    throw new Error(json.message || "Could not save the category.");
  }

  return json.data;
}

export async function updateCategory(
  token: string,
  id: number,
  changes: {
    name?: string;
    budget?: number;
    description?: string;
    image?: string;
  },
): Promise<ExpenseCategory> {
  const response = await fetch(BASE_URL + "/" + id, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(changes),
  });

  const json: CategoryResponse = await response.json();

  if (!response.ok) {
    throw new Error(json.message || "Could not update the category.");
  }

  return json.data;
}

export async function deleteCategory(
  token: string,
  id: number,
): Promise<void> {
  const response = await fetch(BASE_URL + "/" + id, {
    method: "DELETE",
    headers: authHeaders(token),
  });

  if (response.status === 401) {
    throw new Error("Please sign in.");
  }

  if (!response.ok && response.status !== 204) {
    throw new Error("Could not delete the category.");
  }
}
