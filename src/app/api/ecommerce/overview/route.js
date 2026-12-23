
import { NextResponse } from "next/server";

const overview = {
  earningReports: {
    subtitle: "Weekly Earnings Overview",
    stats: [
      {
        title: "Net Profit",
        subtitle: "12.4k Sales",
        value: "$1,619",
        change: "18.6%",
        icon: "profit",
        color: "purple",
      },
      {
        title: "Total Income",
        subtitle: "Sales, Affiliation",
        value: "$3,571",
        change: "39.6%",
        icon: "income",
        color: "green",
      },
      {
        title: "Total Expenses",
        subtitle: "ADVT, Marketing",
        value: "$430",
        change: "52.8%",
        icon: "expenses",
        color: "gray",
      },
    ],
    weekly: [
      { day: "Mo", value: 42 },
      { day: "Tu", value: 100 },
      { day: "We", value: 68 },
      { day: "Th", value: 50 },
      { day: "Fr", value: 88 },
      { day: "Sa", value: 56 },
      { day: "Su", value: 76 },
    ],
  },

  popularProducts: {
    subtitle: "Total 10.4k Visitors",
    products: [
      {
        id: 1,
        name: "Apple iPhone 13",
        sku: "#FXZ-4567",
        price: "$999.29",
        image:
          "/images/ecommerce/products/apple-iPhone-13 (1).png",
      },
      {
        id: 2,
        name: "Nike Air Jordan",
        sku: "#FXZ-3456",
        price: "$72.40",
        image:
          "/images/ecommerce/products/nike-air-jordan.png",
      },
      {
        id: 3,
        name: "Beats Studio 2",
        sku: "#FXZ-9485",
        price: "$99.90",
        image:
          "/images/ecommerce/products/beats-studio-2.png",
      },
      {
        id: 4,
        name: "Apple Watch Series 7",
        sku: "#FXZ-2345",
        price: "$249.99",
        image:
          "/images/ecommerce/products/apple-watch-series-7.png",
      },
      {
        id: 5,
        name: "Amazon Echo Dot",
        sku: "#FXZ-8959",
        price: "$79.40",
        image:
          "/images/ecommerce/products/amazon-echo-dot.png",
      },
      {
        id: 6,
        name: "PlayStation Console",
        sku: "#FXZ-7892",
        price: "$129.48",
        image:
          "/images/ecommerce/products/play-station-console.png",
      },
    ],
  },

  ordersByCountries: {
    subtitle: "62 deliveries in progress",
    tabs: ["New", "Preparing", "Shipping"],
    orders: {
      New: [
        {
          id: 1,
          sender: "Michael Hughes",
          senderAddress: "101 Boulder, California (CA), 933130",
          receiver: "Daisy Coleman",
          receiverAddress: "939 Orange, California (CA), 910614",
        },
        {
          id: 2,
          sender: "Glenn Todd",
          senderAddress: "1713 Garnet, California (CA), 939573",
          receiver: "Arthur West",
          receiverAddress: "156 Blaze, California (CA), 94021",
        },
      ],
      Preparing: [
        {
          id: 3,
          sender: "Robert Fox",
          senderAddress: "101 Boulder, California (CA), 933130",
          receiver: "Daisy Cooper",
          receiverAddress: "939 Orange, California (CA), 910614",
        },
        {
          id: 4,
          sender: "Jacob Jones",
          senderAddress: "1713 Garnet, California (CA), 939573",
          receiver: "Arthur West",
          receiverAddress: "156 Blaze, California (CA), 94021",
        },
      ],
      Shipping: [
        {
          id: 5,
          sender: "Cody Fisher",
          senderAddress: "101 Boulder, California (CA), 933130",
          receiver: "Esther Howard",
          receiverAddress: "939 Orange, California (CA), 910614",
        },
        {
          id: 6,
          sender: "Glenn Todd",
          senderAddress: "1713 Garnet, California (CA), 939573",
          receiver: "Arthur West",
          receiverAddress: "156 Blaze, California (CA), 94021",
        },
      ],
    },
  },
};

export async function GET() {
  return NextResponse.json(overview);
}
