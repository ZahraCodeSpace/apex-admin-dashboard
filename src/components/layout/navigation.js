
import {
  LayoutDashboard,
  Globe,
  ShoppingCart,
  GraduationCap,
  Truck,
  Receipt,
  UserRound,
  ShieldCheck,
  UserCog,
  Settings,
  Package,
  ClipboardList,
  Users,
  Star,
  Gift,
  BookOpen,
  FileText,
  CreditCard,
  CircleHelp,
  Type,
  Component,
  Layers,
  FormInput,
  Table2,
  ChartNoAxesCombined,
  Map,
  BadgeCheck,
  Palette,
  FileSearch,
  Folder,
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
          { title: "eCommerce", href: "/dashboards/ecommerce" },
          { title: "Academy", href: "/dashboards/academy" },
          { title: "Logistics", href: "/dashboards/logistics" },
        ],
      },
      {
        id: "front-pages",
        title: "Front Pages",
        icon: Globe,
        children: [
          { title: "Landing Page", href: "/front-pages/landing" },
          { title: "Pricing", href: "/front-pages/pricing" },
          { title: "Payment", href: "/front-pages/payment" },
          { title: "Checkout", href: "/front-pages/checkout" },
          { title: "Help Center", href: "/front-pages/help-center" },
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
              { title: "Product List", href: "/apps/ecommerce/products/list" },
              { title: "Add Product", href: "/apps/ecommerce/products/add" },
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
              { title: "Order List", href: "/apps/ecommerce/orders/list" },
              { title: "Order Details", href: "/apps/ecommerce/orders/details" },
            ],
          },
          {
            id: "ecommerce-customers",
            title: "Customers",
            icon: Users,
            children: [
              { title: "Customer List", href: "/apps/ecommerce/customers/list" },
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
          { title: "Dashboard", href: "/apps/academy/dashboard" },
          { title: "My Courses", href: "/apps/academy/my-courses" },
          { title: "Course Details", href: "/apps/academy/course-details" },
          { title: "Course List", href: "/apps/academy/courses" },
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
        id: "invoice",
        title: "Invoice",
        icon: Receipt,
        children: [
          { title: "Invoice List", href: "/apps/invoice/list" },
          { title: "Add Invoice", href: "/apps/invoice/add" },
          { title: "Preview", href: "/apps/invoice/preview" },
          { title: "Edit Invoice", href: "/apps/invoice/edit" },
        ],
      },

      {
        id: "user",
        title: "User",
        icon: UserRound,
        children: [
          { title: "User List", href: "/apps/user/list" },
          { title: "User View", href: "/apps/user/view" },
        ],
      },

      {
        id: "roles",
        title: "Roles & Permissions",
        icon: ShieldCheck,
        children: [
          { title: "Roles", href: "/apps/roles" },
          { title: "Permissions", href: "/apps/permissions" },
        ],
      },
    ],
  },

  {
    id: "pages",
    title: "Pages",
    items: [
      {
        id: "user-profile",
        title: "User Profile",
        icon: UserCog,
        children: [
          { title: "Profile", href: "/pages/profile" },
          { title: "Teams", href: "/pages/profile/teams" },
          { title: "Projects", href: "/pages/profile/projects" },
          { title: "Connections", href: "/pages/profile/connections" },
        ],
      },
      {
        id: "account-settings",
        title: "Account Settings",
        icon: Settings,
        children: [
          { title: "Account", href: "/pages/account" },
          { title: "Security", href: "/pages/account/security" },
          { title: "Billing & Plans", href: "/pages/account/billing" },
          { title: "Notifications", href: "/pages/account/notifications" },
        ],
      },
      {
        id: "faq",
        title: "FAQ",
        icon: CircleHelp,
        href: "/pages/faq",
      },
      {
        id: "pricing",
        title: "Pricing",
        icon: CreditCard,
        href: "/pages/pricing",
      },
      {
        id: "miscellaneous",
        title: "Miscellaneous",
        icon: FileSearch,
        children: [
          { title: "Coming Soon", href: "/pages/misc/coming-soon" },
          { title: "Under Maintenance", href: "/pages/misc/maintenance" },
          { title: "Page Not Found - 404", href: "/pages/misc/404" },
          { title: "Server Error - 500", href: "/pages/misc/500" },
        ],
      },
    ],
  },

  {
    id: "ui",
    title: "User Interface",
    items: [
      {
        id: "ui-elements",
        title: "UI Elements",
        icon: Component,
        children: [
          { title: "Typography", href: "/ui/typography", icon: Type },
          { title: "Icons", href: "/ui/icons", icon: Layers },
          { title: "Cards", href: "/ui/cards", icon: Component },
          { title: "Components", href: "/ui/components", icon: Folder },
          {
            id: "extensions",
            title: "Extensions",
            children: [
              { title: "SweetAlert", href: "/ui/extensions/sweet-alert" },
              { title: "Carousel", href: "/ui/extensions/carousel" },
              { title: "Clipboard", href: "/ui/extensions/clipboard" },
              { title: "Drag & Drop", href: "/ui/extensions/drag-drop" },
              { title: "Image Gallery", href: "/ui/extensions/gallery" },
              { title: "Tour", href: "/ui/extensions/tour" },
            ],
          },
        ],
      },
      {
        id: "icon-library",
        title: "Icon Library",
        icon: Palette,
        href: "/ui/icon-library",
      },
    ],
  },

  {
    id: "forms",
    title: "Forms & Tables",
    items: [
      {
        id: "form-elements",
        title: "Form Elements",
        icon: FormInput,
        children: [
          { title: "Text Fields", href: "/forms/fields" },
          { title: "Select", href: "/forms/select" },
          { title: "Checkbox & Radio", href: "/forms/checkbox-radio" },
          { title: "Switch", href: "/forms/switch" },
          { title: "Date Picker", href: "/forms/date-picker" },
        ],
      },
      {
        title: "Form Layouts",
        href: "/forms/layouts",
        icon: Layers,
      },
      {
        title: "Form Wizard",
        href: "/forms/wizard",
        icon: FileText,
      },
      {
        title: "Form Validation",
        href: "/forms/validation",
        icon: BadgeCheck,
      },
      {
        id: "tables",
        title: "Tables",
        icon: Table2,
        children: [
          { title: "Basic Tables", href: "/tables/basic" },
          { title: "Data Tables", href: "/tables/data" },
        ],
      },
    ],
  },

  {
    id: "charts",
    title: "Charts & Maps",
    items: [
      {
        id: "chart-types",
        title: "Charts",
        icon: ChartNoAxesCombined,
        children: [
          { title: "Apex Charts", href: "/charts/apex" },
          { title: "Chart.js", href: "/charts/chartjs" },
          { title: "Recharts", href: "/charts/recharts" },
        ],
      },
      {
        id: "maps",
        title: "Maps",
        icon: Map,
        children: [
          { title: "Leaflet Maps", href: "/maps/leaflet" },
        ],
      },
    ],
  },

  {
    id: "other",
    title: "Others",
    items: [
      {
        title: "Documentation",
        href: "/documentation",
        icon: BookOpen,
      },
      {
        title: "Support",
        href: "/support",
        icon: CircleHelp,
      },
    ],
  },
];
