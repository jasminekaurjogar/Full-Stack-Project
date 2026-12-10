import prisma from "../../../../prisma/client";

// The service asks Prisma to read or insert a row.
// Prisma sends the SQL to PostgreSQL.

export function fetchAllSavingsGoals() {
  return prisma.savingsGoal.findMany();
}

export function createSavingsGoal(goal: {
  name: string;
  target: number;
  saved?: number;
  image?: string;
  note: string;
}) {
  return prisma.savingsGoal.create({
    data: {
      name: goal.name,
      target: goal.target,
      saved: goal.saved || 0,
      image: goal.image || "/savings/new-goal.png",
      note: goal.note,
    },
  });
}

export function updateSavingsGoal(
  id: number,
  goal: {
    name: string;
    target: number;
    saved?: number;
    image?: string;
    note: string;
  }
) {
  return prisma.savingsGoal.update({
    where: {
      id: id,
    },
    data: {
      name: goal.name,
      target: goal.target,
      saved: goal.saved,
      image: goal.image,
      note: goal.note,
    },
  });
}
