import { Router } from "express";
import { validateExpenseCategory } from "../middleware/validateExpenseCategory.js";
import {
  create,
  getAll,
  getOne,
  remove,
  update,
} from "../controllers/expenseCategoryController.js";

const router = Router();

router.get("/", getAll);
router.get("/:id", getOne);
router.post("/", validateExpenseCategory, create);
router.put("/:id", validateExpenseCategory, update);
router.delete("/:id", remove);

export default router;
