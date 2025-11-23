import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Project & Member API",
      version: "1.0.0",
      description: "API documentation for Project Management application",
    },
    servers: [
      { url: "http://localhost:3001" },
      { url: "https://project-management-nodejs.onrender.com" },
    ],
    components: {
      schemas: {
        Member: {
          type: "object",
          required: ["name"],
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            email: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Project: {
          type: "object",
          required: ["name", "owner"],
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            description: { type: "string" },
            owner: { type: "string" },
            members: { type: "array", items: { type: "string" } },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean" },
            message: { type: "string" },
            errorCode: { type: "string", nullable: true },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

export const swaggerDocs = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
