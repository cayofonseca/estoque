import { numeric, pgEnum, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { integer } from "drizzle-orm/pg-core";
import { categories } from "./categories";
import { timestamp } from "drizzle-orm/pg-core";

export const unitTypeEnum = pgEnum("unit_type", ["kg", "g", "l", "ml", "un"]);

export const products = pgTable("products", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    categoryId: uuid("category_id")
        .notNull()
        .references(() => categories.id),
    unitPrice: integer("unit_price").notNull(),
    unityType: unitTypeEnum("unity_type").notNull().default("un"),
    quantity: numeric("quantity").notNull().default("0"),
    minimumQuantity: numeric("minimum_quantity").notNull().default("0"),
    maximumQuantity: numeric("maximum_quantity").notNull().default("0"),
    deletedAt: timestamp("deleted_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
