import { z } from 'zod';

// Transaction validation schema
export const transactionSchema = z.object({
  categoryId: z.number().optional(),
  type: z.enum(['income', 'expense']),
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/, {
    message: 'Amount must be a valid monetary value with up to 2 decimal places'
  }),
  currency: z.string().optional().default('USD'),
  description: z.string().min(1, 'Description is required').max(255, 'Description must be less than 255 characters'),
  date: z.string().optional(),
  receiptUrl: z.string().url('Receipt URL must be a valid URL').optional().nullable(),
});

// Category validation schema
export const categorySchema = z.object({
  name: z.string().min(1, 'Category name is required').max(100, 'Category name must be less than 100 characters'),
  type: z.enum(['income', 'expense']),
  description: z.string().max(255, 'Description must be less than 255 characters').optional(),
});

// Asset validation schema
export const assetSchema = z.object({
  name: z.string().min(1, 'Asset name is required').max(100, 'Asset name must be less than 100 characters'),
  type: z.enum(['property', 'vehicle', 'equipment', 'investment', 'other']),
  purchaseDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Purchase date must be in YYYY-MM-DD format'),
  purchasePrice: z.string().regex(/^\d+(\.\d{1,2})?$/, {
    message: 'Purchase price must be a valid monetary value with up to 2 decimal places'
  }),
  currentValue: z.string().regex(/^\d+(\.\d{1,2})?$/, {
    message: 'Current value must be a valid monetary value with up to 2 decimal places'
  }).optional(),
  currency: z.string().optional().default('USD'),
  description: z.string().max(255, 'Description must be less than 255 characters').optional(),
  location: z.string().max(100, 'Location must be less than 100 characters').optional(),
  serialNumber: z.string().max(50, 'Serial number must be less than 50 characters').optional(),
  warrantyExpiry: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Warranty expiry must be in YYYY-MM-DD format').optional().nullable(),
  maintenanceSchedule: z.string().max(255, 'Maintenance schedule must be less than 255 characters').optional(),
  insurancePolicy: z.string().max(100, 'Insurance policy must be less than 100 characters').optional(),
  depreciationMethod: z.enum(['straight_line', 'declining_balance', 'sum_of_years', 'none']).optional(),
  depreciationRate: z.string().regex(/^\d+(\.\d{1,2})?$/, {
    message: 'Depreciation rate must be a valid percentage with up to 2 decimal places'
  }).optional(),
});

// Investment validation schema
export const investmentSchema = z.object({
  name: z.string().min(1, 'Investment name is required').max(100, 'Investment name must be less than 100 characters'),
  type: z.enum(['stock', 'bond', 'mutual_fund', 'etf', 'real_estate', 'cryptocurrency', 'commodity', 'other']),
  symbol: z.string().max(20, 'Symbol must be less than 20 characters').optional(),
  purchaseDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Purchase date must be in YYYY-MM-DD format'),
  purchasePrice: z.string().regex(/^\d+(\.\d{1,2})?$/, {
    message: 'Purchase price must be a valid monetary value with up to 2 decimal places'
  }),
  quantity: z.string().regex(/^\d+(\.\d{1,4})?$/, {
    message: 'Quantity must be a valid number with up to 4 decimal places'
  }),
  currentPrice: z.string().regex(/^\d+(\.\d{1,2})?$/, {
    message: 'Current price must be a valid monetary value with up to 2 decimal places'
  }).optional(),
  currentValue: z.string().regex(/^\d+(\.\d{1,2})?$/, {
    message: 'Current value must be a valid monetary value with up to 2 decimal places'
  }).optional(),
  currency: z.string().optional().default('USD'),
  broker: z.string().max(100, 'Broker must be less than 100 characters').optional(),
  description: z.string().max(255, 'Description must be less than 255 characters').optional(),
});

// Budget validation schema
export const budgetSchema = z.object({
  categoryId: z.number().optional(),
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/, {
    message: 'Budget amount must be a valid monetary value with up to 2 decimal places'
  }),
  period: z.enum(['monthly', 'quarterly', 'yearly']),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Start date must be in YYYY-MM-DD format'),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'End date must be in YYYY-MM-DD format'),
});

// Document validation schema
export const documentSchema = z.object({
  name: z.string().min(1, 'Document name is required').max(100, 'Document name must be less than 100 characters'),
  url: z.string().url('Document URL must be a valid URL'),
  mimeType: z.string().max(100, 'MIME type must be less than 100 characters').optional(),
  size: z.number().optional(),
  description: z.string().max(255, 'Description must be less than 255 characters').optional(),
});

// User validation schema
export const userSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().email('Invalid email address'),
  role: z.enum(['admin', 'finance', 'auditor']).optional(),
});

// Export types for use in TypeScript
export type TransactionInput = z.infer<typeof transactionSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
export type AssetInput = z.infer<typeof assetSchema>;
export type InvestmentInput = z.infer<typeof investmentSchema>;
export type BudgetInput = z.infer<typeof budgetSchema>;
export type DocumentInput = z.infer<typeof documentSchema>;
export type UserInput = z.infer<typeof userSchema>;