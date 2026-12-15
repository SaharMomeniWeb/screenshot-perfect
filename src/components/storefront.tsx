import { useEffect, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Flame, Gift, Instagram, Leaf, Menu, Minus, Package, Plus, ShoppingBag, Sparkles, Star, Truck, X } from "lucide-react";
import { products, money, bundleTotal, shippingRemaining, scentMatch, type Product, type BagItem } from "@/lib/shop";

function Window({ open, onClose, title, description, drawer = false, children }: { open: boolean; onClose: () => void; title: string; description?: string; drawer?: boolean; children: ReactNode }) {
  return <Dialog.Root open={open} onOpenChange={(value) => !value && onClose()}><Dialog.Portal><Dialog.Overlay className="window-overlay" /><Dialog.Content className={drawer ? "bag-window" : "studio-window"}><div className="window-heading"><Dialog.Title>{title}</Dialog.Title><Dialog.Close className="icon-button" aria-label="Close"><X size={22} /></Dialog.Close></div><Dialog.Description className={description ? "window-description" : "sr-only"}>{description ?? title}</Dialog.Description>{children}</Dialog.Content></Dialog.Portal></Dialog.Root>;
}

const storefrontCss = `
.product-image-button{display:block;width:100%;padding:0;margin:0;border:0;background:none;cursor:zoom-in;color:inherit;font:inherit}
.product-image-button:focus-visible{outline:2px solid currentColor;outline-offset:3px}
.product-image-button img{display:block;width:100%;height:auto}
.checkout-notice{max-width:32ch;margin:0 auto;line-height:1.6;text-align:center}
.checkout-notice strong{display:block;margin-bottom:.25rem;font-weight:600}
@media (max-width:640px){
  .window-overlay{overflow:hidden}
  .studio-window.studio-window{width:calc(100vw - 24px)!important;max-width:calc(100vw - 24px)!important;max-height:calc(100dvh - 24px)!important;overflow-x:hidden!important;overflow-y:auto!important;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px))!important;-webkit-overflow-scrolling:touch;box-sizing:border-box}
  .bag-window.bag-window{width:100vw!important;max-width:100vw!important;height:100dvh!important;max-height:100dvh!important;overflow-x:hidden!important;overflow-y:auto!important;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px))!important;box-sizing:border-box}
  .window-heading{gap:12px}
  .window-heading h2,.window-heading [role="heading"]{font-size:1.15rem;line-height:1.25;min-width:0}
  .studio-window input,.studio-window textarea,.bag-window input,.bag-window textarea{font-size:16px;max-width:100%;box-sizing:border-box}
  .studio-window .button,.bag-window .button{min-height:48px}
  .quick-layout{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:16px!important}
  .quick-layout>img{width:100%!important;height:auto!important;max-height:260px;object-fit:cover}
  .quick-layout h2{font-size:1.5rem;line-height:1.2}
  .fragrance-notes{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}
  .fragrance-notes p{font-size:.8rem;overflow-wrap:anywhere}
  .product-specs{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:8px!important}
  .quiz-content{padding:0!important}
  .quiz-content h2{font-size:1.45rem;line-height:1.25}
  .quiz-content>img{width:100%!important;max-width:200px;height:auto!important;margin-inline:auto}
  .quiz-options{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:10px!important}
  .quiz-options button{width:100%;min-height:52px}
  .gift-layout{grid-template-columns:minmax(0,1fr)!important;gap:28px!important}
  .bundle-preview{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}
  .bundle-preview-slot{aspect-ratio:1/1;min-width:0;overflow:hidden}
  .bundle-preview-slot img{width:100%;height:100%;object-fit:cover}
  .bundle-builder{min-width:0;padding:20px 16px!important}
  .builder-title{flex-wrap:wrap;gap:8px}
  .builder-steps{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important}
  .builder-steps button{flex-direction:column!important;gap:4px!important;padding:8px 4px!important;font-size:.7rem!important;line-height:1.2;text-align:center;min-width:0}
  .builder-hint{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px}
  .candle-select-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
  .candle-option{min-width:0;flex-direction:column!important;align-items:flex-start!important;gap:8px!important;padding:10px!important;position:relative}
  .candle-option img{width:100%!important;height:auto!important;aspect-ratio:1/1;object-fit:cover}
  .candle-option .select-check{position:absolute;top:8px;right:8px}
  .spray-option{width:100%;min-width:0;gap:12px!important;padding:12px!important;text-align:left}
  .spray-option img{width:80px!important;height:80px!important;flex:none;object-fit:cover}
  .spray-option span{min-width:0;overflow-wrap:anywhere}
  .bundle-price{flex-wrap:wrap;gap:6px}
  .builder-next{width:100%;min-height:48px;white-space:normal}
  .shipping-message{font-size:.85rem}
  .bag-item{display:grid!important;grid-template-columns:76px minmax(0,1fr)!important;gap:12px!important}
  .bag-item>img{width:76px!important;height:96px!important;object-fit:cover}
  .bag-item-copy{min-width:0;overflow-wrap:anywhere}
  .bag-item-bottom{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
  .quantity-controls button{min-width:36px;min-height:36px}
  .bag-footer{padding-bottom:env(safe-area-inset-bottom,0px)}
  .bag-footer textarea{width:100%}
  .checkout-summary p{display:flex;justify-content:space-between;gap:12px;overflow-wrap:anywhere}
}
`;

