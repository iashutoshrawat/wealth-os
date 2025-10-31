export interface Asset {
  id: string
  type: "Real Estate" | "Stocks" | "Crypto" | "Cash" | "Retirement" | "Other"
  institution: string
  value: number
  currency: "USD" | "EUR" | "GBP" | "JPY" | "AUD"
  dateUpdated: string
  acquisitionDate: string
  linkedLiability?: string
}

export interface Liability {
  id: string
  type: "Mortgage" | "Student Loan" | "Credit Card" | "Personal Loan" | "Auto Loan" | "Other"
  institution: string
  value: number
  currency: "USD" | "EUR" | "GBP" | "JPY" | "AUD"
  dateUpdated: string
  interestRate: number
  linkedAsset?: string
}

export interface NetWorthDataPoint {
  date: string
  netWorth: number
  assets: number
  liabilities: number
}

export const sampleAssets: Asset[] = [
  {
    id: "1",
    type: "Real Estate",
    institution: "Primary Residence",
    value: 450000,
    currency: "USD",
    dateUpdated: "2025-10-30",
    acquisitionDate: "2020-03-15",
    linkedLiability: "1",
  },
  {
    id: "2",
    type: "Stocks",
    institution: "Vanguard",
    value: 125000,
    currency: "USD",
    dateUpdated: "2025-10-30",
    acquisitionDate: "2018-01-10",
  },
  {
    id: "3",
    type: "Retirement",
    institution: "401(k) - Fidelity",
    value: 280000,
    currency: "USD",
    dateUpdated: "2025-10-30",
    acquisitionDate: "2015-06-01",
  },
  {
    id: "4",
    type: "Cash",
    institution: "Chase Savings",
    value: 45000,
    currency: "USD",
    dateUpdated: "2025-10-30",
    acquisitionDate: "2015-01-01",
  },
  {
    id: "5",
    type: "Crypto",
    institution: "Coinbase",
    value: 18500,
    currency: "USD",
    dateUpdated: "2025-10-30",
    acquisitionDate: "2021-02-20",
  },
]

export const sampleLiabilities: Liability[] = [
  {
    id: "1",
    type: "Mortgage",
    institution: "Wells Fargo",
    value: 320000,
    currency: "USD",
    dateUpdated: "2025-10-30",
    interestRate: 3.5,
    linkedAsset: "1",
  },
  {
    id: "2",
    type: "Auto Loan",
    institution: "Toyota Financial",
    value: 22000,
    currency: "USD",
    dateUpdated: "2025-10-30",
    interestRate: 4.2,
  },
  {
    id: "3",
    type: "Credit Card",
    institution: "American Express",
    value: 3500,
    currency: "USD",
    dateUpdated: "2025-10-30",
    interestRate: 18.9,
  },
]

export const netWorthHistory: NetWorthDataPoint[] = [
  { date: "2024-01", netWorth: 425000, assets: 780000, liabilities: 355000 },
  { date: "2024-02", netWorth: 438000, assets: 795000, liabilities: 357000 },
  { date: "2024-03", netWorth: 445000, assets: 805000, liabilities: 360000 },
  { date: "2024-04", netWorth: 452000, assets: 815000, liabilities: 363000 },
  { date: "2024-05", netWorth: 468000, assets: 835000, liabilities: 367000 },
  { date: "2024-06", netWorth: 475000, assets: 845000, liabilities: 370000 },
  { date: "2024-07", netWorth: 485000, assets: 860000, liabilities: 375000 },
  { date: "2024-08", netWorth: 492000, assets: 870000, liabilities: 378000 },
  { date: "2024-09", netWorth: 505000, assets: 890000, liabilities: 385000 },
  { date: "2024-10", netWorth: 518000, assets: 905000, liabilities: 387000 },
  { date: "2024-11", netWorth: 532000, assets: 920000, liabilities: 388000 },
  { date: "2024-12", netWorth: 545000, assets: 935000, liabilities: 390000 },
  { date: "2025-01", netWorth: 552000, assets: 945000, liabilities: 393000 },
  { date: "2025-02", netWorth: 560000, assets: 955000, liabilities: 395000 },
  { date: "2025-03", netWorth: 568000, assets: 965000, liabilities: 397000 },
  { date: "2025-04", netWorth: 575000, assets: 975000, liabilities: 400000 },
  { date: "2025-05", netWorth: 582000, assets: 985000, liabilities: 403000 },
  { date: "2025-06", netWorth: 590000, assets: 995000, liabilities: 405000 },
  { date: "2025-07", netWorth: 598000, assets: 1005000, liabilities: 407000 },
  { date: "2025-08", netWorth: 605000, assets: 1015000, liabilities: 410000 },
  { date: "2025-09", netWorth: 612000, assets: 1025000, liabilities: 413000 },
  { date: "2025-10", netWorth: 573000, assets: 918500, liabilities: 345500 },
]

export const calculateTotals = () => {
  const totalAssets = sampleAssets.reduce((sum, asset) => sum + asset.value, 0)
  const totalLiabilities = sampleLiabilities.reduce((sum, liability) => sum + liability.value, 0)
  const netWorth = totalAssets - totalLiabilities

  return { totalAssets, totalLiabilities, netWorth }
}

export const currencies = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
]
