import Joi from "joi";

// The shape of an expense category sent by the React form.
export const expenseCategorySchema = Joi.object({
  name: Joi.string().required().messages({
    "string.empty": "Please enter a category name.",
  }),
  budget: Joi.number().positive().required(),
  description: Joi.string().optional().allow(""),
  image: Joi.string().optional().allow(""),
});
