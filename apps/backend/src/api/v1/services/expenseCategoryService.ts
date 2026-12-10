import prisma from "../../../../prisma/client";

// The service asks Prisma to read or save a row.
// Prisma sends the SQL to PostgreSQL.

export function fetchAllExpenseCategories() {
  return prisma.expenseCategory.findMany({
    orderBy: { id: "asc" },
  });
}

export function fetchExpenseCategoryById(id: number) {
  return prisma.expenseCategory.findUnique({
    where: { id: id },
  });
}

export function createExpenseCategory(category: {
  name: string;
  budget: number;
  description?: string;
  image?: string;
}) {
  return prisma.expenseCategory.create({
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

export function updateExpenseCategory(
  id: number,
  category: {
    name: string;
    budget: number;
    description?: string;
    image?: string;
  },
) {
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

export function deleteExpenseCategory(id: number) {
  return prisma.expenseCategory.delete({
    where: { id: id },
  });
}
