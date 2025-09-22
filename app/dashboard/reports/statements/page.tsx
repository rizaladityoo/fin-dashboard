import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Calendar, 
  Download, 
  Filter,
  FileText,
  TrendingUp,
  TrendingDown
} from "lucide-react";

// Types for our financial statements
type FinancialStatementItem = {
  id: number;
  category: string;
  subcategory: string;
  amount: string;
  previousAmount?: string;
  type: "income" | "expense" | "asset" | "liability" | "equity";
};

const incomeStatement: FinancialStatementItem[] = [
  { id: 1, category: "Revenue", subcategory: "Product Sales", amount: "125000.00", previousAmount: "110000.00", type: "income" },
  { id: 2, category: "Revenue", subcategory: "Service Revenue", amount: "45000.00", previousAmount: "40000.00", type: "income" },
  { id: 3, category: "Revenue", subcategory: "Investment Income", amount: "5200.00", previousAmount: "4800.00", type: "income" },
  { id: 4, category: "Operating Expenses", subcategory: "Cost of Goods Sold", amount: "65000.00", previousAmount: "58000.00", type: "expense" },
  { id: 5, category: "Operating Expenses", subcategory: "Salaries and Wages", amount: "35000.00", previousAmount: "32000.00", type: "expense" },
  { id: 6, category: "Operating Expenses", subcategory: "Rent", amount: "12000.00", previousAmount: "12000.00", type: "expense" },
  { id: 7, category: "Operating Expenses", subcategory: "Utilities", amount: "4500.00", previousAmount: "4200.00", type: "expense" },
  { id: 8, category: "Operating Expenses", subcategory: "Marketing", amount: "8000.00", previousAmount: "7500.00", type: "expense" },
  { id: 9, category: "Other Expenses", subcategory: "Interest", amount: "1200.00", previousAmount: "1200.00", type: "expense" },
  { id: 10, category: "Other Expenses", subcategory: "Depreciation", amount: "3500.00", previousAmount: "3200.00", type: "expense" },
];

const balanceSheetAssets: FinancialStatementItem[] = [
  { id: 1, category: "Current Assets", subcategory: "Cash", amount: "45000.00", type: "asset" },
  { id: 2, category: "Current Assets", subcategory: "Accounts Receivable", amount: "25000.00", type: "asset" },
  { id: 3, category: "Current Assets", subcategory: "Inventory", amount: "35000.00", type: "asset" },
  { id: 4, category: "Fixed Assets", subcategory: "Property", amount: "250000.00", type: "asset" },
  { id: 5, category: "Fixed Assets", subcategory: "Equipment", amount: "85000.00", type: "asset" },
  { id: 6, category: "Fixed Assets", subcategory: "Less: Accumulated Depreciation", amount: "-25000.00", type: "asset" },
  { id: 7, category: "Investments", subcategory: "Stock Portfolio", amount: "65000.00", type: "asset" },
];

const balanceSheetLiabilities: FinancialStatementItem[] = [
  { id: 1, category: "Current Liabilities", subcategory: "Accounts Payable", amount: "15000.00", type: "liability" },
  { id: 2, category: "Current Liabilities", subcategory: "Short-term Debt", amount: "10000.00", type: "liability" },
  { id: 3, category: "Long-term Liabilities", subcategory: "Mortgage", amount: "150000.00", type: "liability" },
  { id: 4, category: "Long-term Liabilities", subcategory: "Long-term Debt", amount: "50000.00", type: "liability" },
];

const balanceSheetEquity: FinancialStatementItem[] = [
  { id: 1, category: "Equity", subcategory: "Common Stock", amount: "100000.00", type: "equity" },
  { id: 2, category: "Equity", subcategory: "Retained Earnings", amount: "85000.00", type: "equity" },
];

const formatCurrency = (amount: string) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(amount));
};

const calculateTotal = (items: FinancialStatementItem[], type: "income" | "expense" | "asset" | "liability" | "equity") => {
  return items
    .filter(item => item.type === type)
    .reduce((sum, item) => sum + parseFloat(item.amount), 0);
};

