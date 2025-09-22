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
  TrendingDown
} from "lucide-react";
import { format } from "date-fns";

// Types for our investment transactions
type InvestmentTransaction = {
  id: number;
  investmentName: string;
  symbol: string;
  type: "buy" | "sell" | "dividend" | "interest";
  amount: string;
  price: string;
  quantity: string;
  fees: string;
  date: string;
  description: string;
};

const investmentTransactions: InvestmentTransaction[] = [
  { 
    id: 1, 
    investmentName: "Apple Inc.", 
    symbol: "AAPL",
    type: "buy", 
    amount: "1500.00", 
    price: "150.00",
    quantity: "10",
    fees: "9.99",
    date: "2023-06-15", 
    description: "Initial purchase of shares"
  },
  { 
    id: 2, 
    investmentName: "Vanguard S&P 500", 
    symbol: "VOO",
    type: "buy", 
    amount: "1900.00", 
    price: "380.00",
    quantity: "5",
    fees: "0.00",
    date: "2023-06-10", 
    description: "Monthly investment contribution"
  },
  { 
    id: 3, 
    investmentName: "Apple Inc.", 
    symbol: "AAPL",
    type: "dividend", 
    amount: "25.00", 
    price: "0.00",
    quantity: "0",
    fees: "0.00",
    date: "2023-06-05", 
    description: "Quarterly dividend payment"
  },
  { 
    id: 4, 
    investmentName: "Bitcoin", 
    symbol: "BTC",
    type: "buy", 
    amount: "32500.00", 
    price: "65000.00",
    quantity: "0.5",
    fees: "49.99",
    date: "2023-06-01", 
    description: "Cryptocurrency purchase"
  },
  { 
    id: 5, 
    investmentName: "US Treasury Bond", 
    symbol: "T-BOND",
    type: "interest", 
    amount: "25.50", 
    price: "0.00",
    quantity: "0",
    fees: "0.00",
    date: "2023-05-28", 
    description: "Interest payment"
  },
  { 
    id: 6, 
    investmentName: "Microsoft Corp.", 
    symbol: "MSFT",
    type: "buy", 
    amount: "2250.00", 
    price: "300.00",
    quantity: "7.5",
    fees: "9.99",
    date: "2023-05-25", 
    description: "New stock purchase"
  },
];

const getTypeBadge = (type: InvestmentTransaction["type"]) => {
  switch (type) {
    case "buy": return <Badge variant="default">Buy</Badge>;
    case "sell": return <Badge variant="destructive">Sell</Badge>;
    case "dividend": return <Badge variant="secondary">Dividend</Badge>;
    case "interest": return <Badge variant="outline">Interest</Badge>;
    default: return <Badge variant="default">Transaction</Badge>;
  }
};

const formatCurrency = (amount: string) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(amount));
};

export default function InvestmentTransactionsPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Investment Transactions</h1>
          <p className="text-muted-foreground">Track all investment-related transactions</p>
        </div>
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Transaction
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add Investment Transaction</DialogTitle>
                <DialogDescription>
                  Record a new investment transaction.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="investment" className="text-right">
                    Investment
                  </Label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select investment" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aapl">Apple Inc. (AAPL)</SelectItem>
                      <SelectItem value="voo">Vanguard S&P 500 (VOO)</SelectItem>
                      <SelectItem value="btc">Bitcoin (BTC)</SelectItem>
                      <SelectItem value="t-bond">US Treasury Bond (T-BOND)</SelectItem>
                      <SelectItem value="msft">Microsoft Corp. (MSFT)</SelectItem>
                    </SelectContent>
                  </Select>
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
                      <SelectItem value="buy">Buy</SelectItem>
                      <SelectItem value="sell">Sell</SelectItem>
                      <SelectItem value="dividend">Dividend</SelectItem>
                      <SelectItem value="interest">Interest</SelectItem>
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
                  <Label htmlFor="price" className="text-right">
                    Price
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="0.00"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="fees" className="text-right">
                    Fees
                  </Label>
                  <Input
                    id="fees"
                    type="number"
                    placeholder="0.00"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="date" className="text-right">
                    Date
                  </Label>
                  <div className="col-span-3 relative">
                    <Input
                      id="date"
                      type="date"
                      className="w-full"
                    />
                    <Calendar className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Input
                    id="description"
                    placeholder="Transaction details"
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Add Transaction</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">This quarter</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Buys</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground">Purchase transactions</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sells</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Sale transactions</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">$125.50</div>
            <p className="text-xs text-muted-foreground">Dividends and interest</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search transactions..."
            className="pl-8"
          />
        </div>
        <div className="flex gap-2">
          <Select>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Investment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Investments</SelectItem>
              <SelectItem value="aapl">Apple Inc. (AAPL)</SelectItem>
              <SelectItem value="voo">Vanguard S&P 500 (VOO)</SelectItem>
              <SelectItem value="btc">Bitcoin (BTC)</SelectItem>
              <SelectItem value="t-bond">US Treasury Bond (T-BOND)</SelectItem>
              <SelectItem value="msft">Microsoft Corp. (MSFT)</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="buy">Buy</SelectItem>
              <SelectItem value="sell">Sell</SelectItem>
              <SelectItem value="dividend">Dividend</SelectItem>
              <SelectItem value="interest">Interest</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            More Filters
          </Button>
        </div>
      </div>
      
      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>
            Detailed list of all investment transactions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Investment</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Fees</TableHead>
                <TableHead className="text-right">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {investmentTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">
                    {format(new Date(transaction.date), "MMM dd, yyyy")}
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{transaction.investmentName}</div>
                    <div className="text-sm text-muted-foreground">
                      {transaction.symbol}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getTypeBadge(transaction.type)}
                  </TableCell>
                  <TableCell>
                    {parseFloat(transaction.quantity) > 0 ? transaction.quantity : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    {parseFloat(transaction.price) > 0 ? formatCurrency(transaction.price) : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={transaction.type === "buy" || transaction.type === "sell" ? "font-medium" : ""}>
                      {formatCurrency(transaction.amount)}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    {parseFloat(transaction.fees) > 0 ? formatCurrency(transaction.fees) : "-"}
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
                        <DropdownMenuItem>Edit transaction</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          Delete transaction
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}