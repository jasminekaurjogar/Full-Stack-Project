# Project Retrospective

**Project:** Piggy Bank  
**Team Members:** Jasmine Kaur, Sehajpreet Kaur  
**Sprint:** 5 (project retrospective)  
**Date:** December 13, 2026  
**Repository:** https://github.com/jasminekaurjogar/Full-Stack-Project  
**Branch:** `feature/expense-categories-auth`

## Project Summary

Piggy Bank is a student finance app. Sehajpreet owns Savings Goals (`/goals`). I own Expense Categories (`/expenses`). Over five sprints we added pages, shared `savedThisMonth`, a hook/service/repository layer, an Express and Prisma back-end, and the start of Clerk login. This document looks at the whole project, not only this sprint.

Sprint 5 Clerk login is in the app. On `feature/expense-categories-auth` we have a `User` table, `userId` on both feature tables, Sign in in the nav, and expense category rows scoped to the signed-in Clerk user.

## When the team was most effective

**Splitting the app by resource let us work at the same time.** I stayed in Expense Categories. Sehajpreet stayed in Savings Goals. When we followed that rule, we did not wait on each other. Sprint 2 (`/expenses` vs `/goals`) and Sprint 3 (each person built their own hook, service, and repository) moved faster than Sprint 1, when both of us kept touching the same files.

**Small commits on one branch made reviews possible.** On `feature/expense-categories` I committed one layer at a time: type, 12 test rows, repository, service, hook, then the page. In Sprint 5 I used the same pattern: first `User`, then `userId` on `ExpenseCategory` and `SavingsGoal`, then replace `prisma-client-js`. A teammate can open GitHub and see the order without asking me what changed.

**Naming a requirement and a test in pull request comments actually caught mistakes.** A one-word “good” comment scored 0 in Sprint 1. Later reviews named I.1 or T.3 and one click test, for example “Add $10 on `/goals` still matches Home.” That is how we found missing `savedThisMonth` props after a merge, instead of finding them on Vercel.


**We changed the two pages so they are not copies of each other.** After Sprint 2, Savings Goals stayed cards with progress bars. Expense Categories became a table with row edit and a total strip. Shared `savedThisMonth` still works on both pages, but the layouts are different.

## When the team was least effective

**We treated shared files as “whoever is online can edit them.”** In Sprint 1 my `ExpenseCategories` files were copied into Sehajpreet’s branch and merged through her pull request, so Git credited her commit. In Sprint 3 I edited `SavingsGoals.tsx` to add `useSavedThisMonth` even though that folder is hers. We never wrote a file-owners list in the README, even after we said we would. That created extra diffs and unclear history.

**Merges and branches were messy when we waited until the end.** `feature/sprint-2-expenses` was created by mistake and had to be deleted. After merging `develop`, Vercel failed because `ExpenseCategories` and `Home` were missing `savedThisMonth` props. Pull request #8 was opened with base and compare swapped. GitHub deleted `feature/expense-categories` after merge and the code page showed 404. `npm run build` after every merge would have caught the TypeScript errors before the red Vercel check.

**The data model stayed in two silos until Sprint 5.** `ExpenseCategory` and `SavingsGoal` were separate tables with no shared user. That was fine while we each built our own resource, but it does not match a real app with login. The Sprint 4 interview flagged it. We are fixing it now with `User`, `clerkUserId`, and `userId` on both tables, which is later than it should have been.

**Deprecated Prisma code sat in the repo after we already knew Prisma 7 had a replacement.** `schema.prisma` still used `prisma-client-js` until this sprint. The project is not live, so this was the cheap time to change it. Leaving it would have been a break on the next Prisma update.

## What I will take into the rest of this sprint and into later work

These are the practices I want to keep, the ones I want to stop, and the checks I will use before the Sprint 5 review. Each one has a pass/fail measure.

**1. Keep one owner per folder, including auth files.**  
What went wrong: copying `ExpenseCategories` in Sprint 1, and editing `SavingsGoals.tsx` in Sprint 3. For the rest of Sprint 5 I own `apps/frontend` expense files, expense API files, and the Clerk wiring for expenses. Sehajpreet owns savings files. Pass: `git log --name-only` on `feature/expense-categories-auth` shows 0 of my commits changing her savings components, unless her pull request comment says I may edit that file. I will use this same owner rule on group projects after this course.

**2. Replace a deprecated API in the same sprint we notice it.**  
What went wrong: `prisma-client-js` stayed in the schema after we were already on Prisma 7. If `npx prisma generate` or the docs say a provider is deprecated, I change it before the next pull request. Pass: `schema.prisma` uses `provider = "prisma-client"` (not `prisma-client-js`) on the branch we merge to `develop`. I will run `npx prisma generate` after that change and only push if it exits 0.

**3. Open the pull request with the branches written down, and do not delete the feature branch.**  
What went wrong: swapped base/compare on pull request #8, and a 404 after GitHub deleted the branch. For Sprint 5 the description will include `base: develop`, `compare: feature/expense-categories-auth`, and the file count GitHub shows. Pass: that count is greater than 0, Sehajpreet comments with one requirement id (T.1, T.2, or I.1) and one test she clicked, and after merge `git ls-remote --heads origin` still lists `feature/expense-categories-auth`. We will not click Delete branch.

**4. Run `npm run build` after merge and before push.**  
What went wrong: Vercel went red after a `develop` merge even though Git reported no conflicts. Before the Sprint 5 `develop` pull request I will run `npm run build` on this branch and paste “build exit 0” in the test plan. Pass: that line is in the pull request, and we do not open `develop` into `main` until the same command works on `develop`.
