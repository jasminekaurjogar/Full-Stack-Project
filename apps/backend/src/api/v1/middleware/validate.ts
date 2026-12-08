import { Request, Response, NextFunction } from "express";
import { ObjectSchema } from "joi";

// Check the JSON body. If it is bad, stop here.
// If it is good, call next() so the controller can run.
export function validateRequest(schema: ObjectSchema) {
  return function (req: Request, res: Response, next: NextFunction) {
    const result = schema.validate(req.body);

    if (result.error) {
      res.status(400).json({ message: result.error.message });
      return;
    }

    next();
  };
}
