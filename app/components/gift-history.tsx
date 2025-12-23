"use client";

import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { X, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface GeneratedGift {
  id: string;
  description: string;
  component: ReactNode;
  timestamp: Date;
}

interface GiftHistoryProps {
  gifts: GeneratedGift[];
  onSelect: (gift: GeneratedGift) => void;
  onClose: () => void;
}

export function GiftHistory({ gifts, onSelect, onClose }: GiftHistoryProps) {
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="bg-card border border-green-100 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm font-medium">Recent Gifts</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="h-7 w-7 p-0"
        >
          <X className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* Gift list */}
      <div className="max-h-[300px] overflow-y-auto">
        <div className="divide-y">
          {gifts.map((gift) => (
            <button
              key={gift.id}
              onClick={() => onSelect(gift)}
              className={cn(
                "w-full px-3 py-2 text-left transition-colors",
                "hover:bg-muted/50 focus:bg-muted/50 focus:outline-none"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm text-foreground line-clamp-2 flex-1">
                  {gift.description}
                </p>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {formatTime(gift.timestamp)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
