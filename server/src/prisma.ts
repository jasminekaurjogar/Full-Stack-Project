import { PrismaClient } from "@prisma/client";

// One Prisma client for the whole back-end.
// Routes will use this later. The page does not talk to the database yet.
const prisma = new PrismaClient();

export default prisma;
