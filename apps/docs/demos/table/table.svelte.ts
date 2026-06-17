/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const TableDefault = `<script lang="ts">
  import {
    Table, TableBody, TableCaption, TableCell,
    TableFooter, TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"

  const invoices = [
    { invoice: "INV001", paymentStatus: "Paid", totalAmount: "$250.00", paymentMethod: "Credit Card" },
    { invoice: "INV002", paymentStatus: "Pending", totalAmount: "$150.00", paymentMethod: "PayPal" },
    { invoice: "INV003", paymentStatus: "Unpaid", totalAmount: "$350.00", paymentMethod: "Bank Transfer" },
    { invoice: "INV004", paymentStatus: "Paid", totalAmount: "$450.00", paymentMethod: "Credit Card" },
    { invoice: "INV005", paymentStatus: "Paid", totalAmount: "$550.00", paymentMethod: "PayPal" },
    { invoice: "INV006", paymentStatus: "Pending", totalAmount: "$200.00", paymentMethod: "Bank Transfer" },
    { invoice: "INV007", paymentStatus: "Unpaid", totalAmount: "$300.00", paymentMethod: "Credit Card" },
  ]
</script>

<Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead class="w-25">Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead class="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {#each invoices as invoice}
      <TableRow>
        <TableCell class="font-medium">{invoice.invoice}</TableCell>
        <TableCell>{invoice.paymentStatus}</TableCell>
        <TableCell>{invoice.paymentMethod}</TableCell>
        <TableCell class="text-right">{invoice.totalAmount}</TableCell>
      </TableRow>
    {/each}
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colspan={3}>Total</TableCell>
      <TableCell class="text-right">$2,500.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>`

export const TableBordered = `<script lang="ts">
  import {
    Table, TableBody, TableCaption, TableCell,
    TableFooter, TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"

  const invoices = [
    { invoice: "INV001", paymentStatus: "Paid", totalAmount: "$250.00", paymentMethod: "Credit Card" },
    { invoice: "INV002", paymentStatus: "Pending", totalAmount: "$150.00", paymentMethod: "PayPal" },
    { invoice: "INV003", paymentStatus: "Unpaid", totalAmount: "$350.00", paymentMethod: "Bank Transfer" },
  ]
</script>

<Table class="border">
  <TableCaption>Table with outer border.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead class="w-25">Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead class="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {#each invoices as invoice}
      <TableRow>
        <TableCell class="font-medium">{invoice.invoice}</TableCell>
        <TableCell>{invoice.paymentStatus}</TableCell>
        <TableCell>{invoice.paymentMethod}</TableCell>
        <TableCell class="text-right">{invoice.totalAmount}</TableCell>
      </TableRow>
    {/each}
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colspan={3}>Total</TableCell>
      <TableCell class="text-right">$2,500.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>`

export const TableRounded = `<script lang="ts">
  import {
    Table, TableBody, TableCell,
    TableFooter, TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"

  const invoices = [
    { invoice: "INV001", paymentStatus: "Paid", totalAmount: "$250.00", paymentMethod: "Credit Card" },
    { invoice: "INV002", paymentStatus: "Pending", totalAmount: "$150.00", paymentMethod: "PayPal" },
    { invoice: "INV003", paymentStatus: "Unpaid", totalAmount: "$350.00", paymentMethod: "Bank Transfer" },
  ]
</script>

<div class="w-full">
  <div class="overflow-hidden rounded-md border">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead class="w-25">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead class="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {#each invoices as invoice}
          <TableRow>
            <TableCell class="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.paymentStatus}</TableCell>
            <TableCell>{invoice.paymentMethod}</TableCell>
            <TableCell class="text-right">{invoice.totalAmount}</TableCell>
          </TableRow>
        {/each}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colspan={3}>Total</TableCell>
          <TableCell class="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  </div>
</div>`

