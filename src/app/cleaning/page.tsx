"use client";

import { useState, useCallback, useMemo } from "react";
import { type CleaningEffort, cleaningSpots } from "@/data/cleaning";
import { spinCleaningRoulette, type CleaningRouletteResult } from "@/lib/roulette";
import RouletteSpinner from "@/components/RouletteSpinner";

const efforts: { value: CleaningEffort; label: string; emoji: string; sub: string }[] = [
  { value: "5分だけ", label: "5分だけ", emoji: "☕", sub: "ちょこっとだけ" },
  { value: "15分がんばる", label: "15分", emoji: "💪", sub: "ちょっとがんばる" },
  { value: "今日は本気で", label: "本気で", emoji: "🔥", sub: "やるときはやる！" },
];

export default function CleaningPage() {
  const [selectedEffort, setSelectedEffort] = useState<CleaningEffort | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<CleaningRouletteResult | null>(null);

  const spinnerItems = useMemo(
    () => cleaningSpots.map((s) => s.name),
    []
  );

  const handleSpin = useCallback(() => {
    if (!selectedEffort || spinning) return;
    setResult(null);
    setSpinning(true);
  }, [selectedEffort, spinning]);

  const handleSpinComplete = useCallback(() => {
    if (!selectedEffort) return;
    const result = spinCleaningRoulette(selectedEffort);
    setSpinning(false);
    setResult(result);
  }, [selectedEffort]);

  return (
    <div className="flex flex-col items-center px-4 pt-6 pb-24">
      <h1 className="text-2xl font-bold text-[#2d2d2d] mb-1">お掃除ルーレット</h1>
      <p className="text-sm text-[#888] mb-6">今日のやる気レベルは？</p>

      {/* やる気レベル選択 */}
      <div className="flex gap-3 w-full max-w-xs mb-8">
        {efforts.map((effort) => (
          <button
            key={effort.value}
            onClick={() => {
              setSelectedEffort(effort.value);
              setResult(null);
            }}
            className={`flex-1 flex flex-col items-center justify-center p-4 border-2 transition-all active:scale-95 ${
              selectedEffort === effort.value
                ? "border-[#2e7d56] bg-[#f0f5f1] shadow-md shadow-[#2e7d56]/10"
                : "border-[#ccc] bg-white hover:border-[#aaa]"
            }`}
          >
            <span className="text-2xl mb-1">{effort.emoji}</span>
            <span
              className={`text-sm font-bold ${
                selectedEffort === effort.value ? "text-[#2e7d56]" : "text-[#777]"
              }`}
            >
              {effort.label}
            </span>
            <span className="text-[10px] text-[#999] mt-0.5">{effort.sub}</span>
          </button>
        ))}
      </div>

      {/* スピンボタン */}
      <button
        onClick={handleSpin}
        disabled={!selectedEffort || spinning}
        className={`w-full max-w-xs py-4 text-lg font-bold transition-all active:scale-95 ${
          selectedEffort && !spinning
            ? "bg-[#2e7d56] text-white shadow-lg shadow-[#2e7d56]/20 hover:bg-[#256a49]"
            : "bg-[#ccc] text-[#999] cursor-not-allowed"
        }`}
      >
        {spinning ? "探してるよ…" : "ルーレットを回す"}
      </button>

      {/* ルーレットアニメーション */}
      <RouletteSpinner
        items={spinnerItems}
        spinning={spinning}
        onComplete={handleSpinComplete}
      />

      {/* 結果表示 */}
      {result && result.type === "cleaning" && (
        <div className="w-full max-w-xs mt-4 animate-fade-in">
          <div className="bg-white shadow-lg border border-[#ccc] overflow-hidden">
            <div className="bg-[#f0f5f1] px-5 py-3 border-b border-[#d0dbd2]">
              <p className="text-sm font-bold text-[#2e7d56]">✨ 今日のお掃除スポット</p>
            </div>
            <div className="p-6 text-center">
              <span className="text-5xl block mb-3">{result.spot.icon}</span>
              <p className="text-xl font-bold text-[#2d2d2d] mb-2">{result.spot.name}</p>
              <p className="text-sm text-[#888]">{result.spot.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* おサボりメッセージ */}
      {result && result.type === "sabori" && (
        <div className="w-full max-w-xs mt-4 animate-fade-in">
          <div className="bg-[#f0f5f1] shadow-lg border border-[#b0c9b5] p-6 text-center">
            <p className="text-4xl mb-3">☕</p>
            <p className="text-lg font-bold text-[#2e7d56] mb-2">{result.title}</p>
            <p className="text-sm text-[#777]">{result.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
