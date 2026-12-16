import type { ExpenseCategory } from "../types/ExpenseCategory";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  updateCategory,
} from "../apis/expenseCategoryRepo";

// Business rules for expense categories.
// This file does not draw the page. The repository talks to the API.

export async function readAllCategories(
  token: string,
): Promise<ExpenseCategory[]> {
  return getAllCategories(token);
}

export function checkCategoryFields(
  name: string,
  budget: number,
  categories: ExpenseCategory[],
  ignoreId?: number,
): string {
  const trimmedName = name.trim();

  if (trimmedName === "") {
    return "Please enter a category name.";
  }

  const nameAlreadyUsed = categories.some(function (category) {
    if (ignoreId !== undefined && category.id === ignoreId) {
      return false;
    }
    return category.name.toLowerCase() === trimmedName.toLowerCase();
  });

  if (nameAlreadyUsed) {
    return "That category is already on the list.";
  }

  if (Number.isNaN(budget) || budget <= 0) {
    return "Please enter a budget greater than 0.";
  }

  return "";
}

export function getTotalBudget(categories: ExpenseCategory[]): number {
  let total = 0;

  for (let i = 0; i < categories.length; i++) {
    total = total + categories[i].budget;
  }

  return total;
}

export function getShareOfPlan(budget: number, totalBudget: number): number {
  if (totalBudget <= 0) {
    return 0;
  }

  return Math.round((budget / totalBudget) * 100);
}

export async function addCategory(
  token: string,
  name: string,
  budgetText: string,
  description: string,
  categories: ExpenseCategory[],
): Promise<string> {
  const budget = Number(budgetText);
  const error = checkCategoryFields(name, budget, categories);

  if (error !== "") {
    return error;
  }

  const trimmedDescription = description.trim();

  try {
    await createCategory(
      token,
      name.trim(),
      budget,
      trimmedDescription === "" ? "No description yet." : trimmedDescription,
      "/expenses/school-supplies.png",
    );
  } catch (err) {
    return err instanceof Error ? err.message : "Could not save the category.";
  }

  return "";
}

export async function saveCategory(
  token: string,
  id: number,
  name: string,
  budgetText: string,
  description: string,
  categories: ExpenseCategory[],
): Promise<string> {
  const budget = Number(budgetText);
  const error = checkCategoryFields(name, budget, categories, id);

  if (error !== "") {
    return error;
  }

  const trimmedDescription = description.trim();

  try {
    await updateCategory(token, id, {
      name: name.trim(),
      budget: budget,
      description:
        trimmedDescription === "" ? "No description yet." : trimmedDescription,
    });
  } catch (err) {
    return err instanceof Error ? err.message : "Could not update the category.";
  }

  return "";
}

export async function removeCategory(
  token: string,
  id: number,
): Promise<string> {
  try {
    await deleteCategory(token, id);
    return "";
  } catch (err) {
    return err instanceof Error ? err.message : "Could not delete the category.";
  }
}