export const TableStripedRows = `<script lang="ts">
  import {
    Table, TableBody, TableCaption, TableCell,
    TableFooter, TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"

  const invoices = [
    { invoice: "INV001", paymentStatus: "Paid", totalAmount: "$250.00", paymentMethod: "Credit Card" },
    { invoice: "INV002", paymentStatus: "Pending", totalAmount: "$150.00", paymentMethod: "PayPal" },
    { invoice: "INV003", paymentStatus: "Unpaid", totalAmount: "$350.00", paymentMethod: "Bank Transfer" },
  ]
</script>

<Table>
  <TableCaption>Table with alternating row backgrounds.</TableCaption>
  <TableHeader>
    <TableRow class="hover:bg-transparent">
      <TableHead class="w-25">Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead class="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {#each invoices as invoice}
      <TableRow class="odd:bg-muted/50 odd:hover:bg-muted/50 hover:bg-transparent">
        <TableCell class="font-medium">{invoice.invoice}</TableCell>
        <TableCell>{invoice.paymentStatus}</TableCell>
        <TableCell>{invoice.paymentMethod}</TableCell>
        <TableCell class="text-right">{invoice.totalAmount}</TableCell>
      </TableRow>
    {/each}
  </TableBody>
  <TableFooter class="bg-transparent">
    <TableRow class="hover:bg-transparent">
      <TableCell colspan={3}>Total</TableCell>
      <TableCell class="text-right">$2,500.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>`

export const TableVertical = `<script lang="ts">
  import {
    Table, TableBody, TableCell, TableRow,
  } from "@polyui/svelte/table"

  const rows = [
    ["Product Name", "Iphone 16 PRO"],
    ["Serial Number", "DF121543309KU"],
    ["Category", "Smartphone"],
    ["Purchase Date", "15/06/2025"],
    ["Warranty Expiry", "15/06/2026"],
    ["Origin", "China"],
    ["Assign User", "Alice Johnson"],
    ["Value", "$1,120.0"],
  ]
</script>

<div class="mx-auto w-full max-w-lg">
  <div class="overflow-hidden rounded-md border">
    <Table>
      <TableBody>
        {#each rows as [label, value]}
          <TableRow class="*:border-border [&>:not(:last-child)]:border-r">
            <TableCell class="bg-muted/50 py-2 font-medium">{label}</TableCell>
            <TableCell class="py-2">{value}</TableCell>
          </TableRow>
        {/each}
      </TableBody>
    </Table>
  </div>
</div>`

export const TableVerticalLines = `<script lang="ts">
  import {
    Table, TableBody, TableCaption, TableCell,
    TableFooter, TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"

  const invoices = [
    { invoice: "INV001", paymentStatus: "Paid", totalAmount: "$250.00", paymentMethod: "Credit Card" },
    { invoice: "INV002", paymentStatus: "Pending", totalAmount: "$150.00", paymentMethod: "PayPal" },
    { invoice: "INV003", paymentStatus: "Unpaid", totalAmount: "$350.00", paymentMethod: "Bank Transfer" },
  ]
</script>

<Table>
  <TableCaption>Table with vertical column dividers.</TableCaption>
  <TableHeader>
    <TableRow class="*:border-border [&>:not(:last-child)]:border-r">
      <TableHead class="w-25">Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead class="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {#each invoices as invoice}
      <TableRow class="*:border-border [&>:not(:last-child)]:border-r">
        <TableCell class="font-medium">{invoice.invoice}</TableCell>
        <TableCell>{invoice.paymentStatus}</TableCell>
        <TableCell>{invoice.paymentMethod}</TableCell>
        <TableCell class="text-right">{invoice.totalAmount}</TableCell>
      </TableRow>
    {/each}
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colspan={3}>Total</TableCell>
      <TableCell class="text-right">$2,500.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>`

export const TableNoBorder = `<script lang="ts">
  import {
    Table, TableBody, TableCaption, TableCell,
    TableFooter, TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"

  const invoices = [
    { invoice: "INV001", paymentStatus: "Paid", totalAmount: "$250.00", paymentMethod: "Credit Card" },
    { invoice: "INV002", paymentStatus: "Pending", totalAmount: "$150.00", paymentMethod: "PayPal" },
    { invoice: "INV003", paymentStatus: "Unpaid", totalAmount: "$350.00", paymentMethod: "Bank Transfer" },
  ]
</script>

<Table>
  <TableCaption>Table without row borders.</TableCaption>
  <TableHeader>
    <TableRow class="bg-muted/50 border-none">
      <TableHead class="w-25">Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead class="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {#each invoices as invoice}
      <TableRow class="border-none">
        <TableCell class="font-medium">{invoice.invoice}</TableCell>
        <TableCell>{invoice.paymentStatus}</TableCell>
        <TableCell>{invoice.paymentMethod}</TableCell>
        <TableCell class="text-right">{invoice.totalAmount}</TableCell>
      </TableRow>
    {/each}
  </TableBody>
  <TableFooter class="border-none">
    <TableRow>
      <TableCell colspan={3}>Total</TableCell>
      <TableCell class="text-right">$2,500.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>`

