"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface GiftInputProps {
  onSubmit: (description: string) => void;
  isLoading?: boolean;
}

const examplePrompts = [
  { emoji: "⛳", text: "Dad loves golf, hates taxes" },
  { emoji: "🐱", text: "Sister obsessed with cats and astrology" },
  { emoji: "☕", text: "Coffee addict who's always late" },
  { emoji: "🌱", text: "Mom loves gardening and yoga" },
  { emoji: "📊", text: "Spreadsheet wizard who loves dad jokes" },
];

const MAX_CHARS = 500;

export function GiftInput({ onSubmit, isLoading = false }: GiftInputProps) {
  const [description, setDescription] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim() && !isLoading) {
      onSubmit(description.trim());
    }
  };

  const handleExampleClick = (text: string) => {
    setDescription(text);
  };

  const charCount = description.length;
  const isOverLimit = charCount > MAX_CHARS;

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="description">Describe the gift recipient</Label>
          <span
            className={cn(
              "text-xs tabular-nums transition-colors",
              isOverLimit
                ? "text-destructive"
                : charCount > MAX_CHARS * 0.8
                ? "text-amber-500"
                : "text-muted-foreground"
            )}
          >
            {charCount}/{MAX_CHARS}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div
            className={cn(
              "relative rounded-lg transition-all duration-200",
              isFocused && "ring-2 ring-primary/20"
            )}
          >
            <Textarea
              id="description"
              placeholder="Tell us about them... their hobbies, pet peeves, inside jokes, favorite things, what makes them unique..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className={cn(
                "min-h-[140px] resize-none text-base leading-relaxed",
                "placeholder:text-muted-foreground/60",
                "focus-visible:ring-0 focus-visible:ring-offset-0",
                isOverLimit && "border-destructive"
              )}
              disabled={isLoading}
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full h-12 text-base font-medium gap-2 bg-red-600 hover:bg-red-700 text-white"
            disabled={!description.trim() || isLoading || isOverLimit}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating your gift...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Gift
              </>
            )}
          </Button>
        </form>
      </div>

      <div className="space-y-1.5 pt-1">
        <p className="text-xs text-muted-foreground">Try an example</p>
        <div className="flex flex-wrap gap-1.5">
          {examplePrompts.map((prompt, index) => (
            <Badge
              key={index}
              variant="outline"
              asChild
              className="cursor-pointer hover:bg-muted"
            >
              <button
                onClick={() => handleExampleClick(prompt.text)}
                disabled={isLoading}
                className="inline-flex items-center gap-1"
              >
                <span>{prompt.emoji}</span>
                <span>{prompt.text}</span>
              </button>
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
