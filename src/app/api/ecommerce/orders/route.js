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

export async function GET() {
  return Response.json({
    stats: {
      pending: 56,
      completed: 12689,
      refunded: 124,
      failed: 32,
    },
    total: orders.length,
    orders,
  });
}