export const TableStripedColumns = `<script lang="ts">
  import {
    Table, TableBody, TableCaption, TableCell,
    TableFooter, TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"

  const invoices = [
    { invoice: "INV001", paymentStatus: "Paid", totalAmount: "$250.00", paymentMethod: "Credit Card" },
    { invoice: "INV002", paymentStatus: "Pending", totalAmount: "$150.00", paymentMethod: "PayPal" },
    { invoice: "INV003", paymentStatus: "Unpaid", totalAmount: "$350.00", paymentMethod: "Bank Transfer" },
  ]
</script>

<Table>
  <TableCaption>Table with alternating column backgrounds.</TableCaption>
  <TableHeader>
    <TableRow class="[&_th]:even:bg-muted/50 hover:bg-transparent">
      <TableHead class="w-25">Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead class="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {#each invoices as invoice}
      <TableRow class="[&_td]:even:bg-muted/50 hover:bg-transparent">
        <TableCell class="font-medium">{invoice.invoice}</TableCell>
        <TableCell>{invoice.paymentStatus}</TableCell>
        <TableCell>{invoice.paymentMethod}</TableCell>
        <TableCell class="text-right">{invoice.totalAmount}</TableCell>
      </TableRow>
    {/each}
  </TableBody>
  <TableFooter class="bg-transparent">
    <TableRow class="hover:bg-transparent">
      <TableCell colspan={3}>Total</TableCell>
      <TableCell class="text-right">$2,500.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>`

export const TableHighlightedRow = `<script lang="ts">
  import {
    Table, TableBody, TableCaption, TableCell,
    TableFooter, TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"

  const invoices = [
    { invoice: "INV001", paymentStatus: "Paid", totalAmount: "$250.00", paymentMethod: "Credit Card" },
    { invoice: "INV002", paymentStatus: "Pending", totalAmount: "$150.00", paymentMethod: "PayPal" },
    { invoice: "INV003", paymentStatus: "Unpaid", totalAmount: "$350.00", paymentMethod: "Bank Transfer" },
    { invoice: "INV004", paymentStatus: "Paid", totalAmount: "$450.00", paymentMethod: "Credit Card" },
    { invoice: "INV005", paymentStatus: "Paid", totalAmount: "$550.00", paymentMethod: "PayPal" },
    { invoice: "INV006", paymentStatus: "Pending", totalAmount: "$200.00", paymentMethod: "Bank Transfer" },
    { invoice: "INV007", paymentStatus: "Unpaid", totalAmount: "$300.00", paymentMethod: "Credit Card" },
  ]
</script>

<Table>
  <TableCaption>Table with a specific row highlighted.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead class="w-25">Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead class="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {#each invoices as invoice}
      <TableRow class="nth-3:bg-sky-600/10 nth-3:hover:bg-sky-600/20 nth-3:dark:bg-sky-400/10 nth-3:dark:hover:bg-sky-400/20">
        <TableCell class="font-medium">{invoice.invoice}</TableCell>
        <TableCell>{invoice.paymentStatus}</TableCell>
        <TableCell>{invoice.paymentMethod}</TableCell>
        <TableCell class="text-right">{invoice.totalAmount}</TableCell>
      </TableRow>
    {/each}
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colspan={3}>Total</TableCell>
      <TableCell class="text-right">$2,500.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>`

