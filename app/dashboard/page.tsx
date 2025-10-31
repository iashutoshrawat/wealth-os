"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, DollarSign, Target, Plus, ArrowUpRight, ArrowDownRight } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  // Mock data - will be replaced with real data later
  const netWorth = 125000
  const totalAssets = 175000
  const totalLiabilities = 50000
  const monthlyChange = 5.2
  const savingsGoal = 200000
  const savingsProgress = (netWorth / savingsGoal) * 100

  const recentTransactions = [
    { id: 1, name: "Salary Deposit", amount: 5000, type: "asset", date: "2025-10-28" },
    { id: 2, name: "Credit Card Payment", amount: -1200, type: "liability", date: "2025-10-27" },
    { id: 3, name: "Investment Return", amount: 850, type: "asset", date: "2025-10-25" },
    { id: 4, name: "Mortgage Payment", amount: -2100, type: "liability", date: "2025-10-24" },
  ]

  const assetBreakdown = [
    { name: "Savings Account", value: 45000, percentage: 25.7 },
    { name: "Investment Portfolio", value: 85000, percentage: 48.6 },
    { name: "Real Estate", value: 35000, percentage: 20.0 },
    { name: "Other Assets", value: 10000, percentage: 5.7 },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your financial overview.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild>
            <Link href="/dashboard/assets">
              <Plus className="mr-2 h-4 w-4" />
              Add Asset
            </Link>
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Worth</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${netWorth.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              <span className="text-green-500">+{monthlyChange}%</span>
              <span className="ml-1">from last month</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalAssets.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all accounts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Liabilities</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalLiabilities.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Outstanding debts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Savings Goal</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{savingsProgress.toFixed(0)}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              ${netWorth.toLocaleString()} of ${savingsGoal.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Section */}
      <Card>
        <CardHeader>
          <CardTitle>Savings Goal Progress</CardTitle>
          <CardDescription>Track your progress towards your financial goals</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Target: ${savingsGoal.toLocaleString()}</span>
              <span className="text-muted-foreground">${(savingsGoal - netWorth).toLocaleString()} remaining</span>
            </div>
            <Progress value={savingsProgress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Two Column Layout */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Asset Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Asset Breakdown</CardTitle>
            <CardDescription>Distribution of your assets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {assetBreakdown.map((asset) => (
                <div key={asset.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{asset.name}</span>
                    <span className="text-muted-foreground">
                      ${asset.value.toLocaleString()} ({asset.percentage}%)
                    </span>
                  </div>
                  <Progress value={asset.percentage} className="h-1.5" />
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
              <Link href="/dashboard/assets">View All Assets</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest financial transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`rounded-full p-2 ${transaction.amount > 0 ? "bg-green-500/10" : "bg-red-500/10"}`}>
                      {transaction.amount > 0 ? (
                        <ArrowUpRight className="h-4 w-4 text-green-500" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{transaction.name}</p>
                      <p className="text-xs text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                  <span
                    className={`text-sm font-semibold ${transaction.amount > 0 ? "text-green-500" : "text-red-500"}`}
                  >
                    {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
              <Link href="/dashboard/insights">View All Activity</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
