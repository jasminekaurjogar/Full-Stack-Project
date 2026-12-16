-- Add a nullable Clerk user link to each savings goal.
-- Existing rows can stay null until they are updated by signed-in users.
ALTER TABLE "SavingsGoal"
ADD COLUMN "userId" TEXT;

ALTER TABLE "SavingsGoal"
ADD CONSTRAINT "SavingsGoal_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id")
ON DELETE SET NULL
ON UPDATE CASCADE;

CREATE INDEX "SavingsGoal_userId_idx" ON "SavingsGoal"("userId");
