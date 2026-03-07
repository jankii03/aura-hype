import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Plus } from "lucide-react";
import { AuthGuard } from "@/components/admin/AuthGuard";
import { useState } from "react";
import { ProductTable } from "@/components/admin/ProductTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { brandNames } from "@/data/all-brands";
import { productTags } from "@/data/tags";
import { isCloudflare } from "@/integrations/tanstack-query/root-provider";
import { useTRPC } from "@/integrations/trpc/react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/products/")({
	component: ProductsPage,
	loader: async ({ context }) => {
		// Skip SSR prefetching on Cloudflare - client will fetch after hydration
		if (isCloudflare()) {
			return;
		}
		await context.queryClient.prefetchQuery(
			context.trpc.products.list.queryOptions(),
		);
	},
});

const categories = ["Sneakers", "Correr", "Volleyball", "Baloncesto", "Soccer", "Carteras", "Cadenas", "Pulseras", "Perfumes"];
const genders = ["Hombre", "Mujer"];
const calidades = ["Buena", "Exelente", "Original"];

function ProductsPage() {
	const trpc = useTRPC();
	const [search, setSearch] = useState("");
	const [brand, setBrand] = useState<string>("");
	const [gender, setGender] = useState<string>("");
	const [category, setCategory] = useState<string>("");
	const [calidad, setCalidad] = useState<string>("");
	const [priceMax, setPriceMax] = useState<number>(300);
	const [selectedTags, setSelectedTags] = useState<string[]>([]);

	const { data: products = [], refetch } = useQuery(
		trpc.products.list.queryOptions({
			search: search || undefined,
			brand: brand || undefined,
			gender: gender || undefined,
			category: category || undefined,
			calidad: calidad || undefined,
			priceMax: priceMax < 300 ? priceMax : undefined,
			tags: selectedTags.length > 0 ? selectedTags : undefined,
		}),
	);

	const [deletingId, setDeletingId] = useState<number | null>(null);
	const { mutate: deleteProduct } = useMutation({
		...trpc.products.delete.mutationOptions(),
		onMutate: (variables) => {
			setDeletingId(variables.id);
		},
		onSuccess: () => {
			refetch();
			setDeletingId(null);
		},
		onError: () => {
			setDeletingId(null);
		},
	});

	const handleDelete = (id: number) => {
		if (confirm("Are you sure you want to delete this product?")) {
			deleteProduct({ id });
		}
	};

	const toggleTag = (tagValue: string) => {
		setSelectedTags((prev) =>
			prev.includes(tagValue)
				? prev.filter((t) => t !== tagValue)
				: [...prev, tagValue]
		);
	};

	const clearAllFilters = () => {
		setSearch("");
		setBrand("");
		setGender("");
		setCategory("");
		setCalidad("");
		setPriceMax(300);
		setSelectedTags([]);
	};

	const hasActiveFilters =
		search ||
		brand ||
		gender ||
		category ||
		calidad ||
		priceMax < 300 ||
		selectedTags.length > 0;

	return (
		<AuthGuard>
		<div className="min-h-screen bg-background">
			<div className="container mx-auto py-8 px-4">
				<div className="flex items-center gap-4 mb-8">
					<Button variant="ghost" size="icon" asChild>
						<Link to="/admin">
							<ArrowLeft className="h-4 w-4" />
						</Link>
					</Button>
					<h1 className="text-3xl font-bold">Products</h1>
				</div>

				<Card className="mb-6">
					<CardHeader>
						<div className="flex items-center justify-between">
							<CardTitle>Filters</CardTitle>
							<Button asChild>
								<Link to="/admin/products/new">
									<Plus className="h-4 w-4 mr-2" />
									Add Product
								</Link>
							</Button>
						</div>
					</CardHeader>
					<CardContent className="space-y-6">
						{/* Search and Brand */}
						<div className="flex flex-col md:flex-row gap-4">
							<div className="flex-1">
								<Label>Search</Label>
								<Input
									placeholder="Search by name..."
									value={search}
									onChange={(e) => setSearch(e.target.value)}
								/>
							</div>
							<div className="md:w-48">
								<Label>Brand</Label>
								<Select value={brand} onValueChange={setBrand}>
									<SelectTrigger>
										<SelectValue placeholder="All brands" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All brands</SelectItem>
										{brandNames.map((b) => (
											<SelectItem key={b} value={b}>
												{b}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						</div>

						{/* Gender, Category, Calidad */}
						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							<div>
								<Label>Gender</Label>
								<Select value={gender} onValueChange={setGender}>
									<SelectTrigger>
										<SelectValue placeholder="All genders" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All genders</SelectItem>
										{genders.map((g) => (
											<SelectItem key={g} value={g}>
												{g}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
							<div>
								<Label>Category</Label>
								<Select value={category} onValueChange={setCategory}>
									<SelectTrigger>
										<SelectValue placeholder="All categories" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All categories</SelectItem>
										{categories.map((c) => (
											<SelectItem key={c} value={c}>
												{c}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
							<div>
								<Label>Quality</Label>
								<Select value={calidad} onValueChange={setCalidad}>
									<SelectTrigger>
										<SelectValue placeholder="All qualities" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All qualities</SelectItem>
										{calidades.map((q) => (
											<SelectItem key={q} value={q}>
												{q === "Buena" && "Buena (60/100)"}
												{q === "Exelente" && "Exelente (80/100)"}
												{q === "Original" && "Original (100/100)"}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						</div>

						{/* Price Slider */}
						<div>
							<Label>Maximum Price</Label>
							<div className="space-y-3 pt-2">
								<div className="flex items-center justify-between">
									<span className="text-sm font-medium text-muted-foreground">
										$0
									</span>
									<span className="text-lg font-bold text-primary">
										{priceMax >= 300 ? "$300+" : `$${priceMax}`}
									</span>
								</div>
								<input
									type="range"
									min="0"
									max="300"
									step="10"
									value={priceMax}
									onChange={(e) => setPriceMax(Number(e.target.value))}
									className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
								/>
								<div className="flex justify-between text-xs text-muted-foreground">
									<span>$0</span>
									<span>$75</span>
									<span>$150</span>
									<span>$225</span>
									<span>$300+</span>
								</div>
							</div>
						</div>

						{/* Tags */}
						<div>
							<Label>Tags</Label>
							<div className="flex flex-wrap gap-2 mt-2">
								{productTags.map((tag) => {
									const isSelected = selectedTags.includes(tag.value);
									return (
										<button
											key={tag.value}
											type="button"
											onClick={() => toggleTag(tag.value)}
											className={cn(
												"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors border",
												isSelected
													? "bg-primary text-primary-foreground border-primary"
													: "bg-background hover:bg-accent hover:text-accent-foreground border-input"
											)}
										>
											{isSelected && <Check className="h-3 w-3" />}
											{tag.label}
										</button>
									);
								})}
							</div>
							{selectedTags.length > 0 && (
								<p className="text-sm text-muted-foreground mt-2">
									Selected: {selectedTags.length} tag(s)
								</p>
							)}
						</div>

						{/* Clear Filters */}
						{hasActiveFilters && (
							<div className="pt-4 border-t">
								<Button
									variant="outline"
									onClick={clearAllFilters}
									className="w-full md:w-auto"
								>
									Clear all filters
								</Button>
							</div>
						)}
					</CardContent>
				</Card>

				<Card>
					<CardContent className="pt-6">
						<ProductTable
							products={products}
							onDelete={handleDelete}
							isDeleting={deletingId}
						/>
					</CardContent>
				</Card>
			</div>
		</div>
		</AuthGuard>
	);
}
