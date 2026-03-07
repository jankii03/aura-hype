import { createFileRoute } from "@tanstack/react-router";
import {
	validatePassword,
	createSession,
	clearSessionCookie,
} from "@/lib/auth.server";

export const Route = createFileRoute("/api/admin-login")({
	server: {
		handlers: {
			POST: async ({ request }) => {
				try {
					const body = await request.json();
					const { password } = body as { password?: string };

					if (!password) {
						return new Response(
							JSON.stringify({ error: "Password required" }),
							{
								status: 400,
								headers: { "Content-Type": "application/json" },
							}
						);
					}

					if (!validatePassword(password)) {
						// Add delay to prevent brute force
						await new Promise((resolve) => setTimeout(resolve, 1000));
						return new Response(
							JSON.stringify({ error: "Invalid password" }),
							{
								status: 401,
								headers: { "Content-Type": "application/json" },
							}
						);
					}

					const { cookie } = createSession();

					return new Response(JSON.stringify({ success: true }), {
						status: 200,
						headers: {
							"Content-Type": "application/json",
							"Set-Cookie": cookie,
						},
					});
				} catch (error) {
					return new Response(
						JSON.stringify({ error: "Invalid request" }),
						{
							status: 400,
							headers: { "Content-Type": "application/json" },
						}
					);
				}
			},
		},
	},
});
