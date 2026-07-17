import { betterAuth } from "better-auth";
import { admin } from "better-auth/plugins"

export const auth = betterAuth({
  baseURL: "http://localhost:3000/",
  emailAndPassword: { enabled: true },
  plugins: [
    admin()
  ]
});
