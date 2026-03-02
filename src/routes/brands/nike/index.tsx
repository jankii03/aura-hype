import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, ChevronLeft, Menu, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { luxuryBrands, sneakerBrands, estiloUrbanoBrands, gorrasBrands, accesoriosBrands, carterasBrands, cadenasBrands, pulserasBrands, perfumesBrands } from "@/data/brands";
import { useSearch } from "@/components/SearchModal";
import { FilterPanel } from "@/components/FilterPanel";
import { useTRPC } from "@/integrations/trpc/react";
import { isCloudflare } from "@/integrations/tanstack-query/root-provider";
import { getImageUrl } from "@/lib/utils";

interface Product {
	id: number;
	name: string;
	price: string;
	image: string;
	brand: string;
}

export const Route = createFileRoute("/brands/nike/")({
	component: NikePage,
	loader: async ({ context }) => {
		// Skip SSR prefetching on Cloudflare - client will fetch after hydration
		if (isCloudflare()) {
			return;
		}
		await context.queryClient.prefetchQuery(
			context.trpc.products.list.queryOptions({ brand: "Nike" }),
		);
	},
});

function NikePage() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isFilterOpen, setIsFilterOpen] = useState(false);
	const [isCarterasOpen, setIsCarterasOpen] = useState(true);
	const [isCadenasOpen, setIsCadenasOpen] = useState(true);
	const [isPulserasOpen, setIsPulserasOpen] = useState(true);
	const [isPerfumesOpen, setIsPerfumesOpen] = useState(true);
	const [isHeaderVisible, setIsHeaderVisible] = useState(true);
	const [lastScrollY, setLastScrollY] = useState(0);

	// Read category from URL query parameter
	const urlParams = new URLSearchParams(window.location.search);
	const urlCategory = urlParams.get('category');

	const [filters, setFilters] = useState({
		category: urlCategory as string | null,
		gender: null as string | null,
		tags: [] as string[],
	});
	const { openSearch } = useSearch();
	const trpc = useTRPC();

	const { data } = useQuery(
		trpc.products.list.queryOptions({
			brand: "Nike",
			...(filters.gender && { gender: filters.gender }),
			...(filters.category && { category: filters.category }),
			...(filters.tags.length > 0 && { tags: filters.tags }),
			// Exclude Carteras products unless specifically filtering for them
			...(!filters.category && { excludeCategory: "Carteras" }),
		}),
	);
	const products = (data ?? []) as Product[];

	useEffect(() => {
		const handleScroll = () => {
			const currentScrollY = window.scrollY;
			if (currentScrollY < lastScrollY || currentScrollY < 100) {
				setIsHeaderVisible(true);
			} else if (currentScrollY > lastScrollY && currentScrollY > 100) {
				setIsHeaderVisible(false);
			}
			setLastScrollY(currentScrollY);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, [lastScrollY]);

	const hasActiveFilters =
		filters.category !== null ||
		filters.gender !== null ||
		filters.tags.length > 0;

	return (
		<div className="min-h-screen text-white relative">
			<FilterPanel
				isOpen={isFilterOpen}
				onClose={() => setIsFilterOpen(false)}
				filters={filters}
				onFilterChange={setFilters}
			/>

			{isMenuOpen && (
				<div className="fixed inset-0 bg-black/50 z-[9999]" onClick={() => setIsMenuOpen(false)}>
					<div className="absolute left-0 top-0 h-full w-80 bg-white text-black overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
						<button onClick={() => setIsMenuOpen(false)} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full" type="button">
							<X className="w-6 h-6" />
						</button>
						<div className="p-6 pt-16">
							<div className="mb-8">
								<h2 className="text-xl font-bold mb-4 uppercase tracking-wide">Zapatos</h2>
								<ul className="space-y-3">
									{sneakerBrands.map((brand) => (
										<li key={brand.path}>
											<Link to={brand.path} className="block hover:text-blue-600 transition-colors uppercase text-sm" onClick={() => setIsMenuOpen(false)}>{brand.name}</Link>
										</li>
									))}
								</ul>
							</div>
							<div className="mb-8">
								<h2 className="text-xl font-bold mb-4 uppercase tracking-wide">Marcas de Lujo</h2>
								<ul className="space-y-3">
									{luxuryBrands.map((brand) => (
										<li key={brand.path}>
											<Link to={brand.path} className="block hover:text-blue-600 transition-colors uppercase text-sm" onClick={() => setIsMenuOpen(false)}>{brand.name}</Link>
										</li>
									))}
								</ul>
							</div>
							<div className="mb-8">
								<h2 className="text-xl font-bold mb-4 uppercase tracking-wide">Estilo Urbano</h2>
								<ul className="space-y-3">
									{estiloUrbanoBrands.map((brand) => (
										<li key={brand.path}>
											<Link to={brand.path} className="block hover:text-blue-600 transition-colors uppercase text-sm" onClick={() => setIsMenuOpen(false)}>{brand.name}</Link>
										</li>
									))}
								</ul>
							</div>
							<div className="mb-8">
								<h2 className="text-xl font-bold mb-4 uppercase tracking-wide">Gorras</h2>
								<ul className="space-y-3">
									{gorrasBrands.map((brand) => (
										<li key={brand.path}>
											<Link to={brand.path} className="block hover:text-blue-600 transition-colors uppercase text-sm" onClick={() => setIsMenuOpen(false)}>{brand.name}</Link>
										</li>
									))}
								</ul>
							</div>
							<div className="mb-8">
								<h2 className="text-xl font-bold mb-4 uppercase tracking-wide">Accesorios</h2>
								<ul className="space-y-3">
									{accesoriosBrands.map((brand) => (
										<li key={brand.path}>
											<Link to={brand.path} className="block hover:text-blue-600 transition-colors uppercase text-sm" onClick={() => setIsMenuOpen(false)}>{brand.name}</Link>
										</li>
									))}
									<li>
										<button
											onClick={() => setIsCarterasOpen(!isCarterasOpen)}
											className="w-full flex items-center justify-between hover:text-blue-600 transition-colors uppercase text-sm font-medium py-1"
											type="button"
										>
											<span>Carteras</span>
											<ChevronDown className={`w-4 h-4 transition-transform ${isCarterasOpen ? "rotate-180" : ""}`} />
										</button>
										{isCarterasOpen && (
											<ul className="mt-2 ml-4 space-y-2 border-l-2 border-gray-200 pl-3">
												{carterasBrands.map((brand) => (
													<li key={brand.path}>
														<a href={`${brand.path}?category=Carteras`} className="block hover:text-blue-600 transition-colors text-sm" onClick={() => setIsMenuOpen(false)}>{brand.name}</a>
													</li>
												))}
											</ul>
										)}
									</li>
									<li>
										<button
											onClick={() => setIsCadenasOpen(!isCadenasOpen)}
											className="w-full flex items-center justify-between hover:text-blue-600 transition-colors uppercase text-sm font-medium py-1"
											type="button"
										>
											<span>Cadenas</span>
											<ChevronDown className={`w-4 h-4 transition-transform ${isCadenasOpen ? "rotate-180" : ""}`} />
										</button>
										{isCadenasOpen && (
											<ul className="mt-2 ml-4 space-y-2 border-l-2 border-gray-200 pl-3">
												{cadenasBrands.map((brand) => (
													<li key={brand.path}>
														<a href={`${brand.path}?category=Cadenas`} className="block hover:text-blue-600 transition-colors text-sm" onClick={() => setIsMenuOpen(false)}>{brand.name}</a>
													</li>
												))}
											</ul>
										)}
									</li>
									<li>
										<button
											onClick={() => setIsPulserasOpen(!isPulserasOpen)}
											className="w-full flex items-center justify-between hover:text-blue-600 transition-colors uppercase text-sm font-medium py-1"
											type="button"
										>
											<span>Pulseras</span>
											<ChevronDown className={`w-4 h-4 transition-transform ${isPulserasOpen ? "rotate-180" : ""}`} />
										</button>
										{isPulserasOpen && (
											<ul className="mt-2 ml-4 space-y-2 border-l-2 border-gray-200 pl-3">
												{pulserasBrands.map((brand) => (
													<li key={brand.path}>
														<a href={`${brand.path}?category=Pulseras`} className="block hover:text-blue-600 transition-colors text-sm" onClick={() => setIsMenuOpen(false)}>{brand.name}</a>
													</li>
												))}
											</ul>
										)}
									</li>
									<li>
										<button
											onClick={() => setIsPerfumesOpen(!isPerfumesOpen)}
											className="w-full flex items-center justify-between hover:text-blue-600 transition-colors uppercase text-sm font-medium py-1"
											type="button"
										>
											<span>Perfumes</span>
											<ChevronDown className={`w-4 h-4 transition-transform ${isPerfumesOpen ? "rotate-180" : ""}`} />
										</button>
										{isPerfumesOpen && (
											<ul className="mt-2 ml-4 space-y-2 border-l-2 border-gray-200 pl-3">
												{perfumesBrands.map((brand) => (
													<li key={brand.path}>
														<a href={`${brand.path}?category=Perfumes`} className="block hover:text-blue-600 transition-colors text-sm" onClick={() => setIsMenuOpen(false)}>{brand.name}</a>
													</li>
												))}
											</ul>
										)}
									</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			)}

			<div className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0" style={{ backgroundImage: "url(/aura-hype-web-background.png)" }} />
			<div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black z-0" />

			<header className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 bg-black/30 backdrop-blur-sm transition-transform duration-300 ${isHeaderVisible ? "translate-y-0" : "-translate-y-full"}`}>
				<div className="flex items-center gap-6">
					<button onClick={() => setIsMenuOpen(true)} className="hover:text-blue-400 transition-colors" type="button"><Menu className="w-6 h-6" /></button>
					<Link to="/" className="hover:text-blue-400 transition-colors"><ChevronLeft className="w-6 h-6" /></Link>
					<button onClick={openSearch} className="hover:text-blue-400 transition-colors" type="button"><Search className="w-6 h-6" /></button>
				</div>
				<button
					onClick={() => setIsFilterOpen(true)}
					className="relative hover:text-blue-400 transition-colors"
					type="button"
				>
					<SlidersHorizontal className="w-6 h-6" />
					{hasActiveFilters && (
						<span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full" />
					)}
				</button>
			</header>

			<main className="relative z-10 container mx-auto px-6 py-12 pt-28">
				<h1 className="text-4xl md:text-6xl font-bold mb-8 uppercase tracking-wider">Nike</h1>

				{products.length === 0 ? (
					<p className="text-gray-400 text-center py-12">No products available for this brand yet.</p>
				) : (
					<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
						{products.map((product) => (
							<Link key={product.id} to="/product/$productId" params={{ productId: String(product.id) }} className="group cursor-pointer">
								<div className="aspect-square bg-gray-800 rounded-lg overflow-hidden mb-3">
									<img src={getImageUrl(product.image)} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
								</div>
								<h3 className="text-sm font-medium mb-1">{product.name}</h3>
								<p className="text-blue-400 font-bold">{product.price}</p>
							</Link>
						))}
					</div>
				)}
			</main>
		</div>
	);
}
