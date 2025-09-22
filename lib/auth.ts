import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db"; // your drizzle instance
import { account, session, user, verification } from "@/db/schema/auth";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg", // or "mysql", "sqlite"
        schema: {
            user: user,
            account: account,
            session: session,
            verification: verification,
        }
    }),
    emailAndPassword: {
        enabled: true,
    },
    plugins: [
        {
            id: "role-based-access",
            hooks: {
                before: [
                    {
                        matcher(context) {
                            // Check if the request is for a protected route
                            return context.path.startsWith("/dashboard");
                        },
                        handler(request) {
                            // This would be implemented in the API routes
                            return request;
                        }
                    }
                ]
            }
        }
    ]
});