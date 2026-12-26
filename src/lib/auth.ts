import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

const authURL = process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:5000";

export const authClient = createAuthClient({
  baseURL: authURL,
  basePath: "/api/auth",
  plugins: [jwtClient()],
});
