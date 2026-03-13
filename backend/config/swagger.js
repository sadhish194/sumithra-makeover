const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Sumithra Makeover API",
      version: "1.0.0",
      description:
        "REST API for Sumithra Makeover Beauty Studio — manages services, offers, gallery, appointments, and contact inquiries.",
      contact: {
        name: "Sumithra Makeover",
        email: "admin@sumithramakeover.com",
      },
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Development Server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [],
  },
  apis: ["./routes/*.js", "./models/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
