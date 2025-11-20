import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

import { db } from "@/db";

const baseURL =
  process.env.BETTER_AUTH_URL ??
  process.env.NEXT_PUBLIC_SITE_URL ??
  "http://localhost:3000";

const secret = process.env.BETTER_AUTH_SECRET ?? "dev-secret-placeholder";
const signupEnabled = process.env.SIGNUP_ENABLED === "true";

if (!process.env.BETTER_AUTH_SECRET && process.env.NODE_ENV === "production") {
  console.warn(
    "BETTER_AUTH_SECRET is not set. Falling back to an insecure placeholder. Set it in production environments."
  );
}

export const auth = betterAuth({
  appName: "AI Agency Admin",
  baseURL,
  secret,
  emailAndPassword: {
    enabled: true,
    disableSignUp: !signupEnabled,
  },
  database: drizzleAdapter(db, {
    provider: "sqlite",
    usePlural: true,
  }),
  plugins: [nextCookies()],
});
