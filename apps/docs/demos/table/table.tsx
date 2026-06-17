"use client"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@polyui/react/table"
import { Avatar, AvatarFallback, AvatarImage } from "@polyui/react/avatar"
import { Checkbox } from "@polyui/react/checkbox"
import { Button } from "@polyui/react/button"
import { ArchiveIcon, PencilIcon, Trash2Icon } from "lucide-react"

const invoices = [
  { invoice: "INV001", paymentStatus: "Paid", totalAmount: "$250.00", paymentMethod: "Credit Card" },
  { invoice: "INV002", paymentStatus: "Pending", totalAmount: "$150.00", paymentMethod: "PayPal" },
  { invoice: "INV003", paymentStatus: "Unpaid", totalAmount: "$350.00", paymentMethod: "Bank Transfer" },
  { invoice: "INV004", paymentStatus: "Paid", totalAmount: "$450.00", paymentMethod: "Credit Card" },
  { invoice: "INV005", paymentStatus: "Paid", totalAmount: "$550.00", paymentMethod: "PayPal" },
  { invoice: "INV006", paymentStatus: "Pending", totalAmount: "$200.00", paymentMethod: "Bank Transfer" },
  { invoice: "INV007", paymentStatus: "Unpaid", totalAmount: "$300.00", paymentMethod: "Credit Card" },
]

