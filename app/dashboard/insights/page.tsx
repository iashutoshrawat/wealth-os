"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, AlertCircle } from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  XAxis,
  YAxis,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export default function InsightsPage() {
  // Mock data for charts
  const netWorthHistory = [
    { month: "Jan", value: 95000 },
    { month: "Feb", value: 98000 },
    { month: "Mar", value: 102000 },
    { month: "Apr", value: 105000 },
    { month: "May", value: 110000 },
    { month: "Jun", value: 115000 },
    { month: "Jul", value: 118000 },
    { month: "Aug", value: 120000 },
    { month: "Sep", value: 122000 },
    { month: "Oct", value: 125000 },
  ]

  const assetsVsLiabilities = [
    { month: "Jan", assets: 165000, liabilities: 70000 },
    { month: "Feb", assets: 168000, liabilities: 70000 },
    { month: "Mar", assets: 170000, liabilities: 68000 },
    { month: "Apr", assets: 172000, liabilities: 67000 },
    { month: "May", assets: 173000, liabilities: 63000 },
    { month: "Jun", assets: 174000, liabilities: 59000 },
    { month: "Jul", assets: 175000, liabilities: 57000 },
    { month: "Aug", assets: 175000, liabilities: 55000 },
    { month: "Sep", assets: 175000, liabilities: 53000 },
    { month: "Oct", assets: 175000, liabilities: 50000 },
  ]

  const assetAllocation = [
    { name: "Savings", value: 45000, percentage: 25.7 },
    { name: "Investments", value: 85000, percentage: 48.6 },
    { name: "Real Estate", value: 35000, percentage: 20.0 },
    { name: "Other", value: 10000, percentage: 5.7 },
  ]

  const liabilityBreakdown = [
    { name: "Mortgage", value: 285000, percentage: 93.1 },
    { name: "Credit Cards", value: 3500, percentage: 1.1 },
    { name: "Auto Loan", value: 18000, percentage: 5.8 },
  ]

  const monthlyTrends = [
    { month: "Jan", income: 5000, expenses: 3200 },
    { month: "Feb", income: 5000, expenses: 3400 },
    { month: "Mar", income: 5200, expenses: 3100 },
    { month: "Apr", income: 5000, expenses: 3300 },
    { month: "May", income: 5500, expenses: 3000 },
    { month: "Jun", income: 5000, expenses: 3500 },
    { month: "Jul", income: 5000, expenses: 3200 },
    { month: "Aug", income: 5200, expenses: 3400 },
    { month: "Sep", income: 5000, expenses: 3100 },
    { month: "Oct", income: 5000, expenses: 2900 },
  ]

  const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"]

  const insights = [
    {
      title: "Strong Savings Rate",
      description: "You're saving 35% of your monthly income, which is above the recommended 20%.",
      type: "positive",
      icon: TrendingUp,
    },
    {
      title: "High Credit Card Interest",
      description:
        "Your credit card has an 18.9% interest rate. Consider paying it off or transferring to a lower rate.",
      type: "warning",
      icon: AlertCircle,
    },
    {
      title: "Net Worth Growth",
      description: "Your net worth has grown by 31.6% over the past 10 months.",
      type: "positive",
      icon: DollarSign,
    },
    {
      title: "Debt Reduction Progress",
      description: "You've reduced your total liabilities by $20,000 this year.",
      type: "positive",
      icon: TrendingDown,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Insights & Analytics</h1>
        <p className="text-muted-foreground">Analyze your financial trends and get personalized insights</p>
      </div>

      {/* Key Insights */}
      <div className="grid gap-4 md:grid-cols-2">
        {insights.map((insight, index) => {
          const Icon = insight.icon
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                <div
                  className={`rounded-lg p-2 ${
                    insight.type === "positive"
                      ? "bg-green-500/10"
                      : insight.type === "warning"
                        ? "bg-yellow-500/10"
                        : "bg-blue-500/10"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      insight.type === "positive"
                        ? "text-green-500"
                        : insight.type === "warning"
                          ? "text-yellow-500"
                          : "text-blue-500"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-base">{insight.title}</CardTitle>
                  <CardDescription className="mt-2">{insight.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          )
        })}
      </div>

      {/* Net Worth Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Net Worth Trend</CardTitle>
          <CardDescription>Your net worth growth over the past 10 months</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              value: {
                label: "Net Worth",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[300px]"
          >
            <AreaChart data={netWorthHistory}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis className="text-xs" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="hsl(var(--chart-1))"
                fillOpacity={1}
                fill="url(#colorValue)"
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Assets vs Liabilities */}
      <Card>
        <CardHeader>
          <CardTitle>Assets vs Liabilities</CardTitle>
          <CardDescription>Track how your assets and liabilities change over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              assets: {
                label: "Assets",
                color: "hsl(var(--chart-2))",
              },
              liabilities: {
                label: "Liabilities",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <LineChart data={assetsVsLiabilities}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis className="text-xs" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="assets"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="liabilities"
                stroke="hsl(var(--chart-3))"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Allocation Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Asset Allocation</CardTitle>
            <CardDescription>Distribution of your assets by category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-6">
              <ChartContainer
                config={{
                  value: {
                    label: "Value",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-[200px]"
              >
                <PieChart>
                  <Pie data={assetAllocation} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                    {assetAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
              <div className="space-y-2">
                {assetAllocation.map((item, index) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span>{item.name}</span>
                    </div>
                    <span className="font-medium">
                      ${item.value.toLocaleString()} ({item.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Liability Breakdown</CardTitle>
            <CardDescription>Distribution of your liabilities by type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-6">
              <ChartContainer
                config={{
                  value: {
                    label: "Value",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-[200px]"
              >
                <PieChart>
                  <Pie data={liabilityBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                    {liabilityBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
              <div className="space-y-2">
                {liabilityBreakdown.map((item, index) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span>{item.name}</span>
                    </div>
                    <span className="font-medium">
                      ${item.value.toLocaleString()} ({item.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Income vs Expenses */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Income vs Expenses</CardTitle>
          <CardDescription>Compare your income and expenses over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              income: {
                label: "Income",
                color: "hsl(var(--chart-2))",
              },
              expenses: {
                label: "Expenses",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <BarChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis className="text-xs" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="income" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
