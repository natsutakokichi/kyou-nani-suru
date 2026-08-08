import { recipes, type Genre, type Recipe } from "@/data/recipes";
import { cleaningSpots, type CleaningEffort, type CleaningSpot } from "@/data/cleaning";
import { menuSaboriMessages, cleaningSaboriMessages } from "@/data/saboriMessages";

const MENU_HISTORY_KEY = "mama-roulette-menu-history";
const MENU_COUNT_KEY = "mama-roulette-menu-count";
const CLEANING_HISTORY_KEY = "mama-roulette-cleaning-history";
const CLEANING_COUNT_KEY = "mama-roulette-cleaning-count";

function getFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function setToStorage(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export interface MenuResult {
  type: "menu";
  main: Recipe;
  side?: Recipe;
  soup: Recipe;
  isRiceDish: boolean;
}

export interface SaboriResult {
  type: "sabori";
  title: string;
  message: string;
}

export type RouletteResult = MenuResult | SaboriResult;

export function spinMenuRoulette(genre: Genre): RouletteResult {
  // おサボり判定（20回に1回）
  const count = getFromStorage<number>(MENU_COUNT_KEY, 0);
  const newCount = count + 1;
  setToStorage(MENU_COUNT_KEY, newCount);

  if (newCount % 20 === 0) {
    return { type: "sabori", ...pickRandom(menuSaboriMessages) };
  }

  // 直近3回の履歴を取得
  const history = getFromStorage<number[]>(MENU_HISTORY_KEY, []);

  // がっつり・こどもといっしょ の場合はご飯もの/丼系の主菜＋汁物
  const isRiceDishGenre = genre === "がっつり" || genre === "こどもといっしょ";

  // ジャンルに合う主菜をフィルタ
  const mainDishes = recipes.filter(
    (r) => r.category === "主菜" && r.genres.includes(genre) && !history.includes(r.id)
  );

  // ご飯もの系ジャンルの場合、ご飯ものを優先的に選ぶ（あれば）
  let selectedMain: Recipe;
  if (isRiceDishGenre) {
    const riceDishes = mainDishes.filter((r) => r.isRiceDish);
    // ご飯ものが50%の確率で選ばれる（あれば）
    if (riceDishes.length > 0 && Math.random() < 0.5) {
      selectedMain = pickRandom(riceDishes);
    } else {
      selectedMain = pickRandom(mainDishes.length > 0 ? mainDishes : recipes.filter((r) => r.category === "主菜"));
    }
  } else {
    selectedMain = pickRandom(mainDishes.length > 0 ? mainDishes : recipes.filter((r) => r.category === "主菜"));
  }

  // 汁物をフィルタ
  const soups = recipes.filter(
    (r) => r.category === "汁物" && r.genres.includes(genre) && !history.includes(r.id)
  );
  const selectedSoup = pickRandom(soups.length > 0 ? soups : recipes.filter((r) => r.category === "汁物"));

  // がっつり・こどもといっしょ以外は副菜も選ぶ
  let selectedSide: Recipe | undefined;
  if (!isRiceDishGenre || !selectedMain.isRiceDish) {
    const sides = recipes.filter(
      (r) => r.category === "副菜" && r.genres.includes(genre) && !history.includes(r.id)
    );
    selectedSide = pickRandom(sides.length > 0 ? sides : recipes.filter((r) => r.category === "副菜"));
  }

  // 履歴を更新（直近3回分）
  const newIds = [selectedMain.id, selectedSoup.id];
  if (selectedSide) newIds.push(selectedSide.id);
  const newHistory = [...newIds, ...history].slice(0, 9); // 3回分 × 最大3品 = 9件
  setToStorage(MENU_HISTORY_KEY, newHistory);

  return {
    type: "menu",
    main: selectedMain,
    side: selectedSide,
    soup: selectedSoup,
    isRiceDish: !!selectedMain.isRiceDish,
  };
}

export interface CleaningResult {
  type: "cleaning";
  spot: CleaningSpot;
}

export type CleaningRouletteResult = CleaningResult | SaboriResult;

export function spinCleaningRoulette(effort: CleaningEffort): CleaningRouletteResult {
  // おサボり判定（15回に1回）
  const count = getFromStorage<number>(CLEANING_COUNT_KEY, 0);
  const newCount = count + 1;
  setToStorage(CLEANING_COUNT_KEY, newCount);

  if (newCount % 15 === 0) {
    return { type: "sabori", ...pickRandom(cleaningSaboriMessages) };
  }

  // 直近3回の履歴を取得
  const history = getFromStorage<number[]>(CLEANING_HISTORY_KEY, []);

  // 選択された時間感に合う掃除場所をフィルタ
  const spots = cleaningSpots.filter(
    (s) => s.effort.includes(effort) && !history.includes(s.id)
  );

  const selectedSpot = pickRandom(
    spots.length > 0 ? spots : cleaningSpots.filter((s) => s.effort.includes(effort))
  );

  // 履歴を更新
  const newHistory = [selectedSpot.id, ...history].slice(0, 3);
  setToStorage(CLEANING_HISTORY_KEY, newHistory);

  return {
    type: "cleaning",
    spot: selectedSpot,
  };
}
