"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAppContext } from "@/lib/context";
import { TeacherRole } from "@/types";
import {
  Home,
  Users,
  GraduationCap,
  BookOpen,
  Settings,
  FileText,
  PenLine,
  List,
  CheckCircle,
  MousePointerClick,
  FormInput,
  Share2,
  Grid3X3,
  Calculator,
  Archive,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  UserCog,
  School,
} from "lucide-react";

interface NavItem {
  href?: string;
  label: string;
  icon: React.ReactNode;
  children?: NavItem[];
  roles?: TeacherRole[];
}

const navStructure: NavItem[] = [
  {
    href: "/",
    label: "Uebersicht",
    icon: <Home className="size-4" />,
  },
  {
    label: "Verwaltung",
    icon: <Settings className="size-4" />,
    roles: ["schulleitung", "klassenleitung"],
    children: [
      { href: "/verwaltung/klassen", label: "Klassen", icon: <School className="size-4" />, roles: ["schulleitung", "klassenleitung"] },
      { href: "/verwaltung/schueler", label: "Schueler", icon: <Users className="size-4" />, roles: ["schulleitung", "klassenleitung"] },
      { href: "/verwaltung/lehrkraefte", label: "Lehrkraefte", icon: <GraduationCap className="size-4" />, roles: ["schulleitung"] },
      { href: "/verwaltung/faecher", label: "Faecher", icon: <BookOpen className="size-4" />, roles: ["schulleitung"] },
      { href: "/verwaltung/einstellungen", label: "Schuleinstellungen", icon: <Settings className="size-4" />, roles: ["schulleitung"] },
    ],
  },
  {
    label: "LEBs / Zeugnisse",
    icon: <FileText className="size-4" />,
    roles: ["schulleitung", "klassenleitung", "fachlehrkraft"],
    children: [
      { href: "/zeugnis/neu", label: "Erstellen", icon: <PenLine className="size-4" /> },
      { href: "/zeugnis", label: "Uebersicht", icon: <List className="size-4" /> },
      { href: "/zeugnis/korrektur", label: "Korrektur", icon: <CheckCircle className="size-4" />, roles: ["schulleitung"] },
    ],
  },
  {
    label: "Textbausteine",
    icon: <MousePointerClick className="size-4" />,
    roles: ["schulleitung", "klassenleitung", "fachlehrkraft"],
    children: [
      { href: "/textbausteine/klickfix", label: "klickfix", icon: <MousePointerClick className="size-4" /> },
      { href: "/textbausteine/formfix", label: "formfix", icon: <FormInput className="size-4" /> },
      { href: "/textbausteine/tauschfix", label: "tauschfix", icon: <Share2 className="size-4" /> },
    ],
  },
  {
    href: "/kompetenzraster",
    label: "Kompetenzraster",
    icon: <Grid3X3 className="size-4" />,
    roles: ["schulleitung", "klassenleitung"],
  },
  {
    href: "/notenrechner",
    label: "Notenrechner",
    icon: <Calculator className="size-4" />,
    roles: ["schulleitung", "klassenleitung", "fachlehrkraft"],
  },
  {
    href: "/archiv",
    label: "Archiv",
    icon: <Archive className="size-4" />,
    roles: ["schulleitung", "klassenleitung"],
  },
];

const ROLE_LABELS: Record<TeacherRole, string> = {
  schulleitung: "Schulleitung",
  klassenleitung: "Klassenleitung",
  fachlehrkraft: "Fachlehrkraft",
};

function NavSection({
  item,
  currentRole,
  pathname,
}: {
  item: NavItem;
  currentRole: TeacherRole;
  pathname: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  // Check if this item is visible for the current role
  if (item.roles && !item.roles.includes(currentRole)) {
    return null;
  }

  // Single link item
  if (item.href && !item.children) {
    const isActive =
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
    return (
      <Link
        href={item.href}
        className={cn(
          "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
          isActive
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        )}
      >
        {item.icon}
        <span>{item.label}</span>
      </Link>
    );
  }

  // Expandable section
  if (item.children) {
    const hasActiveChild = item.children.some(
      (child) => child.href && pathname.startsWith(child.href)
    );
    const showOpen = isOpen || hasActiveChild;

    return (
      <div>
        <button
          onClick={() => setIsOpen(!showOpen)}
          className={cn(
            "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
            hasActiveChild
              ? "text-primary"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          )}
        >
          {item.icon}
          <span className="flex-1 text-left">{item.label}</span>
          {showOpen ? (
            <ChevronDown className="size-3" />
          ) : (
            <ChevronRight className="size-3" />
          )}
        </button>
        {showOpen && (
          <div className="ml-4 mt-1 space-y-1 border-l border-border pl-3">
            {item.children.map((child) => {
              if (child.roles && !child.roles.includes(currentRole)) {
                return null;
              }
              if (!child.href) return null;
              const isChildActive = pathname.startsWith(child.href);
              return (
                <Link
                  key={child.href}
                  href={child.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-1.5 text-sm transition-colors",
                    isChildActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  {child.icon}
                  <span>{child.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return null;
}

export function Sidebar() {
  const { currentRole, setCurrentRole } = useAppContext();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-border p-4">
        <Link href="/" className="flex items-center gap-2">
          <FileText className="size-6 text-primary" />
          <span className="text-lg font-bold text-primary">Zeufix</span>
        </Link>
      </div>

      {/* Role Switcher */}
      <div className="border-b border-border p-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1.5">
          <UserCog className="size-3" />
          <span>Rolle (Demo)</span>
        </div>
        <select
          value={currentRole}
          onChange={(e) => setCurrentRole(e.target.value as TeacherRole)}
          className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm"
        >
          <option value="schulleitung">{ROLE_LABELS.schulleitung}</option>
          <option value="klassenleitung">{ROLE_LABELS.klassenleitung}</option>
          <option value="fachlehrkraft">{ROLE_LABELS.fachlehrkraft}</option>
        </select>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {navStructure.map((item, index) => (
          <NavSection
            key={item.label + index}
            item={item}
            currentRole={currentRole}
            pathname={pathname}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-3">
        <p className="text-xs text-muted-foreground text-center">
          Zeufix v0.1.0
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-3 left-3 z-50 rounded-md border border-border bg-background p-2 shadow-sm md:hidden"
        aria-label="Navigation oeffnen"
      >
        {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar - desktop */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-background border-r border-border z-30">
        {sidebarContent}
      </aside>

      {/* Sidebar - mobile */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-background border-r border-border transform transition-transform duration-200 ease-in-out md:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
