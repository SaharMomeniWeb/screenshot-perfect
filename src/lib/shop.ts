import bubble from "@/assets/bubble.asset.json";
import column from "@/assets/column.asset.json";
import tapers from "@/assets/tapers.asset.json";
import spray from "@/assets/spray.asset.json";
import totem from "@/assets/totem.asset.json";
import brass from "@/assets/brass.asset.json";

export type Product = { id: string; name: string; price: number; category: string; image: string; notes: string[]; burn: string; dimensions: string; tag: string };
export const products: Product[] = [
  { id: "bubble", name: "Bubble Pillar Sculptural Candle", price: 28, category: "Sculptural Candles", image: bubble.url, notes: ["Fig Leaf", "White Tea", "Cedarwood"], burn: "45 hours", dimensions: "18 × 6 cm", tag: "Bestseller" },
  { id: "column", name: "Fluted Architectural Column Candle", price: 32, category: "Sculptural Candles", image: column.url, notes: ["Bergamot", "Amber", "Sandalwood"], burn: "55 hours", dimensions: "23 × 7 cm", tag: "Bestseller" },
  { id: "tapers", name: "Sunburst Base Taper Duo", price: 24, category: "Sculptural Candles", image: tapers.url, notes: ["Unscented", "Pure Coconut Wax", "Honeyed Oat"], burn: "8 hours per taper", dimensions: "25 × 3 cm each", tag: "Small Batch" },
  { id: "spray", name: "Botanical Calm Linen & Room Spray", price: 26, category: "Room Sprays", image: spray.url, notes: ["English Lavender", "Chamomile", "Vetiver"], burn: "100 ml botanical mist", dimensions: "100 ml · glass bottle", tag: "Studio Favourite" },
  { id: "totem", name: "Minimalist Ribbed Totem Candle", price: 30, category: "Sculptural Candles", image: totem.url, notes: ["Cardamom", "Smoked Vanilla", "Tonka"], burn: "50 hours", dimensions: "20 × 6 cm", tag: "Small Batch" },
  { id: "brass", name: "Brushed Brass Bell Snuffer & Wick Trimmer Set", price: 22, category: "Brass Care", image: brass.url, notes: ["Brushed Brass", "Thoughtful Rituals", "Made to Last"], burn: "Studio care essential", dimensions: "Trimmer 18 cm · snuffer 20 cm", tag: "The Finishing Touch" },
];
export type BagItem = { id: string; name: string; price: number; image: string; quantity: number; detail?: string };
export const money = (amount: number) => `£${amount.toFixed(2)}`;
export const bundleTotal = (candles: Product[]) => {
  const original = candles.reduce((sum, candle) => sum + candle.price, 26);
  return { original, discounted: Math.round(original * 85) / 100, saving: Math.round(original * 15) / 100 };
};
export const shippingRemaining = (subtotal: number) => Math.max(0, 50 - subtotal);
export function scentMatch(answers: string[]): Product {
  const [mood, space, family] = answers;
  if (mood === "Cozy & Warm" || (space === "Living Room" && family === "Woody")) return products[4]!;
  if (mood === "Fresh & Uplifting" || family === "Herbal" || space === "Bath Ritual") return products[0]!;
  if (family === "Woody") return products[1]!;
  return products[0]!;
}
