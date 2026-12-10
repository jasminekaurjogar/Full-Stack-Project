import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Same 12 categories as the front-end test data.
// npx prisma db seed puts them into the database.
const startingCategories = [
  {
    name: "Food",
    budget: 250,
    description: "Groceries, coffee, and eating out with friends.",
    image: "/expenses/food.png",
  },
  {
    name: "Transportation",
    budget: 100,
    description: "Bus passes, gas money, and rides to campus.",
    image: "/expenses/transportation.png",
  },
  {
    name: "School Supplies",
    budget: 150,
    description: "Textbooks, notebooks, and other class materials.",
    image: "/expenses/school-supplies.png",
  },
  {
    name: "Entertainment",
    budget: 75,
    description: "Movies, games, and weekend plans.",
    image: "/expenses/entertainment.png",
  },
  {
    name: "Rent",
    budget: 800,
    description: "Monthly share of the apartment rent.",
    image: "/expenses/school-supplies.png",
  },
  {
    name: "Phone",
    budget: 45,
    description: "Cell phone plan and extra data.",
    image: "/expenses/entertainment.png",
  },
  {
    name: "Health",
    budget: 40,
    description: "Prescriptions, vitamins, and clinic visits.",
    image: "/expenses/food.png",
  },
  {
    name: "Clothing",
    budget: 60,
    description: "Clothes and shoes for school and work.",
    image: "/expenses/transportation.png",
  },
  {
    name: "Subscriptions",
    budget: 35,
    description: "Streaming, music, and cloud storage.",
    image: "/expenses/entertainment.png",
  },
  {
    name: "Personal Care",
    budget: 30,
    description: "Haircuts, toiletries, and laundry.",
    image: "/expenses/food.png",
  },
  {
    name: "Gifts",
    budget: 25,
    description: "Birthdays and small gifts for family.",
    image: "/expenses/school-supplies.png",
  },
  {
    name: "Utilities",
    budget: 70,
    description: "Electricity, internet, and water split.",
    image: "/expenses/transportation.png",
  },
];

async function seed() {
  await prisma.expenseCategory.deleteMany();
  await prisma.expenseCategory.createMany({
    data: startingCategories,
  });
  console.log("Seeded 12 expense categories.");
}

seed()
  .catch(function (error) {
    console.error(error);
    process.exit(1);
  })
  .finally(async function () {
    await prisma.$disconnect();
  });
