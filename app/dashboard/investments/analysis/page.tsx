import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";
import { 
  Calendar, 
  Download, 
  Filter,
  TrendingUp,
  TrendingDown,
  Activity,
  DollarSign
} from "lucide-react";

// Mock data for our portfolio analysis
const allocationData = [
  { name: "Stocks", value: 45, color: "#0088FE" },
  { name: "Bonds", value: 25, color: "#00C49F" },
  { name: "ETFs", value: 15, color: "#FFBB28" },
  { name: "Real Estate", value: 10, color: "#FF8042" },
  { name: "Cryptocurrency", value: 5, color: "#8884d8" },
];

const performanceData = [
  { month: "Jan", stocks: 5.2, bonds: 1.2, etfs: 3.8, realEstate: 2.1, crypto: 12.5 },
  { month: "Feb", stocks: 3.1, bonds: 0.8, etfs: 2.5, realEstate: 1.8, crypto: -5.2 },
  { month: "Mar", stocks: -2.4, bonds: 0.5, etfs: -1.2, realEstate: 0.9, crypto: 8.7 },
  { month: "Apr", stocks: 4.7, bonds: 1.1, etfs: 3.2, realEstate: 2.3, crypto: -3.4 },
  { month: "May", stocks: 1.8, bonds: 0.9, etfs: 1.5, realEstate: 1.7, crypto: 6.8 },
  { month: "Jun", stocks: 3.5, bonds: 1.3, etfs: 2.8, realEstate: 2.0, crypto: -1.2 },
];

const riskData = [
  { category: "Low Risk", stocks: 10, bonds: 25, etfs: 5, realEstate: 10, crypto: 0 },
  { category: "Medium Risk", stocks: 20, bonds: 0, etfs: 10, realEstate: 0, crypto: 5 },
  { category: "High Risk", stocks: 15, bonds: 0, etfs: 0, realEstate: 0, crypto: 0 },
];

const formatPercent = (value: number) => {
  return `${value.toFixed(1)}%`;
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export default function PortfolioAnalysisPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Portfolio Analysis</h1>
          <p className="text-muted-foreground">Detailed investment portfolio performance and risk analysis</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Last 6 Months
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$125,450.75</div>
            <p className="text-xs text-muted-foreground">Current portfolio value</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Return</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+$15,230.75</div>
            <div className="flex items-center pt-1">
              <span className="text-xs text-green-600">+13.8%</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Annualized Return</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">16.5%</div>
            <p className="text-xs text-muted-foreground">Year-to-date return</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Score</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6.2/10</div>
            <p className="text-xs text-muted-foreground">Moderate risk profile</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Portfolio Allocation</CardTitle>
            <CardDescription>
              Distribution of investments by asset class
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={formatPercent} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Performance by Asset Class</CardTitle>
            <CardDescription>
              Monthly returns across different asset types
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={performanceData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={formatPercent} />
                <Tooltip 
                  formatter={(value) => formatPercent(Number(value))}
                  labelFormatter={(label) => `Month: ${label}`}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="stocks" 
                  stroke="#0088FE" 
                  name="Stocks" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="bonds" 
                  stroke="#00C49F" 
                  name="Bonds" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="etfs" 
                  stroke="#FFBB28" 
                  name="ETFs" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="realEstate" 
                  stroke="#FF8042" 
                  name="Real Estate" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="crypto" 
                  stroke="#8884d8" 
                  name="Cryptocurrency" 
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      
      {/* Risk Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Risk Analysis</CardTitle>
          <CardDescription>
            Risk distribution across your investment portfolio
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={riskData}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="stocks" stackId="a" fill="#0088FE" name="Stocks" />
              <Bar dataKey="bonds" stackId="a" fill="#00C49F" name="Bonds" />
              <Bar dataKey="etfs" stackId="a" fill="#FFBB28" name="ETFs" />
              <Bar dataKey="realEstate" stackId="a" fill="#FF8042" name="Real Estate" />
              <Bar dataKey="crypto" stackId="a" fill="#8884d8" name="Cryptocurrency" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      
      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Recommendations</CardTitle>
          <CardDescription>
            Suggestions to optimize your investment strategy
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                <h3 className="font-medium">Diversification Opportunity</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Consider adding international stocks to further diversify your portfolio.
              </p>
            </div>
            
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-blue-500" />
                <h3 className="font-medium">Rebalancing Suggestion</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Your stock allocation is 5% above target. Consider rebalancing.
              </p>
            </div>
            
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="h-5 w-5 text-yellow-500" />
                <h3 className="font-medium">Risk Assessment</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Your crypto exposure is within acceptable limits but monitor volatility.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}