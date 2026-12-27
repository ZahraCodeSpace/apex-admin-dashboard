
"use client";

import { useState } from "react";
import {
  Search,
  Bell,
  Sun,
  Moon,
  Grid2X2,
  Languages,
  Menu,
  X,
  UserRound,
  Settings,
  LogOut,
  Check,
  Package,
  Truck,
  LayoutDashboard,
  Users,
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

const iconButton =
  "relative size-9 rounded-full text-[#5d596c] hover:bg-[#f3f2ff] hover:text-[#7367f0]";

export default function Header({
  onMenuClick,
  sidebarOpen = false,
}) {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    const next = !darkMode;
    document.documentElement.classList.toggle("dark", next);
    setDarkMode(next);
  };

  return (
    <header className="relative flex h-[62px] w-full items-center justify-between rounded-lg border border-[#eeedf0] bg-white px-4 shadow-[0_2px_8px_#28243d0a] sm:px-6">
      {/* Search */}
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          aria-expanded={sidebarOpen}
          className="shrink-0 text-[#5d596c] hover:bg-[#f3f2ff] md:hidden"
        >
          {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
        </Button>

        <Search
          size={23}
          strokeWidth={2}
          className="shrink-0 text-[#4b465c]"
        />

        <Input
          type="search"
          placeholder="Search ⌘K"
          className="h-8 w-full max-w-[360px] border-0 bg-transparent px-0 text-[15px] shadow-none outline-none placeholder:text-[#b4b1bc] focus-visible:border-0 focus-visible:ring-0"
        />
      </div>

      {/* Header Actions */}
      <div className="ml-3 flex shrink-0 items-center gap-1 sm:gap-3">
        {/* Language */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Language"
                className={`${iconButton} hidden sm:inline-flex`}
              />
            }
          >
            <Languages size={21} />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" sideOffset={10}>
            <DropdownMenuLabel>
              Select Language
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem>
              English
              <Check className="ml-auto size-4 text-[#7367f0]" />
            </DropdownMenuItem>

            <DropdownMenuItem>فارسی</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme */}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle theme"
          onClick={toggleTheme}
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

          <DropdownMenuContent align="end" sideOffset={10} className="w-64">
            <DropdownMenuLabel>
              Applications
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <div className="grid grid-cols-2 gap-1 p-1">
              {[
                { label: "Dashboard", icon: LayoutDashboard },
                { label: "Shipments", icon: Package },
                { label: "Vehicles", icon: Truck },
                { label: "Customers", icon: Users },
              ].map(({ label, icon: Icon }) => (
                <DropdownMenuItem
                  key={label}
                  className="flex flex-col justify-center gap-2 py-4 text-xs"
                >
                  <Icon size={22} />
                  {label}
                </DropdownMenuItem>
              ))}
            </div>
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

            <span className="absolute right-[5px] top-[4px] size-[8px] rounded-full border border-white bg-[#ea5455]" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" sideOffset={10} className="w-72">
            <DropdownMenuLabel className="flex items-center justify-between">
              Notifications

              <span className="rounded-full bg-[#f3f2ff] px-2 py-1 text-[10px] text-[#7367f0]">
                2 New
              </span>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem className="h-auto items-start gap-3 py-3">
                <Package className="mt-1 size-4 shrink-0 text-[#7367f0]" />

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
            <Avatar className="size-9 ring-2 ring-[#f3f2ff]">
              <AvatarFallback className="bg-gradient-to-br from-[#7367f0] to-[#b4aaff] font-bold text-white">
                A
              </AvatarFallback>

              <AvatarBadge className="size-[11px] border-2 border-white bg-[#28c76f]" />
            </Avatar>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" sideOffset={10} className="w-56">
            <DropdownMenuLabel>
              <p className="text-sm font-semibold text-[#4b465c]">
                APEX Admin
              </p>

              <p className="mt-1 text-xs font-normal text-[#a5a2ad]">
                Administrator
              </p>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem>
              <UserRound />
              My Profile
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Settings />
              Account Settings
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem className="text-[#ea5455] focus:text-[#ea5455]">
              <LogOut />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
