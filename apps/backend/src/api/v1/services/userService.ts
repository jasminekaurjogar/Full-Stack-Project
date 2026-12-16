import prisma from "../../../../prisma/client";

// Our app stores the Clerk user id so we can connect app data to a user.
export function getUserById(id: string) {
  return prisma.user.findUnique({
    where: {
      id: id,
    },
  });
}

export function createUser(user: { id: string }) {
  return prisma.user.create({
    data: {
      id: user.id,
    },
  });
}
