import type { TRPCRouterRecord } from "@trpc/server";
import { z } from "zod";
import { eq, like, desc, and, sql } from "drizzle-orm";
import { getDb, schema } from "@/db.server";
import { publicProcedure, protectedProcedure } from "../init";
import { tagValues } from "@/data/tags";

// Zod schema for tags validation
const tagsSchema = z.array(z.string()).optional();

export const productsRouter = {
	list: publicProcedure
		.input(
			z
				.object({
					brand: z.string().optional(),
					gender: z.string().optional(),
					category: z.string().optional(),
					calidad: z.string().optional(),
					priceMax: z.number().optional(),
					excludeCategory: z.string().optional(),
					search: z.string().optional(),
					tag: z.string().optional(),
					tags: z.array(z.string()).optional(),
				})
				.optional(),
		)
		.query(async ({ input }) => {
			const db = getDb();

			// Build where conditions
			const conditions = [];
			if (input?.brand) {
				conditions.push(eq(schema.products.brand, input.brand));
			}
			if (input?.gender) {
				conditions.push(eq(schema.products.gender, input.gender));
			}
			if (input?.category) {
				conditions.push(eq(schema.products.category, input.category));
			}
			if (input?.calidad) {
				conditions.push(eq(schema.products.calidad, input.calidad));
			}
			if (input?.priceMax !== undefined && input?.priceMax !== null) {
				// Extract numeric value from price string (e.g., "$150" -> 150)
				// Handle formats like "$150", "$150.00", "150", etc.
				conditions.push(
					sql`CAST(REPLACE(REPLACE(REPLACE(${schema.products.price}, '$', ''), ',', ''), ' ', '') AS REAL) <= ${input.priceMax}`,
				);
			}
			if (input?.excludeCategory) {
				// Only exclude Carteras from regular displays
				conditions.push(sql`(${schema.products.category} IS NULL OR ${schema.products.category} != ${input.excludeCategory})`);
			}
			if (input?.search) {
				conditions.push(like(schema.products.name, `%${input.search}%`));
			}
			if (input?.tag) {
				// Filter by single tag using SQLite JSON functions
				conditions.push(
					sql`EXISTS (SELECT 1 FROM json_each(${schema.products.tags}) WHERE value = ${input.tag})`,
				);
			}
			if (input?.tags && input.tags.length > 0) {
				// Filter by multiple tags - product must have at least one of the tags
				const tagConditions = input.tags.map((tag) =>
					sql`EXISTS (SELECT 1 FROM json_each(${schema.products.tags}) WHERE value = ${tag})`,
				);
				conditions.push(sql`(${sql.join(tagConditions, sql` OR `)})`);
			}

			// Build query with filters
			let query = db.query.products.findMany({
				with: {
					extraImages: true,
				},
				orderBy: [desc(schema.products.createdAt)],
				where: conditions.length > 0 ? and(...conditions) : undefined,
			});

			return query;
		}),

	byId: publicProcedure
		.input(z.object({ id: z.number() }))
		.query(async ({ input }) => {
			const db = getDb();

			const product = await db.query.products.findFirst({
				where: eq(schema.products.id, input.id),
				with: {
					extraImages: true,
				},
			});

			return product ?? null;
		}),

	create: protectedProcedure
		.input(
			z.object({
				name: z.string().min(1),
				price: z.string().min(1),
				image: z.string().min(1),
				brand: z.string().min(1),
				category: z.string().optional(),
				gender: z.string().optional(),
				calidad: z.string().optional(),
				description: z.string().optional(),
				tags: tagsSchema,
				extraImages: z.array(z.string()).optional(),
			}),
		)
		.mutation(async ({ input }) => {
			const db = getDb();
			const { extraImages: extraImageUrls, tags, ...productData } = input;

			// Insert product with tags as JSON
			const result = await db
				.insert(schema.products)
				.values({
					...productData,
					tags: tags && tags.length > 0 ? tags : null,
				})
				.returning();
			const product = result[0];

			// Insert extra images if provided
			if (extraImageUrls && extraImageUrls.length > 0) {
				await db.insert(schema.extraImages).values(
					extraImageUrls.map((image) => ({
						image,
						productId: product.id,
					})),
				);
			}

			// Return product with extra images
			return db.query.products.findFirst({
				where: eq(schema.products.id, product.id),
				with: { extraImages: true },
			});
		}),

	update: protectedProcedure
		.input(
			z.object({
				id: z.number(),
				name: z.string().min(1),
				price: z.string().min(1),
				image: z.string().min(1),
				brand: z.string().min(1),
				category: z.string().optional(),
				gender: z.string().optional(),
				calidad: z.string().optional(),
				description: z.string().optional(),
				tags: tagsSchema,
				extraImages: z.array(z.string()).optional(),
			}),
		)
		.mutation(async ({ input }) => {
			const db = getDb();
			const { id, extraImages: extraImageUrls, tags, ...productData } = input;

			// Update product with tags as JSON
			await db
				.update(schema.products)
				.set({
					...productData,
					tags: tags && tags.length > 0 ? tags : null,
				})
				.where(eq(schema.products.id, id));

			// Delete existing extra images and insert new ones
			await db
				.delete(schema.extraImages)
				.where(eq(schema.extraImages.productId, id));

			if (extraImageUrls && extraImageUrls.length > 0) {
				await db.insert(schema.extraImages).values(
					extraImageUrls.map((image) => ({
						image,
						productId: id,
					})),
				);
			}

			// Return updated product with extra images
			return db.query.products.findFirst({
				where: eq(schema.products.id, id),
				with: { extraImages: true },
			});
		}),

	delete: protectedProcedure
		.input(z.object({ id: z.number() }))
		.mutation(async ({ input }) => {
			const db = getDb();

			// Delete extra images first (foreign key constraint)
			await db
				.delete(schema.extraImages)
				.where(eq(schema.extraImages.productId, input.id));

			// Delete product
			const result = await db
				.delete(schema.products)
				.where(eq(schema.products.id, input.id))
				.returning();

			return result[0];
		}),
} satisfies TRPCRouterRecord;
