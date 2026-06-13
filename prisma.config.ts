import { config } from "dotenv";

config({ path: ".env" });
config({ path: ".env.local", override: true });

import { defineConfig } from "prisma/config";

// Para db push / migrate usa DIRECT_URL (puerto 5432).
// Para la app en runtime usa DATABASE_URL (pooler 6543).
const databaseUrl =
  process.env["DIRECT_URL"] ?? process.env["DATABASE_URL"];

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: databaseUrl,
  },
});
