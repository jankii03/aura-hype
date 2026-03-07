import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { isAuthenticated } from "@/lib/auth.server";

// Context type for tRPC
export interface Context {
	request: Request;
}

const t = initTRPC.context<Context>().create({
	transformer: superjson,
});

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;

// Protected procedure that requires admin authentication
export const protectedProcedure = t.procedure.use(async ({ ctx, next }) => {
	if (!ctx.request || !isAuthenticated(ctx.request)) {
		throw new TRPCError({
			code: "UNAUTHORIZED",
			message: "You must be logged in as admin to perform this action",
		});
	}
	return next();
});
