"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Gift } from "lucide-react";

interface GiftContainerProps {
  children?: ReactNode;
  title?: string;
  loading?: boolean;
}

export function GiftContainer({
  children,
  title,
  loading = false,
}: GiftContainerProps) {
  return (
    <div className="bg-card border border-green-100 rounded-xl overflow-hidden">
      {/* Content area */}
      <div className="p-4">
        {/* Header */}
        {title && (
          <div className="flex items-center gap-2 mb-3">
            <Gift className="w-4 h-4 text-red-600" />
            <h2 className="text-base font-semibold text-foreground">
              {title}
            </h2>
          </div>
        )}

        {/* Gift content */}
        <div
          className={cn(
            "relative min-h-[200px]",
            loading && "flex items-center justify-center"
          )}
        >
          {loading ? (
            <LoadingSkeleton />
          ) : (
            <div>{children}</div>
          )}
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="w-full space-y-3 animate-pulse">
      <div className="h-4 bg-muted rounded w-full" />
      <div className="h-4 bg-muted rounded w-5/6" />
      <div className="h-4 bg-muted rounded w-4/6" />
    </div>
  );
}
