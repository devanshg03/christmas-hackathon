"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { LiveProvider, LivePreview, LiveError } from "react-live";
import { cn } from "@/lib/utils";

interface DynamicComponentProps {
  code: string;
}

// Scope of available hooks and utilities for the generated components
const scope = {
  useState,
  useEffect,
  useCallback,
  useMemo,
};

export function DynamicComponent({ code }: DynamicComponentProps) {
  // Clean up the code - remove markdown code blocks if present
  const cleanCode = code
    .replace(/```(?:jsx|tsx|javascript|typescript)?\n?/g, "")
    .replace(/```/g, "")
    .trim();

  return (
    <div className="dynamic-component-wrapper">
      <LiveProvider code={cleanCode} scope={scope} noInline>
        {/* Preview area */}
        <div className="rounded-lg overflow-hidden">
          <LivePreview className="min-h-[200px]" />
        </div>

        {/* Error display */}
        <LiveError
          className={cn(
            "mt-4 p-4 rounded-lg",
            "bg-destructive/10 border border-destructive/20",
            "text-destructive text-sm font-mono"
          )}
        />
      </LiveProvider>
    </div>
  );
}
