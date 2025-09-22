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
  Save,
  FileText,
  BarChart3,
  PieChart
} from "lucide-react";
import { format } from "date-fns";

// Types for our custom reports
type CustomReport = {
  id: number;
  name: string;
  type: "financial" | "operational" | "compliance" | "custom";
  createdDate: string;
  lastRun: string;
  createdBy: string;
  status: "active" | "draft" | "archived";
};

type ReportTemplate = {
  id: number;
  name: string;
  description: string;
  category: string;
};

const customReports: CustomReport[] = [
  { 
    id: 1, 
    name: "Monthly Expense Analysis", 
    type: "financial", 
    createdDate: "2023-01-15", 
    lastRun: "2023-06-01",
    createdBy: "John Manager",
    status: "active"
  },
  { 
    id: 2, 
    name: "Department Budget vs Actual", 
    type: "financial", 
    createdDate: "2023-02-20", 
    lastRun: "2023-06-05",
    createdBy: "Sarah Analyst",
    status: "active"
  },
  { 
    id: 3, 
    name: "Asset Depreciation Report", 
    type: "financial", 
    createdDate: "2023-03-10", 
    lastRun: "2023-05-28",
    createdBy: "Mike Accountant",
    status: "active"
  },
  { 
    id: 4, 
    name: "Investment Performance", 
    type: "financial", 
    createdDate: "2023-04-05", 
    lastRun: "2023-06-10",
    createdBy: "Lisa Investor",
    status: "draft"
  },
];

const reportTemplates: ReportTemplate[] = [
  { 
    id: 1, 
    name: "Profit & Loss Statement", 
    description: "Standard income statement with revenue and expenses", 
    category: "Financial"
  },
  { 
    id: 2, 
    name: "Cash Flow Analysis", 
    description: "Track cash inflows and outflows over time", 
    category: "Financial"
  },
  { 
    id: 3, 
    name: "Budget Variance Report", 
    description: "Compare budgeted vs actual spending", 
    category: "Financial"
  },
  { 
    id: 4, 
    name: "Department Performance", 
    description: "Analyze performance metrics by department", 
    category: "Operational"
  },
];

const getTypeBadge = (type: CustomReport["type"]) => {
  switch (type) {
    case "financial": return <Badge variant="default">Financial</Badge>;
    case "operational": return <Badge variant="secondary">Operational</Badge>;
    case "compliance": return <Badge variant="outline">Compliance</Badge>;
    case "custom": return <Badge variant="destructive">Custom</Badge>;
    default: return <Badge variant="default">Report</Badge>;
  }
};

const getStatusBadge = (status: CustomReport["status"]) => {
  switch (status) {
    case "active": return <Badge variant="default">Active</Badge>;
    case "draft": return <Badge variant="secondary">Draft</Badge>;
    case "archived": return <Badge variant="outline">Archived</Badge>;
    default: return <Badge variant="default">Active</Badge>;
  }
};

export default function CustomReportBuilderPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Custom Report Builder</h1>
          <p className="text-muted-foreground">Create and manage custom financial reports</p>
        </div>
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Report
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create New Report</DialogTitle>
                <DialogDescription>
                  Start building a new custom report from scratch or a template.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="reportName" className="text-right">
                    Report Name
                  </Label>
                  <Input
                    id="reportName"
                    placeholder="Enter report name"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="reportType" className="text-right">
                    Report Type
                  </Label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="financial">Financial</SelectItem>
                      <SelectItem value="operational">Operational</SelectItem>
                      <SelectItem value="compliance">Compliance</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">
                    From Template
                  </Label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select template" />
                    </SelectTrigger>
                    <SelectContent>
                      {reportTemplates.map((template) => (
                        <SelectItem key={template.id} value={template.id.toString()}>
                          {template.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">
                    Description
                  </Label>
                  <Input
                    id="description"
                    placeholder="Report description"
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Create Report</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <Save className="mr-2 h-4 w-4" />
            Save Template
          </Button>
        </div>
      </div>
      
      {/* Report Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Report Templates</CardTitle>
          <CardDescription>
            Start with a pre-built template for common reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reportTemplates.map((template) => (
              <Card key={template.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    {template.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {template.description}
                  </p>
                  <Badge variant="secondary">{template.category}</Badge>
                  <Button className="w-full mt-4" variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Use Template
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search reports..."
            className="pl-8"
          />
        </div>
        <div className="flex gap-2">
          <Select>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Report Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="financial">Financial</SelectItem>
              <SelectItem value="operational">Operational</SelectItem>
              <SelectItem value="compliance">Compliance</SelectItem>
              <SelectItem value="custom">Custom</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            More Filters
          </Button>
        </div>
      </div>
      
      {/* Custom Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle>Custom Reports</CardTitle>
          <CardDescription>
            Manage your saved custom reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Last Run</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium">
                    <div className="font-medium">{report.name}</div>
                  </TableCell>
                  <TableCell>
                    {getTypeBadge(report.type)}
                  </TableCell>
                  <TableCell>
                    {format(new Date(report.createdDate), "MMM dd, yyyy")}
                  </TableCell>
                  <TableCell>
                    {report.lastRun ? format(new Date(report.lastRun), "MMM dd, yyyy") : "Never"}
                  </TableCell>
                  <TableCell>{report.createdBy}</TableCell>
                  <TableCell>
                    {getStatusBadge(report.status)}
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
                        <DropdownMenuItem>Edit report</DropdownMenuItem>
                        <DropdownMenuItem>Run report</DropdownMenuItem>
                        <DropdownMenuItem>View results</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Export</DropdownMenuItem>
                        <DropdownMenuItem>Share</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          Delete report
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