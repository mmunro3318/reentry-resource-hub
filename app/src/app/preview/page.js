"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Info, MoreHorizontal } from "lucide-react";
import PreviewShell from "./PreviewShell";

function SectionHeading({ children }) {
  return (
    <h2 className="text-section-title mb-4" style={{ color: "var(--text-strong)" }}>
      {children}
    </h2>
  );
}

function TypographySection() {
  return (
    <section>
      <SectionHeading>Typography</SectionHeading>
      <div className="flex flex-col gap-3">
        <p className="text-page-title" style={{ color: "var(--text-strong)" }}>
          Page Title
        </p>
        <p className="text-section-title" style={{ color: "var(--text-strong)" }}>
          Section Title
        </p>
        <p className="text-body" style={{ color: "var(--text-default)" }}>
          Resources for justice-impacted individuals in King County, WA.
          Housing, employment, legal aid, and community support services.
        </p>
        <p className="text-label uppercase" style={{ color: "var(--text-muted)" }}>
          Label Text &middot; Category &middot; Status
        </p>
      </div>
    </section>
  );
}

function ButtonSection() {
  return (
    <section>
      <SectionHeading>Buttons</SectionHeading>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </div>
      </div>
    </section>
  );
}

function CardSection() {
  return (
    <section>
      <SectionHeading>Cards</SectionHeading>
      <div className="max-w-sm">
        <Card>
          <CardHeader>
            <CardTitle>Housing Assistance</CardTitle>
            <CardDescription>
              Transitional housing programs for individuals re-entering the community.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-body" style={{ color: "var(--text-default)" }}>
              Provides temporary shelter and case management support for up to 18
              months. Includes job readiness workshops, financial literacy classes,
              and connections to permanent housing resources.
            </p>
          </CardContent>
          <CardFooter>
            <Button size="sm">View Details</Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}

function InputSection() {
  return (
    <section>
      <SectionHeading>Inputs</SectionHeading>
      <div className="flex flex-col gap-3 max-w-sm">
        <Input type="text" placeholder="Search resources..." />
        <Input type="text" placeholder="With placeholder text" />
        <Input type="text" placeholder="Disabled input" disabled />
      </div>
    </section>
  );
}

function BadgeSection() {
  return (
    <section>
      <SectionHeading>Badges</SectionHeading>
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-label mb-2" style={{ color: "var(--text-muted)" }}>Status</p>
          <div className="flex flex-wrap gap-2">
            <Badge>Active</Badge>
            <Badge variant="secondary">Needs Review</Badge>
            <Badge variant="destructive">Archived</Badge>
          </div>
        </div>
        <div>
          <p className="text-label mb-2" style={{ color: "var(--text-muted)" }}>Categories</p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">Housing</Badge>
            <Badge variant="outline">Employment</Badge>
            <Badge variant="outline">Legal Aid</Badge>
          </div>
        </div>
        <div>
          <p className="text-label mb-2" style={{ color: "var(--text-muted)" }}>Link Health</p>
          <div className="flex flex-wrap gap-2">
            <Badge style={{ backgroundColor: "#16a34a", color: "#fff" }}>Verified</Badge>
            <Badge style={{ backgroundColor: "#ca8a04", color: "#fff" }}>Stale</Badge>
            <Badge style={{ backgroundColor: "#dc2626", color: "#fff" }}>Broken</Badge>
          </div>
        </div>
      </div>
    </section>
  );
}

function LabelSection() {
  return (
    <section>
      <SectionHeading>Labels</SectionHeading>
      <div className="flex flex-col gap-4 max-w-sm">
        <div className="flex flex-col gap-2">
          <Label htmlFor="resource-name">Resource Name</Label>
          <Input id="resource-name" placeholder="Enter resource name..." />
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="show-archived" />
          <Label htmlFor="show-archived">Show archived resources</Label>
        </div>
      </div>
    </section>
  );
}

function TextareaSection() {
  return (
    <section>
      <SectionHeading>Textarea</SectionHeading>
      <div className="flex flex-col gap-4 max-w-sm">
        <Textarea placeholder="Describe the resource and services offered..." />
        <Textarea
          disabled
          value="Pioneer Human Services provides employment training, housing assistance, and reentry support for justice-impacted individuals in the greater Seattle area."
        />
      </div>
    </section>
  );
}

function CheckboxSection() {
  return (
    <section>
      <SectionHeading>Checkboxes</SectionHeading>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Checkbox id="standalone" />
          <Label htmlFor="standalone">Include pending resources in search</Label>
        </div>
        <div>
          <p className="text-label mb-2" style={{ color: "var(--text-muted)" }}>
            Filter by Category
          </p>
          <div className="flex flex-col gap-2">
            {["Housing", "Employment", "Legal Aid", "Mental Health"].map((cat) => (
              <div key={cat} className="flex items-center gap-2">
                <Checkbox id={`cat-${cat.toLowerCase().replace(" ", "-")}`} />
                <Label htmlFor={`cat-${cat.toLowerCase().replace(" ", "-")}`}>{cat}</Label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SelectSection() {
  return (
    <section>
      <SectionHeading>Selects</SectionHeading>
      <div className="flex flex-wrap gap-4 max-w-sm">
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="seattle">Seattle</SelectItem>
            <SelectItem value="bellevue">Bellevue</SelectItem>
            <SelectItem value="kent">Kent</SelectItem>
            <SelectItem value="federal-way">Federal Way</SelectItem>
            <SelectItem value="tacoma">Tacoma</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="needs-review">Needs Review</SelectItem>
            <SelectItem value="archived">Archived</SelectItem>
            <SelectItem value="all">All</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </section>
  );
}

const TABLE_DATA = [
  { name: "Pioneer Human Services", category: "Employment", status: "Active", verified: "2026-01-15" },
  { name: "DESC", category: "Housing", status: "Needs Review", verified: "2025-11-02" },
  { name: "Northwest Justice Project", category: "Legal Aid", status: "Active", verified: "2026-02-01" },
  { name: "Seattle Mental Health", category: "Mental Health", status: "Active", verified: "2026-01-28" },
  { name: "King County Re-Entry", category: "Reentry Support", status: "Archived", verified: "2025-08-14" },
];

function TableSection() {
  return (
    <section>
      <SectionHeading>Table</SectionHeading>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Resource Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Last Verified</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {TABLE_DATA.map((row) => (
            <TableRow key={row.name}>
              <TableCell className="font-medium">{row.name}</TableCell>
              <TableCell>{row.category}</TableCell>
              <TableCell>{row.status}</TableCell>
              <TableCell>{row.verified}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}

function DialogSection() {
  return (
    <section>
      <SectionHeading>Dialog</SectionHeading>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="destructive">Delete Resource</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to archive Pioneer Human Services? This action can be reversed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogTrigger asChild>
              <Button variant="outline">Cancel</Button>
            </DialogTrigger>
            <Button variant="destructive">Archive</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}

function TabsSection() {
  return (
    <section>
      <SectionHeading>Tabs</SectionHeading>
      <Tabs defaultValue="details" className="max-w-md">
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="referrals">Referrals</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="details">
          <p className="text-body" style={{ color: "var(--text-default)" }}>
            Pioneer Human Services offers comprehensive employment training,
            transitional housing, and reentry support for justice-impacted
            individuals across King County. Services include job readiness
            workshops, resume assistance, and employer connections.
          </p>
        </TabsContent>
        <TabsContent value="referrals">
          <ul className="flex flex-col gap-2 text-body" style={{ color: "var(--text-default)" }}>
            <li>Marcus T. — referred Jan 22, 2026</li>
            <li>Sarah L. — referred Feb 3, 2026</li>
            <li>Devon R. — referred Feb 14, 2026</li>
          </ul>
        </TabsContent>
        <TabsContent value="history">
          <ul className="flex flex-col gap-2 text-body" style={{ color: "var(--text-default)" }}>
            <li>Feb 10, 2026 — Status changed to Active</li>
            <li>Jan 15, 2026 — Link verified (green)</li>
            <li>Dec 1, 2025 — Resource added to database</li>
          </ul>
        </TabsContent>
      </Tabs>
    </section>
  );
}

function TooltipSection() {
  return (
    <section>
      <SectionHeading>Tooltip</SectionHeading>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="icon">
              <Info className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>
              Green = verified within 7 days. Yellow = last checked 8–30 days
              ago. Red = broken or unreachable.
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </section>
  );
}

function DropdownMenuSection() {
  return (
    <section>
      <SectionHeading>Dropdown Menu</SectionHeading>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">
            Actions <MoreHorizontal className="ml-2 h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Resource Actions</DropdownMenuLabel>
          <DropdownMenuItem>Edit Resource</DropdownMenuItem>
          <DropdownMenuItem>Copy Link</DropdownMenuItem>
          <DropdownMenuItem>Archive</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </section>
  );
}

function ToastSection() {
  return (
    <section>
      <SectionHeading>Toast</SectionHeading>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => toast.success("Resource approved and published")}>
          Approve Resource
        </Button>
        <Button
          variant="destructive"
          onClick={() => toast.error("Resource rejected and removed from inbox")}
        >
          Reject Resource
        </Button>
      </div>
    </section>
  );
}

function SkeletonSection() {
  return (
    <section>
      <SectionHeading>Skeleton</SectionHeading>
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-label mb-2" style={{ color: "var(--text-muted)" }}>Card Loading</p>
          <div className="max-w-sm space-y-3">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
        <div>
          <p className="text-label mb-2" style={{ color: "var(--text-muted)" }}>Table Rows Loading</p>
          <div className="space-y-2">
            {[1, 2, 3].map((row) => (
              <div key={row} className="flex gap-4">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-1/5" />
                <Skeleton className="h-4 w-1/6" />
                <Skeleton className="h-4 w-1/4" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PreviewPage() {
  return (
    <PreviewShell>
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-label uppercase mb-2" style={{ color: "var(--accent-1)" }}>
            Component Sampler
          </p>
          <h1 className="text-page-title mb-2" style={{ color: "var(--text-strong)" }}>
            Dark Glass Teal / Warm Parchment / Yass, Girl
          </h1>
          <p className="text-body" style={{ color: "var(--text-muted)" }}>
            All installed shadcn/ui components rendered with the design token palette.
          </p>
        </div>

        {/* Sections */}
        <div className="flex flex-col gap-12">
          <TypographySection />
          <ButtonSection />
          <CardSection />
          <InputSection />
          <BadgeSection />
          <LabelSection />
          <TextareaSection />
          <CheckboxSection />
          <SelectSection />
          <TableSection />
          <DialogSection />
          <TabsSection />
          <TooltipSection />
          <DropdownMenuSection />
          <ToastSection />
          <SkeletonSection />
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-label" style={{ color: "var(--text-faint)" }}>
            Dev preview only &middot; Not a production page
          </p>
        </div>
      </div>
    </PreviewShell>
  );
}
