import { createAuthClient } from "better-auth/react";
import { clientEnv } from "@/config/env/client";

const baseUrl =
  clientEnv.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000";
if (!baseUrl) {
  throw new Error("NEXT_PUBLIC_BETTER_AUTH_URL is not defined");
}
export const authClient = createAuthClient({
  /** The base URL of the server (optional if you're using the same domain) */
  baseURL: baseUrl,
});
