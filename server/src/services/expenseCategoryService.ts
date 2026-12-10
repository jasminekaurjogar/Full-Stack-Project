import prisma from "../prisma.js";

// Talks to the database through Prisma.
// The controller does not call Prisma itself.

export function getAllCategories() {
  return prisma.expenseCategory.findMany({
    orderBy: { id: "asc" },
  });
}

export function getCategoryById(id: number) {
  return prisma.expenseCategory.findUnique({
    where: { id: id },
  });
}

export function createCategory(
  name: string,
  budget: number,
  description: string,
  image: string,
) {
  return prisma.expenseCategory.create({
    data: {
      name: name,
      budget: budget,
      description: description === "" ? "No description yet." : description,
      image: image,
    },
  });
}

export function updateCategory(
  id: number,
  name: string,
  budget: number,
  description: string,
  image: string,
) {
  return prisma.expenseCategory.update({
    where: { id: id },
    data: {
      name: name,
      budget: budget,
      description: description === "" ? "No description yet." : description,
      image: image,
    },
  });
}

export function deleteCategory(id: number) {
  return prisma.expenseCategory.delete({
    where: { id: id },
  });
}
