
const COUNTRY_OPTIONS = [
  { name: "Australia", code: "au" },
  { name: "United States", code: "us" },
  { name: "France", code: "fr" },
  { name: "China", code: "cn" },
  { name: "Brazil", code: "br" },
  { name: "Canada", code: "ca" },
  { name: "Germany", code: "de" },
  { name: "United Kingdom", code: "gb" },
  { name: "Italy", code: "it" },
  { name: "Spain", code: "es" },
];

const getCustomersStore = () => {
  if (!globalThis.apexEcommerceCustomers) {
    const firstNames = [
      "Stanfield", "Laurie", "Maxine", "Harman", "Aubrey",
      "Nester", "Lizzie", "Amabel", "Zeke", "Rosy",
      "Gabrielle", "Jackson", "Tanya", "Dallis", "Conan",
      "Oliver", "Charlotte", "Henry", "Amelia", "Lucas",
      "Sophia", "Ethan", "Isabella", "Noah", "Mia",
      "Liam", "Ava", "James", "Emily", "Benjamin",
    ];

    const lastNames = [
      "Baser", "Dax", "Kenrick", "Burkill", "Borrow",
      "Fridd", "Nicholes", "Scullion", "Arton", "Medlicott",
      "Feyer", "Deignan", "Crum", "Dillestone", "Kennham",
      "Brocket", "Morgan", "Parker", "Mitchell", "Cooper",
    ];

    const domains = [
      "boston.com", "lycos.com", "epeurl.com", "drupal.org",
      "jathis.com", "cdbaby.com", "rediff.com", "wiley.com",
      "weibo.com", "amazon.com",
    ];

    const customers = Array.from({ length: 100 }, (_, index) => {
      const firstName = firstNames[index % firstNames.length];
      const lastName =
        lastNames[Math.floor(index / firstNames.length) % lastNames.length];

      const country = COUNTRY_OPTIONS[index % COUNTRY_OPTIONS.length];
      const gender = index % 2 === 0 ? "women" : "men";
      const portraitIndex = Math.floor(index / 2);

      return {
        id: 879861 + index * 103,
        customerId: `#${879861 + index * 103}`,
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}${index}@${domains[index % domains.length]}`,
        avatar: `https://randomuser.me/api/portraits/${gender}/${portraitIndex}.jpg`,
        country: country.name,
        countryCode: country.code,
        addressLine1: `${120 + index} Main Street`,
        addressLine2: "",
        phone: "",
        postalCode: "",
        orders: [
          157, 663, 64, 640, 184, 965, 514, 584, 539, 4,
        ][index % 10],
        totalSpent: [
          2074.22, 2404.19, 8821.4, 5294.35, 1003.3,
          3876.92, 7936.85, 4150.97, 3430.05, 8646.75,
        ][index % 10],
      };
    });

    globalThis.apexEcommerceCustomers = customers;
  }

  // Restore the default customer if it was previously deleted.
  const defaultCustomerExists = globalThis.apexEcommerceCustomers.some(
    (customer) => String(customer.id) === "879861"
  );

  if (!defaultCustomerExists) {
    globalThis.apexEcommerceCustomers.unshift({
      id: 879861,
      customerId: "#879861",
      name: "Stanfield Baser",
      email: "stanfield0@boston.com",
      avatar: "https://randomuser.me/api/portraits/women/0.jpg",
      country: "Australia",
      countryCode: "au",
      addressLine1: "120 Main Street",
      addressLine2: "",
      phone: "",
      postalCode: "",
      orders: 157,
      totalSpent: 2074.22,
    });
  }

  return globalThis.apexEcommerceCustomers;
};

export async function GET() {
  const customers = getCustomersStore();

  return Response.json({
    total: customers.length,
    customers,
  });
}

export async function POST(request) {
  try {
    const body = await request.json();

    const name = body.name?.trim();
    const email = body.email?.trim();
    const country = COUNTRY_OPTIONS.find(
      (item) => item.name === body.country
    );

    if (!name || !email || !country) {
      return Response.json(
        { message: "Name, email and a valid country are required." },
        { status: 400 }
      );
    }

    const customers = getCustomersStore();

    const customer = {
      id: Date.now(),
      customerId: `#${Math.floor(100000 + Math.random() * 900000)}`,
      name,
      email,
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      country: country.name,
      countryCode: country.code,
      addressLine1: body.addressLine1?.trim() || "",
      addressLine2: body.addressLine2?.trim() || "",
      phone: body.phone?.trim() || "",
      postalCode: body.postalCode?.trim() || "",
      orders: 0,
      totalSpent: 0,
    };

    customers.unshift(customer);

    return Response.json(
      {
        message: "Customer created successfully.",
        customer,
      },
      { status: 201 }
    );
  } catch {
    return Response.json(
      { message: "Unable to create customer." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    const ids = Array.isArray(body.ids) ? body.ids : [];

    const customers = getCustomersStore();

    globalThis.apexEcommerceCustomers = customers.filter(
      (customer) => !ids.includes(customer.id)
    );

    return Response.json({
      message: "Customers deleted successfully.",
      total: globalThis.apexEcommerceCustomers.length,
    });
  } catch {
    return Response.json(
      { message: "Unable to delete customers." },
      { status: 500 }
    );
  }
}
