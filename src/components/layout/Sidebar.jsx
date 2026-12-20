
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ChevronDown,
  Circle,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { navigationSections } from "./navigation";

function matchesPath(item, pathname) {
  if (item.href) {
    return (
      pathname === item.href ||
      (item.href !== "/" && pathname.startsWith(`${item.href}/`))
    );
  }

  return item.children?.some((child) =>
    matchesPath(child, pathname)
  ) ?? false;
}

function findActiveGroup(items, pathname) {
  return (
    items.find(
      (item) =>
        item.children?.length &&
        item.children.some((child) => matchesPath(child, pathname))
    )?.id ?? null
  );
}

function NavigationList({
  items,
  level = 0,
  pathname,
  onNavigate,
}) {
  const [openItem, setOpenItem] = useState(() =>
    findActiveGroup(items, pathname)
  );

  useEffect(() => {
    setOpenItem(findActiveGroup(items, pathname));
  }, [pathname, items]);

  return (
    <div className="space-y-1">
      {items.map((item) => {
        const Icon = item.icon;
        const hasChildren = Boolean(item.children?.length);
        const isOpen = openItem === item.id;
        const isActive = matchesPath(item, pathname);

        const height =
          level === 0
            ? "min-h-[43px]"
            : level === 1
              ? "min-h-[38px]"
              : "min-h-[35px]";

        const spacing =
          level === 0
            ? "gap-3 px-3 text-[15px]"
            : level === 1
              ? "gap-2.5 px-3 text-[13.5px]"
              : "gap-2 px-3 text-[13px]";

        const commonClass =
          "flex w-full items-center rounded-md text-left font-normal transition-colors duration-200";

        const activeClass =
          level === 0
            ? "bg-gradient-to-r from-[#7367f0] to-[#9e95f5] text-white shadow-[0_3px_8px_#7367f04d] hover:from-[#7367f0] hover:to-[#9e95f5] hover:text-white"
            : "bg-[#f3f2ff] text-[#7367f0] hover:bg-[#f3f2ff]";

        const inactiveClass =
          "text-[#5d596c] hover:bg-[#f5f4ff] hover:text-[#7367f0]";

        if (hasChildren) {
          return (
            <Collapsible
              key={item.id}
              open={isOpen}
              onOpenChange={(nextOpen) =>
                setOpenItem(nextOpen ? item.id : null)
              }
            >
              <CollapsibleTrigger
                className={`${commonClass} ${height} ${spacing} ${
                  isActive ? activeClass : inactiveClass
                }`}
              >
                {Icon ? (
                  <Icon
                    size={level === 0 ? 20 : 18}
                    strokeWidth={1.8}
                    className="shrink-0"
                  />
                ) : (
                  <Circle
                    size={level === 1 ? 9 : 7}
                    strokeWidth={1.7}
                    className="shrink-0"
                  />
                )}

                <span className="min-w-0 flex-1 truncate">
                  {item.title}
                </span>

                {item.badge && (
                  <Badge
                    variant="destructive"
                    className="h-[21px] min-w-[21px] rounded-full px-1 text-[11px]"
                  >
                    {item.badge}
                  </Badge>
                )}

                <ChevronDown
                  size={17}
                  className={`shrink-0 transition-transform duration-300 ease-in-out ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </CollapsibleTrigger>

              <CollapsibleContent className="overflow-hidden">
                <div
                  className={`ml-3 mt-1 space-y-1 border-l border-[#e7e7e9] pl-2 ${
                    level > 0 ? "ml-2 border-[#eeedf0]" : ""
                  }`}
                >
                  <NavigationList
                    items={item.children}
                    level={level + 1}
                    pathname={pathname}
                    onNavigate={onNavigate}
                  />
                </div>
              </CollapsibleContent>
            </Collapsible>
          );
        }

        return (
    <Button
  key={item.href || item.title}
  variant="ghost"
  nativeButton={false}
  render={
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={pathname === item.href ? "page" : undefined}
    />
  }
  className={`${commonClass} ${height} ${spacing} ${
    isActive ? activeClass : inactiveClass
  }`}
>
            {Icon ? (
              <Icon
                size={level === 0 ? 20 : 17}
                strokeWidth={1.8}
                className="shrink-0"
              />
            ) : (
              <Circle
                size={level === 1 ? 9 : 7}
                strokeWidth={1.7}
                className="shrink-0"
              />
            )}

            <span className="min-w-0 flex-1 truncate">
              {item.title}
            </span>
          </Button>
        );
      })}
    </div>
  );
}

export default function Sidebar({
  mobile = false,
  onNavigate,
}) {
  const pathname = usePathname();

  return (
    <aside
      className={`flex flex-col border-r border-[#e7e7e9] bg-white ${
        mobile
          ? "h-full w-full"
          : "fixed bottom-0 left-0 top-0 z-30 hidden w-[280px] md:flex"
      }`}
    >
      {/* Brand */}
      <div className="flex h-[72px] shrink-0 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7367f0] text-xl font-bold text-white shadow-[0_4px_12px_#7367f044]">
            A
          </div>

          <span className="text-[23px] font-bold tracking-tight text-[#4b465c]">
            APEX
          </span>
        </div>

        {mobile && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onNavigate}
            aria-label="Close menu"
            className="text-[#a5a2ad] md:hidden"
          >
            <X size={20} />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <ScrollArea className="min-h-0 flex-1">
        <nav className="px-3 pb-6 pt-3">
          {navigationSections.map((section) => (
            <section key={section.id} className="mb-7">
              {section.title && (
                <p className="mb-3 mt-2 px-3 text-[11px] font-semibold uppercase tracking-[0.7px] text-[#a5a2ad]">
                  {section.title}
                </p>
              )}

              <NavigationList
                items={section.items}
                pathname={pathname}
                onNavigate={onNavigate}
              />
            </section>
          ))}
        </nav>
      </ScrollArea>

      {/* Sidebar Footer */}
      <div className="m-4 shrink-0 rounded-lg bg-[#f3f2ff] p-4">
        <p className="text-sm font-semibold text-[#7367f0]">
          APEX Dashboard
        </p>

        <p className="mt-1 text-xs leading-5 text-[#8a8697]">
          Logistics Management System
        </p>
      </div>
    </aside>
  );
}