export const TableWithAvatar = `<script lang="ts">
  import {
    Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"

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
</script>

<div class="w-full">
  <div class="[&>div]:rounded-sm [&>div]:border">
    <Table>
      <TableHeader>
        <TableRow class="hover:bg-transparent">
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Status</TableHead>
          <TableHead class="text-right">Balance</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {#each avatarItems as item}
          <TableRow>
            <TableCell>
              <div class="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={item.src} alt={item.fallback} />
                  <AvatarFallback class="text-xs">{item.fallback}</AvatarFallback>
                </Avatar>
                <div class="font-medium">{item.name}</div>
              </div>
            </TableCell>
            <TableCell>{item.email}</TableCell>
            <TableCell>{item.location}</TableCell>
            <TableCell>{item.status}</TableCell>
            <TableCell class="text-right">{item.balance}</TableCell>
          </TableRow>
        {/each}
      </TableBody>
    </Table>
  </div>
</div>`

export const TableSelectableRows = `<script lang="ts">
  import {
    Table, TableBody, TableCell, TableFooter,
    TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"
  import { Checkbox } from "@polyui/svelte/checkbox"

  const selectableItems = [
    { id: "1", name: "Philip George", email: "philipgeorge20@gmail.com", location: "Mumbai, India", status: "Active", balance: "$10,696.00" },
    { id: "2", name: "Sarah Chen", email: "sarah.c@company.com", location: "Singapore", status: "Active", balance: "$600.00" },
    { id: "3", name: "James Wilson", email: "j.wilson@company.com", location: "London, UK", status: "Inactive", balance: "$650.00" },
    { id: "4", name: "Maria Garcia", email: "m.garcia@company.com", location: "Madrid, Spain", status: "Active", balance: "$0.00" },
    { id: "5", name: "David Kim", email: "d.kim@company.com", location: "Seoul, KR", status: "Active", balance: "-$1,000.00" },
  ]
</script>

<div class="w-full">
  <div class="overflow-hidden rounded-md border">
    <Table>
      <TableHeader>
        <TableRow class="hover:bg-transparent">
          <TableHead>
            <Checkbox aria-label="select-all" />
          </TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Status</TableHead>
          <TableHead class="text-right">Balance</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {#each selectableItems as item}
          <TableRow>
            <TableCell>
              <Checkbox aria-label="select-{item.id}" />
            </TableCell>
            <TableCell class="font-medium">{item.name}</TableCell>
            <TableCell>{item.email}</TableCell>
            <TableCell>{item.location}</TableCell>
            <TableCell>{item.status}</TableCell>
            <TableCell class="text-right">{item.balance}</TableCell>
          </TableRow>
        {/each}
      </TableBody>
      <TableFooter class="bg-transparent">
        <TableRow class="hover:bg-transparent">
          <TableCell colspan={5}>Total</TableCell>
          <TableCell class="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  </div>
</div>`

export const TableStickyColumn = `<script lang="ts">
  import {
    Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"

  const stickyData = [
    { id: 1, name: "Alice Smith", occupation: "Software Engineer", employer: "Alpha Tech", email: "alice@example.com", location: "United States", lastaccess: "12/16/2021", salary: "$120,000" },
    { id: 2, name: "Bob Johnson", occupation: "Marketing Manager", employer: "Beta Corp", email: "bob@example.com", location: "Canada", lastaccess: "11/05/2021", salary: "$100,000" },
    { id: 3, name: "Charlie Brown", occupation: "Graphic Designer", employer: "Gamma Studios", email: "charlie@example.com", location: "United Kingdom", lastaccess: "09/20/2022", salary: "$75,000" },
    { id: 4, name: "Dora Emily", occupation: "HR Manager", employer: "Delta Corp", email: "dora@example.com", location: "Australia", lastaccess: "08/10/2020", salary: "$40,000" },
    { id: 5, name: "Ethan Hunt", occupation: "Secret Agent", employer: "Eagle Eye", email: "ethan@example.com", location: "India", lastaccess: "11/20/2021", salary: "$220,000" },
  ]
</script>

<div class="w-full">
  <div class="mx-auto max-w-2xl [&>div]:rounded-sm [&>div]:border">
    <Table>
      <TableHeader>
        <TableRow class="hover:bg-transparent">
          <TableHead class="bg-background sticky left-0">ID</TableHead>
          <TableHead class="bg-background sticky left-7.5">Name</TableHead>
          <TableHead>Occupation</TableHead>
          <TableHead>Employer</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Last Access</TableHead>
          <TableHead>Salary</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {#each stickyData as row}
          <TableRow class="hover:bg-transparent">
            <TableCell class="bg-background sticky left-0 font-medium">{row.id}</TableCell>
            <TableCell class="bg-background sticky left-7.5">{row.name}</TableCell>
            <TableCell>{row.occupation}</TableCell>
            <TableCell>{row.employer}</TableCell>
            <TableCell>{row.email}</TableCell>
            <TableCell>{row.location}</TableCell>
            <TableCell>{row.lastaccess}</TableCell>
            <TableCell>{row.salary}</TableCell>
          </TableRow>
        {/each}
      </TableBody>
    </Table>
  </div>
</div>`

