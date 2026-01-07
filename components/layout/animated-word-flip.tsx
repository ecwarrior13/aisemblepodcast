"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface AnimatedWordFlipProps {
  words: { text: string; color: string }[];
  interval?: number;
}

export function AnimatedWordFlip({
  words,
  interval = 3000,
}: AnimatedWordFlipProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
        setIsFlipping(false);
      }, 400);
    }, interval);

    return () => clearInterval(timer);
  }, [words.length, interval]);

  const currentWord = words[currentIndex];

  return (
    <span className="inline-block relative perspective-1000">
      <span
        className={cn(
          "inline-block px-4 py-1 -rotate-2 transition-all duration-300 shadow-lg",
          "border-2 border-current rounded-md font-bold",
          isFlipping && "animate-flip-out"
        )}
        style={{
          color: currentWord.color,
          backgroundColor: `${currentWord.color}15`,
          borderColor: currentWord.color,
        }}
      >
        {currentWord.text}
      </span>
    </span>
  );
}
