import type { ExpenseCategory } from "../types/ExpenseCategory";

// Front-end repository for I.3.
// These functions call the Express API instead of the Sprint 3 test file.
// The list now lives in the database.
const API_URL = "http://localhost:3000/api/v1/expense-categories";

type ListResponse = { data: ExpenseCategory[]; message: string };
type OneResponse = { data: ExpenseCategory; message: string };

async function readError(response: Response): Promise<string> {
  try {
    const body = await response.json();
    if (body && typeof body.message === "string") {
      return body.message;
    }
    if (body && typeof body.error === "string") {
      return body.error;
    }
  } catch {
    // The server did not send JSON.
  }

  return "The server could not finish that request.";
}

// Read every category from the back-end
export async function getAllCategories(): Promise<ExpenseCategory[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  const json: ListResponse = await response.json();
  return json.data;
}

// Read one category by id
export async function getCategoryById(
  id: number,
): Promise<ExpenseCategory | undefined> {
  const response = await fetch(API_URL + "/" + id);

  if (response.status === 404) {
    return undefined;
  }

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  const json: OneResponse = await response.json();
  return json.data;
}

// Create a new category on the server
export async function createCategory(
  name: string,
  budget: number,
  description: string,
  image: string,
): Promise<ExpenseCategory> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: name,
      budget: budget,
      description: description,
      image: image,
    }),
  });

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  const json: OneResponse = await response.json();
  return json.data;
}

// Update the fields that were sent in. Id stays the same.
export async function updateCategory(
  id: number,
  changes: {
    name?: string;
    budget?: number;
    description?: string;
    image?: string;
  },
): Promise<ExpenseCategory | undefined> {
  const current = await getCategoryById(id);

  if (!current) {
    return undefined;
  }

  const response = await fetch(API_URL + "/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: changes.name ?? current.name,
      budget: changes.budget ?? current.budget,
      description: changes.description ?? current.description,
      image: changes.image ?? current.image,
    }),
  });

  if (response.status === 404) {
    return undefined;
  }

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  const json: OneResponse = await response.json();
  return json.data;
}

// Delete one category. Returns true if something was removed.
export async function deleteCategory(id: number): Promise<boolean> {
  const response = await fetch(API_URL + "/" + id, {
    method: "DELETE",
  });

  if (response.status === 404) {
    return false;
  }

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  return true;
}
