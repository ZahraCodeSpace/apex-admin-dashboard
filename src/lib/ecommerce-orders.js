const firstNames = [
  "Gabrielle", "Jackson", "Tanya", "Dallis", "Conan",
  "Daven", "Rex", "Tann", "Abagael", "Esme",
  "Oliver", "Charlotte", "Henry", "Amelia", "Lucas",
  "Sophia", "Ethan", "Isabella", "Noah", "Mia",
  "Liam", "Ava", "James", "Emily", "Benjamin",
  "Harper", "Daniel", "Evelyn", "Michael", "Luna",
  "Alexander", "Ella", "Sebastian", "Grace", "Jack",
  "Chloe", "Owen", "Lily", "Matthew", "Aria",
];

const lastNames = [
  "Feyer", "Deignan", "Crum", "Dillestone", "Kennham",
  "Brocket", "Farbrace", "Biaggetti", "Drogan", "Sangwin",
  "Bennett", "Morgan", "Parker", "Mitchell", "Cooper",
  "Richardson", "Cox", "Howard", "Ward", "Brooks",
  "Price", "Wood", "Bailey", "James", "Kelly",
  "Sanders", "Ross", "Henderson", "Coleman", "Jenkins",
  "Perry", "Powell", "Long", "Patterson", "Hughes",
  "Flores", "Washington", "Butler", "Simmons", "Foster",
];

const domains = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "icloud.com",
  "proton.me",
  "hotmail.com",
  "example.com",
];

const payments = [
  "Paid",
  "Cancelled",
  "Failed",
  "Cancelled",
  "Pending",
  "Paid",
  "Failed",
  "Paid",
  "Cancelled",
  "Pending",
];

const statuses = [
  "Delivered",
  "Delivered",
  "Ready to Pickup",
  "Ready to Pickup",
  "Delivered",
  "Out for Delivery",
  "Out for Delivery",
  "Delivered",
  "Dispatched",
  "Ready to Pickup",
];

const methods = [
  "PayPal",
  "PayPal",
  "Mastercard",
  "PayPal",
  "Mastercard",
  "PayPal",
  "Mastercard",
  "Mastercard",
  "PayPal",
  "Mastercard",
];

const methodDetails = [
  "...@gmail.com",
  "...@gmail.com",
  "...5170",
  "...@gmail.com",
  "...6425",
  "...@gmail.com",
  "...1883",
  "...5047",
  "...@gmail.com",
  "...3526",
];

const orders = Array.from({ length: 100 }, (_, index) => {
  const firstName = firstNames[index % firstNames.length];

  const lastName =
    lastNames[Math.floor(index / firstNames.length) % lastNames.length];

  const customerName = `${firstName} ${lastName}`;
  const domain = domains[index % domains.length];

  const gender = index % 2 === 0 ? "women" : "men";
  const portraitIndex = Math.floor(index / 2);

  const date = new Date(
    2022,
    (index * 7) % 12,
    (index * 3) % 28 + 1,
    index % 12 + 1,
    (index * 11) % 60
  );

  const formattedDate = date.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  const item = index % 10;

  return {
    id: 5434 + index * 311,
    date: formattedDate,

    customer: {
      name: customerName,
      email: `${firstName.toLowerCase()}${index}@${domain}`,
      avatar: `https://randomuser.me/api/portraits/${gender}/${portraitIndex}.jpg`,
    },

    payment: payments[item],
    status: statuses[item],
    method: methods[item],
    methodDetail: methodDetails[item],
  };
});

export function getOrders() {
  return orders;
}

const productImages = [
  "/images/ecommerce/products/amazon-echo-dot.png",
  "/images/ecommerce/products/apple-iPhone-13%20(1).png",
  "/images/ecommerce/products/apple-watch-series-7.png",
  "/images/ecommerce/products/nike-air-jordan.png",
  "/images/ecommerce/products/beats-studio-2.png",
  "/images/ecommerce/products/play-station-console.png",
];

const products = [
  {
    name: "OnePlus 7 Pro",
    brand: "OnePlus",
    price: 799,
    image: productImages[1],
  },
  {
    name: "Magic Mouse",
    brand: "Google",
    price: 89,
    image: productImages[0],
  },
  {
    name: "Wooden Chair",
    brand: "Insofar",
    price: 289,
    image: productImages[2],
  },
  {
    name: "Air Jordan",
    brand: "Nike",
    price: 299,
    image: productImages[3],
  },
];

export function getOrderDetails(id) {
  const order = orders.find((item) => item.id === Number(id));

  if (!order) {
    return null;
  }

  const index = orders.indexOf(order);

  const items = products.map((product, productIndex) => {
    const quantity = productIndex < 2 ? 1 : 2;

    return {
      id: `${order.id}-${productIndex + 1}`,
      ...product,
      quantity,
      total: product.price * quantity,
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const shippingFee = 2;
  const tax = Math.round(subtotal * 0.0135);
  const total = subtotal + shippingFee + tax;

  const customerId = 47389 + index;

  const address = {
    street: "45 Roker Terrace",
    city: "Latheronwheel",
    region: "KW5 8NW",
    country: "United Kingdom",
  };

  const activity = [
    {
      title: `Order was placed (Order ID: #${order.id})`,
      description: "Your order has been placed successfully",
      date: "Tuesday 11:29 AM",
      completed: true,
    },
    {
      title: "Pick-up",
      description: "Pick-up scheduled with courier",
      date: "Wednesday 11:29 AM",
      completed: true,
    },
    {
      title: "Dispatched",
      description: "Item has been picked up by courier.",
      date: "Thursday 8:15 AM",
      completed: true,
    },
    {
      title: "Package arrived",
      description: "Package arrived at an Amazon facility, NY",
      date: "Saturday 15:20 AM",
      completed: true,
    },
    {
      title: "Dispatched for delivery",
      description: "Package has left an Amazon facility, NY",
      date: "Today 14:12 PM",
      completed: order.status === "Delivered",
    },
    {
      title: "Delivery",
      description: "Package will be delivered by tomorrow",
      date: "",
      completed: order.status === "Delivered",
    },
  ];

  return {
    id: order.id,
    date: order.date,
    status: order.status,
    payment: order.payment,
    method: order.method,
    methodDetail: order.methodDetail,

    customer: {
      id: customerId,
      name: order.customer.name,
      email: order.customer.email,
      phone: "+1 (609) 972-22-22",
      avatar: order.customer.avatar,
      orders: 12 + (index % 20),
    },

    items,

    summary: {
      subtotal,
      shippingFee,
      tax,
      total,
    },

    shippingAddress: { ...address },

    billingAddress: {
      ...address,
      cardBrand: order.method,
      cardNumber: order.methodDetail,
    },

    activity,
  };
}