import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";
import { 
  Calendar, 
  Download, 
  Filter,
  TrendingUp,
  TrendingDown
} from "lucide-react";

// Mock data for our forecasts
const historicalData = [
  { month: "Jan", actual: 8500, forecast: 8200 },
  { month: "Feb", actual: 9200, forecast: 8800 },
  { month: "Mar", actual: 7800, forecast: 8500 },
  { month: "Apr", actual: 9500, forecast: 9200 },
  { month: "May", actual: 10200, forecast: 9800 },
  { month: "Jun", actual: 9800, forecast: 10500 },
];

const categoryForecast = [
  { category: "Salary", current: 4500, forecast: 4500 },
  { category: "Freelance", current: 1200, forecast: 1500 },
  { category: "Investment", current: 250, forecast: 300 },
  { category: "Rental", current: 1800, forecast: 1800 },
  { category: "Business", current: 2000, forecast: 2500 },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export default function RevenueForecastingPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Revenue Forecasting</h1>
          <p className="text-muted-foreground">Predict future income based on historical data</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Last 6 Months
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Forecast
          </Button>
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">$9,800</div>
            <p className="text-xs text-muted-foreground">Actual income</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Month Forecast</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">$10,500</div>
            <p className="text-xs text-muted-foreground">Predicted income</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Variance</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+7.1%</div>
            <p className="text-xs text-muted-foreground">Increase from current</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accuracy</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92.4%</div>
            <p className="text-xs text-muted-foreground">Forecast accuracy</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Historical vs Forecast</CardTitle>
            <CardDescription>
              Comparison of actual vs predicted income
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={historicalData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value) => formatCurrency(Number(value))}
                  labelFormatter={(label) => `Month: ${label}`}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#10b981" 
                  name="Actual Income" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="forecast" 
                  stroke="#3b82f6" 
                  name="Forecasted Income" 
                  strokeWidth={2}
                  strokeDasharray="3 3"
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Category Forecast</CardTitle>
            <CardDescription>
              Predicted income by category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={categoryForecast}
                layout="vertical"
                margin={{
                  top: 5,
                  right: 30,
                  left: 80,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis 
                  dataKey="category" 
                  type="category" 
                  width={80} 
                  tick={{ fontSize: 12 }}
                />
                <Tooltip 
                  formatter={(value) => formatCurrency(Number(value))}
                  labelFormatter={(label) => `Category: ${label}`}
                />
                <Legend />
                <Bar 
                  dataKey="current" 
                  name="Current" 
                  fill="#10b981" 
                  barSize={20}
                />
                <Bar 
                  dataKey="forecast" 
                  name="Forecast" 
                  fill="#3b82f6" 
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      
      {/* Forecast Parameters */}
      <Card>
        <CardHeader>
          <CardTitle>Forecast Settings</CardTitle>
          <CardDescription>
            Adjust parameters for revenue forecasting
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-medium mb-2">Time Period</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  Monthly
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Quarterly
                </Button>
                <Button variant="default" className="w-full justify-start">
                  Yearly
                </Button>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium mb-2">Forecast Method</h3>
              <div className="space-y-2">
                <Button variant="default" className="w-full justify-start">
                  Linear Regression
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Moving Average
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Exponential Smoothing
                </Button>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium mb-2">Sensitivity</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Conservative</span>
                    <span>Aggressive</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    defaultValue="50" 
                    className="w-full"
                  />
                </div>
                <Button className="w-full">
                  Recalculate Forecast
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}