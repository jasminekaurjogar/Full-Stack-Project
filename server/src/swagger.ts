// OpenAPI notes for Swagger UI at /api-docs
const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Piggy Bank API",
    version: "1.0.0",
    description: "Expense category routes for Sprint 4.",
  },
  servers: [
    {
      url: "http://localhost:3001",
    },
  ],
  paths: {
    "/api/expense-categories": {
      get: {
        summary: "Get every expense category",
        responses: {
          "200": { description: "List of categories" },
        },
      },
      post: {
        summary: "Add an expense category",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "budget"],
                properties: {
                  name: { type: "string", example: "Food" },
                  budget: { type: "number", example: 250 },
                  description: { type: "string" },
                  image: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          "201": { description: "Category created" },
          "400": { description: "Bad request" },
        },
      },
    },
    "/api/expense-categories/{id}": {
      get: {
        summary: "Get one expense category",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "200": { description: "One category" },
          "404": { description: "Not found" },
        },
      },
      put: {
        summary: "Update an expense category",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "budget"],
                properties: {
                  name: { type: "string" },
                  budget: { type: "number" },
                  description: { type: "string" },
                  image: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Category updated" },
          "400": { description: "Bad request" },
          "404": { description: "Not found" },
        },
      },
      delete: {
        summary: "Delete an expense category",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "204": { description: "Category removed" },
          "404": { description: "Not found" },
        },
      },
    },
  },
};

export default swaggerDocument;
