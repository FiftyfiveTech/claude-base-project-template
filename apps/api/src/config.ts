// The only place in this app that reads process.env. Every other module
// imports `config` from here, so a missing variable fails loudly at
// startup instead of surfacing as `undefined` deep in a request handler.

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    console.error(`Missing required environment variable: ${name}`);
    process.exit(1);
  }
  return value;
}

export const config = {
  port: Number(requireEnv("PORT")),
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  databaseUrl: requireEnv("DATABASE_URL"),
};
