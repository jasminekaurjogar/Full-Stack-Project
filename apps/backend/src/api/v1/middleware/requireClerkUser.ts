import { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import prisma from "../../../../prisma/client";

// Expense routes need a signed-in Clerk user.
// Clerk userId is a string. Our User table has an int id.
// We find or create the User row, then store that int on res.locals.
export async function requireClerkUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const auth = getAuth(req);

    if (!auth.isAuthenticated || !auth.userId) {
      res.status(401).json({ message: "Please sign in." });
      return;
    }

    const user = await prisma.user.upsert({
      where: { clerkUserId: auth.userId },
      update: {},
      create: { clerkUserId: auth.userId },
    });

    // Int id from our User table. Controllers read this.
    res.locals.dbUserId = user.id;
    next();
  } catch (error) {
    next(error);
  }
}