export const TableProductWithActions = `<script lang="ts">
  import {
    Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow,
  } from "@polyui/svelte/table"
  import { Avatar, AvatarFallback, AvatarImage } from "@polyui/svelte/avatar"
  import { Checkbox } from "@polyui/svelte/checkbox"
  import { Button } from "@polyui/svelte/button"
  import { ArchiveIcon, PencilIcon, Trash2Icon } from "lucide-svelte"

  const productItems = [
    { id: "1", productName: "Chair", model: "Wooden Garden Chair", src: "https://cdn.shadcnstudio.com/ss-assets/products/product-1.png", fallback: "WGC", color: "Black", category: "Furniture", price: "$269.09" },
    { id: "2", productName: "Nike Shoes", model: "Jordan 1 Retro OG", src: "https://cdn.shadcnstudio.com/ss-assets/products/product-2.png", fallback: "J1R", color: "Red", category: "Sneakers", price: "$150.00" },
    { id: "3", productName: "OnePlus", model: "OnePlus 7 Pro", src: "https://cdn.shadcnstudio.com/ss-assets/products/product-3.png", fallback: "O7P", color: "Nebula Blue", category: "Smartphone", price: "$869.00" },
    { id: "4", productName: "Nintendo", model: "Nintendo Switch", src: "https://cdn.shadcnstudio.com/ss-assets/products/product-4.png", fallback: "NS", color: "Neon Blue and Red", category: "Console Gaming", price: "$499.00" },
    { id: "5", productName: "Apple Magic Mouse", model: "Apple Magic Mouse", src: "https://cdn.shadcnstudio.com/ss-assets/products/product-5.png", fallback: "AMM", color: "Black", category: "Electronics", price: "$110.29" },
  ]
</script>

<div class="w-full">
  <div class="[&>div]:rounded-sm [&>div]:border">
    <Table>
      <TableHeader>
        <TableRow class="hover:bg-transparent">
          <TableHead>
            <Checkbox aria-label="select-all" />
          </TableHead>
          <TableHead>Product</TableHead>
          <TableHead>Color</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Price</TableHead>
          <TableHead class="w-0">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {#each productItems as item}
          <TableRow>
            <TableCell>
              <Checkbox aria-label="product-checkbox-{item.id}" />
            </TableCell>
            <TableCell>
              <div class="flex items-center gap-3">
                <Avatar class="rounded-sm">
                  <AvatarImage src={item.src} alt={item.model} />
                  <AvatarFallback class="text-xs">{item.fallback}</AvatarFallback>
                </Avatar>
                <div>
                  <div class="font-medium">{item.productName}</div>
                  <span class="text-muted-foreground mt-0.5 text-xs">{item.model}</span>
                </div>
              </div>
            </TableCell>
            <TableCell>{item.color}</TableCell>
            <TableCell>{item.category}</TableCell>
            <TableCell>{item.price}</TableCell>
            <TableCell class="flex items-center gap-1">
              <Button variant="ghost" size="icon" class="rounded-full" aria-label="product-{item.id}-edit">
                <PencilIcon />
              </Button>
              <Button variant="ghost" size="icon" class="rounded-full" aria-label="product-{item.id}-remove">
                <Trash2Icon />
              </Button>
              <Button variant="ghost" size="icon" class="rounded-full" aria-label="product-{item.id}-archive">
                <ArchiveIcon />
              </Button>
            </TableCell>
          </TableRow>
        {/each}
      </TableBody>
    </Table>
  </div>
</div>`
