import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Package, LogOut, Home } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AuthGuard } from "@/components/admin/AuthGuard";

export const Route = createFileRoute("/admin/")({
	component: AdminDashboard,
});

function AdminDashboard() {
	const navigate = useNavigate();

	const handleLogout = async () => {
		await fetch("/api/admin-logout", { method: "POST" });
		navigate({ to: "/admin/login" });
	};

	return (
		<AuthGuard>
			<div className="min-h-screen bg-background">
				<div className="container mx-auto py-8 px-4">
					<div className="flex items-center justify-between mb-8">
						<h1 className="text-3xl font-bold">Admin Dashboard</h1>
						<div className="flex gap-2">
							<Button variant="outline" asChild>
								<Link to="/">
									<Home className="h-4 w-4 mr-2" />
									Ir a Tienda
								</Link>
							</Button>
							<Button variant="outline" onClick={handleLogout}>
								<LogOut className="h-4 w-4 mr-2" />
								Logout
							</Button>
						</div>
					</div>

				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					<Link to="/admin/products">
						<Card className="hover:border-primary transition-colors cursor-pointer">
							<CardHeader className="flex flex-row items-center gap-4">
								<Package className="h-8 w-8" />
								<CardTitle>Products</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-muted-foreground">
									Manage your product catalog. Add, edit, or remove products.
								</p>
							</CardContent>
						</Card>
					</Link>
				</div>
			</div>
		</div>
		</AuthGuard>
	);
}
