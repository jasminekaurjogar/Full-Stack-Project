import { getAuth } from "@clerk/express";
import { NextFunction, Request, Response } from "express";
import * as userService from "../services/userService";

type RequestWithUserId = Request & {
  userId?: string | null;
};

// If a request includes a Clerk session token, save that user in our DB.
export async function findOrCreateUser(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  try {
    const auth = getAuth(req);
    const userId = auth.userId;
    const requestWithUserId = req as RequestWithUserId;

    if (userId) {
      const backendUser = await userService.getUserById(userId);

      if (!backendUser) {
        await userService.createUser({ id: userId });
      }
    }

    requestWithUserId.userId = userId || null;
    next();
  } catch (error) {
    next(error);
  }
}
