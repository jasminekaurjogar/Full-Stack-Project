import { Request, Response, NextFunction } from "express";

// Last stop. If a controller calls next(error), this sends the error.
function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error(err.message);
  res.status(500).json({ message: err.message });
}

export default errorHandler;
