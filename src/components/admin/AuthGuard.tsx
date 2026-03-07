import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

interface AuthGuardProps {
	children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
	const navigate = useNavigate();
	const [isChecking, setIsChecking] = useState(true);
	const [isAuthenticated, setIsAuthenticated] = useState(false);

	useEffect(() => {
		const checkAuth = async () => {
			try {
				const response = await fetch("/api/admin-auth-check");
				const data = await response.json();

				if (data.authenticated) {
					setIsAuthenticated(true);
				} else {
					navigate({ to: "/admin/login" });
				}
			} catch {
				navigate({ to: "/admin/login" });
			} finally {
				setIsChecking(false);
			}
		};

		checkAuth();
	}, [navigate]);

	if (isChecking) {
		return (
			<div className="min-h-screen bg-background flex items-center justify-center">
				<Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
			</div>
		);
	}

	if (!isAuthenticated) {
		return null;
	}

	return <>{children}</>;
}
