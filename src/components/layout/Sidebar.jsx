
"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ChevronDown, Circle, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

import { navigationSections } from "./navigation";

const OPEN_DURATION = 700;
const CLOSE_DURATION = 550;
const ANIMATION_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

function matchesPath(item, pathname) {
  if (item.href) {
    return (
      pathname === item.href ||
      (item.href !== "/" && pathname.startsWith(`${item.href}/`))
    );
  }

  return (
    item.children?.some((child) =>
      matchesPath(child, pathname)
    ) ?? false
  );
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

function AnimatedSubmenu({ open, id, children }) {
  const panelRef = useRef(null);
  const animationRef = useRef(null);

  const previousOpen = useRef(open);
  const initialHeight = useRef(open ? "auto" : "0px");

  useLayoutEffect(() => {
    const panel = panelRef.current;

    if (!panel || previousOpen.current === open) return;

    previousOpen.current = open;

    const currentHeight = panel.getBoundingClientRect().height;

    if (animationRef.current) {
      animationRef.current.cancel();
      animationRef.current = null;
    }

    panel.style.height = `${currentHeight}px`;

    const targetHeight = open ? panel.scrollHeight : 0;

    void panel.offsetHeight;

    const animation = panel.animate(
      [
        { height: `${currentHeight}px` },
        { height: `${targetHeight}px` },
      ],
      {
        duration: open ? OPEN_DURATION : CLOSE_DURATION,
        easing: ANIMATION_EASING,
        fill: "forwards",
      }
    );

    animationRef.current = animation;

    animation.onfinish = () => {
      if (animationRef.current !== animation) return;

      panel.style.height = open ? "auto" : "0px";

      animationRef.current = null;
      animation.cancel();
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        animationRef.current.cancel();
        animationRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={panelRef}
      id={id}
      aria-hidden={!open}
      inert={!open}
      style={{
        height: initialHeight.current,
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}

function NavigationList({
  items,
  level = 0,
  pathname,
  onNavigate,
  parentKey = "root",
  collapsed = false,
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
        const isCurrentPage =
          Boolean(item.href) && matchesPath(item, pathname);

        const height =
          level === 0
            ? "min-h-[43px]"
            : level === 1
              ? "min-h-[38px]"
              : "min-h-[35px]";

        const spacing = collapsed
          ? "justify-center px-0"
          : level === 0
            ? "gap-3 px-3 text-[15px]"
            : level === 1
              ? "gap-2.5 px-3 text-[13.5px]"
              : "gap-2 px-3 text-[13px]";

        const commonClass =
          "apex-sidebar-nav-item flex w-full items-center rounded-md text-left font-normal transition-colors duration-200";

        const inactiveClass =
          "text-black hover:bg-transparent hover:text-black focus:bg-transparent focus:text-black";

        const activePageStyle = isCurrentPage
          ? {
              backgroundColor: "var(--apex-primary)",
              backgroundImage: "none",
              color: "#000000",
              boxShadow: "none",
            }
          : undefined;

        const panelId = `sidebar-submenu-${parentKey}-${item.id}`;

        if (hasChildren) {
          return (
            <div key={item.id}>
              <Button
                type="button"
                variant="ghost"
                title={collapsed ? item.title : undefined}
                aria-label={collapsed ? item.title : undefined}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() =>
                  setOpenItem(isOpen ? null : item.id)
                }
                className={`${commonClass} ${height} ${spacing} ${inactiveClass}`}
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

                <span
                  className={
                    collapsed ? "sr-only" : "min-w-0 flex-1 truncate"
                  }
                >
                  {item.title}
                </span>

                {!collapsed && item.badge && (
                  <Badge
                    variant="destructive"
                    className="h-[21px] min-w-[21px] rounded-full px-1 text-[11px]"
                  >
                    {item.badge}
                  </Badge>
                )}

                {!collapsed && (
                  <ChevronDown
                    size={17}
                    className={`shrink-0 transition-transform duration-300 ease-in-out ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                )}
              </Button>

              <AnimatedSubmenu id={panelId} open={isOpen}>
                <div
                  className={`ml-3 space-y-1 border-l border-[#e7e7e9] pl-2 pt-1 ${
                    level > 0 ? "ml-2 border-[#eeedf0]" : ""
                  }`}
                >
                  <NavigationList
                    items={item.children}
                    level={level + 1}
                    pathname={pathname}
                    onNavigate={onNavigate}
                    parentKey={`${parentKey}-${item.id}`}
                    collapsed={collapsed}
                  />
                </div>
              </AnimatedSubmenu>
            </div>
          );
        }

        return (
          <Button
            key={item.href || item.title}
            title={collapsed ? item.title : undefined}
            variant="ghost"
            nativeButton={false}
            render={
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={
                  isCurrentPage ? "page" : undefined
                }
              />
            }
            style={activePageStyle}
            className={`${commonClass} ${height} ${spacing} ${
              isCurrentPage ? "apex-sidebar-active" : inactiveClass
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

            <span
              className={
                collapsed ? "sr-only" : "min-w-0 flex-1 truncate"
              }
            >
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
  collapsed = false,
  semiDark = false,
  direction = "ltr",
}) {
  const pathname = usePathname();

  const isCollapsed = mobile ? false : collapsed;

  const positionClass =
    direction === "rtl"
      ? "right-0 border-l border-r-0"
      : "left-0 border-r border-l-0";

  return (
    <aside
      data-apex-sidebar="true"
      data-semi-dark={semiDark ? "true" : "false"}
      className={`flex flex-col bg-white ${
        mobile
          ? "h-full w-full"
          : `fixed bottom-0 top-0 z-30 hidden md:flex ${
              isCollapsed ? "w-[84px]" : "w-[280px]"
            } ${positionClass}`
      }`}
    >
      <div
        className={`flex h-[72px] shrink-0 items-center ${
          isCollapsed
            ? "justify-center px-0"
            : "justify-between px-6"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--apex-primary)] text-xl font-bold text-white shadow-[0_4px_12px_var(--apex-primary)44]">
            A
          </div>

          {!isCollapsed && (
            <span className="text-[23px] font-bold tracking-tight text-[#4b465c]">
              APEX
            </span>
          )}
        </div>

        {mobile && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onNavigate}
            aria-label="Close menu"
            className="text-[#a5a3ae] md:hidden"
          >
            <X size={20} />
          </Button>
        )}
      </div>

      <ScrollArea className="min-h-0 flex-1">
        <nav className={isCollapsed ? "px-2 pb-6 pt-3" : "px-3 pb-6 pt-3"}>
          {navigationSections.map((section) => (
            <section key={section.id} className="mb-7">
              {section.title && !isCollapsed && (
                <p className="mb-3 mt-2 px-3 text-[11px] font-semibold uppercase tracking-[0.7px] text-[#a5a2ad]">
                  {section.title}
                </p>
              )}

              <NavigationList
                items={section.items}
                pathname={pathname}
                onNavigate={onNavigate}
                parentKey={section.id}
                collapsed={isCollapsed}
              />
            </section>
          ))}
        </nav>
      </ScrollArea>

      {!isCollapsed ? (
        <div className="m-4 shrink-0 rounded-lg bg-[#f3f2ff] p-4">
          <p className="text-sm font-semibold text-[var(--apex-primary)]">
            APEX Dashboard
          </p>

          <p className="mt-1 text-xs leading-5 text-[#8a8697]">
            Logistics Management System
          </p>
        </div>
      ) : (
        <div className="mx-auto mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3f2ff] text-sm font-bold text-[var(--apex-primary)]">
          A
        </div>
      )}
    </aside>
  );
}
