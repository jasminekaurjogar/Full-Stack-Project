import { useEffect, useState } from "react";
import { useAuth } from "@clerk/clerk-react";
import type { SavingsGoal } from "../types/SavingsGoal";
import * as savingsGoalService from "../services/savingsGoalService";

// Presentation hook for the savings page.
// It holds the list and form fields, then asks the service to add,
// edit, remove, complete, or add money.
//
// What this hook returns:
// goals - the list shown on the page
// goalName, goalTarget, goalNote - add-form fields
// setGoalName, setGoalTarget, setGoalNote - update those fields
// addAmounts, setAddAmounts - the add-money box on each row
// formError - validation message for the add form
// editingId, editName, editTarget, editNote - edit form
// handleAddGoal, handleRemoveGoal, handleAddMoney - list actions
// startEditGoal, handleSaveEdit, handleCompleteGoal - edit/complete
// totals - total saved, total target, and percent

export function useSavingsGoals() {
  const { getToken, isSignedIn } = useAuth();
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [goalName, setGoalName] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [goalNote, setGoalNote] = useState("");
  const [addAmounts, setAddAmounts] = useState<Record<number, string>>({});
  const [formError, setFormError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editTarget, setEditTarget] = useState("");
  const [editNote, setEditNote] = useState("");

  useEffect(
    function () {
      async function loadGoals() {
        if (!isSignedIn) {
          setGoals([]);
          setFormError("");
          return;
        }

        try {
          const sessionToken = await getToken();
          const loadedGoals = await savingsGoalService.getGoals(sessionToken);
          setGoals(loadedGoals);
          setFormError("");
        } catch (error) {
          setGoals([]);
          setFormError("Could not load savings goals. Is the server running?");
        }
      }

      loadGoals();
    },
    [getToken, isSignedIn]
  );

  async function getSessionToken() {
    const sessionToken = await getToken();

    if (!sessionToken) {
      setFormError("Please sign in first.");
      return null;
    }

    return sessionToken;
  }

  async function handleAddGoal(event: React.SyntheticEvent) {
    event.preventDefault();

    const sessionToken = await getSessionToken();

    if (!sessionToken) {
      return;
    }

    const result = await savingsGoalService.tryCreateGoal(
      goalName,
      goalTarget,
      goalNote,
      sessionToken
    );

    if (!result.ok) {
      setFormError(result.message);
      return;
    }

    setGoals([...goals, result.goal]);
    setGoalName("");
    setGoalTarget("");
    setGoalNote("");
    setFormError("");
  }

  async function handleRemoveGoal(id: number) {
    const sessionToken = await getSessionToken();

    if (!sessionToken) {
      return;
    }

    await savingsGoalService.deleteGoal(id, sessionToken);
    const remaining = goals.filter(function (goal) {
      return goal.id !== id;
    });
    setGoals(remaining);
  }

  async function handleAddMoney(id: number) {
    const goal = goals.find(function (item) {
      return item.id === id;
    });

    if (!goal) {
      return 0;
    }

    const sessionToken = await getSessionToken();

    if (!sessionToken) {
      return 0;
    }

    const result = await savingsGoalService.tryAddMoney(
      goal,
      addAmounts[id] || "",
      sessionToken
    );

    if (!result.ok) {
      setFormError(result.message);
      return 0;
    }

    setGoals(
      goals.map(function (item) {
        if (item.id === id) {
          return result.goal;
        }
        return item;
      })
    );
    setAddAmounts({ ...addAmounts, [id]: "" });
    setFormError("");
    return result.goal.saved - goal.saved;
  }

  function startEditGoal(goal: SavingsGoal) {
    setEditingId(goal.id);
    setEditName(goal.name);
    setEditTarget(String(goal.target));
    setEditNote(goal.note);
  }

  async function handleSaveEdit(id: number) {
    const goal = goals.find(function (item) {
      return item.id === id;
    });

    if (!goal) {
      return;
    }

    const sessionToken = await getSessionToken();

    if (!sessionToken) {
      return;
    }

    const result = await savingsGoalService.tryUpdateGoal(
      goal,
      editName,
      editTarget,
      editNote,
      sessionToken
    );

    if (!result.ok) {
      setFormError(result.message);
      return;
    }

    setGoals(
      goals.map(function (item) {
        if (item.id === id) {
          return result.goal;
        }
        return item;
      })
    );
    setEditingId(null);
    setFormError("");
  }

  async function handleCompleteGoal(id: number) {
    const goal = goals.find(function (item) {
      return item.id === id;
    });

    if (!goal) {
      return;
    }

    try {
      const sessionToken = await getSessionToken();

      if (!sessionToken) {
        return;
      }

      const updatedGoal = await savingsGoalService.completeGoal(goal, sessionToken);
      setGoals(
        goals.map(function (item) {
          if (item.id === id) {
            return updatedGoal;
          }
          return item;
        })
      );
      setFormError("");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not update the savings goal.";
      setFormError(message);
    }
  }

  const totals = savingsGoalService.getGoalTotals(goals);

  return {
    goals,
    goalName,
    setGoalName,
    goalTarget,
    setGoalTarget,
    goalNote,
    setGoalNote,
    addAmounts,
    setAddAmounts,
    formError,
    editingId,
    setEditingId,
    editName,
    setEditName,
    editTarget,
    setEditTarget,
    editNote,
    setEditNote,
    handleAddGoal,
    handleRemoveGoal,
    handleAddMoney,
    startEditGoal,
    handleSaveEdit,
    handleCompleteGoal,
    totals,
  };
}
