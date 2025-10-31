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
import { Plus, MoreVertical, Pencil, Trash2, TrendingUp, Wallet, Home, Briefcase, PiggyBank } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

const assetSchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.string().min(1, "Type is required"),
  value: z.string().min(1, "Value is required"),
  description: z.string().optional(),
})

type AssetFormData = z.infer<typeof assetSchema>

type Asset = {
  id: number
  name: string
  type: string
  value: number
  description?: string
  lastUpdated: string
}

const assetTypes = [
  { value: "savings", label: "Savings Account", icon: PiggyBank },
  { value: "investment", label: "Investment", icon: TrendingUp },
  { value: "real-estate", label: "Real Estate", icon: Home },
  { value: "business", label: "Business", icon: Briefcase },
  { value: "other", label: "Other", icon: Wallet },
]

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([
    {
      id: 1,
      name: "High-Yield Savings",
      type: "savings",
      value: 45000,
      description: "Emergency fund and short-term savings",
      lastUpdated: "2025-10-30",
    },
    {
      id: 2,
      name: "Stock Portfolio",
      type: "investment",
      value: 85000,
      description: "Diversified index funds and individual stocks",
      lastUpdated: "2025-10-30",
    },
    {
      id: 3,
      name: "Rental Property",
      type: "real-estate",
      value: 35000,
      description: "Equity in rental property",
      lastUpdated: "2025-10-28",
    },
    {
      id: 4,
      name: "Retirement Account",
      type: "investment",
      value: 10000,
      description: "401(k) and IRA accounts",
      lastUpdated: "2025-10-25",
    },
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<AssetFormData>({
    resolver: zodResolver(assetSchema),
  })

  const selectedType = watch("type")

  const totalAssets = assets.reduce((sum, asset) => sum + asset.value, 0)

  const onAddAsset = (data: AssetFormData) => {
    const newAsset: Asset = {
      id: Math.max(...assets.map((a) => a.id), 0) + 1,
      name: data.name,
      type: data.type,
      value: Number.parseFloat(data.value),
      description: data.description,
      lastUpdated: new Date().toISOString().split("T")[0],
    }
    setAssets([...assets, newAsset])
    setIsAddDialogOpen(false)
    reset()
  }

  const onEditAsset = (data: AssetFormData) => {
    if (!editingAsset) return

    const updatedAssets = assets.map((asset) =>
      asset.id === editingAsset.id
        ? {
            ...asset,
            name: data.name,
            type: data.type,
            value: Number.parseFloat(data.value),
            description: data.description,
            lastUpdated: new Date().toISOString().split("T")[0],
          }
        : asset,
    )
    setAssets(updatedAssets)
    setIsEditDialogOpen(false)
    setEditingAsset(null)
    reset()
  }

  const onDeleteAsset = (id: number) => {
    setAssets(assets.filter((asset) => asset.id !== id))
  }

  const openEditDialog = (asset: Asset) => {
    setEditingAsset(asset)
    setValue("name", asset.name)
    setValue("type", asset.type)
    setValue("value", asset.value.toString())
    setValue("description", asset.description || "")
    setIsEditDialogOpen(true)
  }

  const getAssetIcon = (type: string) => {
    const assetType = assetTypes.find((t) => t.value === type)
    return assetType ? assetType.icon : Wallet
  }

  const getAssetTypeLabel = (type: string) => {
    const assetType = assetTypes.find((t) => t.value === type)
    return assetType ? assetType.label : type
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Assets</h1>
          <p className="text-muted-foreground">Manage and track all your assets</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Asset
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Asset</DialogTitle>
              <DialogDescription>Add a new asset to track your wealth</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onAddAsset)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Asset Name</Label>
                <Input id="name" placeholder="e.g., High-Yield Savings" {...register("name")} />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Asset Type</Label>
                <Select onValueChange={(value) => setValue("type", value)} value={selectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select asset type" />
                  </SelectTrigger>
                  <SelectContent>
                    {assetTypes.map((type) => (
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
                <Label htmlFor="value">Current Value ($)</Label>
                <Input id="value" type="number" step="0.01" placeholder="0.00" {...register("value")} />
                {errors.value && <p className="text-sm text-destructive">{errors.value.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea id="description" placeholder="Add notes about this asset" {...register("description")} />
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Add Asset</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Card */}
      <Card>
        <CardHeader>
          <CardTitle>Total Assets</CardTitle>
          <CardDescription>Combined value of all your assets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">${totalAssets.toLocaleString()}</div>
          <p className="text-sm text-muted-foreground mt-2">{assets.length} assets tracked</p>
        </CardContent>
      </Card>

      {/* Assets Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {assets.map((asset) => {
          const Icon = getAssetIcon(asset.type)
          return (
            <Card key={asset.id}>
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold">{asset.name}</CardTitle>
                    <Badge variant="secondary" className="mt-1">
                      {getAssetTypeLabel(asset.type)}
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
                    <DropdownMenuItem onClick={() => openEditDialog(asset)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDeleteAsset(asset.id)} className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${asset.value.toLocaleString()}</div>
                {asset.description && <p className="text-sm text-muted-foreground mt-2">{asset.description}</p>}
                <p className="text-xs text-muted-foreground mt-3">Last updated: {asset.lastUpdated}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Asset</DialogTitle>
            <DialogDescription>Update your asset information</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onEditAsset)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Asset Name</Label>
              <Input id="edit-name" placeholder="e.g., High-Yield Savings" {...register("name")} />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-type">Asset Type</Label>
              <Select onValueChange={(value) => setValue("type", value)} value={selectedType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select asset type" />
                </SelectTrigger>
                <SelectContent>
                  {assetTypes.map((type) => (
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
              <Label htmlFor="edit-value">Current Value ($)</Label>
              <Input id="edit-value" type="number" step="0.01" placeholder="0.00" {...register("value")} />
              {errors.value && <p className="text-sm text-destructive">{errors.value.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-description">Description (Optional)</Label>
              <Textarea id="edit-description" placeholder="Add notes about this asset" {...register("description")} />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsEditDialogOpen(false)
                  setEditingAsset(null)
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
