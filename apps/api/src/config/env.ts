import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    PORT: z.coerce.number().default(5000),
    NODE_ENV: z
        .enum(["development", "production", "test"])
        .default("development"),

    GEMINI_API_KEY: z.string().min(1),
    GEMINI_MODEL: z.string().min(1),

    DATABASE_URL: z.string().min(1),
    REDIS_URL: z.string().min(1),

    CLIENT_URL: z.string().url()
});

export const env = envSchema.parse(process.env);