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
  Landmark,
  Car,
  Wrench,
  Coins,
  Calculator
} from "lucide-react";
import { format } from "date-fns";

// Types for our asset data
type Asset = {
  id: number;
  name: string;
  type: "property" | "vehicle" | "equipment" | "investment" | "other";
  purchaseDate: string;
  purchasePrice: string;
  currentValue: string;
  depreciationMethod: "straight_line" | "declining_balance" | "sum_of_years" | "none";
  depreciationRate: string;
  description?: string;
  serialNumber?: string;
  warrantyExpiry?: string;
};

const assets: Asset[] = [
  { 
    id: 1, 
    name: "Office Building", 
    type: "property", 
    purchaseDate: "2020-05-15", 
    purchasePrice: "500000.00", 
    currentValue: "550000.00",
    depreciationMethod: "straight_line",
    depreciationRate: "2.0",
    description: "Downtown office space",
    serialNumber: "PROP-2020-001"
  },
  { 
    id: 2, 
    name: "Company Vehicle", 
    type: "vehicle", 
    purchaseDate: "2022-03-10", 
    purchasePrice: "35000.00", 
    currentValue: "28000.00",
    depreciationMethod: "declining_balance",
    depreciationRate: "20.0",
    description: "2022 Toyota RAV4 for business use",
    serialNumber: "VEH-2022-001",
    warrantyExpiry: "2025-03-10"
  },
  { 
    id: 3, 
    name: "Laptop Computers", 
    type: "equipment", 
    purchaseDate: "2023-01-20", 
    purchasePrice: "15000.00", 
    currentValue: "10500.00",
    depreciationMethod: "straight_line",
    depreciationRate: "33.33",
    description: "MacBook Pro laptops for development team",
    serialNumber: "EQUIP-2023-001"
  },
  { 
    id: 4, 
    name: "Manufacturing Equipment", 
    type: "equipment", 
    purchaseDate: "2021-11-05", 
    purchasePrice: "120000.00", 
    currentValue: "95000.00",
    depreciationMethod: "sum_of_years",
    depreciationRate: "15.0",
    description: "Industrial manufacturing machinery",
    serialNumber: "EQUIP-2021-001",
    warrantyExpiry: "2024-11-05"
  },
];

const getAssetIcon = (type: Asset["type"]) => {
  switch (type) {
    case "property": return <Landmark className="h-4 w-4" />;
    case "vehicle": return <Car className="h-4 w-4" />;
    case "equipment": return <Wrench className="h-4 w-4" />;
    case "investment": return <Coins className="h-4 w-4" />;
    default: return <Landmark className="h-4 w-4" />;
  }
};

const formatCurrency = (amount: string) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(amount));
};

export default function AssetTrackingPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Asset Tracking</h1>
          <p className="text-muted-foreground">Monitor and manage company assets with depreciation</p>
        </div>
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Asset
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add Asset</DialogTitle>
                <DialogDescription>
                  Add a new asset with depreciation tracking.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Asset name"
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
                      <SelectItem value="property">Property</SelectItem>
                      <SelectItem value="vehicle">Vehicle</SelectItem>
                      <SelectItem value="equipment">Equipment</SelectItem>
                      <SelectItem value="investment">Investment</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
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
                  <Label htmlFor="depreciationMethod" className="text-right">
                    Depreciation
                  </Label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="straight_line">Straight Line</SelectItem>
                      <SelectItem value="declining_balance">Declining Balance</SelectItem>
                      <SelectItem value="sum_of_years">Sum of Years</SelectItem>
                      <SelectItem value="none">None</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="depreciationRate" className="text-right">
                    Rate (%)
                  </Label>
                  <Input
                    id="depreciationRate"
                    type="number"
                    placeholder="0.00"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Input
                    id="description"
                    placeholder="Enter description"
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Add Asset</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <Calculator className="mr-2 h-4 w-4" />
            Depreciation Report
          </Button>
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
            <Landmark className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$710,000.00</div>
            <p className="text-xs text-muted-foreground">4 assets in inventory</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Depreciation</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">$79,500.00</div>
            <p className="text-xs text-muted-foreground">Accumulated depreciation</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Book Value</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$630,500.00</div>
            <p className="text-xs text-muted-foreground">Current asset value</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Appreciation</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">$50,000.00</div>
            <p className="text-xs text-muted-foreground">Property value increase</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search assets..."
            className="pl-8"
          />
        </div>
        <div className="flex gap-2">
          <Select>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Asset Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="property">Property</SelectItem>
              <SelectItem value="vehicle">Vehicle</SelectItem>
              <SelectItem value="equipment">Equipment</SelectItem>
              <SelectItem value="investment">Investment</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Depreciation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Methods</SelectItem>
              <SelectItem value="straight_line">Straight Line</SelectItem>
              <SelectItem value="declining_balance">Declining Balance</SelectItem>
              <SelectItem value="sum_of_years">Sum of Years</SelectItem>
              <SelectItem value="none">None</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            More Filters
          </Button>
        </div>
      </div>
      
      {/* Assets Table */}
      <Card>
        <CardHeader>
          <CardTitle>Asset Inventory</CardTitle>
          <CardDescription>
            Detailed list of company assets with depreciation tracking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Purchase Date</TableHead>
                <TableHead className="text-right">Purchase Price</TableHead>
                <TableHead className="text-right">Current Value</TableHead>
                <TableHead>Depreciation</TableHead>
                <TableHead className="text-right">Annual Depreciation</TableHead>
                <TableHead className="text-right">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((asset) => {
                const purchasePrice = parseFloat(asset.purchasePrice);
                const currentValue = parseFloat(asset.currentValue);
                const depreciationRate = parseFloat(asset.depreciationRate);
                const annualDepreciation = purchasePrice * (depreciationRate / 100);
                
                return (
                  <TableRow key={asset.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        {getAssetIcon(asset.type)}
                        <div>
                          <div className="font-medium">{asset.name}</div>
                          {asset.serialNumber && (
                            <div className="text-sm text-muted-foreground">
                              {asset.serialNumber}
                            </div>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{asset.type.charAt(0).toUpperCase() + asset.type.slice(1)}</Badge>
                    </TableCell>
                    <TableCell>
                      {format(new Date(asset.purchaseDate), "MMM dd, yyyy")}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(asset.purchasePrice)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(asset.currentValue)}
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">
                        {asset.depreciationMethod.split('_').map(word => 
                          word.charAt(0).toUpperCase() + word.slice(1)
                        ).join(' ')}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {asset.depreciationRate}%
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(annualDepreciation.toString())}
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
                          <DropdownMenuItem>Edit asset</DropdownMenuItem>
                          <DropdownMenuItem>View depreciation schedule</DropdownMenuItem>
                          <DropdownMenuItem>View maintenance records</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            Delete asset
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