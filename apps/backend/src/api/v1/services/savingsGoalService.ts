import prisma from "../../../../prisma/client";

// The service asks Prisma to read or insert a row.
// Prisma sends the SQL to PostgreSQL.

export function fetchAllSavingsGoals(userId: string | null) {
  if (!userId) {
    return [];
  }

  return prisma.savingsGoal.findMany({
    where: {
      userId: userId,
    },
    orderBy: {
      id: "asc",
    },
  });
}

export function createSavingsGoal(
  userId: string,
  goal: {
    name: string;
    target: number;
    saved?: number;
    image?: string;
    note: string;
  }
) {
  return prisma.savingsGoal.create({
    data: {
      name: goal.name,
      target: goal.target,
      saved: goal.saved || 0,
      image: goal.image || "/savings/new-goal.png",
      note: goal.note,
      userId: userId,
    },
  });
}

export async function updateSavingsGoal(
  userId: string,
  id: number,
  goal: {
    name: string;
    target: number;
    saved?: number;
    image?: string;
    note: string;
  }
) {
  await prisma.savingsGoal.findFirstOrThrow({
    where: {
      id: id,
      userId: userId,
    },
  });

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

export async function deleteSavingsGoal(userId: string, id: number) {
  await prisma.savingsGoal.findFirstOrThrow({
    where: {
      id: id,
      userId: userId,
    },
  });

  return prisma.savingsGoal.delete({
    where: {
      id: id,
    },
  });
}
