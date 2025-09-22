import { pgTable, serial, text, decimal, timestamp, integer, foreignKey } from "drizzle-orm/pg-core";
import { user } from "./auth";

export const investment = pgTable("investment", {
  id: serial("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  type: text("type", { 
    enum: ["stock", "bond", "mutual_fund", "etf", "real_estate", "cryptocurrency", "commodity", "other"] 
  }).notNull(),
  symbol: text("symbol"),
  purchaseDate: timestamp("purchase_date").notNull(),
  purchasePrice: decimal("purchase_price", { precision: 12, scale: 2 }).notNull(),
  quantity: decimal("quantity", { precision: 12, scale: 4 }).notNull(),
  currentPrice: decimal("current_price", { precision: 12, scale: 2 }),
  currentValue: decimal("current_value", { precision: 12, scale: 2 }),
  currency: text("currency").notNull().default("USD"),
  broker: text("broker"),
  description: text("description"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const investmentTransaction = pgTable("investment_transaction", {
  id: serial("id").primaryKey(),
  investmentId: integer("investment_id")
    .notNull()
    .references(() => investment.id, { onDelete: "cascade" }),
  type: text("type", { enum: ["buy", "sell", "dividend", "interest"] }).notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  currency: text("currency").notNull().default("USD"),
  price: decimal("price", { precision: 12, scale: 2 }),
  quantity: decimal("quantity", { precision: 12, scale: 4 }),
  fees: decimal("fees", { precision: 12, scale: 2 }).default("0.00"),
  description: text("description"),
  date: timestamp("date").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});