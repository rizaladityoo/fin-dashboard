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
  Coins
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
  description?: string;
};

const assets: Asset[] = [
  { 
    id: 1, 
    name: "Primary Residence", 
    type: "property", 
    purchaseDate: "2020-05-15", 
    purchasePrice: "350000.00", 
    currentValue: "420000.00",
    description: "Family home in downtown area"
  },
  { 
    id: 2, 
    name: "SUV Vehicle", 
    type: "vehicle", 
    purchaseDate: "2022-03-10", 
    purchasePrice: "35000.00", 
    currentValue: "32000.00",
    description: "2022 Toyota RAV4"
  },
  { 
    id: 3, 
    name: "Laptop", 
    type: "equipment", 
    purchaseDate: "2023-01-20", 
    purchasePrice: "2500.00", 
    currentValue: "1800.00",
    description: "MacBook Pro for work"
  },
  { 
    id: 4, 
    name: "Stock Portfolio", 
    type: "investment", 
    purchaseDate: "2021-11-05", 
    purchasePrice: "50000.00", 
    currentValue: "62500.00",
    description: "Diversified stock investments"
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

export default function AssetsPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Assets</h1>
          <p className="text-muted-foreground">Manage your company assets</p>
        </div>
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
                Add a new asset to your inventory.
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
            A list of your company assets and their current values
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
                <TableHead className="text-right">Appreciation</TableHead>
                <TableHead className="text-right">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((asset) => {
                const purchasePrice = parseFloat(asset.purchasePrice);
                const currentValue = parseFloat(asset.currentValue);
                const appreciation = ((currentValue - purchasePrice) / purchasePrice) * 100;
                
                return (
                  <TableRow key={asset.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        {getAssetIcon(asset.type)}
                        {asset.name}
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
                    <TableCell className="text-right">
                      <span className={appreciation >= 0 ? "text-green-600" : "text-red-600"}>
                        {appreciation >= 0 ? "+" : ""}{appreciation.toFixed(2)}%
                      </span>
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
                          <DropdownMenuItem>View transactions</DropdownMenuItem>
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