import { Check, SlidersHorizontal, X } from "lucide-react";
import { productTags } from "@/data/tags";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface FilterPanelProps {
	isOpen: boolean;
	onClose: () => void;
	filters: {
		category: string | null;
		gender: string | null;
		calidad: string | null;
		priceMax: number | null;
		tags: string[];
	};
	onFilterChange: (filters: {
		category: string | null;
		gender: string | null;
		calidad: string | null;
		priceMax: number | null;
		tags: string[];
	}) => void;
}

const categories = ["Sneakers", "Correr", "Volleyball", "Baloncesto", "Soccer", "Carteras", "Cadenas", "Pulseras", "Perfumes"];
const genders = ["Hombre", "Mujer"];
const calidades = [
	{ value: "Buena", label: "Buena (60/100)" },
	{ value: "Exelente", label: "Exelente (80/100)" },
	{ value: "Original", label: "Original (100/100)" },
];

export function FilterPanel({
	isOpen,
	onClose,
	filters,
	onFilterChange,
}: FilterPanelProps) {
	const [sliderValue, setSliderValue] = useState(filters.priceMax ?? 300);

	const toggleTag = (tagValue: string) => {
		onFilterChange({
			...filters,
			tags: filters.tags.includes(tagValue)
				? filters.tags.filter((t) => t !== tagValue)
				: [...filters.tags, tagValue],
		});
	};

	const handlePriceChange = (value: number) => {
		setSliderValue(value);
		onFilterChange({
			...filters,
			priceMax: value === 300 ? null : value,
		});
	};

	const clearAllFilters = () => {
		setSliderValue(300);
		onFilterChange({
			category: null,
			gender: null,
			calidad: null,
			priceMax: null,
			tags: [],
		});
	};

	const hasActiveFilters =
		filters.category !== null ||
		filters.gender !== null ||
		filters.calidad !== null ||
		filters.priceMax !== null ||
		filters.tags.length > 0;

	return (
		<>
			{isOpen && (
				<div
					className="fixed inset-0 bg-black/50 z-[9999]"
					onClick={onClose}
				>
					<div
						className="absolute right-0 top-0 h-full w-80 bg-white text-black overflow-y-auto shadow-2xl"
						onClick={(e) => e.stopPropagation()}
					>
						<div className="sticky top-0 bg-white border-b border-gray-200 z-10">
							<div className="flex items-center justify-between p-6">
								<div className="flex items-center gap-2">
									<SlidersHorizontal className="w-5 h-5" />
									<h2 className="text-xl font-bold uppercase tracking-wide">
										Filtros
									</h2>
								</div>
								<button
									onClick={onClose}
									className="p-2 hover:bg-gray-100 rounded-full"
									type="button"
								>
									<X className="w-6 h-6" />
								</button>
							</div>
						</div>

						<div className="p-6 space-y-8">
							{/* Gender Filter */}
							<div>
								<h3 className="text-sm font-bold mb-3 uppercase tracking-wide text-gray-700">
									Género
								</h3>
								<div className="flex flex-col gap-2">
									<button
										onClick={() =>
											onFilterChange({ ...filters, gender: null })
										}
										className={cn(
											"px-4 py-2 rounded-lg font-semibold text-sm text-left transition-colors",
											filters.gender === null
												? "bg-black text-white"
												: "bg-gray-100 text-gray-700 hover:bg-gray-200",
										)}
										type="button"
									>
										Todos
									</button>
									{genders.map((gender) => (
										<button
											key={gender}
											onClick={() =>
												onFilterChange({ ...filters, gender })
											}
											className={cn(
												"px-4 py-2 rounded-lg font-semibold text-sm text-left transition-colors",
												filters.gender === gender
													? "bg-black text-white"
													: "bg-gray-100 text-gray-700 hover:bg-gray-200",
											)}
											type="button"
										>
											{gender}
										</button>
									))}
								</div>
							</div>

							{/* Calidad Filter */}
							<div>
								<h3 className="text-sm font-bold mb-3 uppercase tracking-wide text-gray-700">
									Calidad
								</h3>
								<div className="flex flex-col gap-2">
									<button
										onClick={() =>
											onFilterChange({ ...filters, calidad: null })
										}
										className={cn(
											"px-4 py-2 rounded-lg font-semibold text-sm text-left transition-colors",
											filters.calidad === null
												? "bg-black text-white"
												: "bg-gray-100 text-gray-700 hover:bg-gray-200",
										)}
										type="button"
									>
										Todas
									</button>
									{calidades.map((calidad) => (
										<button
											key={calidad.value}
											onClick={() =>
												onFilterChange({ ...filters, calidad: calidad.value })
											}
											className={cn(
												"px-4 py-2 rounded-lg font-semibold text-sm text-left transition-colors",
												filters.calidad === calidad.value
													? "bg-black text-white"
													: "bg-gray-100 text-gray-700 hover:bg-gray-200",
											)}
											type="button"
										>
											{calidad.label}
										</button>
									))}
								</div>
							</div>

							{/* Price Slider */}
							<div>
								<h3 className="text-sm font-bold mb-3 uppercase tracking-wide text-gray-700">
									Precio Máximo
								</h3>
								<div className="space-y-3">
									<div className="flex items-center justify-between">
										<span className="text-sm font-semibold text-gray-900">
											$0
										</span>
										<span className="text-lg font-bold text-blue-600">
											{sliderValue >= 300 ? "$300+" : `$${sliderValue}`}
										</span>
									</div>
									<input
										type="range"
										min="0"
										max="300"
										step="10"
										value={sliderValue}
										onChange={(e) => handlePriceChange(Number(e.target.value))}
										className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
									/>
									<div className="flex justify-between text-xs text-gray-500">
										<span>$0</span>
										<span>$75</span>
										<span>$150</span>
										<span>$225</span>
										<span>$300+</span>
									</div>
								</div>
							</div>

							{/* Category Filter */}
							<div>
								<h3 className="text-sm font-bold mb-3 uppercase tracking-wide text-gray-700">
									Categoría
								</h3>
								<div className="flex flex-col gap-2">
									<button
										onClick={() =>
											onFilterChange({ ...filters, category: null })
										}
										className={cn(
											"px-4 py-2 rounded-lg font-semibold text-sm text-left transition-colors",
											filters.category === null
												? "bg-black text-white"
												: "bg-gray-100 text-gray-700 hover:bg-gray-200",
										)}
										type="button"
									>
										Todas
									</button>
									{categories.map((category) => (
										<button
											key={category}
											onClick={() =>
												onFilterChange({ ...filters, category })
											}
											className={cn(
												"px-4 py-2 rounded-lg font-semibold text-sm text-left transition-colors",
												filters.category === category
													? "bg-black text-white"
													: "bg-gray-100 text-gray-700 hover:bg-gray-200",
											)}
											type="button"
										>
											{category}
										</button>
									))}
								</div>
							</div>

							{/* Tags Filter */}
							<div>
								<h3 className="text-sm font-bold mb-3 uppercase tracking-wide text-gray-700">
									Etiquetas
								</h3>
								<div className="flex flex-wrap gap-2">
									{productTags.map((tag) => {
										const isSelected = filters.tags.includes(tag.value);
										return (
											<button
												key={tag.value}
												type="button"
												onClick={() => toggleTag(tag.value)}
												className={cn(
													"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors border",
													isSelected
														? "bg-black text-white border-black"
														: "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200",
												)}
											>
												{isSelected && <Check className="h-3 w-3" />}
												{tag.label}
											</button>
										);
									})}
								</div>
								{filters.tags.length > 0 && (
									<p className="text-sm text-gray-600 mt-2">
										Seleccionadas: {filters.tags.length} etiqueta(s)
									</p>
								)}
							</div>

							{/* Clear Filters Button */}
							{hasActiveFilters && (
								<div className="pt-4 border-t border-gray-200">
									<button
										onClick={clearAllFilters}
										className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg font-semibold text-sm hover:bg-gray-800 transition-colors"
										type="button"
									>
										Limpiar Filtros
									</button>
								</div>
							)}
						</div>
					</div>
				</div>
			)}
		</>
	);
}
