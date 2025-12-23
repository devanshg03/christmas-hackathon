"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GiftInput } from "./components/gift-input";
import { GiftHistory } from "./components/gift-history";
import { GiftContainer } from "./components/gift-container";
import { DynamicComponent } from "./components/dynamic-component";
import { generateGift } from "./actions";
import { readStreamableValue } from "@ai-sdk/rsc";
import { Gift, History, Code2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

// Allow streaming responses up to 60 seconds
export const maxDuration = 60;

interface GeneratedGift {
  id: string;
  description: string;
  code: string;
  timestamp: Date;
}

export default function Home() {
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [giftHistory, setGiftHistory] = useState<GeneratedGift[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const extractCode = (content: string): string => {
    const codeMatch = content.match(
      /```(?:jsx|tsx|javascript|typescript)?\n?([\s\S]*?)```/
    );
    return codeMatch ? codeMatch[1].trim() : content.trim();
  };

  const handleGenerateGift = async (description: string) => {
    setIsLoading(true);
    setIsStreaming(true);
    setGeneratedCode(null);
    setError(null);

    try {
      const { output } = await generateGift(description);

      let finalCode = "";
      for await (const delta of readStreamableValue(output)) {
        if (delta) {
          finalCode = delta;
          setGeneratedCode(extractCode(delta));
        }
      }

      setIsStreaming(false);

      // Add to history
      const code = extractCode(finalCode);
      if (code) {
        const newGift: GeneratedGift = {
          id: crypto.randomUUID(),
          description,
          code,
          timestamp: new Date(),
        };
        setGiftHistory((prev) => [newGift, ...prev].slice(0, 10));
      }
    } catch (err) {
      console.error("Failed to generate gift:", err);
      setError(
        "Failed to generate your gift. Please check your API key and try again."
      );
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  };

  const handleReset = () => {
    setGeneratedCode(null);
    setIsLoading(false);
    setIsStreaming(false);
    setError(null);
  };

  const handleSelectFromHistory = (gift: GeneratedGift) => {
    setGeneratedCode(gift.code);
    setShowHistory(false);
    setError(null);
  };

  function UIGenerationAnimation() {
    return (
      <div className="min-h-[400px] flex flex-col">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-4 h-4 text-red-600 animate-pulse" />
          <h2 className="text-base font-semibold text-foreground">
            Creating your gift...
          </h2>
        </div>

        <div className="flex-1 relative min-h-[300px]">
          {/* Animated code-like elements */}
          <div className="space-y-3">
            {/* Simulated code lines appearing */}
            <div className="space-y-2">
              <div
                className="flex items-center gap-2 animate-in fade-in slide-in-from-left-4 duration-500"
                style={{ animationDelay: "0ms" }}
              >
                <Code2 className="w-3 h-3 text-muted-foreground/40" />
                <div className="h-1.5 bg-primary/15 rounded w-32 animate-pulse" />
              </div>
              <div
                className="flex items-center gap-2 animate-in fade-in slide-in-from-left-4 duration-500"
                style={{ animationDelay: "200ms" }}
              >
                <div className="w-3" />
                <div className="h-1.5 bg-primary/15 rounded w-40 animate-pulse" />
              </div>
              <div
                className="flex items-center gap-2 animate-in fade-in slide-in-from-left-4 duration-500"
                style={{ animationDelay: "400ms" }}
              >
                <div className="w-3" />
                <div className="h-1.5 bg-primary/15 rounded w-36 animate-pulse" />
              </div>
            </div>

            {/* Simulated component blocks */}
            <div
              className="mt-8 space-y-2 animate-in fade-in duration-700"
              style={{ animationDelay: "600ms" }}
            >
              <div className="h-12 bg-primary/5 rounded animate-pulse" />
              <div
                className="h-8 bg-primary/5 rounded animate-pulse"
                style={{ animationDelay: "100ms" }}
              />
            </div>

            {/* Centered message */}
            <div className="mt-12 flex items-center justify-center">
              <div className="flex items-center gap-2 text-muted-foreground/60">
                <Sparkles
                  className="w-4 h-4 animate-spin"
                  style={{ animationDuration: "3s" }}
                />
                <span className="text-sm font-mono">Generating UI...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg">
        <div className="container mx-auto px-4 max-w-4xl h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-red-600" />
            <h1 className="font-semibold text-sm">Gift Generator</h1>
          </div>

          {giftHistory.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowHistory(!showHistory)}
              className="gap-2"
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">History</span>
            </Button>
          )}
        </div>
      </header>

      <main
        className={cn(
          "container mx-auto px-4 py-6 max-w-4xl",
          !generatedCode &&
            !isStreaming &&
            !error &&
            "min-h-[calc(100vh-4rem)] flex flex-col justify-center"
        )}
      >
        {/* Hero Section */}
        <div className="text-center mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
            Create a Personalized Gift
          </h1>
          <p className="text-muted-foreground text-sm">
            Describe someone special and AI will create a unique gift for them
          </p>
        </div>

        {/* History Panel */}
        {showHistory && giftHistory.length > 0 && (
          <div className="mb-6 animate-in slide-in-from-top-2 duration-300">
            <GiftHistory
              gifts={giftHistory.map((g) => ({
                ...g,
                component: <DynamicComponent code={g.code} />,
              }))}
              onSelect={(gift) => {
                const historyGift = giftHistory.find((g) => g.id === gift.id);
                if (historyGift) handleSelectFromHistory(historyGift);
              }}
              onClose={() => setShowHistory(false)}
            />
          </div>
        )}

        {/* Main Content */}
        {error ? (
          <div className="space-y-4 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
            <GiftContainer title="Oops!">
              <div className="p-4 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-destructive/10 mb-3">
                  <span className="text-xl">😕</span>
                </div>
                <p className="text-base font-semibold text-foreground">
                  Something went wrong
                </p>
                <p className="text-sm text-muted-foreground mt-1.5 max-w-sm mx-auto">
                  {error}
                </p>
              </div>
            </GiftContainer>
            <div className="flex items-center justify-center">
              <Button
                variant="outline"
                onClick={handleReset}
                className="gap-2 border-red-200 hover:bg-red-50"
              >
                <Gift className="w-4 h-4 text-red-600" />
                Try Again
              </Button>
            </div>
          </div>
        ) : generatedCode || isStreaming ? (
          <div className="space-y-4 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
            {isStreaming ? (
              <UIGenerationAnimation />
            ) : (
              <>
                <GiftContainer title="Your Personalized Gift">
                  <DynamicComponent code={generatedCode!} />
                </GiftContainer>
                <div className="flex items-center justify-center">
                  <Button
                    variant="outline"
                    onClick={handleReset}
                    className="gap-2 border-red-200 hover:bg-red-50"
                  >
                    <Gift className="w-4 h-4 text-red-600" />
                    Create Another Gift
                  </Button>
                </div>
              </>
            )}
          </div>
        ) : (
          <div>
            <GiftInput onSubmit={handleGenerateGift} isLoading={isLoading} />
          </div>
        )}
      </main>
    </div>
  );
}
