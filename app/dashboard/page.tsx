"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ArrowUpDown, 
  Landmark,
  PieChart,
  MoreHorizontal
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// Types for our financial data
type Transaction = {
  id: number;
  categoryName: string;
  type: "income" | "expense";
  amount: string;
  currency: string;
  description: string;
  date: string;
};

type CategoryExpense = {
  categoryName: string;
  total: string;
};

type CashFlow = {
  income: number;
  expenses: number;
  net: number;
};

type FinancialSummary = {
  netWorth: number;
  cashFlow: CashFlow;
  totalAssets: number;
  totalInvestments: number;
};

type DashboardData = {
  summary: FinancialSummary;
  recentTransactions: Transaction[];
  topExpenseCategories: CategoryExpense[];
};

const initialData: DashboardData = {
  summary: {
    netWorth: 0,
    cashFlow: {
      income: 0,
      expenses: 0,
      net: 0
    },
    totalAssets: 0,
    totalInvestments: 0
  },
  recentTransactions: [],
  topExpenseCategories: []
};

// Mock data for the chart
const chartData = [
  { date: "Jan", income: 4000, expenses: 2400 },
  { date: "Feb", income: 3000, expenses: 1398 },
  { date: "Mar", income: 2000, expenses: 9800 },
  { date: "Apr", income: 2780, expenses: 3908 },
  { date: "May", income: 1890, expenses: 4800 },
  { date: "Jun", income: 2390, expenses: 3800 },
  { date: "Jul", income: 3490, expenses: 4300 },
];

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState<DashboardData>(initialData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, we would fetch this data from our API
    // For now, we'll use mock data
    setTimeout(() => {
      setDashboardData({
        summary: {
          netWorth: 125000,
          cashFlow: {
            income: 8500,
            expenses: 5200,
            net: 3300
          },
          totalAssets: 8,
          totalInvestments: 12
        },
        recentTransactions: [
          { id: 1, categoryName: "Salary", type: "income", amount: "4500.00", currency: "USD", description: "Monthly salary", date: "2023-06-15" },
          { id: 2, categoryName: "Rent", type: "expense", amount: "1200.00", currency: "USD", description: "Monthly rent", date: "2023-06-10" },
          { id: 3, categoryName: "Groceries", type: "expense", amount: "156.78", currency: "USD", description: "Weekly groceries", date: "2023-06-08" },
          { id: 4, categoryName: "Investment", type: "income", amount: "250.00", currency: "USD", description: "Dividend income", date: "2023-06-05" },
          { id: 5, categoryName: "Utilities", type: "expense", amount: "187.50", currency: "USD", description: "Electricity bill", date: "2023-06-01" },
        ],
        topExpenseCategories: [
          { categoryName: "Rent", total: "1200.00" },
          { categoryName: "Groceries", total: "650.00" },
          { categoryName: "Transportation", total: "420.00" },
          { categoryName: "Entertainment", total: "320.00" },
          { categoryName: "Utilities", total: "280.00" },
        ]
      });
      setLoading(false);
    }, 1000);
  }, []);

  const formatCurrency = (amount: number | string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(Number(amount));
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex items-center">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
      </div>
      
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Worth</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(dashboardData.summary.netWorth)}
            </div>
            <p className="text-xs text-muted-foreground">Total assets and investments</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cash Flow</CardTitle>
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(dashboardData.summary.cashFlow.net)}
            </div>
            <div className="flex items-center pt-1">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span className="text-xs text-green-500 ml-1">
                {formatCurrency(dashboardData.summary.cashFlow.income)} income
              </span>
            </div>
            <div className="flex items-center">
              <TrendingDown className="h-4 w-4 text-red-500" />
              <span className="text-xs text-red-500 ml-1">
                {formatCurrency(dashboardData.summary.cashFlow.expenses)} expenses
              </span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Assets</CardTitle>
            <Landmark className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.summary.totalAssets}</div>
            <p className="text-xs text-muted-foreground">Total assets managed</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Investments</CardTitle>
            <PieChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.summary.totalInvestments}</div>
            <p className="text-xs text-muted-foreground">Active investments</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Chart and Recent Transactions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Cash Flow Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip 
                  formatter={(value) => [formatCurrency(value as number), 'Amount']}
                  labelFormatter={(label) => `Month: ${label}`}
                />
                <Area 
                  type="monotone" 
                  dataKey="income" 
                  stackId="1" 
                  stroke="#10b981" 
                  fill="#10b981" 
                  fillOpacity={0.2} 
                />
                <Area 
                  type="monotone" 
                  dataKey="expenses" 
                  stackId="2" 
                  stroke="#ef4444" 
                  fill="#ef4444" 
                  fillOpacity={0.2} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Top Expense Categories</CardTitle>
            <CardDescription>Where your money goes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboardData.topExpenseCategories.map((category, index) => (
                <div key={index} className="flex items-center">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{category.categoryName}</p>
                  </div>
                  <div className="text-sm font-medium">
                    {formatCurrency(category.total)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Your latest financial activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dashboardData.recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium">{transaction.description}</p>
                  <p className="text-sm text-muted-foreground">
                    {transaction.categoryName} • {new Date(transaction.date).toLocaleDateString()}
                  </p>
                </div>
                <div className={`text-sm font-medium ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </div>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}