export default function FinancialStatementsPage() {
  const totalRevenue = calculateTotal(incomeStatement, "income");
  const totalExpenses = calculateTotal(incomeStatement, "expense");
  const netIncome = totalRevenue - totalExpenses;
  
  const totalAssets = calculateTotal(balanceSheetAssets, "asset");
  const totalLiabilities = calculateTotal(balanceSheetLiabilities, "liability");
  const totalEquity = calculateTotal(balanceSheetEquity, "equity");
  
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Financial Statements</h1>
          <p className="text-muted-foreground">Comprehensive financial reports and statements</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="q2-2023">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="q2-2023">Q2 2023</SelectItem>
              <SelectItem value="q1-2023">Q1 2023</SelectItem>
              <SelectItem value="fy-2022">FY 2022</SelectItem>
              <SelectItem value="q4-2022">Q4 2022</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </div>
      
      {/* Income Statement */}
      <Card>
        <CardHeader>
          <CardTitle>Income Statement</CardTitle>
          <CardDescription>
            Revenue, expenses, and profits for the selected period
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableBody>
              {incomeStatement.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium w-1/3">
                    <div className={item.category !== item.subcategory ? "pl-4" : ""}>
                      {item.subcategory}
                    </div>
                  </TableCell>
                  <TableCell className="text-right w-1/4">
                    {formatCurrency(item.amount)}
                  </TableCell>
                  <TableCell className="text-right w-1/4">
                    {item.previousAmount && formatCurrency(item.previousAmount)}
                  </TableCell>
                  <TableCell className="text-right w-1/4">
                    {item.previousAmount && (
                      <span className={
                        ((parseFloat(item.amount) - parseFloat(item.previousAmount)) / parseFloat(item.previousAmount) * 100) >= 0 
                          ? "text-green-600" 
                          : "text-red-600"
                      }>
                        {((parseFloat(item.amount) - parseFloat(item.previousAmount)) / parseFloat(item.previousAmount) * 100).toFixed(1)}%
                      </span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="bg-muted font-semibold">
                <TableCell className="font-semibold">Total Revenue</TableCell>
                <TableCell className="text-right">{formatCurrency(totalRevenue.toString())}</TableCell>
                <TableCell className="text-right">{formatCurrency("154800.00")}</TableCell>
                <TableCell className="text-right text-green-600">+8.1%</TableCell>
              </TableRow>
              <TableRow className="bg-muted font-semibold">
                <TableCell className="font-semibold">Total Expenses</TableCell>
                <TableCell className="text-right">{formatCurrency(totalExpenses.toString())}</TableCell>
                <TableCell className="text-right">{formatCurrency("125400.00")}</TableCell>
                <TableCell className="text-right text-red-600">+7.5%</TableCell>
              </TableRow>
              <TableRow className="bg-primary text-primary-foreground font-bold">
                <TableCell className="font-bold">Net Income</TableCell>
                <TableCell className="text-right">{formatCurrency(netIncome.toString())}</TableCell>
                <TableCell className="text-right">{formatCurrency("29400.00")}</TableCell>
                <TableCell className="text-right">+8.7%</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* Balance Sheet */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Balance Sheet (Assets)</CardTitle>
            <CardDescription>
              Company assets and their values
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                {balanceSheetAssets.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium w-2/3">
                      <div className={item.category !== item.subcategory ? "pl-4" : ""}>
                        {item.subcategory}
                      </div>
                    </TableCell>
                    <TableCell className="text-right w-1/3">
                      {formatCurrency(item.amount)}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="bg-muted font-semibold">
                  <TableCell className="font-semibold">Total Assets</TableCell>
                  <TableCell className="text-right">{formatCurrency(totalAssets.toString())}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Balance Sheet (Liabilities & Equity)</CardTitle>
            <CardDescription>
              Company liabilities and equity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                {balanceSheetLiabilities.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium w-2/3">
                      <div className={item.category !== item.subcategory ? "pl-4" : ""}>
                        {item.subcategory}
                      </div>
                    </TableCell>
                    <TableCell className="text-right w-1/3">
                      {formatCurrency(item.amount)}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="bg-muted font-semibold">
                  <TableCell className="font-semibold">Total Liabilities</TableCell>
                  <TableCell className="text-right">{formatCurrency(totalLiabilities.toString())}</TableCell>
                </TableRow>
                {balanceSheetEquity.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium w-2/3">
                      <div className={item.category !== item.subcategory ? "pl-4" : ""}>
                        {item.subcategory}
                      </div>
                    </TableCell>
                    <TableCell className="text-right w-1/3">
                      {formatCurrency(item.amount)}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="bg-muted font-semibold">
                  <TableCell className="font-semibold">Total Equity</TableCell>
                  <TableCell className="text-right">{formatCurrency(totalEquity.toString())}</TableCell>
                </TableRow>
                <TableRow className="bg-primary text-primary-foreground font-bold">
                  <TableCell className="font-bold">Total Liabilities & Equity</TableCell>
                  <TableCell className="text-right">{formatCurrency((totalLiabilities + totalEquity).toString())}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      
      {/* Financial Ratios */}
      <Card>
        <CardHeader>
          <CardTitle>Key Financial Ratios</CardTitle>
          <CardDescription>
            Important financial metrics for performance analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Profit Margin</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">18.3%</div>
                <p className="text-xs text-muted-foreground">Net income / Revenue</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Current Ratio</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.1</div>
                <p className="text-xs text-muted-foreground">Current assets / Current liabilities</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Debt-to-Equity</CardTitle>
                <TrendingDown className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1.2</div>
                <p className="text-xs text-muted-foreground">Total liabilities / Total equity</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">ROE</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">22.5%</div>
                <p className="text-xs text-muted-foreground">Return on Equity</p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}