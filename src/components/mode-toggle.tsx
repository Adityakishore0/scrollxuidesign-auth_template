"use client";

import { Sun, Moon, Laptop } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeSwitch } from "@/components/ui/theme-switch";

export function ModeToggle({ className }: { className?: string }) {
  return (
    <ThemeSwitch
      variant="icon-click"
      modes={["light", "dark", "system"]}
      icons={[
        <Sun key="sun-icon" size={16} />,
        <Moon key="moon-icon" size={16} />,
        <Laptop key="laptop-icon" size={16} />,
      ]}
      showInactiveIcons="all"
    />
  );
}