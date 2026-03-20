import express from "express";
import cors from "cors";
import propertyAgentRoutes from "./routes/propertyAgent.routes";
import { notFound } from "./middleware/notFound";
import { errorHandler } from "./middleware/errorHandler";

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.use("/api/property-agents", propertyAgentRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
};