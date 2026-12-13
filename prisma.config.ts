// Prisma CLI config (migrate, generate, seed).
// Loads env vars the same way Next.js does, so DATABASE_URL / DIRECT_URL
// come from .env.local locally and from Vercel's env settings when deployed.
import { loadEnvConfig } from "@next/env";
import { defineConfig } from "prisma/config";

loadEnvConfig(process.cwd());

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Migrations need the unpooled connection; the app uses the pooled DATABASE_URL.
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
  },
});
