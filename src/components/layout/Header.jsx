"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Search,
  Bell,
  Sun,
  Moon,
  Grid2X2,
  Menu,
  X,
  UserRound,
  Settings,
  LogOut,
  Package,
  Truck,
  LayoutDashboard,
  Users,
  GraduationCap,
  CalendarDays,
  ShoppingCart,
  ClipboardList,
  ChartNoAxesCombined,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Avatar,
  AvatarFallback,
  AvatarBadge,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { navigationSections } from "./navigation";

const iconButton =
  "relative size-9 rounded-full text-[#5d596c] hover:bg-[#f3f2ff] hover:text-[var(--apex-primary)] dark:text-[#c9c6d5] dark:hover:bg-[#393e54] dark:hover:text-[var(--apex-primary)]";

function getSearchItems(sections) {
  const results = [];
  const usedPaths = new Set();

  function walk(items, parents = []) {
    for (const item of items || []) {
      const currentParents = [...parents, item.title].filter(Boolean);

      if (item.href && !usedPaths.has(item.href)) {
        usedPaths.add(item.href);

        results.push({
          label: item.title,
          href: item.href,
          group: parents[parents.length - 1] || "Pages",
          breadcrumb: currentParents.join(" "),
          keywords: [
            item.title,
            item.id,
            item.href,
            ...parents,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase(),
        });
      }

      if (item.children?.length) {
        walk(item.children, currentParents);
      }
    }
  }

  for (const section of sections || []) {
    walk(section.items || []);
  }

  return results;
}

const applications = [
  {
    label: "Analytics",
    description: "Reports & insights",
    icon: ChartNoAxesCombined,
    href: "/dashboards/analytics",
    color: "text-[#7367f0]",
    background: "bg-[#7367f0]/10",
  },
  {
    label: "CRM",
    description: "Customer management",
    icon: Users,
    href: "/dashboards/crm",
    color: "text-[#28c76f]",
    background: "bg-[#28c76f]/10",
  },
  {
    label: "eCommerce",
    description: "Online store",
    icon: ShoppingCart,
    href: "/apps/ecommerce/dashboard",
    color: "text-[#ff9f43]",
    background: "bg-[#ff9f43]/10",
  },
  {
    label: "Academy",
    description: "Courses & learning",
    icon: GraduationCap,
    href: "/apps/ecommerce/academy/dashboard",
    color: "text-[#00cfe8]",
    background: "bg-[#00cfe8]/10",
  },
  {
    label: "Calendar",
    description: "Events & schedule",
    icon: CalendarDays,
    href: "/apps/calendar",
    color: "text-[#ea5455]",
    background: "bg-[#ea5455]/10",
  },
  {
    label: "Orders",
    description: "Order management",
    icon: ClipboardList,
    href: "/apps/ecommerce/orders/list",
    color: "text-[#ff9f43]",
    background: "bg-[#ff9f43]/10",
  },
  {
    label: "Customers",
    description: "Customer directory",
    icon: UserRound,
    href: "/apps/ecommerce/customers/list",
    color: "text-[#7367f0]",
    background: "bg-[#7367f0]/10",
  },
  {
    label: "Logistics",
    description: "Fleet management",
    icon: Truck,
    href: "/apps/logistics/fleet",
    color: "text-[#28c76f]",
    background: "bg-[#28c76f]/10",
  },
];

export default function Header({
  onMenuClick,
  sidebarOpen = false,
  darkMode = false,
  onToggleTheme,
}) {
  const router = useRouter();

  const searchRef = useRef(null);
  const searchContainerRef = useRef(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const searchItems = useMemo(
    () => getSearchItems(navigationSections),
    []
  );

  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return [];

    const words = query.split(/\s+/).filter(Boolean);

    return searchItems
      .filter((item) =>
        words.every((word) => item.keywords.includes(word))
      )
      .slice(0, 10);
  }, [searchTerm, searchItems]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        searchRef.current?.focus();
        setSearchOpen(true);
      }
    };

    document.addEventListener("keydown", handleShortcut);

    return () => {
      document.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [searchTerm]);

  const openSearchResult = (href) => {
    setSearchOpen(false);
    setSearchTerm("");
    setActiveIndex(0);
    searchRef.current?.blur();
    router.push(href);
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === "Escape") {
      setSearchOpen(false);
      setActiveIndex(0);
      searchRef.current?.blur();
      return;
    }

    if (!searchResults.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) =>
        current >= searchResults.length - 1 ? 0 : current + 1
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        current <= 0 ? searchResults.length - 1 : current - 1
      );
    }

    if (event.key === "Enter") {
      event.preventDefault();
      openSearchResult(searchResults[activeIndex].href);
    }
  };

  return (
    <header className="relative z-40 flex h-[62px] w-full items-center justify-between rounded-lg border border-[#eeedf0] bg-white px-3 shadow-[0_2px_8px_#28243d0a] transition-colors dark:border-[#41465b] dark:bg-[#2f3349] sm:px-6">
      {/* Search */}
      <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          aria-expanded={sidebarOpen}
          className="shrink-0 text-[#5d596c] hover:bg-[#f3f2ff] dark:text-[#c9c6d5] dark:hover:bg-[#393e54] md:hidden"
        >
          {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
        </Button>

        <Search
          size={23}
          strokeWidth={2}
          className="shrink-0 text-[#4b465c] dark:text-[#c9c6d5]"
        />

        <div
          ref={searchContainerRef}
          className="relative min-w-0 flex-1"
        >
          <Input
            ref={searchRef}
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            onFocus={() => setSearchOpen(true)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search pages...  Ctrl + K"
            autoComplete="off"
            aria-label="Search dashboard pages"
            aria-expanded={searchOpen && Boolean(searchTerm.trim())}
            className="h-9 w-full max-w-[420px] border-0 bg-transparent px-0 text-[14px] text-[#4b465c] shadow-none outline-none placeholder:text-[#b4b1bc] focus-visible:border-0 focus-visible:ring-0 dark:text-[#e7e5f0] dark:placeholder:text-[#858196]"
          />

          {searchOpen && searchTerm.trim() && (
            <div className="absolute left-0 top-[calc(100%+14px)] z-[900] max-h-[420px] w-[min(440px,calc(100vw-32px))] overflow-y-auto rounded-xl border border-[#e7e7e9] bg-white p-2 shadow-xl dark:border-[#41465b] dark:bg-[#292e42]">
              <div className="flex items-center justify-between px-3 pb-2 pt-1">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-[#a5a2ad]">
                  Search Results
                </span>

                <span className="text-[11px] text-[#a5a2ad]">
                  {searchResults.length} results
                </span>
              </div>

              {searchResults.length ? (
                <div className="space-y-1">
                  {searchResults.map((item, index) => (
                    <button
                      key={item.href}
                      type="button"
                      onMouseDown={(event) => event.preventDefault()}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => openSearchResult(item.href)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-3 text-left transition-colors ${
                        activeIndex === index
                          ? "bg-[#f3f2ff] text-[var(--apex-primary)] dark:bg-[#393e54] dark:text-white"
                          : "text-[#4b465c] hover:bg-[#f8f7ff] dark:text-[#dedbe8] dark:hover:bg-[#353a50]"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {item.label}
                        </p>

                        <p className="mt-1 truncate text-[11px] text-[#a5a2ad]">
                          {item.breadcrumb}
                        </p>
                      </div>

                      <span className="shrink-0 rounded-md bg-[#f5f4f7] px-2 py-1 text-[10px] text-[#858196] dark:bg-[#41465b] dark:text-[#c9c6d5]">
                        {item.group}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="px-3 py-7 text-center">
                  <Search
                    size={25}
                    className="mx-auto mb-2 text-[#b4b1bc]"
                  />

                  <p className="text-sm font-medium text-[#5d596c] dark:text-[#dedbe8]">
                    No matching pages found
                  </p>

                  <p className="mt-1 text-xs text-[#a5a2ad]">
                    Try another page name or keyword.
                  </p>
                </div>
              )}

              <div className="mt-2 flex items-center justify-between border-t border-[#eeedf0] px-3 pt-2 text-[10px] text-[#a5a2ad] dark:border-[#41465b]">
                <span>↑ ↓ Navigate</span>
                <span>Enter to open · Esc to close</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Header Actions */}
      <div className="ml-2 flex shrink-0 items-center gap-0.5 sm:ml-3 sm:gap-3">
        {/* Theme */}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle theme"
          onClick={onToggleTheme}
          className={iconButton}
        >
          {darkMode ? <Moon size={21} /> : <Sun size={21} />}
        </Button>

        {/* Applications */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Applications"
                className={`${iconButton} hidden sm:inline-flex`}
              />
            }
          >
            <Grid2X2 size={21} />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={12}
            className="w-[340px] rounded-xl p-2"
          >
            <DropdownMenuLabel className="px-3 py-2">
              <p className="text-sm font-semibold text-[#4b465c] dark:text-[#e7e5f0]">
                Applications
              </p>
              <p className="mt-1 text-xs font-normal text-[#a5a2ad]">
                Quick access to your workspace
              </p>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <div className="grid grid-cols-2 gap-2 p-2">
                {applications.map((app) => {
                  const Icon = app.icon;

                  return (
                    <DropdownMenuItem
                      key={app.label}
                      onClick={() => router.push(app.href)}
                      className="flex h-auto cursor-pointer items-center gap-3 rounded-lg border border-transparent px-3 py-3 transition-colors hover:border-[#eeedf0] hover:bg-[#f8f7ff] focus:bg-[#f8f7ff] dark:hover:border-[#41465b] dark:hover:bg-[#393e54] dark:focus:bg-[#393e54]"
                    >
                      <div
                        className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${app.background} ${app.color}`}
                      >
                        <Icon size={21} strokeWidth={1.9} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#4b465c] dark:text-[#e7e5f0]">
                          {app.label}
                        </p>

                        <p className="mt-1 truncate text-[10px] text-[#a5a2ad]">
                          {app.description}
                        </p>
                      </div>
                    </DropdownMenuItem>
                  );
                })}
              </div>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <button
              type="button"
              onClick={() => router.push("/dashboards/analytics")}
              className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[var(--apex-primary)] transition-colors hover:bg-[#f3f2ff] dark:hover:bg-[#393e54]"
            >
              <LayoutDashboard size={15} />
              View dashboard
            </button>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Notifications"
                className={iconButton}
              />
            }
          >
            <Bell size={21} />

            <span className="absolute right-[5px] top-[4px] size-[8px] rounded-full border border-white bg-[#ea5455] dark:border-[#2f3349]" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" sideOffset={10} className="w-72">
            <DropdownMenuLabel className="flex items-center justify-between">
              Notifications

              <span className="rounded-full bg-[#f3f2ff] px-2 py-1 text-[10px] text-[var(--apex-primary)] dark:bg-[#393e54]">
                2 New
              </span>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem className="h-auto items-start gap-3 py-3">
                <Package className="mt-1 size-4 shrink-0 text-[var(--apex-primary)]" />

                <div>
                  <p className="text-sm font-medium">
                    New shipment assigned
                  </p>

                  <p className="mt-1 text-xs text-[#a5a2ad]">
                    A new shipment has been created.
                  </p>
                </div>
              </DropdownMenuItem>

              <DropdownMenuItem className="h-auto items-start gap-3 py-3">
                <Truck className="mt-1 size-4 shrink-0 text-[#ff9f43]" />

                <div>
                  <p className="text-sm font-medium">
                    Vehicle delayed
                  </p>

                  <p className="mt-1 text-xs text-[#a5a2ad]">
                    A vehicle requires your attention.
                  </p>
                </div>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="User profile"
                className="ml-1 size-10 rounded-full p-0 hover:bg-transparent"
              />
            }
          >
            <Avatar className="size-9 ring-2 ring-[#f3f2ff] dark:ring-[#41465b]">
              <AvatarFallback className="bg-gradient-to-br from-[var(--apex-primary)] to-[var(--apex-primary-soft)] font-bold text-white">
                A
              </AvatarFallback>

              <AvatarBadge className="size-[11px] border-2 border-white bg-[#28c76f] dark:border-[#2f3349]" />
            </Avatar>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" sideOffset={10} className="w-56">
            <DropdownMenuLabel>
              <p className="text-sm font-semibold text-[#4b465c] dark:text-[#e7e5f0]">
                APEX Admin
              </p>

              <p className="mt-1 text-xs font-normal text-[#a5a2ad]">
                Administrator
              </p>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={() => router.push("/apps/ecommerce/users/view")}
            >
              <UserRound />
              My Profile
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => router.push("/apps/ecommerce/settings")}
            >
              <Settings />
              Account Settings
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              className="text-[#ea5455] focus:text-[#ea5455]"
              onClick={async () => {
                try {
                  await fetch("/api/auth/logout", {
                    method: "POST",
                  });
                } finally {
                  router.replace("/login");
                  router.refresh();
                }
              }}
            >
              <LogOut />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}