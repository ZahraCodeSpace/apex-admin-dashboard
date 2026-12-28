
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
  "Paid", "Cancelled", "Failed", "Cancelled", "Pending",
  "Paid", "Failed", "Paid", "Cancelled", "Pending",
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
    brand: "Apple",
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
  {
    name: "Beats Studio 2",
    brand: "Beats",
    price: 199,
    image: productImages[4],
  },
  {
    name: "PlayStation Console",
    brand: "Sony",
    price: 499,
    image: productImages[5],
  },
];

const addresses = [
  {
    street: "45 Roker Terrace",
    city: "London",
    region: "SW1A 1AA",
    country: "United Kingdom",
  },
  {
    street: "128 Madison Avenue",
    city: "New York",
    region: "NY 10016",
    country: "United States",
  },
  {
    street: "24 King Street",
    city: "Sydney",
    region: "NSW 2000",
    country: "Australia",
  },
  {
    street: "89 Rue de Rivoli",
    city: "Paris",
    region: "75001",
    country: "France",
  },
  {
    street: "56 Alexanderplatz",
    city: "Berlin",
    region: "10178",
    country: "Germany",
  },
  {
    street: "17 Oxford Street",
    city: "Manchester",
    region: "M1 1AE",
    country: "United Kingdom",
  },
  {
    street: "220 Queen Street",
    city: "Toronto",
    region: "ON M5V 2B6",
    country: "Canada",
  },
  {
    street: "35 Via Roma",
    city: "Milan",
    region: "20121",
    country: "Italy",
  },
];

// تولید عدد تصادفی ثابت برای هر سفارش
function createSeededRandom(seed) {
  let value = seed;

  return function () {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

// انتخاب محصولات متفاوت بدون تکرار در یک سفارش
function getOrderProducts(index, orderId) {
  const random = createSeededRandom(orderId);
  const shuffledProducts = [...products];

  for (let i = shuffledProducts.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));

    [shuffledProducts[i], shuffledProducts[j]] = [
      shuffledProducts[j],
      shuffledProducts[i],
    ];
  }

  const itemCount = 2 + Math.floor(random() * 3);

  return shuffledProducts.slice(0, itemCount).map((product, productIndex) => {
    const quantity = 1 + Math.floor(random() * 3);

    return {
      id: `${orderId}-${productIndex + 1}`,
      ...product,
      quantity,
      total: product.price * quantity,
    };
  });
}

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

export function getOrderDetails(id) {
  const order = orders.find((item) => item.id === Number(id));

  if (!order) return null;

  const index = orders.indexOf(order);

  const selectedProducts = getOrderProducts(index, order.id);

  const subtotal = selectedProducts.reduce(
    (sum, item) => sum + item.total,
    0
  );

  const shippingFee =
    index % 4 === 0 ? 0 : 2 + (index % 8);

  const tax = Math.round(subtotal * 0.075);
  const total = subtotal + shippingFee + tax;

  const customerId = 47389 + index;

  const address = addresses[index % addresses.length];

  const billingAddress =
    addresses[(index + 3) % addresses.length];

  const activityDate = new Date(
    2022,
    (index * 7) % 12,
    (index * 3) % 28 + 1
  );

  const addDays = (days) => {
    const result = new Date(activityDate);

    result.setDate(result.getDate() + days);

    return result.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });
  };

  const isDelivered = order.status === "Delivered";

  const isCancelled =
    order.status === "Cancelled" ||
    order.payment === "Cancelled";

  const isFailed = order.payment === "Failed";

  const isReady = order.status === "Ready to Pickup";

  const activity = [
    {
      title: `Order was placed (Order ID: #${order.id})`,
      description: "Your order has been placed successfully.",
      date: `${addDays(0)} 11:29 AM`,
      completed: true,
    },
    {
      title: "Payment confirmation",
      description:
        order.payment === "Paid"
          ? "Payment has been received successfully."
          : `Payment status: ${order.payment}.`,
      date: `${addDays(0)} 12:15 PM`,
      completed: order.payment === "Paid",
    },
    {
      title: "Pick-up",
      description: "Your order is being prepared for shipment.",
      date: `${addDays(1)} 09:30 AM`,
      completed: !isCancelled && !isFailed,
    },
    {
      title: "Dispatched",
      description: "Your package has been handed over to the courier.",
      date: `${addDays(2)} 08:15 AM`,
      completed:
        isDelivered ||
        order.status === "Out for Delivery" ||
        order.status === "Dispatched",
    },
    {
      title: isReady ? "Ready for pickup" : "Out for delivery",
      description: isReady
        ? "Your package is ready to be collected."
        : "Your package is on its way to the delivery address.",
      date: `${addDays(3)} 02:20 PM`,
      completed:
        isDelivered ||
        order.status === "Out for Delivery" ||
        isReady,
    },
    {
      title: isDelivered ? "Delivered" : "Delivery",
      description: isDelivered
        ? "Your order has been delivered successfully."
        : isCancelled
          ? "This order has been cancelled."
          : isFailed
            ? "The payment needs to be resolved before delivery."
            : "Your order is waiting for the next delivery update.",
      date: isDelivered ? `${addDays(4)} 04:12 PM` : "",
      completed: isDelivered,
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
      phone: `+1 (609) 972-${String(2200 + index).slice(-4)}`,
      avatar: order.customer.avatar,
      orders: 12 + (index % 20),
    },

    items: selectedProducts,

    summary: {
      subtotal,
      shippingFee,
      tax,
      total,
    },

    shippingAddress: {
      ...address,
    },

    billingAddress: {
      ...billingAddress,
      cardBrand: order.method,
      cardNumber: order.methodDetail,
    },

    activity,
  };
}
