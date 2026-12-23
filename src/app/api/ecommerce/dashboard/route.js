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
};

export async function GET() {
  return NextResponse.json(dashboard);
}