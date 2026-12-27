import { NextResponse } from "next/server";

const dashboard = {
  greeting: {
    name: "John",
    subtitle: "Best seller of the month",
    sales: "$48.9k",
  },

  statistics: [
    { label: "Sales", value: "230k", icon: "sales", color: "purple" },
    { label: "Customers", value: "8.549k", icon: "customers", color: "cyan" },
    { label: "Products", value: "1.423k", icon: "products", color: "red" },
    { label: "Revenue", value: "$9745", icon: "revenue", color: "green" },
  ],

  profit: {
    period: "Last Month",
    value: "624k",
    change: "+8.2%",
    points: [22, 48, 34, 58, 44, 78],
  },

  expenses: {
    value: "82.5k",
    percentage: 78,
    description: "$21k Expenses more than last month",
  },

  leads: {
    period: "Monthly Report",
    value: "4,350",
    change: "+15.8%",
    total: 184,
    percentage: 72,
  },

  revenue: {
    year: 2026,
    budget: "56,800",
    total: "$25,825",
    months: [
      { month: "Jan", earning: 230, expense: 115 },
      { month: "Feb", earning: 180, expense: 145 },
      { month: "Mar", earning: 130, expense: 180 },
      { month: "Apr", earning: 150, expense: 150 },
      { month: "May", earning: 210, expense: 75 },
      { month: "Jun", earning: 270, expense: 35 },
      { month: "Jul", earning: 210, expense: 75 },
      { month: "Aug", earning: 230, expense: 120 },
      { month: "Sep", earning: 90, expense: 180 },
    ],
    trend: [48, 35, 60, 42, 52, 28, 72, 48, 55, 30, 58],
  },

  revenueByYear: {
    2026: {
      year: 2026,
      budget: "56,800",
      total: "$25,825",
      months: [
        { month: "Jan", earning: 230, expense: 115 },
        { month: "Feb", earning: 180, expense: 145 },
        { month: "Mar", earning: 130, expense: 180 },
        { month: "Apr", earning: 150, expense: 150 },
        { month: "May", earning: 210, expense: 75 },
        { month: "Jun", earning: 270, expense: 35 },
        { month: "Jul", earning: 210, expense: 75 },
        { month: "Aug", earning: 230, expense: 120 },
        { month: "Sep", earning: 90, expense: 180 },
      ],
      trend: [48, 35, 60, 42, 52, 28, 72, 48, 55, 30, 58],
    },

    2025: {
      year: 2025,
      budget: "52,000",
      total: "$23,410",
      months: [
        { month: "Jan", earning: 190, expense: 95 },
        { month: "Feb", earning: 215, expense: 110 },
        { month: "Mar", earning: 165, expense: 145 },
        { month: "Apr", earning: 245, expense: 90 },
        { month: "May", earning: 205, expense: 125 },
        { month: "Jun", earning: 260, expense: 80 },
        { month: "Jul", earning: 225, expense: 105 },
        { month: "Aug", earning: 175, expense: 155 },
        { month: "Sep", earning: 250, expense: 100 },
      ],
      trend: [38, 55, 44, 68, 50, 76, 58, 42, 70, 54, 63],
    },

    2024: {
      year: 2024,
      budget: "48,500",
      total: "$21,760",
      months: [
        { month: "Jan", earning: 155, expense: 130 },
        { month: "Feb", earning: 185, expense: 115 },
        { month: "Mar", earning: 220, expense: 95 },
        { month: "Apr", earning: 170, expense: 160 },
        { month: "May", earning: 240, expense: 105 },
        { month: "Jun", earning: 195, expense: 125 },
        { month: "Jul", earning: 265, expense: 70 },
        { month: "Aug", earning: 210, expense: 135 },
        { month: "Sep", earning: 180, expense: 150 },
      ],
      trend: [30, 46, 62, 40, 72, 56, 80, 60, 45, 68, 52],
    },

    2023: {
      year: 2023,
      budget: "44,000",
      total: "$19,320",
      months: [
        { month: "Jan", earning: 140, expense: 120 },
        { month: "Feb", earning: 160, expense: 135 },
        { month: "Mar", earning: 195, expense: 110 },
        { month: "Apr", earning: 145, expense: 155 },
        { month: "May", earning: 205, expense: 100 },
        { month: "Jun", earning: 225, expense: 85 },
        { month: "Jul", earning: 180, expense: 145 },
        { month: "Aug", earning: 235, expense: 95 },
        { month: "Sep", earning: 165, expense: 130 },
      ],
      trend: [26, 40, 54, 35, 62, 48, 70, 52, 38, 60, 45],
    },
  },
};

export async function GET() {
  return NextResponse.json(dashboard);
}