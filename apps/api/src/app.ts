import express from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env.js";
import heathRoutes from "./modules/health/health.routes.js";

const app = express();

app.use(helmet());

app.use(
    cors({
        origin: env.CLIENT_URL,
        credentials: true
    })
);

app.use(express.json({ limit: "1mb"}));

app.use("/api/v1/health", heathRoutes);

export default app;