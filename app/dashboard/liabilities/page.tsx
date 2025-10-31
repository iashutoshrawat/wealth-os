"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Plus, MoreVertical, Pencil, Trash2, CreditCard, Home, Car, GraduationCap, ShoppingCart } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

const liabilitySchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.string().min(1, "Type is required"),
  balance: z.string().min(1, "Balance is required"),
  interestRate: z.string().optional(),
  monthlyPayment: z.string().optional(),
  description: z.string().optional(),
})

type LiabilityFormData = z.infer<typeof liabilitySchema>

type Liability = {
  id: number
  name: string
  type: string
  balance: number
  interestRate?: number
  monthlyPayment?: number
  description?: string
  lastUpdated: string
}

const liabilityTypes = [
  { value: "credit-card", label: "Credit Card", icon: CreditCard },
  { value: "mortgage", label: "Mortgage", icon: Home },
  { value: "auto-loan", label: "Auto Loan", icon: Car },
  { value: "student-loan", label: "Student Loan", icon: GraduationCap },
  { value: "personal-loan", label: "Personal Loan", icon: ShoppingCart },
  { value: "other", label: "Other", icon: CreditCard },
]

export default function LiabilitiesPage() {
  const [liabilities, setLiabilities] = useState<Liability[]>([
    {
      id: 1,
      name: "Primary Mortgage",
      type: "mortgage",
      balance: 285000,
      interestRate: 3.5,
      monthlyPayment: 2100,
      description: "30-year fixed rate mortgage",
      lastUpdated: "2025-10-30",
    },
    {
      id: 2,
      name: "Credit Card - Visa",
      type: "credit-card",
      balance: 3500,
      interestRate: 18.9,
      monthlyPayment: 150,
      description: "Main credit card",
      lastUpdated: "2025-10-28",
    },
    {
      id: 3,
      name: "Auto Loan",
      type: "auto-loan",
      balance: 18000,
      interestRate: 4.2,
      monthlyPayment: 450,
      description: "2023 vehicle financing",
      lastUpdated: "2025-10-25",
    },
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingLiability, setEditingLiability] = useState<Liability | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<LiabilityFormData>({
    resolver: zodResolver(liabilitySchema),
  })

  const selectedType = watch("type")

  const totalLiabilities = liabilities.reduce((sum, liability) => sum + liability.balance, 0)
  const totalMonthlyPayments = liabilities.reduce((sum, liability) => sum + (liability.monthlyPayment || 0), 0)

  const onAddLiability = (data: LiabilityFormData) => {
    const newLiability: Liability = {
      id: Math.max(...liabilities.map((l) => l.id), 0) + 1,
      name: data.name,
      type: data.type,
      balance: Number.parseFloat(data.balance),
      interestRate: data.interestRate ? Number.parseFloat(data.interestRate) : undefined,
      monthlyPayment: data.monthlyPayment ? Number.parseFloat(data.monthlyPayment) : undefined,
      description: data.description,
      lastUpdated: new Date().toISOString().split("T")[0],
    }
    setLiabilities([...liabilities, newLiability])
    setIsAddDialogOpen(false)
    reset()
  }

  const onEditLiability = (data: LiabilityFormData) => {
    if (!editingLiability) return

    const updatedLiabilities = liabilities.map((liability) =>
      liability.id === editingLiability.id
        ? {
            ...liability,
            name: data.name,
            type: data.type,
            balance: Number.parseFloat(data.balance),
            interestRate: data.interestRate ? Number.parseFloat(data.interestRate) : undefined,
            monthlyPayment: data.monthlyPayment ? Number.parseFloat(data.monthlyPayment) : undefined,
            description: data.description,
            lastUpdated: new Date().toISOString().split("T")[0],
          }
        : liability,
    )
    setLiabilities(updatedLiabilities)
    setIsEditDialogOpen(false)
    setEditingLiability(null)
    reset()
  }

  const onDeleteLiability = (id: number) => {
    setLiabilities(liabilities.filter((liability) => liability.id !== id))
  }

  const openEditDialog = (liability: Liability) => {
    setEditingLiability(liability)
    setValue("name", liability.name)
    setValue("type", liability.type)
    setValue("balance", liability.balance.toString())
    setValue("interestRate", liability.interestRate?.toString() || "")
    setValue("monthlyPayment", liability.monthlyPayment?.toString() || "")
    setValue("description", liability.description || "")
    setIsEditDialogOpen(true)
  }

  const getLiabilityIcon = (type: string) => {
    const liabilityType = liabilityTypes.find((t) => t.value === type)
    return liabilityType ? liabilityType.icon : CreditCard
  }

  const getLiabilityTypeLabel = (type: string) => {
    const liabilityType = liabilityTypes.find((t) => t.value === type)
    return liabilityType ? liabilityType.label : type
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Liabilities</h1>
          <p className="text-muted-foreground">Manage and track all your debts and liabilities</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Liability
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Liability</DialogTitle>
              <DialogDescription>Add a new liability to track your debts</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onAddLiability)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Liability Name</Label>
                <Input id="name" placeholder="e.g., Credit Card - Visa" {...register("name")} />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Liability Type</Label>
                <Select onValueChange={(value) => setValue("type", value)} value={selectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select liability type" />
                  </SelectTrigger>
                  <SelectContent>
                    {liabilityTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center gap-2">
                          <type.icon className="h-4 w-4" />
                          {type.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.type && <p className="text-sm text-destructive">{errors.type.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="balance">Current Balance ($)</Label>
                <Input id="balance" type="number" step="0.01" placeholder="0.00" {...register("balance")} />
                {errors.balance && <p className="text-sm text-destructive">{errors.balance.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="interestRate">Interest Rate (%) - Optional</Label>
                  <Input id="interestRate" type="number" step="0.01" placeholder="0.00" {...register("interestRate")} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="monthlyPayment">Monthly Payment ($) - Optional</Label>
                  <Input
                    id="monthlyPayment"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    {...register("monthlyPayment")}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea id="description" placeholder="Add notes about this liability" {...register("description")} />
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Add Liability</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Total Liabilities</CardTitle>
            <CardDescription>Combined balance of all your debts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-destructive">${totalLiabilities.toLocaleString()}</div>
            <p className="text-sm text-muted-foreground mt-2">{liabilities.length} liabilities tracked</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Payments</CardTitle>
            <CardDescription>Total monthly debt payments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">${totalMonthlyPayments.toLocaleString()}</div>
            <p className="text-sm text-muted-foreground mt-2">Across all liabilities</p>
          </CardContent>
        </Card>
      </div>

      {/* Liabilities Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {liabilities.map((liability) => {
          const Icon = getLiabilityIcon(liability.type)
          return (
            <Card key={liability.id}>
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-destructive/10 p-2">
                    <Icon className="h-5 w-5 text-destructive" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold">{liability.name}</CardTitle>
                    <Badge variant="secondary" className="mt-1">
                      {getLiabilityTypeLabel(liability.type)}
                    </Badge>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => openEditDialog(liability)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDeleteLiability(liability.id)} className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">${liability.balance.toLocaleString()}</div>
                <div className="mt-3 space-y-1">
                  {liability.interestRate && (
                    <p className="text-sm text-muted-foreground">Interest Rate: {liability.interestRate}%</p>
                  )}
                  {liability.monthlyPayment && (
                    <p className="text-sm text-muted-foreground">
                      Monthly Payment: ${liability.monthlyPayment.toLocaleString()}
                    </p>
                  )}
                </div>
                {liability.description && <p className="text-sm text-muted-foreground mt-2">{liability.description}</p>}
                <p className="text-xs text-muted-foreground mt-3">Last updated: {liability.lastUpdated}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Liability</DialogTitle>
            <DialogDescription>Update your liability information</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onEditLiability)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Liability Name</Label>
              <Input id="edit-name" placeholder="e.g., Credit Card - Visa" {...register("name")} />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-type">Liability Type</Label>
              <Select onValueChange={(value) => setValue("type", value)} value={selectedType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select liability type" />
                </SelectTrigger>
                <SelectContent>
                  {liabilityTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <type.icon className="h-4 w-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.type && <p className="text-sm text-destructive">{errors.type.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-balance">Current Balance ($)</Label>
              <Input id="edit-balance" type="number" step="0.01" placeholder="0.00" {...register("balance")} />
              {errors.balance && <p className="text-sm text-destructive">{errors.balance.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-interestRate">Interest Rate (%) - Optional</Label>
                <Input
                  id="edit-interestRate"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  {...register("interestRate")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-monthlyPayment">Monthly Payment ($) - Optional</Label>
                <Input
                  id="edit-monthlyPayment"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  {...register("monthlyPayment")}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-description">Description (Optional)</Label>
              <Textarea
                id="edit-description"
                placeholder="Add notes about this liability"
                {...register("description")}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsEditDialogOpen(false)
                  setEditingLiability(null)
                  reset()
                }}
              >
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
