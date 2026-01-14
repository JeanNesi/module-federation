"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "./ui/button";
import {
  LayoutDashboard,
  DollarSign,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router";

interface NavItem {
  name: string;
  icon: React.ReactNode;
  href: string;
}

const navigationItems: NavItem[] = [
  {
    name: "Dashboard",
    icon: <LayoutDashboard className="w-5 h-5" />,
    href: "/",
  },
  {
    name: "Financeiro",
    icon: <DollarSign className="w-5 h-5" />,
    href: "/financeiro",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeItem, setActiveItem] = useState("Dashboard");

  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Navbar */}
      <header className="border-b border-border bg-card h-16 flex items-center px-4 lg:px-6 shrink-0">
        <div className="flex items-center gap-4 flex-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5 text-primary-foreground"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold leading-none text-foreground">
                Micro Frontend
              </span>
              <span className="text-xs text-muted-foreground leading-none mt-0.5">
                Host Application
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="hidden md:flex">
            Documentação
          </Button>
          <Button variant="ghost" size="sm" className="hidden md:flex">
            Suporte
          </Button>
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-sm">
            U
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 border-r border-border bg-card transition-transform duration-200 ease-in-out flex flex-col mt-16 lg:mt-0`}
        >
          <div className="flex-1 overflow-y-auto p-4">
            <nav className="space-y-1">
              <div className="px-3 py-2">
                <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Módulos
                </h2>
              </div>
              {navigationItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveItem(item.name);
                    navigate(item.href);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.name}</span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 transition-opacity ${activeItem === item.name ? "opacity-100" : "opacity-0"}`}
                  />
                </button>
              ))}
            </nav>

            <div className="mt-6 px-3 py-2">
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Remotes Ativos
              </h2>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">financeiro-app</span>
                  <span className="w-2 h-2 rounded-full bg-chart-1" />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">usuarios-app</span>
                  <span className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-border">
            <div className="px-3 py-2 rounded-md bg-muted/50 text-xs text-muted-foreground">
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium">Module Federation</span>
                <span className="text-[10px] bg-background px-1.5 py-0.5 rounded">
                  v5.0
                </span>
              </div>
              <div className="text-[10px] opacity-70">
                Webpack Runtime Activo
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="h-full">{children}</div>
        </main>
      </div>
    </div>
  );
}
