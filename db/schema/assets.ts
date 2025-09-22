import { pgTable, serial, text, decimal, timestamp, integer, foreignKey } from "drizzle-orm/pg-core";
import { user } from "./auth";

export const asset = pgTable("asset", {
  id: serial("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  type: text("type", { 
    enum: ["property", "vehicle", "equipment", "investment", "other"] 
  }).notNull(),
  purchaseDate: timestamp("purchase_date").notNull(),
  purchasePrice: decimal("purchase_price", { precision: 12, scale: 2 }).notNull(),
  currentValue: decimal("current_value", { precision: 12, scale: 2 }),
  currency: text("currency").notNull().default("USD"),
  description: text("description"),
  location: text("location"),
  serialNumber: text("serial_number"),
  warrantyExpiry: timestamp("warranty_expiry"),
  maintenanceSchedule: text("maintenance_schedule"),
  insurancePolicy: text("insurance_policy"),
  depreciationMethod: text("depreciation_method", { 
    enum: ["straight_line", "declining_balance", "sum_of_years", "none"] 
  }).default("straight_line"),
  depreciationRate: decimal("depreciation_rate", { precision: 5, scale: 2 }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const assetTransaction = pgTable("asset_transaction", {
  id: serial("id").primaryKey(),
  assetId: integer("asset_id")
    .notNull()
    .references(() => asset.id, { onDelete: "cascade" }),
  type: text("type", { enum: ["purchase", "sale", "maintenance", "insurance", "depreciation"] }).notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  currency: text("currency").notNull().default("USD"),
  description: text("description"),
  date: timestamp("date").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});