const quizQuestions = [
  { title: "How would you like to feel?", options: ["Calm & Grounded", "Cozy & Warm", "Fresh & Uplifting"] },
  { title: "Where will your ritual unfold?", options: ["Bedroom", "Living Room", "Bath Ritual"] },
  { title: "Which notes speak to you?", options: ["Woody", "Floral", "Herbal"] },
];
const reviews = [
  { quote: "Almost too beautiful to light. The scent fills our home so gently — a little piece of calm at the end of the day.", name: "Emily R.", place: "London" },
  { quote: "The most thoughtful gift. Beautifully wrapped, beautifully made, and the fig scent is just heavenly.", name: "Charlotte M.", place: "Bristol" },
  { quote: "A sculpture and a candle in one. I love the soft light and the lovely little details in the packaging.", name: "Amelia S.", place: "Edinburgh" },
];

export function Storefront({ category, onCategory }: { category: string; onCategory: (category: string) => void }) {
  const [ready, setReady] = useState(false);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [quick, setQuick] = useState<Product | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [bundleStep, setBundleStep] = useState(1);
  const [spraySelected, setSpraySelected] = useState(false);
  const [note, setNote] = useState("");
  const [giftNote, setGiftNote] = useState(false);
  const [cartNote, setCartNote] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [review, setReview] = useState(0);
  const [info, setInfo] = useState<string | null>(null);
  const [checkout, setCheckout] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = bag.reduce((sum, item) => sum + item.quantity, 0);
  const remaining = shippingRemaining(subtotal);
  const candles = selected.map((id) => products.find((p) => p.id === id)!).filter(Boolean);
  const totals = bundleTotal(candles);
  const match = scentMatch(answers);
  const currentReview = reviews[review]!;
  const safeCategory = ["All Creations", "Sculptural Candles", "Room Sprays", "Brass Care"].includes(category) ? category : "All Creations";
  const filtered = products.filter((p) => safeCategory === "All Creations" || p.category === safeCategory);
  function add(item: Omit<BagItem, "quantity">) {
    setBag((prev) => { const exists = prev.find((p) => p.id === item.id); return exists ? prev.map((p) => p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p) : [...prev, { ...item, quantity: 1 }]; });
    setQuick(null); setQuizOpen(false); setCheckout(false); setBagOpen(true);
  }
  function addProduct(product: Product) { add({ id: product.id, name: product.name, price: product.price, image: product.image }); }
  function changeQuantity(id: string, amount: number) { setBag((prev) => prev.map((p) => p.id === id ? { ...p, quantity: p.quantity + amount } : p).filter((p) => p.quantity > 0)); }
  function startQuiz() { setAnswers([]); setQuizOpen(true); setMenuOpen(false); }
  function shopCategory(value: string) { onCategory(value); setMenuOpen(false); document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" }); }
  function toggleCandle(id: string) { setSelected((prev) => prev.includes(id) ? prev.filter((p) => p !== id) : prev.length < 2 ? [...prev, id] : prev); }
  return <div className="storefront">
    <style>{storefrontCss}</style>
    <div className="announcement"><span>Complimentary UK Tracked Shipping on Orders Over £50</span><span className="announcement-separator">•</span><span className="announcement-extra">Hand-Poured in London <span aria-label="United Kingdom">🇬🇧</span></span></div>
    <header className="navigation"><div className="nav-inner">
      <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Menu size={22} /></button>
      <a href="#" className="wordmark" aria-label="BINKA HOME home">BINKA<span>HOME</span></a>
      <nav className="desktop-nav" aria-label="Main navigation"><button onClick={() => shopCategory("All Creations")}>Shop All</button><button onClick={() => shopCategory("Sculptural Candles")}>Sculptural Candles</button><button onClick={() => shopCategory("Room Sprays")}>Room Sprays</button><a href="#gifting">Build a Gift Box</a><a href="#craft">Our Craft</a></nav>
      <div className="nav-actions"><button className="scent-nav" onClick={startQuiz}><Sparkles size={14} />Find Your Scent</button><button className="cart-button" aria-label={`Open shopping bag, ${count} items`} onClick={() => { setCheckout(false); setBagOpen(true); }}><ShoppingBag size={20} /><span>{count}</span></button></div>
    </div></header>
    <main>
      <section className="hero section-width"><div className="hero-copy"><div className="eyebrow"><span className="small-line" /> HAND-POURED. HEART-FELT.</div><h1>A slower kind<br />of <em>glow.</em></h1><p className="hero-title">Sculptural & Botanical<br />Coconut Wax Candles</p><p className="hero-description">Small-batch pieces for the spaces you love.<br className="desktop-break" /> Hand-poured in London with pure essential oils<br className="desktop-break" /> and a little intention in every detail.</p><div className="hero-actions"><a className="button primary-button" href="#collection">Shop Bestsellers <ArrowRight size={17} /></a><button className="text-button" onClick={startQuiz}>Take the Scent Quiz <ArrowUpRight size={16} /></button></div><div className="hero-bottom"><span className="tiny-stars">★★★★★</span><span>Thoughtfully made. Beautifully loved.</span></div></div>
      <div className="hero-image-wrap"><img className="hero-image" src="/hero.jpg" alt="Ivory sculptural coconut wax candles, linen and botanicals in warm London studio sunlight" width={1472} height={1104} fetchPriority="high" /><div className="hero-image-note"><span className="handwritten">Made slowly, in London.</span><span>FOR LITTLE MOMENTS THAT MATTER</span></div><div className="image-edition">THE STUDIO COLLECTION · NO. 01</div></div>
      </section>
      <div className="values-strip"><div><Leaf size={21} /><span>100% Coconut Wax</span></div><div><Sparkles size={21} /><span>Pure Essential Oils</span></div><div><Flame size={21} /><span>Non-Toxic & Vegan</span></div><div><Package size={21} /><span>Plastic-Free Packaging</span></div></div>
      <section id="collection" className="collection section-width"><div className="section-heading"><div><div className="eyebrow">OBJECTS TO CHERISH. RITUALS TO KEEP.</div><h2>Bestsellers & <em>Studio Collection</em></h2></div><span className="section-aside">A little sculpture. A little sanctuary.</span></div><div className="collection-controls"><div className="category-tabs" role="group" aria-label="Product categories">{["All Creations", "Sculptural Candles", "Room Sprays", "Brass Care"].map((tab) => <button key={tab} aria-pressed={safeCategory === tab} className={safeCategory === tab ? "active" : ""} onClick={() => onCategory(tab)}>{tab}</button>)}</div><span className="product-count">{filtered.length} thoughtfully made pieces</span></div><div className="product-grid">{filtered.map((product) => <article className="product-card" key={product.id}><div className="product-image-wrap"><button type="button" className="product-image-button" onClick={() => setQuick(product)} aria-label={`Quick View ${product.name}`}><img src={product.image} alt={product.name} width={512} height={512} loading="lazy" /></button><span className="product-tag">{product.tag}</span></div><div className="product-meta"><span>{product.category === "Sculptural Candles" ? "SCULPTURAL COCONUT WAX" : product.category === "Room Sprays" ? "BOTANICAL MIST" : "THE ART OF CANDLE CARE"}</span><span>{money(product.price)}</span></div><h3><button onClick={() => setQuick(product)}>{product.name}</button></h3><p className="product-notes">{product.notes.join(" · ")}</p><button className="add-button" aria-label={`Add ${product.name} to bag`} onClick={() => addProduct(product)}>Add to Bag <Plus size={15} /></button></article>)}</div><div className="collection-footnote"><span className="small-line" /> Each piece is poured by hand. No two are quite the same. <span className="small-line" /></div></section>
      <section className="gift-section" id="gifting"><div className="section-width gift-layout"><div className="gift-intro"><div className="eyebrow">GIVE A LITTLE SLOW LIVING</div><h2>Thoughtfully chosen.<br /><em>Beautifully together.</em></h2><p>Two sculptural candles. One botanical mist.<br />A handwritten note, just from you.<br />A little box of everyday lovely.</p><div className="gift-saving"><Gift size={20} /><span>Your personal gift box, <strong>15% less.</strong></span></div><div className="bundle-preview">{[0, 1, 2].map((i) => { const product = i < 2 ? candles[i] : spraySelected ? products[3] : undefined; return <div key={i} className="bundle-preview-slot">{product ? <img src={product.image} alt={product.name} width={160} height={160} loading="lazy" /> : <><Plus size={20} /><span>{i < 2 ? `Candle ${i + 1}` : "Botanical mist"}</span></>}</div>; })}</div></div><div className="bundle-builder"><div className="builder-title"><h3>Curate Your Gift Box</h3><span>SAVE 15%</span></div><div className="builder-steps">{["The candles", "The botanicals", "Your note"].map((title, i) => <button key={title} className={bundleStep === i + 1 ? "active" : ""} disabled={i === 1 && selected.length !== 2 || i === 2 && (!spraySelected || selected.length !== 2)} onClick={() => setBundleStep(i + 1)}><span>{i + 1}</span>{title}</button>)}</div>{bundleStep === 1 && <><p className="builder-hint">Choose two sculptural candles <span>{selected.length}/2 selected</span></p><div className="candle-select-grid">{products.filter((p) => p.category === "Sculptural Candles").map((p) => <button key={p.id} className={`candle-option ${selected.includes(p.id) ? "selected" : ""}`} aria-pressed={selected.includes(p.id)} onClick={() => toggleCandle(p.id)}><img src={p.image} alt="" width={90} height={90} loading="lazy" /><span>{p.name.replace(" Sculptural Candle", "").replace(" Architectural Column Candle", " Column").replace(" Candle", "")}<small>{money(p.price)}</small></span><span className="select-check">{selected.includes(p.id) && <Check size={12} />}</span></button>)}</div><button className="button primary-button builder-next" disabled={selected.length !== 2} onClick={() => setBundleStep(2)}>Choose Your Botanical Mist <ArrowRight size={16} /></button></>}{bundleStep === 2 && <><p className="builder-hint">A botanical moment of calm.</p><button className={`spray-option ${spraySelected ? "selected" : ""}`} aria-pressed={spraySelected} onClick={() => setSpraySelected(!spraySelected)}><img src={products[3]!.image} alt="Botanical Calm Room Spray" width={110} height={110} loading="lazy" /><span>Botanical Calm Linen & Room Spray<small>Lavender · Chamomile · Vetiver<br />100 ml · {money(26)}</small></span><span className="select-check">{spraySelected && <Check size={12} />}</span></button><button className="button primary-button builder-next" disabled={!spraySelected} onClick={() => setBundleStep(3)}>Add Your Personal Note <ArrowRight size={16} /></button></>}{bundleStep === 3 && <><label className="builder-hint" htmlFor="bundle-note">A few words, a lovely gesture. <span>Complimentary</span></label><textarea id="bundle-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={250} placeholder="To someone special…" /><p className="note-counter">{note.length}/250 · Handwritten on a linen card</p><div className="bundle-price"><span>Your curated gift box</span><div><del>{money(totals.original)}</del><strong>{money(totals.discounted)}</strong></div></div><button className="button primary-button builder-next" onClick={() => add({ id: `bundle-${selected.slice().sort().join("-")}-${note}`, name: "Your Curated Gift Box", price: totals.discounted, image: candles[0]!.image, detail: `${candles.map((p) => p.name).join(" + ")} + Botanical Calm Spray${note ? ` · Note: ${note}` : ""}` })}>Add Custom Gift Box to Bag <ShoppingBag size={16} /></button><p className="saving-note">A little thank you: you save {money(totals.saving)}</p></>}</div></div></section>
      <section className="scent-section section-width"><div className="scent-icon"><Sparkles size={34} strokeWidth={1} /></div><div><div className="eyebrow">LET YOUR SENSES LEAD</div><h2>Find your <em>signature scent.</em></h2><p>Three little questions. A fragrance that feels like you.</p></div><button className="button outline-button" onClick={startQuiz}>Discover Your Match <ArrowRight size={17} /></button></section>
      <section id="craft" className="craft-section section-width"><div className="craft-image"><img src="/studio.jpg" alt="Hand-pouring coconut wax in the BINKA HOME London studio" width={1472} height={1104} loading="lazy" /><span>A LITTLE LOOK BEHIND THE GLOW</span></div><div className="craft-copy"><div className="eyebrow">FROM OUR HANDS, TO YOUR HOME</div><h2>Made with nature.<br /><em>Poured with purpose.</em></h2><p>We believe the things we bring into our homes should feel as good as they look. So we keep it simple: pure coconut wax, botanical essential oils, and small batches made by hand in our London studio.</p><p>No shortcuts. No unnecessary extras. Just thoughtful pieces, wrapped without plastic, ready for your everyday rituals.</p><button className="text-button" onClick={() => setInfo("Our studio")}>Step Inside the Studio <ArrowUpRight size={16} /></button><span className="craft-signature">With love, Binka</span></div></section>
      <section className="reviews-section"><div className="eyebrow">LITTLE WORDS. BIG WARMTH.</div><h2>Loved in London <em>& beyond.</em></h2><div className="review-stars" aria-label="5 stars"><Star /><Star /><Star /><Star /><Star /></div><blockquote>“{currentReview.quote}”</blockquote><p className="review-name">{currentReview.name} <span>— {currentReview.place}</span></p><div className="review-controls"><button className="icon-button" aria-label="Previous review"