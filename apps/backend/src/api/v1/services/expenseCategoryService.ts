import prisma from "../../../../prisma/client";

// The service asks Prisma to read or save a row.
// Every query uses userId so one person cannot see another person's list.

export function fetchAllExpenseCategories(userId: number) {
  return prisma.expenseCategory.findMany({
    where: { userId: userId },
    orderBy: { id: "asc" },
  });
}

export function fetchExpenseCategoryById(id: number, userId: number) {
  return prisma.expenseCategory.findFirst({
    where: { id: id, userId: userId },
  });
}

export function createExpenseCategory(
  userId: number,
  category: {
    name: string;
    budget: number;
    description?: string;
    image?: string;
  },
) {
  return prisma.expenseCategory.create({
    data: {
      userId: userId,
      name: category.name,
      budget: category.budget,
      description:
        category.description && category.description !== ""
          ? category.description
          : "No description yet.",
      image: category.image || "/expenses/school-supplies.png",
    },
  });
}

export async function updateExpenseCategory(
  id: number,
  userId: number,
  category: {
    name: string;
    budget: number;
    description?: string;
    image?: string;
  },
) {
  const existing = await fetchExpenseCategoryById(id, userId);

  if (!existing) {
    return null;
  }

  return prisma.expenseCategory.update({
    where: { id: id },
    data: {
      name: category.name,
      budget: category.budget,
      description:
        category.description && category.description !== ""
          ? category.description
          : "No description yet.",
      image: category.image || "/expenses/school-supplies.png",
    },
  });
}

export async function deleteExpenseCategory(id: number, userId: number) {
  const existing = await fetchExpenseCategoryById(id, userId);

  if (!existing) {
    return false;
  }

  await prisma.expenseCategory.delete({
    where: { id: id },
  });

  return true;
}
