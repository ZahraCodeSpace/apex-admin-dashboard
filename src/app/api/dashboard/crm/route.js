
export const dynamic = "force-dynamic";

const CRM_DASHBOARD_DATA = {
  metrics: [
    {
      title: "Order",
      subtitle: "Last Week",
      value: "124k",
      change: "+12.8%",
      positive: true,
      chart: [18, 42, 35, 65, 40, 75, 58],
      chartType: "bars",
    },
    {
      title: "Sales",
      subtitle: "Last Year",
      value: "175k",
      change: "-16.2%",
      positive: false,
      chart: [12, 18, 25, 22, 36, 30, 44, 40, 55, 50],
      chartType: "line",
    },
    {
      title: "Total Profit",
      subtitle: "Last Week",
      value: "1.28k",
      change: "-2.2%",
      positive: false,
      iconType: "wallet",
    },
    {
      title: "Total Sales",
      subtitle: "Last Week",
      value: "24.67k",
      change: "+24.67%",
      positive: true,
      iconType: "dollar",
    },
  ],

  revenueGrowth: {
    title: "Revenue Growth",
    subtitle: "Weekly Report",
    value: "$4,673",
    change: "+15.2%",
    chart: [22, 35, 48, 62, 85, 100, 72],
    days: ["M", "T", "W", "T", "F", "S", "S"],
  },

  reports: {
    Orders: [28, 10, 46, 38, 15, 30, 35, 28, 8],
    Sales: [22, 18, 38, 45, 29, 39, 42, 35, 24],
    Profit: [12, 8, 24, 30, 19, 32, 28, 35, 21],
    Income: [18, 13, 31, 27, 22, 34, 41, 38, 29],
  },

  reportMonths: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
  ],

  radar: {
    sales: [82, 66, 75, 86, 62, 80],
    visits: [68, 84, 60, 73, 88, 59],
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  },

  countries: [
    {
      flag: "🇺🇸",
      sales: "$8.45k",
      country: "United States",
      change: "25.8%",
      positive: true,
    },
    {
      flag: "🇧🇷",
      sales: "$7.78k",
      country: "Brazil",
      change: "16.2%",
      positive: false,
    },
    {
      flag: "🇮🇳",
      sales: "$6.48k",
      country: "India",
      change: "12.3%",
      positive: true,
    },
    {
      flag: "🇦🇺",
      sales: "$5.12k",
      country: "Australia",
      change: "11.9%",
      positive: false,
    },
    {
      flag: "🇫🇷",
      sales: "$4.45k",
      country: "France",
      change: "16.2%",
      positive: true,
    },
    {
      flag: "🇨🇳",
      sales: "$3.90k",
      country: "China",
      change: "14.8%",
      positive: true,
    },
  ],

  projectStatus: {
    values: [2, 6, 4, 4, 7, 7, 5, 7, 3, 3, 9],
    earnings: "$4,374.2",
    change: "+10.2%",
    items: [
      {
        name: "Donations",
        amount: "$795.62",
        change: "-$132.34",
        positive: false,
      },
      {
        name: "Podcasts",
        amount: "$2,207.03",
        change: "+$762.24",
        positive: true,
      },
    ],
  },

  activeProjects: [
    {
      name: "Laravel",
      category: "eCommerce",
      progress: 54,
      color: "#ea5455",
      icon: "L",
      background: "#fff0f0",
    },
    {
      name: "Figma",
      category: "App UI Kit",
      progress: 85,
      color: "#7367f0",
      icon: "F",
      background: "#f1efff",
    },
    {
      name: "Vuexy",
      category: "Calendar App",
      progress: 64,
      color: "#28c76f",
      icon: "V",
      background: "#eafaf1",
    },
    {
      name: "React",
      category: "Dashboard",
      progress: 40,
      color: "#00cfe8",
      icon: "R",
      background: "#e7fbff",
    },
    {
      name: "Bootstrap",
      category: "Website",
      progress: 17,
      color: "#7367f0",
      icon: "B",
      background: "#f1efff",
    },
    {
      name: "Sketch",
      category: "Website Design",
      progress: 30,
      color: "#ff9f43",
      icon: "S",
      background: "#fff4e8",
    },
  ],

  transactions: [
    {
      id: 1,
      brand: "VISA",
      number: "*4230",
      type: "Credit",
      date: "17 Mar 2026",
      status: "Verified",
      trend: "+$1,678",
      positive: true,
    },
    {
      id: 2,
      brand: "MC",
      number: "*5578",
      type: "Credit",
      date: "12 Feb 2026",
      status: "Rejected",
      trend: "-$839",
      positive: false,
    },
    {
      id: 3,
      brand: "VISA",
      number: "*4567",
      type: "ATM",
      date: "08 Jan 2026",
      status: "Verified",
      trend: "+$435",
      positive: true,
    },
    {
      id: 4,
      brand: "VISA",
      number: "*5690",
      type: "Credit",
      date: "30 Dec 2025",
      status: "Pending",
      trend: "+$2,345",
      positive: true,
    },
    {
      id: 5,
      brand: "VISA",
      number: "*2451",
      type: "Credit",
      date: "18 Oct 2025",
      status: "Rejected",
      trend: "-$1,358",
      positive: false,
    },
  ],

  activities: {
    invoice: {
      title: "12 invoices have been paid",
      time: "12 min ago",
      description: "Invoices have been paid to the company",
      fileName: "invoice.pdf",
    },

    meeting: {
      title: "Client Meeting",
      time: "45 min ago",
      description: "Project meeting with John at 10:15am",
      name: "John McCarthy (Client)",
      role: "CEO of Pixinvent",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },

    project: {
      title: "Create a new project for client",
      time: "2 Days Ago",
      description: "6 team members in a project",
      members: [
        {
          name: "Alex",
          avatar: "https://randomuser.me/api/portraits/men/11.jpg",
        },
        {
          name: "Sarah",
          avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        },
        {
          name: "Jessica",
          avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        },
      ],
      extraMembers: 3,
    },
  },
};

export async function GET() {
  return Response.json(CRM_DASHBOARD_DATA, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
