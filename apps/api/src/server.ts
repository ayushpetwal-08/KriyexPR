import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.PORT, () => {
    console.log(`ReviewPilot API running on port ${env.PORT}`);
});

process.on("SIGTERM", () => {
    server.close(() => {
        console.log("Server closed");
        process.exit(0);
    });
});