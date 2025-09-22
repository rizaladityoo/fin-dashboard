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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  Calendar, 
  Download, 
  MoreHorizontal, 
  Plus, 
  Search, 
  Filter,
  TrendingUp,
  TrendingDown,
  Activity
} from "lucide-react";
import { format } from "date-fns";

// Types for our investment data
type Investment = {
  id: number;
  name: string;
  symbol?: string;
  type: "stock" | "bond" | "mutual_fund" | "etf" | "real_estate" | "cryptocurrency" | "commodity" | "other";
  purchaseDate: string;
  purchasePrice: string;
  quantity: string;
  currentPrice: string;
  currentValue: string;
  broker?: string;
};

const investments: Investment[] = [
  { 
    id: 1, 
    name: "Apple Inc.", 
    symbol: "AAPL", 
    type: "stock", 
    purchaseDate: "2023-01-15", 
    purchasePrice: "150.00", 
    quantity: "10", 
    currentPrice: "185.50", 
    currentValue: "1855.00",
    broker: "Fidelity"
  },
  { 
    id: 2, 
    name: "Vanguard S&P 500", 
    symbol: "VOO", 
    type: "etf", 
    purchaseDate: "2022-06-10", 
    purchasePrice: "380.00", 
    quantity: "5", 
    currentPrice: "420.25", 
    currentValue: "2101.25",
    broker: "Charles Schwab"
  },
  { 
    id: 3, 
    name: "Bitcoin", 
    symbol: "BTC", 
    type: "cryptocurrency", 
    purchaseDate: "2021-11-05", 
    purchasePrice: "65000.00", 
    quantity: "0.5", 
    currentPrice: "58000.00", 
    currentValue: "29000.00",
    broker: "Coinbase"
  },
  { 
    id: 4, 
    name: "US Treasury Bond", 
    symbol: "T-BOND", 
    type: "bond", 
    purchaseDate: "2023-03-20", 
    purchasePrice: "1000.00", 
    quantity: "2", 
    currentPrice: "1025.50", 
    currentValue: "2051.00",
    broker: "Fidelity"
  },
];

const formatCurrency = (amount: string) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(amount));
};

const formatNumber = (num: string) => {
  return new Intl.NumberFormat('en-US').format(Number(num));
};

export default function InvestmentsPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Investments</h1>
          <p className="text-muted-foreground">Track your investment portfolio</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Investment
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Investment</DialogTitle>
              <DialogDescription>
                Add a new investment to your portfolio.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  placeholder="Investment name"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="symbol" className="text-right">
                  Symbol
                </Label>
                <Input
                  id="symbol"
                  placeholder="Ticker symbol"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">
                  Type
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stock">Stock</SelectItem>
                    <SelectItem value="bond">Bond</SelectItem>
                    <SelectItem value="mutual_fund">Mutual Fund</SelectItem>
                    <SelectItem value="etf">ETF</SelectItem>
                    <SelectItem value="real_estate">Real Estate</SelectItem>
                    <SelectItem value="cryptocurrency">Cryptocurrency</SelectItem>
                    <SelectItem value="commodity">Commodity</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="quantity" className="text-right">
                  Quantity
                </Label>
                <Input
                  id="quantity"
                  type="number"
                  placeholder="0.00"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="purchasePrice" className="text-right">
                  Purchase Price
                </Label>
                <Input
                  id="purchasePrice"
                  type="number"
                  placeholder="0.00"
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="purchaseDate" className="text-right">
                  Purchase Date
                </Label>
                <div className="col-span-3 relative">
                  <Input
                    id="purchaseDate"
                    type="date"
                    className="w-full"
                  />
                  <Calendar className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="broker" className="text-right">
                  Broker
                </Label>
                <Input
                  id="broker"
                  placeholder="Broker name"
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Add Investment</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$8907.25</div>
            <p className="text-xs text-muted-foreground">Current portfolio value</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Gain/Loss</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+$1207.25</div>
            <div className="flex items-center pt-1">
              <span className="text-xs text-green-600">+15.7%</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Best Performer</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">VOO</div>
            <p className="text-xs text-muted-foreground">+10.59%</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Worst Performer</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">BTC</div>
            <p className="text-xs text-muted-foreground">-10.77%</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search investments..."
            className="pl-8"
          />
        </div>
        <div className="flex gap-2">
          <Select>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Investment Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="stock">Stock</SelectItem>
              <SelectItem value="bond">Bond</SelectItem>
              <SelectItem value="mutual_fund">Mutual Fund</SelectItem>
              <SelectItem value="etf">ETF</SelectItem>
              <SelectItem value="real_estate">Real Estate</SelectItem>
              <SelectItem value="cryptocurrency">Cryptocurrency</SelectItem>
              <SelectItem value="commodity">Commodity</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            More Filters
          </Button>
        </div>
      </div>
      
      {/* Investments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Investment Portfolio</CardTitle>
          <CardDescription>
            A list of your investments and their performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Investment</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead className="text-right">Avg. Cost</TableHead>
                <TableHead className="text-right">Current Price</TableHead>
                <TableHead className="text-right">Current Value</TableHead>
                <TableHead className="text-right">Gain/Loss</TableHead>
                <TableHead className="text-right">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {investments.map((investment) => {
                const purchasePrice = parseFloat(investment.purchasePrice);
                const currentPrice = parseFloat(investment.currentPrice);
                const quantity = parseFloat(investment.quantity);
                const currentValue = parseFloat(investment.currentValue);
                const gainLoss = ((currentPrice - purchasePrice) / purchasePrice) * 100;
                const totalGainLoss = currentValue - (purchasePrice * quantity);
                
                return (
                  <TableRow key={investment.id}>
                    <TableCell className="font-medium">
                      <div className="font-medium">{investment.name}</div>
                      {investment.symbol && (
                        <div className="text-sm text-muted-foreground">
                          {investment.symbol}
                        </div>
                      )}
                      {investment.broker && (
                        <div className="text-xs text-muted-foreground">
                          {investment.broker}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {investment.type.split('_').map(word => 
                          word.charAt(0).toUpperCase() + word.slice(1)
                        ).join(' ')}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {formatNumber(investment.quantity)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(investment.purchasePrice)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(investment.currentPrice)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(investment.currentValue)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className={gainLoss >= 0 ? "text-green-600" : "text-red-600"}>
                        {gainLoss >= 0 ? "+" : ""}{gainLoss.toFixed(2)}%
                      </div>
                      <div className={`text-xs ${totalGainLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {totalGainLoss >= 0 ? "+" : ""}{formatCurrency(totalGainLoss.toString())}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>View details</DropdownMenuItem>
                          <DropdownMenuItem>View transactions</DropdownMenuItem>
                          <DropdownMenuItem>Edit investment</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            Delete investment
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}