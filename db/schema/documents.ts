import { pgTable, serial, text, timestamp, integer, foreignKey } from "drizzle-orm/pg-core";
import { user } from "./auth";
import { transaction } from "./transactions";
import { asset } from "./assets";
import { investment } from "./investments";

export const document = pgTable("document", {
  id: serial("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  transactionId: integer("transaction_id").references(() => transaction.id, { onDelete: "cascade" }),
  assetId: integer("asset_id").references(() => asset.id, { onDelete: "cascade" }),
  investmentId: integer("investment_id").references(() => investment.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  url: text("url").notNull(),
  mimeType: text("mime_type"),
  size: integer("size"), // in bytes
  description: text("description"),
  uploadedAt: timestamp("uploaded_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});