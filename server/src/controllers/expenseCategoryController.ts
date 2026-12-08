import type { Request, Response } from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
} from "../services/expenseCategoryService.js";

// Reads the request, calls the service, then sends JSON back.

export async function getAll(req: Request, res: Response) {
  const categories = await getAllCategories();
  res.json(categories);
}

export async function getOne(req: Request, res: Response) {
  const id = Number(req.params.id);
  const category = await getCategoryById(id);

  if (!category) {
    res.status(404).json({ error: "That category is not on the list." });
    return;
  }

  res.json(category);
}

export async function create(req: Request, res: Response) {
  try {
    const category = await createCategory(
      req.body.name,
      req.body.budget,
      req.body.description,
      req.body.image,
    );
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ error: "That category is already on the list." });
  }
}

export async function update(req: Request, res: Response) {
  const id = Number(req.params.id);

  try {
    const category = await updateCategory(
      id,
      req.body.name,
      req.body.budget,
      req.body.description,
      req.body.image,
    );
    res.json(category);
  } catch (error) {
    res.status(404).json({ error: "That category is not on the list." });
  }
}

export async function remove(req: Request, res: Response) {
  const id = Number(req.params.id);

  try {
    await deleteCategory(id);
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ error: "That category is not on the list." });
  }
}
