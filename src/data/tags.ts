// Product tags for categorization and search
export const productTags = [
	{ value: "zapato", label: "Zapato" },
	{ value: "camisa", label: "Camisa" },
	{ value: "media", label: "Media" },
	{ value: "gorra", label: "Gorra" },
	{ value: "bolsa", label: "Bolsa" },
	{ value: "accesorio", label: "Accesorio" },
	{ value: "pantalon", label: "Pantalon" },
	{ value: "sudadera", label: "Sudadera" },
	{ value: "camiseta", label: "Camiseta" },
	{ value: "chaqueta", label: "Chaqueta" },
	{ value: "correa", label: "Correa" },
	{ value: "pantalla", label: "Pantalla" },
	{ value: "cartera", label: "Cartera" },
	{ value: "billetera", label: "Billetera" },
	{ value: "cadena", label: "Cadena" },
	{ value: "pulsera", label: "Pulsera" },
	{ value: "anillo", label: "Anillo" },
	{ value: "collar", label: "Collar" },
	{ value: "perfume", label: "Perfume" },
	{ value: "reloj", label: "Reloj" },
	{ value: "lentes", label: "Lentes" },
	{ value: "gafas", label: "Gafas de Sol" },
	{ value: "bufanda", label: "Bufanda" },
	{ value: "guantes", label: "Guantes" },
	{ value: "shorts", label: "Shorts" },
	{ value: "vestido", label: "Vestido" },
	{ value: "falda", label: "Falda" },
	{ value: "arete", label: "Arete" },
	{ value: "mochila", label: "Mochila" },
] as const;

// Type for tag values
export type ProductTag = (typeof productTags)[number]["value"];

// Simple array of tag values for validation
export const tagValues = productTags.map((t) => t.value);
