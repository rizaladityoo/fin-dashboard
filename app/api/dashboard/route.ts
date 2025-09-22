import { NextResponse } from 'next/server';
import { db } from '@/db';
import { transaction, category, asset, investment } from '@/db/schema';
import { eq, and, sum, count, desc, gte, lte } from 'drizzle-orm';
import { getServerSession } from 'better-auth/node';
import { z } from 'zod';

// Helper function to calculate net worth
async function calculateNetWorth(userId: string) {
  // Get total assets value
  const assetsResult = await db.select({
    totalValue: sum(asset.currentValue)
  }).from(asset).where(eq(asset.userId, userId));
  
  const totalAssets = assetsResult[0]?.totalValue ? parseFloat(assetsResult[0].totalValue!) : 0;
  
  // Get total investments value
  const investmentsResult = await db.select({
    totalValue: sum(investment.currentValue)
  }).from(investment).where(eq(investment.userId, userId));
  
  const totalInvestments = investmentsResult[0]?.totalValue ? parseFloat(investmentsResult[0].totalValue!) : 0;
  
  // Get total liabilities (negative expenses)
  const liabilitiesResult = await db.select({
    total: sum(transaction.amount)
  }).from(transaction)
  .where(and(
    eq(transaction.userId, userId),
    eq(transaction.type, 'expense')
  ));
  
  const totalLiabilities = liabilitiesResult[0]?.total ? parseFloat(liabilitiesResult[0].total!) : 0;
  
  // Net worth = assets + investments - liabilities
  return totalAssets + totalInvestments - totalLiabilities;
}

// Helper function to calculate cash flow
async function calculateCashFlow(userId: string, days: number = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  // Get income
  const incomeResult = await db.select({
    total: sum(transaction.amount)
  }).from(transaction)
  .where(and(
    eq(transaction.userId, userId),
    eq(transaction.type, 'income'),
    gte(transaction.date, startDate)
  ));
  
  const totalIncome = incomeResult[0]?.total ? parseFloat(incomeResult[0].total!) : 0;
  
  // Get expenses
  const expenseResult = await db.select({
    total: sum(transaction.amount)
  }).from(transaction)
  .where(and(
    eq(transaction.userId, userId),
    eq(transaction.type, 'expense'),
    gte(transaction.date, startDate)
  ));
  
  const totalExpenses = expenseResult[0]?.total ? parseFloat(expenseResult[0].total!) : 0;
  
  return {
    income: totalIncome,
    expenses: totalExpenses,
    net: totalIncome - totalExpenses
  };
}

export async function GET(request: Request) {
  try {
    const session = await getServerSession(request);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = session.user.id;
    
    // Get recent transactions
    const recentTransactions = await db.select({
      id: transaction.id,
      categoryId: transaction.categoryId,
      categoryName: category.name,
      type: transaction.type,
      amount: transaction.amount,
      currency: transaction.currency,
      description: transaction.description,
      date: transaction.date,
    })
    .from(transaction)
    .leftJoin(category, eq(transaction.categoryId, category.id))
    .where(eq(transaction.userId, userId))
    .orderBy(desc(transaction.date))
    .limit(5);
    
    // Get top expense categories
    const topExpenseCategories = await db.select({
      categoryName: category.name,
      total: sum(transaction.amount)
    })
    .from(transaction)
    .leftJoin(category, eq(transaction.categoryId, category.id))
    .where(and(
      eq(transaction.userId, userId),
      eq(transaction.type, 'expense')
    ))
    .groupBy(category.name)
    .orderBy(desc(sum(transaction.amount)))
    .limit(5);
    
    // Calculate financial summary
    const netWorth = await calculateNetWorth(userId);
    const cashFlow = await calculateCashFlow(userId, 30);
    
    // Get total assets count
    const assetsCountResult = await db.select({
      count: count()
    }).from(asset).where(eq(asset.userId, userId));
    
    const totalAssets = assetsCountResult[0]?.count || 0;
    
    // Get total investments count
    const investmentsCountResult = await db.select({
      count: count()
    }).from(investment).where(eq(investment.userId, userId));
    
    const totalInvestments = investmentsCountResult[0]?.count || 0;
    
    return NextResponse.json({
      summary: {
        netWorth,
        cashFlow,
        totalAssets,
        totalInvestments
      },
      recentTransactions,
      topExpenseCategories
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}