import { NextResponse } from "next/server";

const imageBase =
  "https://demos.pixinvent.com/vuexy-nextjs-admin-template/demo-1/images/apps/ecommerce";

const products = [
  {
    product: "iPhone 14 Pro",
    description:
      "Apple iPhone with Super Retina XDR display and advanced camera system.",
    image: 1,
  },
  {
    product: "Amazon Echo Dot",
    description: "Compact smart speaker with Alexa voice assistant.",
    image: 2,
  },
  {
    product: "Modern Wall Clock",
    description: "Minimal round wall clock with a clean modern design.",
    image: 3,
  },
  {
    product: "Pink Running Sneakers",
    description: "Lightweight pink athletic sneakers for everyday training.",
    image: 4,
  },
  {
    product: "Apple Watch",
    description: "Smartwatch with a premium light-colored case and sport band.",
    image: 5,
  },
  {
    product: "Meta Quest VR Headset",
    description: "All-in-one virtual reality headset for immersive experiences.",
    image: 6,
  },
  {
    product: "MacBook Pro",
    description: "Premium Apple laptop with a high-resolution display.",
    image: 7,
  },
  {
    product: "Samsung Galaxy S22 Ultra",
    description:
      "Samsung smartphone with a large display and advanced camera.",
    image: 8,
  },
  {
    product: "Air Jordan Sneakers",
    description: "Classic red, white and black basketball-inspired sneakers.",
    image: 9,
  },
  {
    product: "Modern Fabric Armchair",
    description: "Comfortable upholstered armchair for contemporary interiors.",
    image: 10,
  },
  {
    product: "Nintendo Switch Joy-Con",
    description: "Colorful detachable controllers for Nintendo Switch gaming.",
    image: 11,
  },
  {
    product: "PlayStation 5 Controller",
    description: "Wireless gaming controller with an ergonomic design.",
    image: 12,
  },
  {
    product: "Amazon Fire TV Stick",
    description: "Streaming device for accessing movies and entertainment.",
    image: 13,
  },
  {
    product: "Decorative Ceramic Vases",
    description: "Set of elegant neutral-tone vases for home decoration.",
    image: 14,
  },
  {
    product: "Modern Tablet",
    description:
      "Portable tablet with a large display for work and entertainment.",
    image: 15,
  },
  {
    product: "Urban Travel Backpack",
    description: "Minimal black backpack with multiple storage compartments.",
    image: 16,
  },
  {
    product: "Xbox Gaming Console",
    description: "Modern gaming console with a sleek black design.",
    image: 17,
  },
  {
    product: "Canon DSLR Camera",
    description:
      "Digital camera with interchangeable lens and professional controls.",
    image: 18,
  },
  {
    product: "Sunburst Decorative Mirror",
    description: "Round decorative mirror with a natural sunburst frame.",
    image: 19,
  },
  {
    product: "Black Sport Sneakers",
    description: "Black athletic sneakers designed for casual everyday wear.",
    image: 20,
  },
];

const reviewers = [
  {
    reviewer: "Zara Strugaka",
    email: "zara@gmail.com",
    rating: 3,
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam varius. Nulla facilisi.",
    avatar: "https://i.pravatar.cc/80?img=47",
  },
  {
    reviewer: "Sherry Holloway",
    email: "sherry@gmail.com",
    rating: 5,
    review:
      "Aliquam elit. Aliquam quis elit sodales, malesuada et sapien. Suspendisse accumsan tortor turpis.",
    avatar: "https://i.pravatar.cc/80?img=44",
  },
  {
    reviewer: "Francine Coulhurst",
    email: "francine@gmail.com",
    rating: 2,
    review:
      "Inque libero. Donec semper sapien a lorem. Donec non, massa.",
    avatar: "https://i.pravatar.cc/80?img=32",
  },
  {
    reviewer: "Nate De Mitris",
    email: "nate@gmail.com",
    rating: 3,
    review:
      "Accumsan lacinia nisi. Praesent sit amet mauris sed nunc. Morbi ut, interdum.",
    avatar: "https://i.pravatar.cc/80?img=12",
  },
  {
    reviewer: "Ethan Zanardi",
    email: "ethan@gmail.com",
    rating: 2,
    review:
      "Vivamus non elit. Integer nec volutpat. Maecenas tincidunt lacus ut velit.",
    avatar: "https://i.pravatar.cc/80?img=11",
  },
  {
    reviewer: "Fanny Towler",
    email: "fanny@gmail.com",
    rating: 2,
    review:
      "Curabitur in libero. Donec semper sapien a lorem. Nulla facilisi.",
    avatar: "https://i.pravatar.cc/80?img=45",
  },
  {
    reviewer: "Alisa Grigonac",
    email: "alisa@gmail.com",
    rating: 3,
    review:
      "Vel enim. Curabitur in libero. Nulla facilisi. Donec semper sapien.",
    avatar: "https://i.pravatar.cc/80?img=49",
  },
  {
    reviewer: "Sibylle Goodacre",
    email: "sibylle@gmail.com",
    rating: 2,
    review:
      "Egestas semper rutrum. Curabitur in libero. Donec semper sapien a lorem.",
    avatar: "https://i.pravatar.cc/80?img=25",
  },
  {
    reviewer: "Gisela Leppard",
    email: "gisela@gmail.com",
    rating: 3,
    review: "Ut mauris. Consequat nulla elit. Nunc risus.",
    avatar: "https://i.pravatar.cc/80?img=20",
  },
  {
    reviewer: "Hilario Wheldon",
    email: "hilario@gmail.com",
    rating: 2,
    review:
      "Maecenas ut massa quis augue luctus tincidunt. Nulla facilisi.",
    avatar: "https://i.pravatar.cc/80?img=15",
  },
];

const dates = [
  "May 28, 2020",
  "May 21, 2020",
  "Aug 10, 2020",
  "Dec 18, 2020",
  "Jan 12, 2021",
  "Nov 23, 2021",
  "Sep 08, 2021",
  "Jan 10, 2021",
  "Apr 20, 2021",
  "Aug 21, 2021",
];

const reviews = Array.from({ length: 100 }, (_, index) => {
  const product = products[index % products.length];
  const reviewer = reviewers[index % reviewers.length];

  return {
    id: index + 1,
    product: product.product,
    description: product.description,
    reviewer: reviewer.reviewer,
    email: reviewer.email,
    rating: reviewer.rating,
    review: reviewer.review,
    date: dates[index % dates.length],
    status: index % 4 === 3 ? "Pending" : "Published",
    image: `${imageBase}/product-${product.image}.png`,
    avatar: reviewer.avatar,
  };
});

export async function GET() {
  return NextResponse.json({
    reviews,
    statistics: {
      average: "4.89",
      total: 187,
      weekly: 5,
      newReviews: 12,
      positiveRate: 87,
      stars: [
        { label: "5 Star", count: 109, percentage: 100 },
        { label: "4 Star", count: 40, percentage: 37 },
        { label: "3 Star", count: 18, percentage: 17 },
        { label: "2 Star", count: 12, percentage: 11 },
        { label: "1 Star", count: 8, percentage: 7 },
      ],
      weeklyReports: [34, 48, 62, 76, 91, 73, 58],
    },
  });
}