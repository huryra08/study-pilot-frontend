"use client";

import { TooltipProvider } from "@/components/ui/tooltip";
import { ReactNode } from "react";
import QueryProvider from "./query.provider";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <TooltipProvider>{children}</TooltipProvider>
    </QueryProvider>
  );
}
