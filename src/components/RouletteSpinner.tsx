"use client";

import { useEffect, useRef, useState } from "react";

interface RouletteSpinnerProps {
  items: string[];
  spinning: boolean;
  onComplete: () => void;
}

export default function RouletteSpinner({ items, spinning, onComplete }: RouletteSpinnerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!spinning || items.length === 0) return;

    let cancelled = false;
    let step = 0;
    const totalSteps = 18;

    function tick() {
      if (cancelled) return;
      step++;
      setCurrentIndex((prev) => (prev + 1) % items.length);

      if (step >= totalSteps) {
        onCompleteRef.current();
        return;
      }

      const progress = step / totalSteps;
      const delay = 40 + Math.pow(progress, 2) * 250;
      setTimeout(tick, delay);
    }

    setTimeout(tick, 60);

    return () => {
      cancelled = true;
    };
  }, [spinning, items.length]);

  if (!spinning) return null;

  return (
    <div className="flex flex-col items-center gap-4 py-8">
      <div className="relative w-full max-w-xs overflow-hidden bg-[#d5d3cf] border border-[#bbb8b3]">
        <div className="py-6 text-center">
          <p className="text-[#999] text-sm mb-2">
            {items[(currentIndex - 1 + items.length) % items.length]}
          </p>
          <p className="text-xl font-bold text-[#2d2d2d] py-2 px-4 bg-white/70 mx-4">
            {items[currentIndex]}
          </p>
          <p className="text-[#999] text-sm mt-2">
            {items[(currentIndex + 1) % items.length]}
          </p>
        </div>
      </div>
      <div className="flex gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#c75d2a] animate-bounce [animation-delay:0ms]" />
        <span className="w-2 h-2 rounded-full bg-[#c75d2a] animate-bounce [animation-delay:150ms]" />
        <span className="w-2 h-2 rounded-full bg-[#c75d2a] animate-bounce [animation-delay:300ms]" />
      </div>
    </div>
  );
}