export function TableDefault() {
  return (
    <Table>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-25">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice}>
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.paymentStatus}</TableCell>
            <TableCell>{invoice.paymentMethod}</TableCell>
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

export function TableBordered() {
  return (
    <Table className="border">
      <TableCaption>Table with outer border.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-25">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice}>
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.paymentStatus}</TableCell>
            <TableCell>{invoice.paymentMethod}</TableCell>
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

export function TableRounded() {
  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-25">Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Method</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.invoice}>
                <TableCell className="font-medium">{invoice.invoice}</TableCell>
                <TableCell>{invoice.paymentStatus}</TableCell>
                <TableCell>{invoice.paymentMethod}</TableCell>
                <TableCell className="text-right">{invoice.totalAmount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3}>Total</TableCell>
              <TableCell className="text-right">$2,500.00</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </div>
  )
}

export function TableVerticalLines() {
  return (
    <Table>
      <TableCaption>Table with vertical column dividers.</TableCaption>
      <TableHeader>
        <TableRow className="*:border-border [&>:not(:last-child)]:border-r">
          <TableHead className="w-25">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice} className="*:border-border [&>:not(:last-child)]:border-r">
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.paymentStatus}</TableCell>
            <TableCell>{invoice.paymentMethod}</TableCell>
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

export function TableNoBorder() {
  return (
    <Table>
      <TableCaption>Table without row borders.</TableCaption>
      <TableHeader>
        <TableRow className="bg-muted/50 border-none">
          <TableHead className="w-25">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice} className="border-none">
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.paymentStatus}</TableCell>
            <TableCell>{invoice.paymentMethod}</TableCell>
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter className="border-none">
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

export function TableStripedRows() {
  return (
    <Table>
      <TableCaption>Table with alternating row backgrounds.</TableCaption>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="w-25">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice} className="odd:bg-muted/50 odd:hover:bg-muted/50 hover:bg-transparent">
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.paymentStatus}</TableCell>
            <TableCell>{invoice.paymentMethod}</TableCell>
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter className="bg-transparent">
        <TableRow className="hover:bg-transparent">
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

export function TableStripedColumns() {
  return (
    <Table>
      <TableCaption>Table with alternating column backgrounds.</TableCaption>
      <TableHeader>
        <TableRow className="[&_th]:even:bg-muted/50 hover:bg-transparent">
          <TableHead className="w-25">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice} className="[&_td]:even:bg-muted/50 hover:bg-transparent">
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.paymentStatus}</TableCell>
            <TableCell>{invoice.paymentMethod}</TableCell>
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter className="bg-transparent">
        <TableRow className="hover:bg-transparent">
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

export function TableHighlightedRow() {
  return (
    <Table>
      <TableCaption>Table with a specific row highlighted.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-25">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow
            key={invoice.invoice}
            className="nth-3:bg-sky-600/10 nth-3:hover:bg-sky-600/20 nth-3:dark:bg-sky-400/10 nth-3:dark:hover:bg-sky-400/20"
          >
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.paymentStatus}</TableCell>
            <TableCell>{invoice.paymentMethod}</TableCell>
            <TableCell className="text-right">{invoice.totalAmount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

const avatarItems = [
  {
    id: "1",
    name: "Philip George",
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png",
    fallback: "PG",
    email: "philipgeorge20@gmail.com",
    location: "Mumbai, India",
    status: "Active",
    balance: "$10,696.00",
  },
  {
    id: "2",
    name: "Tiana Curtis",
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png",
    fallback: "TC",
    email: "tiana12@yahoo.com",
    location: "New York, US",
    status: "Applied",
    balance: "$0.00",
  },
  {
    id: "3",
    name: "Jaylon Donin",
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
    fallback: "JD",
    email: "jaylon23d.@outlook.com",
    location: "Washington, US",
    status: "Active",
    balance: "$569.00",
  },
  {
    id: "4",
    name: "Kim Yim",
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-4.png",
    fallback: "KY",
    email: "kim96@gmail.com",
    location: "Busan, South Korea",
    status: "Inactive",
    balance: "-$506.90",
  },
]

export function TableWithAvatar() {
  return (
    <div className="w-full">
      <div className="[&>div]:rounded-sm [&>div]:border">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Balance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {avatarItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={item.src} alt={item.fallback} />
                      <AvatarFallback className="text-xs">{item.fallback}</AvatarFallback>
                    </Avatar>
                    <div className="font-medium">{item.name}</div>
                  </div>
                </TableCell>
                <TableCell>{item.email}</TableCell>
                <TableCell>{item.location}</TableCell>
                <TableCell>{item.status}</TableCell>
                <TableCell className="text-right">{item.balance}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

const selectableItems = [
  {
    id: "1",
    name: "Philip George",
    email: "philipgeorge20@gmail.com",
    location: "Mumbai, India",
    status: "Active",
    balance: "$10,696.00",
  },
  {
    id: "2",
    name: "Sarah Chen",
    email: "sarah.c@company.com",
    location: "Singapore",
    status: "Active",
    balance: "$600.00",
  },
  {
    id: "3",
    name: "James Wilson",
    email: "j.wilson@company.com",
    location: "London, UK",
    status: "Inactive",
    balance: "$650.00",
  },
  {
    id: "4",
    name: "Maria Garcia",
    email: "m.garcia@company.com",
    location: "Madrid, Spain",
    status: "Active",
    balance: "$0.00",
  },
  {
    id: "5",
    name: "David Kim",
    email: "d.kim@company.com",
    location: "Seoul, KR",
    status: "Active",
    balance: "-$1,000.00",
  },
]

export function TableSelectableRows() {
  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>
                <Checkbox aria-label="select-all" />
              </TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Balance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {selectableItems.map((item) => (
              <TableRow key={item.id} className="has-data-[state=checked]:bg-muted/50">
                <TableCell>
                  <Checkbox aria-label={`select-${item.id}`} />
                </TableCell>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.email}</TableCell>
                <TableCell>{item.location}</TableCell>
                <TableCell>{item.status}</TableCell>
                <TableCell className="text-right">{item.balance}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter className="bg-transparent">
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={5}>Total</TableCell>
              <TableCell className="text-right">$2,500.00</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </div>
  )
}

const stickyData = [
  {
    id: 1,
    name: "Alice Smith",
    occupation: "Software Engineer",
    employer: "Alpha Tech",
    email: "alice@example.com",
    location: "United States",
    lastaccess: "12/16/2021",
    salary: "$120,000",
  },
  {
    id: 2,
    name: "Bob Johnson",
    occupation: "Marketing Manager",
    employer: "Beta Corp",
    email: "bob@example.com",
    location: "Canada",
    lastaccess: "11/05/2021",
    salary: "$100,000",
  },
  {
    id: 3,
    name: "Charlie Brown",
    occupation: "Graphic Designer",
    employer: "Gamma Studios",
    email: "charlie@example.com",
    location: "United Kingdom",
    lastaccess: "09/20/2022",
    salary: "$75,000",
  },
  {
    id: 4,
    name: "Dora Emily",
    occupation: "HR Manager",
    employer: "Delta Corp",
    email: "dora@example.com",
    location: "Australia",
    lastaccess: "08/10/2020",
    salary: "$40,000",
  },
  {
    id: 5,
    name: "Ethan Hunt",
    occupation: "Secret Agent",
    employer: "Eagle Eye",
    email: "ethan@example.com",
    location: "India",
    lastaccess: "11/20/2021",
    salary: "$220,000",
  },
]

export function TableStickyColumn() {
  return (
    <div className="w-full">
      <div className="mx-auto max-w-2xl [&>div]:rounded-sm [&>div]:border">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="bg-background sticky left-0">ID</TableHead>
              <TableHead className="bg-background sticky left-7.5">Name</TableHead>
              <TableHead>Occupation</TableHead>
              <TableHead>Employer</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Last Access</TableHead>
              <TableHead>Salary</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stickyData.map((row) => (
              <TableRow key={row.id} className="hover:bg-transparent">
                <TableCell className="bg-background sticky left-0 font-medium">{row.id}</TableCell>
                <TableCell className="bg-background sticky left-7.5">{row.name}</TableCell>
                <TableCell>{row.occupation}</TableCell>
                <TableCell>{row.employer}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.location}</TableCell>
                <TableCell>{row.lastaccess}</TableCell>
                <TableCell>{row.salary}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export function TableVertical() {
  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableBody>
            {[
              ["Product Name", "Iphone 16 PRO"],
              ["Serial Number", "DF121543309KU"],
              ["Category", "Smartphone"],
              ["Purchase Date", "15/06/2025"],
              ["Warranty Expiry", "15/06/2026"],
              ["Origin", "China"],
              ["Assign User", "Alice Johnson"],
              ["Value", "$1,120.0"],
            ].map(([label, value]) => (
              <TableRow key={label} className="*:border-border [&>:not(:last-child)]:border-r">
                <TableCell className="bg-muted/50 py-2 font-medium">{label}</TableCell>
                <TableCell className="py-2">{value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

const productItems = [
  {
    id: "1",
    productName: "Chair",
    model: "Wooden Garden Chair",
    src: "https://cdn.shadcnstudio.com/ss-assets/products/product-1.png",
    fallback: "WGC",
    color: "Black",
    category: "Furniture",
    price: "$269.09",
  },
  {
    id: "2",
    productName: "Nike Shoes",
    model: "Jordan 1 Retro OG",
    src: "https://cdn.shadcnstudio.com/ss-assets/products/product-2.png",
    fallback: "J1R",
    color: "Red",
    category: "Sneakers",
    price: "$150.00",
  },
  {
    id: "3",
    productName: "OnePlus",
    model: "OnePlus 7 Pro",
    src: "https://cdn.shadcnstudio.com/ss-assets/products/product-3.png",
    fallback: "O7P",
    color: "Nebula Blue",
    category: "Smartphone",
    price: "$869.00",
  },
  {
    id: "4",
    productName: "Nintendo",
    model: "Nintendo Switch",
    src: "https://cdn.shadcnstudio.com/ss-assets/products/product-4.png",
    fallback: "NS",
    color: "Neon Blue and Red",
    category: "Console Gaming",
    price: "$499.00",
  },
  {
    id: "5",
    productName: "Apple Magic Mouse",
    model: "Apple Magic Mouse",
    src: "https://cdn.shadcnstudio.com/ss-assets/products/product-5.png",
    fallback: "AMM",
    color: "Black",
    category: "Electronics",
    price: "$110.29",
  },
]

export function TableProductWithActions() {
  return (
    <div className="w-full">
      <div className="[&>div]:rounded-sm [&>div]:border">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>
                <Checkbox aria-label="select-all" />
              </TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Color</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead className="w-0">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {productItems.map((item) => (
              <TableRow key={item.id} className="has-data-[state=checked]:bg-muted/50">
                <TableCell>
                  <Checkbox aria-label={`product-checkbox-${item.id}`} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="rounded-sm">
                      <AvatarImage src={item.src} alt={item.model} />
                      <AvatarFallback className="text-xs">{item.fallback}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{item.productName}</div>
                      <span className="text-muted-foreground mt-0.5 text-xs">{item.model}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{item.color}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>{item.price}</TableCell>
                <TableCell className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="rounded-full" aria-label={`product-${item.id}-edit`}>
                    <PencilIcon />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-full" aria-label={`product-${item.id}-remove`}>
                    <Trash2Icon />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    aria-label={`product-${item.id}-archive`}
                  >
                    <ArchiveIcon />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
