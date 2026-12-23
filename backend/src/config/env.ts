function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function loadEnv() {
  return {
    nodeEnv: process.env.NODE_ENV ?? "development",
    port: Number(process.env.PORT ?? "4000"),
    databaseUrl: process.env.DATABASE_URL?.trim(),
    frontendOrigin: process.env.FRONTEND_ORIGIN ?? "http://localhost:3000",
    sessionSecret: required("SESSION_SECRET"),
  };
}
