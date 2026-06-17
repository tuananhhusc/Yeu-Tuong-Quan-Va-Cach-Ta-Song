"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type FontSize = "sm" | "md" | "lg";

interface ReadingContextType {
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  focusMode: boolean;
  setFocusMode: (mode: boolean) => void;
}

const ReadingContext = createContext<ReadingContextType | undefined>(undefined);

export function ReadingProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSizeState] = useState<FontSize>("md");
  const [focusMode, setFocusModeState] = useState<boolean>(false);

  useEffect(() => {
    const savedSize = localStorage.getItem("ytcg-font-size") as FontSize;
    if (savedSize && ["sm", "md", "lg"].includes(savedSize)) {
      setFontSizeState(savedSize);
    }
  }, []);

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size);
    localStorage.setItem("ytcg-font-size", size);
  };

  const setFocusMode = (mode: boolean) => {
    setFocusModeState(mode);
  };

  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove("text-sz-sm", "text-sz-md", "text-sz-lg");
    html.classList.add(`text-sz-${fontSize}`);
  }, [fontSize]);
  
  useEffect(() => {
    const html = document.documentElement;
    if (focusMode) {
      html.classList.add("focus-mode-active");
    } else {
      html.classList.remove("focus-mode-active");
    }
  }, [focusMode]);

  return (
    <ReadingContext.Provider
      value={{ fontSize, setFontSize, focusMode, setFocusMode }}
    >
      {children}
    </ReadingContext.Provider>
  );
}

export function useReading() {
  const context = useContext(ReadingContext);
  if (!context) {
    throw new Error("useReading must be used within a ReadingProvider");
  }
  return context;
}
