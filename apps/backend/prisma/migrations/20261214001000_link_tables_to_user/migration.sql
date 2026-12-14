-- Link savings goals and expense categories to User.

-- Expense names were unique for the whole table. After this, unique
-- is per user, so two people can both have a "Food" category.
DROP INDEX IF EXISTS "ExpenseCategory_name_key";

ALTER TABLE "SavingsGoal" ADD COLUMN "userId" INTEGER;

ALTER TABLE "ExpenseCategory" ADD COLUMN "userId" INTEGER;

CREATE UNIQUE INDEX "ExpenseCategory_userId_name_key" ON "ExpenseCategory"("userId", "name");

ALTER TABLE "SavingsGoal"
ADD CONSTRAINT "SavingsGoal_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "ExpenseCategory"
ADD CONSTRAINT "ExpenseCategory_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
