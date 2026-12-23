import express from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env.js";
import heathRoutes from "./modules/health/health.routes.js";
import userRoutes from "./modules/users/user.routes.js";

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
app.use("/api/v1/users", userRoutes);

export default app;