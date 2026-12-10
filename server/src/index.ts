import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import expenseCategoryRoutes from "./routes/expenseCategoryRoutes.js";
import swaggerDocument from "./swagger.js";

// This is the back-end app. The React pages will call it later.
const app = express();
const port = 3001;

// Only the Vite front-end is allowed to call this API.
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.get("/", function (_req, res) {
  res.send("Piggy Bank API is running.");
});

app.use("/api/expense-categories", expenseCategoryRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(port, function () {
  console.log("Server is listening on port " + port);
  console.log("Swagger docs: http://localhost:3001/api-docs");
});
