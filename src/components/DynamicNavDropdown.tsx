"use client";

import Link from "@/shims/next-link";
import { getTabConfig } from "@/constants/navigation";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "./ui/dropdown-menu";
import { useRouter } from "@/shims/next-navigation";
import React from "react";

interface DynamicNavDropdownProps {
  readonly label: string;
}

export function DynamicNavDropdown({ label }: DynamicNavDropdownProps) {
  const router = useRouter();
  const tabConfig = getTabConfig(label);

  React.useEffect(() => {
    if (!tabConfig) return;
    for (const item of tabConfig.items) {
      router.prefetch(item.href);
    }
  }, [router, tabConfig]);

  if (!tabConfig) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <span className="text-muted-foreground hover:text-primary duration-150 cursor-pointer inline-flex items-center select-none">
          <span>{label}</span>
          <svg
            className="ml-1 w-3 h-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-[12rem]">
        {tabConfig.items.map((item) => (
          <DropdownMenuItem
            key={item.href}
            className="flex flex-col items-start p-3"
          >
            <Link href={item.href} prefetch className="w-full">
              <div className="font-medium text-sm">{item.label}</div>
              {item.description && (
                <div className="text-xs text-muted-foreground mt-1">
                  {item.description}
                </div>
              )}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}