import {
  LayoutDashboard,
  ShoppingCart,
  GraduationCap,
  Truck,
  Receipt,
  UserRound,
  ShieldCheck,
  Settings,
  Package,
  ClipboardList,
  Users,
  Star,
  Gift,
  CalendarDays,
} from "lucide-react";

export const navigationSections = [
  {
    id: "main",
    title: null,
    items: [
      {
        id: "dashboards",
        title: "Dashboards",
        icon: LayoutDashboard,
        badge: "5",
        children: [
          { title: "Analytics", href: "/dashboards/analytics" },
          { title: "CRM", href: "/dashboards/crm" },
          { title: "eCommerce", href: "/apps/ecommerce/dashboard" },
          {
            title: "Academy",
            href: "/apps/ecommerce/academy/dashboard",
          },
          { title: "Logistics", href: "/" },
        ],
      },
    ],
  },

  {
    id: "apps",
    title: "Apps & Pages",
    items: [
      {
        id: "ecommerce",
        title: "eCommerce",
        icon: ShoppingCart,
        children: [
          { title: "Dashboard", href: "/apps/ecommerce/dashboard" },
          {
            id: "ecommerce-products",
            title: "Products",
            icon: Package,
            children: [
              {
                title: "Product List",
                href: "/apps/ecommerce/products/list",
              },
              {
                title: "Add Product",
                href: "/apps/ecommerce/products/add",
              },
              {
                title: "Product Categories",
                href: "/apps/ecommerce/products/categories",
              },
            ],
          },
          {
            id: "ecommerce-orders",
            title: "Orders",
            icon: ClipboardList,
            children: [
              {
                title: "Order List",
                href: "/apps/ecommerce/orders/list",
              },
              {
                title: "Order Details",
                href: "/apps/ecommerce/orders/details",
              },
            ],
          },
          {
            id: "ecommerce-customers",
            title: "Customers",
            icon: Users,
            children: [
              {
                title: "Customer List",
                href: "/apps/ecommerce/customers/list",
              },
              {
                title: "Customer Details",
                href: "/apps/ecommerce/customers/details",
              },
            ],
          },
          {
            title: "Manage Reviews",
            href: "/apps/ecommerce/reviews",
            icon: Star,
          },
          {
            title: "Referrals",
            href: "/apps/ecommerce/referrals",
            icon: Gift,
          },
          {
            title: "Settings",
            href: "/apps/ecommerce/settings",
            icon: Settings,
          },
        ],
      },

      {
        id: "academy",
        title: "Academy",
        icon: GraduationCap,
        children: [
          {
            title: "Dashboard",
            href: "/apps/ecommerce/academy/dashboard",
          },
          {
            title: "My Courses",
            href: "/apps/ecommerce/academy/my-courses",
          },
        ],
      },

      {
        id: "logistics",
        title: "Logistics",
        icon: Truck,
        children: [
          { title: "Dashboard", href: "/" },
          { title: "Fleet", href: "/apps/logistics/fleet" },
        ],
      },

      {
        id: "calendar",
        title: "Calendar",
        icon: CalendarDays,
        href: "/apps/calendar",
      },

      {
        id: "invoice",
        title: "Invoice",
        icon: Receipt,
        children: [
          {
            title: "Invoice List",
            href: "/apps/ecommerce/invoice/list",
          },
          {
            title: "Add Invoice",
            href: "/apps/ecommerce/invoice/add",
          },
          {
            title: "Preview",
            href: "/apps/ecommerce/invoice/preview",
          },
          {
            title: "Edit Invoice",
            href: "/apps/ecommerce/invoice/edit",
          },
        ],
      },

      {
        id: "user",
        title: "User",
        icon: UserRound,
        children: [
          {
            title: "User List",
            href: "/apps/ecommerce/users/list",
          },
          {
            title: "User View",
            href: "/apps/ecommerce/users/view",
          },
        ],
      },

      {
        id: "roles",
        title: "Roles & Permissions",
        icon: ShieldCheck,
        children: [
          {
            title: "Roles",
            href: "/apps/ecommerce/roles",
          },
          {
            title: "Permissions",
            href: "/apps/ecommerce/permissions",
          },
        ],
      },
    ],
  },
];