import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import helmet from "helmet";

export function createApp(frontendOrigin: string) {
  const app = express();

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({ origin: frontendOrigin, credentials: true }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_request, response) => {
    response.json({ status: "ok" });
  });

  const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
    console.error("Unhandled request error", {
      name: error instanceof Error ? error.name : "Error",
    });
    response.status(500).json({ error: "Internal server error" });
  };
  app.use(errorHandler);

  return app;
}
