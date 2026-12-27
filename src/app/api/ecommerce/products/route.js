
import { NextResponse } from "next/server";

const imageBase =
  "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce";

const baseProducts = [
  {
    name: "iPhone 14 Pro",
    description: "Apple iPhone with Super Retina XDR display and advanced camera system.",
    category: "Electronics",
    image: `${imageBase}/product-1.png`,
    price: "$999",
  },
  {
    name: "Amazon Echo Dot",
    description: "Compact smart speaker with Alexa voice assistant.",
    category: "Electronics",
    image: `${imageBase}/product-2.png`,
    price: "$49.99",
  },
  {
    name: "Modern Wall Clock",
    description: "Minimal round wall clock with a clean modern design.",
    category: "Home Decor",
    image: `${imageBase}/product-3.png`,
    price: "$29.99",
  },
  {
    name: "Pink Running Sneakers",
    description: "Lightweight pink athletic sneakers for everyday training.",
    category: "Shoes",
    image: `${imageBase}/product-4.png`,
    price: "$59.99",
  },
  {
    name: "Apple Watch",
    description: "Smartwatch with a premium light-colored case and sport band.",
    category: "Electronics",
    image: `${imageBase}/product-5.png`,
    price: "$399",
  },
  {
    name: "Meta Quest VR Headset",
    description: "All-in-one virtual reality headset for immersive experiences.",
    category: "Electronics",
    image: `${imageBase}/product-6.png`,
    price: "$299",
  },
  {
    name: "MacBook Pro",
    description: "Premium Apple laptop with a high-resolution display.",
    category: "Electronics",
    image: `${imageBase}/product-7.png`,
    price: "$1,999",
  },
  {
    name: "Samsung Galaxy S22 Ultra",
    description: "Samsung smartphone with a large display and advanced camera.",
    category: "Electronics",
    image: `${imageBase}/product-8.png`,
    price: "$899",
  },
  {
    name: "Air Jordan Sneakers",
    description: "Classic red, white and black basketball-inspired sneakers.",
    category: "Shoes",
    image: `${imageBase}/product-9.png`,
    price: "$125",
  },
  {
    name: "Modern Fabric Armchair",
    description: "Comfortable upholstered armchair for contemporary interiors.",
    category: "Furniture",
    image: `${imageBase}/product-10.png`,
    price: "$249",
  },
  {
    name: "Nintendo Switch Joy-Con",
    description: "Colorful detachable controllers for Nintendo Switch gaming.",
    category: "Electronics",
    image: `${imageBase}/product-11.png`,
    price: "$79.99",
  },
  {
    name: "PlayStation 5 Controller",
    description: "Wireless gaming controller with an ergonomic design.",
    category: "Electronics",
    image: `${imageBase}/product-12.png`,
    price: "$69.99",
  },
  {
    name: "Amazon Fire TV Stick",
    description: "Streaming device for accessing movies and entertainment.",
    category: "Electronics",
    image: `${imageBase}/product-13.png`,
    price: "$39.99",
  },
  {
    name: "Decorative Ceramic Vases",
    description: "Set of elegant neutral-tone vases for home decoration.",
    category: "Home Decor",
    image: `${imageBase}/product-14.png`,
    price: "$45.99",
  },
  {
    name: "Modern Tablet",
    description: "Portable tablet with a large display for work and entertainment.",
    category: "Electronics",
    image: `${imageBase}/product-15.png`,
    price: "$349",
  },
  {
    name: "Urban Travel Backpack",
    description: "Minimal black backpack with multiple storage compartments.",
    category: "Accessories",
    image: `${imageBase}/product-16.png`,
    price: "$89.99",
  },
  {
    name: "Xbox Gaming Console",
    description: "Modern gaming console with a sleek black design.",
    category: "Electronics",
    image: `${imageBase}/product-17.png`,
    price: "$499",
  },
  {
    name: "Canon DSLR Camera",
    description: "Digital camera with interchangeable lens and professional controls.",
    category: "Electronics",
    image: `${imageBase}/product-18.png`,
    price: "$749",
  },
  {
    name: "Sunburst Decorative Mirror",
    description: "Round decorative mirror with a natural sunburst frame.",
    category: "Home Decor",
    image: `${imageBase}/product-19.png`,
    price: "$79.99",
  },
  {
    name: "Black Sport Sneakers",
    description: "Black athletic sneakers designed for casual everyday wear.",
    category: "Shoes",
    image: `${imageBase}/product-20.png`,
    price: "$69.99",
  },
];

// ترتیب تصاویر مطابق پنج صفحه Product List
const imageOrder = [
  // Page 1
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,

  // Page 2
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,

  // Page 3
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,

  // Page 4
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,

  // Page 5
  1, 2, 3, 4, 5, 1, 6, 7, 1, 9,
];

const statuses = ["Publish", "Inactive", "Scheduled"];

const products = imageOrder.map((imageId, index) => {
  const product = baseProducts[imageId - 1];

  return {
    id: index + 1,
    ...product,
    quantity: 100 + ((index * 137 + 65) % 900),
    status: statuses[index % statuses.length],
    stock: index % 4 !== 0,
    sku: String(19472 + index * 5341),
  };
});

const stats = {
  inStore: {
    amount: "$5,345",
    orders: "5k orders",
    change: "5.7%",
    negative: false,
  },
  website: {
    amount: "$74,347",
    orders: "21k orders",
    change: "12.4%",
    negative: false,
  },
  discount: {
    amount: "$14,235",
    orders: "6k orders",
    change: null,
    negative: false,
  },
  affiliate: {
    amount: "$8,345",
    orders: "150 orders",
    change: "-3.5%",
    negative: true,
  },
};

export async function GET() {
  return NextResponse.json({
    stats,
    products,
    total: products.length,
  });
}
