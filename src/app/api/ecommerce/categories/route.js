const initialCategories = [
  {
    id: "cat-1",
    name: "Smart Phone",
    description:
      "Choose from wide range of smartphones online at best prices.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-1.png",
    totalProducts: 12548,
    totalEarning: 98784,
  },
  {
    id: "cat-2",
    name: "Clothing, Shoes, and jewellery",
    description:
      "Fashion with a wide selection of clothing, shoes, jewellery and watches.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-2.png",
    totalProducts: 4689,
    totalEarning: 45627,
  },
  {
    id: "cat-3",
    name: "Home and Kitchen",
    description:
      "Browse through the wide range of Home and kitchen products.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-3.png",
    totalProducts: 11297,
    totalEarning: 51097,
  },
  {
    id: "cat-4",
    name: "Beauty and Personal Care",
    description:
      "Explore beauty and personal care products, shop makeup and etc.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-4.png",
    totalProducts: 9474,
    totalEarning: 74829,
  },
  {
    id: "cat-5",
    name: "Books",
    description:
      "Over 25 million titles across categories such as business and etc.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-5.png",
    totalProducts: 10257,
    totalEarning: 63618,
  },
  {
    id: "cat-6",
    name: "Games",
    description:
      "Every month, get exclusive in-game loot, free games, a free subscription.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-6.png",
    totalProducts: 14501,
    totalEarning: 65920,
  },
  {
    id: "cat-7",
    name: "Baby Products",
    description:
      "Buy baby products across different categories from top brands.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-7.png",
    totalProducts: 8624,
    totalEarning: 38838,
  },
  {
    id: "cat-8",
    name: "Growsari",
    description:
      "Shop grocery items through at best prices in India.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-8.png",
    totalProducts: 7389,
    totalEarning: 72652,
  },
  {
    id: "cat-9",
    name: "Computer Accessories",
    description:
      "Enhance your computing experience with our range of computer accessories.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-9.png",
    totalProducts: 9876,
    totalEarning: 65421,
  },
  {
    id: "cat-10",
    name: "Fitness Tracker",
    description:
      "Monitor your health and fitness goals with our range of advanced fitness trackers.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-10.png",
    totalProducts: 1987,
    totalEarning: 32067,
  },
  {
    id: "cat-11",
    name: "Sports & Outdoors",
    description:
      "Explore sports equipment and outdoor adventure essentials.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-11.png",
    totalProducts: 3250,
    totalEarning: 28450,
  },
  {
    id: "cat-12",
    name: "Office Supplies",
    description:
      "Discover office essentials, stationery and workplace accessories.",
    image:
      "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce/product-12.png",
    totalProducts: 2160,
    totalEarning: 19380,
  },
];

const getCategories = () => {
  if (!globalThis.apexEcommerceCategories) {
    globalThis.apexEcommerceCategories = initialCategories;
  }

  return globalThis.apexEcommerceCategories;
};

export async function GET() {
  return Response.json({
    categories: getCategories(),
  });
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.name?.trim()) {
      return Response.json(
        { message: "Category name is required." },
        { status: 400 }
      );
    }

    const categories = getCategories();

    const newCategory = {
      id: `cat-${Date.now()}`,
      name: body.name.trim(),
      description: body.description?.trim() || "",
      image: body.image?.trim() || "",
      totalProducts: 0,
      totalEarning: 0,
    };

    globalThis.apexEcommerceCategories = [
      newCategory,
      ...categories,
    ];

    return Response.json(
      { category: newCategory },
      { status: 201 }
    );
  } catch {
    return Response.json(
      { message: "Unable to create category." },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();

    if (!body.id || !body.name?.trim()) {
      return Response.json(
        { message: "Category ID and name are required." },
        { status: 400 }
      );
    }

    const categories = getCategories();
    const categoryExists = categories.some(
      (category) => category.id === body.id
    );

    if (!categoryExists) {
      return Response.json(
        { message: "Category not found." },
        { status: 404 }
      );
    }

    globalThis.apexEcommerceCategories = categories.map(
      (category) =>
        category.id === body.id
          ? {
              ...category,
              name: body.name.trim(),
              description: body.description?.trim() || "",
              image: body.image?.trim() || "",
            }
          : category
    );

    const updatedCategory = globalThis.apexEcommerceCategories.find(
      (category) => category.id === body.id
    );

    return Response.json({
      category: updatedCategory,
    });
  } catch {
    return Response.json(
      { message: "Unable to update category." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();

    if (!body.id) {
      return Response.json(
        { message: "Category ID is required." },
        { status: 400 }
      );
    }

    const categories = getCategories();
    const filteredCategories = categories.filter(
      (category) => category.id !== body.id
    );

    if (filteredCategories.length === categories.length) {
      return Response.json(
        { message: "Category not found." },
        { status: 404 }
      );
    }

    globalThis.apexEcommerceCategories = filteredCategories;

    return Response.json({
      success: true,
      id: body.id,
    });
  } catch {
    return Response.json(
      { message: "Unable to delete category." },
      { status: 500 }
    );
  }
}