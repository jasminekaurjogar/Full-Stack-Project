import Joi from "joi";

// The shape of a savings goal sent by the React form.
export const savingsGoalSchema = Joi.object({
  name: Joi.string().required().messages({
    "string.empty": "Name cannot be empty",
  }),
  target: Joi.number().positive().required(),
  saved: Joi.number().min(0).optional(),
  image: Joi.string().optional(),
  note: Joi.string().required().messages({
    "string.empty": "Description cannot be empty",
  }),
});
