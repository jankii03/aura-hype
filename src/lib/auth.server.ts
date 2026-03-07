// Server-side authentication utilities
// Password is set via ADMIN_PASSWORD environment variable

const SESSION_COOKIE_NAME = "admin_session";
const SESSION_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

// Simple session store (in production, consider using KV or D1)
// For Cloudflare Workers, sessions are validated per-request via signed tokens
interface SessionData {
	expiresAt: number;
}

function getAdminPassword(): string | null {
	const g = globalThis as any;

	// Try multiple ways to access the secret on Cloudflare
	const password =
		g.cloudflare?.env?.ADMIN_PASSWORD ||
		g.__env__?.ADMIN_PASSWORD ||
		g.ADMIN_PASSWORD ||
		g.process?.env?.ADMIN_PASSWORD ||
		(typeof process !== 'undefined' ? process.env?.ADMIN_PASSWORD : null) ||
		null;

	return password;
}

// Create a signed session token
function createSessionToken(expiresAt: number, secret: string): string {
	const data = JSON.stringify({ expiresAt });
	const encoder = new TextEncoder();
	// Simple HMAC-like signature using the secret
	const signature = btoa(
		String.fromCharCode(
			...new Uint8Array(
				encoder.encode(data + secret).reduce((acc, byte, i) => {
					acc[i % 32] = (acc[i % 32] || 0) ^ byte;
					return acc;
				}, new Array(32).fill(0))
			)
		)
	);
	return btoa(JSON.stringify({ data, signature }));
}

// Verify and decode a session token
function verifySessionToken(
	token: string,
	secret: string
): SessionData | null {
	try {
		const { data, signature } = JSON.parse(atob(token));
		const expectedSignature = btoa(
			String.fromCharCode(
				...new Uint8Array(
					new TextEncoder()
						.encode(data + secret)
						.reduce((acc, byte, i) => {
							acc[i % 32] = (acc[i % 32] || 0) ^ byte;
							return acc;
						}, new Array(32).fill(0))
				)
			)
		);

		if (signature !== expectedSignature) {
			return null;
		}

		const sessionData: SessionData = JSON.parse(data);
		if (sessionData.expiresAt < Date.now()) {
			return null;
		}

		return sessionData;
	} catch {
		return null;
	}
}

export function validatePassword(password: string): boolean {
	const adminPassword = getAdminPassword();
	if (!adminPassword) {
		console.error("ADMIN_PASSWORD environment variable is not set");
		return false;
	}
	// Constant-time comparison to prevent timing attacks
	if (password.length !== adminPassword.length) {
		return false;
	}
	let result = 0;
	for (let i = 0; i < password.length; i++) {
		result |= password.charCodeAt(i) ^ adminPassword.charCodeAt(i);
	}
	return result === 0;
}

export function createSession(): {
	cookie: string;
	expiresAt: Date;
} {
	const adminPassword = getAdminPassword();
	if (!adminPassword) {
		throw new Error("ADMIN_PASSWORD not configured");
	}

	const expiresAt = Date.now() + SESSION_DURATION_MS;
	const token = createSessionToken(expiresAt, adminPassword);
	const expiresDate = new Date(expiresAt);

	const cookie = `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Strict; Expires=${expiresDate.toUTCString()}${
		process.env.NODE_ENV === "production" ? "; Secure" : ""
	}`;

	return { cookie, expiresAt: expiresDate };
}

export function clearSessionCookie(): string {
	return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Expires=Thu, 01 Jan 1970 00:00:00 GMT`;
}

export function isAuthenticated(request: Request): boolean {
	const adminPassword = getAdminPassword();
	if (!adminPassword) {
		return false;
	}

	const cookieHeader = request.headers.get("Cookie");
	if (!cookieHeader) {
		return false;
	}

	const cookies = Object.fromEntries(
		cookieHeader.split(";").map((c) => {
			const [key, ...value] = c.trim().split("=");
			return [key, value.join("=")];
		})
	);

	const sessionToken = cookies[SESSION_COOKIE_NAME];
	if (!sessionToken) {
		return false;
	}

	const session = verifySessionToken(sessionToken, adminPassword);
	return session !== null;
}

export function requireAuth(request: Request): Response | null {
	if (!isAuthenticated(request)) {
		return new Response(JSON.stringify({ error: "Unauthorized" }), {
			status: 401,
			headers: { "Content-Type": "application/json" },
		});
	}
	return null;
}
