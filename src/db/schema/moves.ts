import {
    integer,
    numeric,
    pgEnum,
    pgTable,
    timestamp,
    uuid,
} from "drizzle-orm/pg-core";
import { users } from "./users";
import { products } from "./products";

export const moveTypeEnum = pgEnum("move_type", ["in", "out"]);

export const moves = pgTable("moves", {
    id: uuid("id").primaryKey().defaultRandom(),
    propductId: uuid("product_id")
        .notNull()
        .references(() => products.id),
    userId: uuid("user_id")
        .notNull()
        .references(() => users.id),
    type: moveTypeEnum("type").notNull(),
    quantity: numeric("quantity").notNull(),
    unityPrice: integer("unity_price").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Move = typeof moves.$inferSelect;
export type NewMove = typeof moves.$inferInsert;
