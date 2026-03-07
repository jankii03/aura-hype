import { createFileRoute } from "@tanstack/react-router";
import { isAuthenticated } from "@/lib/auth.server";

export const Route = createFileRoute("/api/admin-auth-check")({
	server: {
		handlers: {
			GET: async ({ request }) => {
				const authenticated = isAuthenticated(request);

				return new Response(
					JSON.stringify({ authenticated }),
					{
						status: 200,
						headers: { "Content-Type": "application/json" },
					}
				);
			},
		},
	},
});
