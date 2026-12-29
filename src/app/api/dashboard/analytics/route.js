const ANALYTICS_DASHBOARD_DATA = {
  websiteSlides: [
    {
      title: "Website Analytics",
      subtitle: "Total 28.5% Conversion Rate",
      label: "Traffic",
      image:
        "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/cards/graphic-illustration-1.png",
      metrics: [
        { value: "28%", label: "Sessions" },
        { value: "1.2k", label: "Leads" },
        { value: "3.1k", label: "Page Views" },
        { value: "12%", label: "Conversions" },
      ],
    },
    {
      title: "Website Analytics",
      subtitle: "Total 28.5% Conversion Rate",
      label: "Spending",
      image:
        "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/cards/graphic-illustration-2.png",
      metrics: [
        { value: "12h", label: "Spend" },
        { value: "127", label: "Order" },
        { value: "18", label: "Order Size" },
        { value: "2.3k", label: "Items" },
      ],
    },
    {
      title: "Website Analytics",
      subtitle: "Total 28.5% Conversion Rate",
      label: "Revenue Sources",
      image:
        "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/cards/graphic-illustration-3.png",
      metrics: [
        { value: "268", label: "Direct" },
        { value: "890", label: "Organic" },
        { value: "62", label: "Referral" },
        { value: "1.2k", label: "Campaign" },
      ],
    },
  ],

  averageDailySales: {
    total: "$28,450",
    subtitle: "Total Sales This Month",
    chart: [32, 24, 35, 29, 48, 65, 58, 72, 63],
  },

  salesOverview: {
    growth: "+18.2%",
    total: "$42.5k",
    orders: {
      percentage: "62.2%",
      count: "6,440",
    },
    visits: {
      percentage: "25.5%",
      count: "12,749",
    },
  },

  earningReports: {
    total: "$468",
    growth: "+4.2%",
    description: "Compared to last week",
    chart: [
      { day: "Mo", value: 42 },
      { day: "Tu", value: 28 },
      { day: "We", value: 52 },
      { day: "Th", value: 37 },
      { day: "Fr", value: 78 },
      { day: "Sa", value: 100 },
      { day: "Su", value: 31 },
    ],
    summaries: [
      {
        label: "Earnings",
        value: "$545.69",
        color: "#7367f0",
        change: "+12.5%",
      },
      {
        label: "Profit",
        value: "$256.34",
        color: "#00cfe8",
        change: "+8.2%",
      },
      {
        label: "Expense",
        value: "$74.19",
        color: "#ff9f43",
        change: "-2.4%",
      },
    ],
  },

  supportTracker: {
    total: "164",
    percentage: 85,
    stats: [
      { label: "New Tickets", value: "142", color: "#7367f0" },
      { label: "Open Tickets", value: "28", color: "#00cfe8" },
      { label: "Response Time", value: "1 Day", color: "#ff9f43" },
    ],
  },

  countries: [
    {
      flag: "🇺🇸",
      name: "United States",
      value: "$8.45k",
      growth: "+25.8%",
      positive: true,
    },
    {
      flag: "🇧🇷",
      name: "Brazil",
      value: "$7.78k",
      growth: "-16.2%",
      positive: false,
    },
    {
      flag: "🇮🇳",
      name: "India",
      value: "$6.48k",
      growth: "+12.3%",
      positive: true,
    },
    {
      flag: "🇦🇺",
      name: "Australia",
      value: "$5.12k",
      growth: "-11.9%",
      positive: false,
    },
    {
      flag: "🇫🇷",
      name: "France",
      value: "$4.45k",
      growth: "+16.2%",
      positive: true,
    },
    {
      flag: "🇨🇳",
      name: "China",
      value: "$3.90k",
      growth: "+14.8%",
      positive: true,
    },
  ],

  totalEarning: {
    percentage: "87%",
    growth: "+25.8%",
    chart: [
      { revenue: 72, sales: 38 },
      { revenue: 95, sales: 47 },
      { revenue: 58, sales: 32 },
      { revenue: 100, sales: 49 },
      { revenue: 68, sales: 36 },
      { revenue: 88, sales: 44 },
      { revenue: 54, sales: 30 },
    ],
    summaries: [
      {
        label: "Total Revenue",
        subtitle: "Client Payment",
        value: "+$126",
        color: "#7367f0",
      },
      {
        label: "Total Sales",
        subtitle: "Refund",
        value: "+$98",
        color: "#a5a3ae",
      },
    ],
  },

  campaignState: {
    visitors: "8.52k Social Visitors",
    items: [
      {
        id: "emails",
        label: "Emails",
        value: "12,346",
        growth: "0.3%",
        positive: true,
      },
      {
        id: "opened",
        label: "Opened",
        value: "8,734",
        growth: "2.1%",
        positive: true,
      },
      {
        id: "clicked",
        label: "Clicked",
        value: "967",
        growth: "1.4%",
        positive: false,
      },
      {
        id: "subscribe",
        label: "Subscribe",
        value: "345",
        growth: "8.5%",
        positive: true,
      },
      {
        id: "complaints",
        label: "Complaints",
        value: "10",
        growth: "1.5%",
        positive: false,
      },
      {
        id: "unsubscribe",
        label: "Unsubscribe",
        value: "88",
        growth: "0.6%",
        positive: true,
      },
    ],
  },

  sourceVisits: {
    visitors: "38.4k Visitors",
    items: [
      {
        id: "direct",
        label: "Direct Source",
        subtitle: "Direct link click",
        value: "1.2k",
        growth: "42.1%",
        positive: true,
      },
      {
        id: "social",
        label: "Social Networks",
        subtitle: "Social Channels",
        value: "31.5k",
        growth: "12.2%",
        positive: true,
      },
      {
        id: "email",
        label: "Email Newsletter",
        subtitle: "Mail Campaigns",
        value: "893",
        growth: "3.4%",
        positive: true,
      },
      {
        id: "referrals",
        label: "Referrals",
        subtitle: "Impact Radius Visits",
        value: "342",
        growth: "24.8%",
        positive: false,
      },
      {
        id: "ads",
        label: "ADVT",
        subtitle: "Google ADVT",
        value: "2.15k",
        growth: "15.1%",
        positive: true,
      },
      {
        id: "other",
        label: "Other",
        subtitle: "Many Sources",
        value: "512",
        growth: "6.2%",
        positive: true,
      },
    ],
  },

  projects: [
    {
      id: 1,
      name: "BGC eCommerce App",
      type: "React Project",
      leader: "Elwin",
      progress: 78,
      team: [
        {
          name: "Elwin",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        },
        {
          name: "Mia",
          avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        },
        {
          name: "Owen",
          avatar: "https://randomuser.me/api/portraits/men/11.jpg",
        },
      ],
    },
    {
      id: 2,
      name: "Falcon Logo Design",
      type: "Figma Project",
      leader: "Owen",
      progress: 18,
      team: [
        {
          name: "Owen",
          avatar: "https://randomuser.me/api/portraits/men/11.jpg",
        },
        {
          name: "Emma",
          avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        },
        {
          name: "Mia",
          avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        },
      ],
    },
    {
      id: 3,
      name: "Dashboard Design",
      type: "Vue.js Project",
      leader: "Keith",
      progress: 62,
      team: [
        {
          name: "Keith",
          avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        },
        {
          name: "Elwin",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        },
        {
          name: "Emma",
          avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        },
      ],
    },
    {
      id: 4,
      name: "Foodista Mobile App",
      type: "Xamarin Project",
      leader: "Merlina",
      progress: 8,
      team: [
        {
          name: "Merlina",
          avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        },
        {
          name: "Mia",
          avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        },
        {
          name: "Owen",
          avatar: "https://randomuser.me/api/portraits/men/11.jpg",
        },
      ],
    },
    {
      id: 5,
      name: "Dojo Project",
      type: "Python Project",
      leader: "Harmonia",
      progress: 36,
      team: [
        {
          name: "Harmonia",
          avatar: "https://randomuser.me/api/portraits/women/65.jpg",
        },
        {
          name: "Keith",
          avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        },
        {
          name: "Elwin",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        },
      ],
    },
    {
      id: 6,
      name: "Marketing Website",
      type: "Next.js Project",
      leader: "Mia",
      progress: 54,
      team: [
        {
          name: "Mia",
          avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        },
        {
          name: "Elwin",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        },
        {
          name: "Keith",
          avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        },
      ],
    },
    {
      id: 7,
      name: "Social Media App",
      type: "React Native Project",
      leader: "Emma",
      progress: 91,
      team: [
        {
          name: "Emma",
          avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        },
        {
          name: "Owen",
          avatar: "https://randomuser.me/api/portraits/men/11.jpg",
        },
        {
          name: "Merlina",
          avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        },
      ],
    },
    {
      id: 8,
      name: "Analytics Platform",
      type: "Vue Project",
      leader: "Keith",
      progress: 43,
      team: [
        {
          name: "Keith",
          avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        },
        {
          name: "Harmonia",
          avatar: "https://randomuser.me/api/portraits/women/65.jpg",
        },
        {
          name: "Elwin",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        },
      ],
    },
    {
      id: 9,
      name: "Travel Booking App",
      type: "React Project",
      leader: "Owen",
      progress: 68,
      team: [
        {
          name: "Owen",
          avatar: "https://randomuser.me/api/portraits/men/11.jpg",
        },
        {
          name: "Mia",
          avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        },
        {
          name: "Keith",
          avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        },
      ],
    },
    {
      id: 10,
      name: "Finance Dashboard",
      type: "Next.js Project",
      leader: "Merlina",
      progress: 27,
      team: [
        {
          name: "Merlina",
          avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        },
        {
          name: "Emma",
          avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        },
        {
          name: "Harmonia",
          avatar: "https://randomuser.me/api/portraits/women/65.jpg",
        },
      ],
    },
  ],
};

export async function GET() {
  return Response.json(ANALYTICS_DASHBOARD_DATA, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}