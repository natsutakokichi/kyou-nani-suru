export type CleaningEffort = "5分だけ" | "15分がんばる" | "今日は本気で";

export interface CleaningSpot {
  id: number;
  name: string;
  effort: CleaningEffort[];
  description: string;
  icon: string;
}

export const cleaningSpots: CleaningSpot[] = [
  // 5分だけ
  { id: 1, name: "洗面台まわり", effort: ["5分だけ"], description: "鏡を拭いて、水栓まわりをサッと拭くだけでピカピカに", icon: "🪥" },
  { id: 2, name: "トイレの便座まわり", effort: ["5分だけ"], description: "シートでサッと拭くだけでスッキリ", icon: "🚽" },
  { id: 3, name: "玄関のたたき", effort: ["5分だけ"], description: "ほうきでサッと掃くだけで気持ちいい", icon: "🚪" },
  { id: 4, name: "テーブルの上", effort: ["5分だけ"], description: "物をどけて拭くだけで部屋の印象が変わる", icon: "🍽️" },
  { id: 5, name: "電子レンジの中", effort: ["5分だけ"], description: "濡れ布巾でチンして拭くだけ", icon: "📦" },
  { id: 6, name: "リモコン・スイッチまわり", effort: ["5分だけ"], description: "意外と汚れてるスイッチ類をサッと除菌", icon: "🔲" },
  { id: 7, name: "ゴミ箱まわり", effort: ["5分だけ"], description: "ゴミ箱の外側を拭いて、周りのゴミを片付ける", icon: "🗑️" },
  { id: 8, name: "ドアノブ・取っ手", effort: ["5分だけ"], description: "家中のドアノブをアルコールで除菌", icon: "🔑" },
  { id: 9, name: "枕カバーの交換", effort: ["5分だけ"], description: "新しいカバーに替えるだけで睡眠の質UP", icon: "🛏️" },
  { id: 10, name: "排水口のゴミ取り", effort: ["5分だけ"], description: "キッチンやお風呂の排水口のゴミをポイ", icon: "🕳️" },

  // 15分がんばる
  { id: 11, name: "コンロ周り", effort: ["15分がんばる"], description: "五徳を外して、油汚れを拭き取る", icon: "🔥" },
  { id: 12, name: "お風呂の床と壁", effort: ["15分がんばる"], description: "スポンジでゴシゴシ。カビ予防にも", icon: "🛁" },
  { id: 13, name: "トイレ全体", effort: ["15分がんばる"], description: "便器の中も外も床もピカピカに", icon: "🚽" },
  { id: 14, name: "シンクまわり", effort: ["15分がんばる"], description: "水垢とぬめりをしっかり落とす", icon: "🚰" },
  { id: 15, name: "掃除機がけ（リビング）", effort: ["15分がんばる"], description: "ソファの下や隅っこも忘れずに", icon: "🧹" },
  { id: 16, name: "冷蔵庫の中", effort: ["今日は本気で"], description: "期限切れチェック＆棚を拭く", icon: "🧊" },
  { id: 17, name: "洗濯機まわり", effort: ["15分がんばる"], description: "洗濯機の上や周りのホコリを拭き取る", icon: "👕" },
  { id: 18, name: "下駄箱の中", effort: ["今日は本気で"], description: "靴を出して棚を拭く。不要な靴の整理も", icon: "👟" },
  { id: 19, name: "窓を1枚", effort: ["15分がんばる"], description: "新聞紙や雑巾で窓ガラスをピカピカに", icon: "🪟" },
  { id: 20, name: "寝室のホコリ取り", effort: ["15分がんばる"], description: "棚の上、照明のホコリをハタキで", icon: "✨" },

  // 今日は本気で
  { id: 21, name: "キッチン大掃除", effort: ["今日は本気で"], description: "換気扇・コンロ・シンク、全部やる！", icon: "🍳" },
  { id: 22, name: "お風呂大掃除", effort: ["今日は本気で"], description: "天井・壁・床・鏡、カビ取りまで", icon: "🛁" },
  { id: 23, name: "リビング全体", effort: ["今日は本気で"], description: "掃除機＋拭き掃除＋整理整頓", icon: "🏠" },
  { id: 24, name: "クローゼットの整理", effort: ["今日は本気で"], description: "季節外の服を分けて、不要なものを処分", icon: "👗" },
  { id: 25, name: "ベランダ・バルコニー", effort: ["15分がんばる"], description: "床を掃いて拭いて、手すりもピカピカに", icon: "🌿" },
  { id: 26, name: "子ども部屋の整理", effort: ["今日は本気で"], description: "おもちゃの整理と床の拭き掃除", icon: "🧸" },
  { id: 27, name: "書類・郵便物の整理", effort: ["今日は本気で"], description: "たまった書類を分類して処分", icon: "📄" },
  { id: 28, name: "寝室大掃除", effort: ["今日は本気で"], description: "布団干し＋掃除機＋拭き掃除", icon: "🛏️" },
  { id: 29, name: "洗面所・脱衣所", effort: ["今日は本気で"], description: "棚の整理から床の拭き掃除まで", icon: "🧴" },
  { id: 30, name: "玄関まわり全体", effort: ["15分がんばる"], description: "たたき＋下駄箱＋ドア拭き", icon: "🚪" },
];
