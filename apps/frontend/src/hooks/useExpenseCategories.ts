import { useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import type { ExpenseCategory } from "../types/ExpenseCategory";
import {
  addCategory,
  getShareOfPlan,
  getTotalBudget,
  readAllCategories,
  removeCategory,
  saveCategory,
} from "../services/expenseCategoryService";

// The table and the add form each call this hook. After a save,
// every copy reloads from the API.
const listeners: Array<() => void> = [];

function notifyListeners() {
  for (let i = 0; i < listeners.length; i++) {
    listeners[i]();
  }
}

// useExpenseCategories is presentation logic for the expense pages.
// It loads rows from the API when the user is signed in.
export function useExpenseCategories() {
  const { isSignedIn, getToken } = useAuth();
  const [categories, setCategories] = useState<ExpenseCategory[]>([]);
  const [loadError, setLoadError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editBudget, setEditBudget] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editError, setEditError] = useState("");

  async function reload() {
    if (!isSignedIn) {
      setCategories([]);
      setLoadError("");
      return;
    }

    const token = await getToken();

    if (!token) {
      setCategories([]);
      setLoadError("Please sign in.");
      return;
    }

    try {
      const rows = await readAllCategories(token);
      setCategories(rows);
      setLoadError("");
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : "Could not load expense categories.",
      );
    }
  }

  useEffect(
    function () {
      reload();
      listeners.push(reload);

      return function () {
        const index = listeners.indexOf(reload);
        if (index !== -1) {
          listeners.splice(index, 1);
        }
      };
    },
    [isSignedIn],
  );

  async function getClerkToken() {
    const token = await getToken();
    return token;
  }

  function startEdit(category: ExpenseCategory) {
    setEditingId(category.id);
    setEditName(category.name);
    setEditBudget(String(category.budget));
    setEditDescription(category.description);
    setEditError("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditError("");
  }

  async function saveEdit() {
    if (editingId === null) {
      return;
    }

    const token = await getClerkToken();
    if (!token) {
      setEditError("Please sign in.");
      return;
    }

    const errorMessage = await saveCategory(
      token,
      editingId,
      editName,
      editBudget,
      editDescription,
      categories,
    );

    if (errorMessage !== "") {
      setEditError(errorMessage);
      return;
    }

    setEditingId(null);
    setEditError("");
    notifyListeners();
  }

  async function addNewCategory(
    name: string,
    budgetText: string,
    description: string,
  ) {
    const token = await getClerkToken();
    if (!token) {
      return "Please sign in.";
    }

    const errorMessage = await addCategory(
      token,
      name,
      budgetText,
      description,
      categories,
    );

    if (errorMessage === "") {
      notifyListeners();
    }

    return errorMessage;
  }

  async function deleteCategory(id: number) {
    const token = await getClerkToken();
    if (!token) {
      setLoadError("Please sign in.");
      return;
    }

    const errorMessage = await removeCategory(token, id);

    if (errorMessage !== "") {
      setLoadError(errorMessage);
      return;
    }

    if (editingId === id) {
      setEditingId(null);
      setEditError("");
    }

    notifyListeners();
  }

  const totalBudget = getTotalBudget(categories);

  function shareOfPlan(budget: number) {
    return getShareOfPlan(budget, totalBudget);
  }

  return {
    isSignedIn: Boolean(isSignedIn),
    loadError: loadError,
    categories: categories,
    totalBudget: totalBudget,
    shareOfPlan: shareOfPlan,
    editingId: editingId,
    editName: editName,
    editBudget: editBudget,
    editDescription: editDescription,
    setEditName: setEditName,
    setEditBudget: setEditBudget,
    setEditDescription: setEditDescription,
    editError: editError,
    startEdit: startEdit,
    cancelEdit: cancelEdit,
    saveEdit: saveEdit,
    addNewCategory: addNewCategory,
    deleteCategory: deleteCategory,
  };
}
