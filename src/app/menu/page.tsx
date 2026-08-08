"use client";

import { useState, useCallback, useMemo } from "react";
import { type Genre } from "@/data/recipes";
import { recipes } from "@/data/recipes";
import { spinMenuRoulette, type RouletteResult } from "@/lib/roulette";
import RouletteSpinner from "@/components/RouletteSpinner";

const genres: { value: Genre; label: string; emoji: string }[] = [
  { value: "がっつり", label: "がっつり", emoji: "🍖" },
  { value: "さっぱり", label: "さっぱり", emoji: "🥗" },
  { value: "ささっと", label: "ささっと", emoji: "⚡" },
  { value: "じっくり", label: "じっくり", emoji: "🍲" },
  { value: "こどもといっしょ", label: "こどもと\nいっしょ", emoji: "👶" },
  { value: "大人だけ", label: "大人だけ", emoji: "🍷" },
];

function googleSearchUrl(recipeName: string): string {
  return `https://www.google.com/search?q=${encodeURIComponent(recipeName + " レシピ")}`;
}

export default function MenuPage() {
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<RouletteResult | null>(null);

  const spinnerItems = useMemo(
    () => recipes.filter((r) => r.category === "主菜").map((r) => r.name),
    []
  );

  const handleSpin = useCallback(() => {
    if (!selectedGenre || spinning) return;
    setResult(null);
    setSpinning(true);
  }, [selectedGenre, spinning]);

  const handleSpinComplete = useCallback(() => {
    if (!selectedGenre) return;
    const result = spinMenuRoulette(selectedGenre);
    setSpinning(false);
    setResult(result);
  }, [selectedGenre]);

  return (
    <div className="flex flex-col items-center px-4 pt-6 pb-24">
      <h1 className="text-2xl font-bold text-[#2d2d2d] mb-1">献立ルーレット</h1>
      <p className="text-sm text-[#888] mb-6">今日の気分を選んでね</p>

      {/* ジャンル選択 */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-xs mb-8">
        {genres.map((genre) => (
          <button
            key={genre.value}
            onClick={() => {
              setSelectedGenre(genre.value);
              setResult(null);
            }}
            className={`flex flex-col items-center justify-center p-3 border-2 transition-all active:scale-95 ${
              selectedGenre === genre.value
                ? "border-[#c75d2a] bg-[#fdf6f2] shadow-md shadow-[#c75d2a]/10"
                : "border-[#ccc] bg-white hover:border-[#aaa]"
            }`}
          >
            <span className="text-2xl mb-1">{genre.emoji}</span>
            <span
              className={`text-xs leading-tight text-center whitespace-pre-line ${
                selectedGenre === genre.value
                  ? "text-[#c75d2a] font-bold"
                  : "text-[#777]"
              }`}
            >
              {genre.label}
            </span>
          </button>
        ))}
      </div>

      {/* スピンボタン */}
      <button
        onClick={handleSpin}
        disabled={!selectedGenre || spinning}
        className={`w-full max-w-xs py-4 text-lg font-bold transition-all active:scale-95 ${
          selectedGenre && !spinning
            ? "bg-[#c75d2a] text-white shadow-lg shadow-[#c75d2a]/20 hover:bg-[#a94d22]"
            : "bg-[#ccc] text-[#999] cursor-not-allowed"
        }`}
      >
        {spinning ? "選んでるよ…" : "ルーレットを回す"}
      </button>

      {/* ルーレットアニメーション */}
      <RouletteSpinner
        items={spinnerItems}
        spinning={spinning}
        onComplete={handleSpinComplete}
      />

      {/* 結果表示 */}
      {result && result.type === "menu" && (
        <div className="w-full max-w-xs mt-4 animate-fade-in">
          <div className="bg-white shadow-lg border border-[#ccc] overflow-hidden">
            <div className="bg-[#f5f4f2] px-5 py-3 border-b border-[#ddd]">
              <p className="text-sm font-bold text-[#c75d2a]">🍽️ 今日の献立</p>
            </div>
            <div className="p-5 space-y-4">
              {/* 主菜 */}
              <div>
                <span className="text-xs text-[#c75d2a] font-bold">
                  {result.isRiceDish ? "🍚 ご飯もの" : "🥘 主菜"}
                </span>
                <a
                  href={googleSearchUrl(result.main.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-lg font-bold text-[#2d2d2d] mt-0.5 underline decoration-[#ccc] underline-offset-2 hover:text-[#c75d2a] transition-colors"
                >
                  {result.main.name}
                </a>
                <p className="text-xs text-[#888] mt-0.5">{result.main.description}</p>
              </div>

              {/* 副菜 */}
              {result.side && (
                <div>
                  <span className="text-xs text-[#2e7d56] font-bold">🥬 副菜</span>
                  <a
                    href={googleSearchUrl(result.side.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-lg font-bold text-[#2d2d2d] mt-0.5 underline decoration-[#ccc] underline-offset-2 hover:text-[#c75d2a] transition-colors"
                  >
                    {result.side.name}
                  </a>
                  <p className="text-xs text-[#888] mt-0.5">{result.side.description}</p>
                </div>
              )}

              {/* 汁物 */}
              <div>
                <span className="text-xs text-[#3b6e8f] font-bold">🍵 汁物</span>
                <a
                  href={googleSearchUrl(result.soup.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-lg font-bold text-[#2d2d2d] mt-0.5 underline decoration-[#ccc] underline-offset-2 hover:text-[#c75d2a] transition-colors"
                >
                  {result.soup.name}
                </a>
                <p className="text-xs text-[#888] mt-0.5">{result.soup.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* おサボりメッセージ */}
      {result && result.type === "sabori" && (
        <div className="w-full max-w-xs mt-4 animate-fade-in">
          <div className="bg-[#fdf6f2] shadow-lg border border-[#e0b89a] p-6 text-center">
            <p className="text-4xl mb-3">🎉</p>
            <p className="text-lg font-bold text-[#c75d2a] mb-2">{result.title}</p>
            <p className="text-sm text-[#777]">{result.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
