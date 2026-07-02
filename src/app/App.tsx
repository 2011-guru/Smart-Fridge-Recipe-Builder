import { useState, useRef, useEffect } from "react";
import { X, ChefHat, Loader2, Clock, Eye, EyeOff, ArrowRight, LogOut, Users, Flame, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// ─── Constants ────────────────────────────────────────────────────────────────
const SERIF = "'DM Serif Display', serif";
const MONO  = "'DM Mono', monospace";
const SANS  = "'DM Sans', sans-serif";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Recipe {
  id: string;
  title: string;
  subtitle: string;
  origin: string;
  time: string;
  cost: string;
  servings: number;
  difficulty: "Easy" | "Medium";
  ingredients: string[];
  steps: string[];
  tags: string[];
  usesFrom: string[];
}

// ─── Recipe data ──────────────────────────────────────────────────────────────
const RECIPES: Recipe[] = [
  {
    id: "r1", title: "Egg Stew & Fried Plantain", subtitle: "A Lagos morning staple", origin: "Lagos, NG",
    time: "20 min", cost: "₦1,500", servings: 2, difficulty: "Easy",
    ingredients: ["4 eggs", "2 ripe plantains", "1 tomato, blended", "½ onion, diced", "1 scotch bonnet", "2 tbsp vegetable oil", "Salt & seasoning cube"],
    steps: ["Slice plantains, fry in hot oil until golden. Set aside.", "Sauté onion in same pan until soft, 3 min.", "Add blended tomato and scotch bonnet, fry until oil rises — 7 min.", "Crack eggs into stew, stir gently, cook to preference.", "Season with salt and cube. Serve alongside plantain."],
    tags: ["Nigerian", "High-protein"], usesFrom: ["eggs", "plantain", "tomato", "onion"],
  },
  {
    id: "r2", title: "Jollof Rice", subtitle: "Party flavour, one pot", origin: "West Africa",
    time: "35 min", cost: "₦1,200", servings: 3, difficulty: "Medium",
    ingredients: ["2 cups long-grain rice", "3 tomatoes, blended", "1 red bell pepper, blended", "1 onion", "3 tbsp vegetable oil", "1 seasoning cube", "1 tsp curry powder", "½ tsp thyme", "2½ cups stock", "Salt"],
    steps: ["Blend tomatoes, bell pepper, and half the onion.", "Fry remaining onion in oil until golden.", "Add blended mix, fry until thick and oil rises — 12 min.", "Add curry, thyme, seasoning cube, salt.", "Add washed rice, coat in sauce. Add stock, cover tight.", "Cook on low 20 min. Stir from bottom, rest 5 min."],
    tags: ["Nigerian", "One pot"], usesFrom: ["rice", "tomato", "onion", "bell pepper"],
  },
  {
    id: "r3", title: "Egusi Omelette", subtitle: "Protein-rich, six minutes", origin: "South-West NG",
    time: "12 min", cost: "₦800", servings: 1, difficulty: "Easy",
    ingredients: ["3 eggs", "2 tbsp ground egusi", "½ onion, diced", "1 small tomato, diced", "1 scotch bonnet, minced", "1 tbsp palm oil", "Salt & seasoning cube"],
    steps: ["Beat eggs with salt and seasoning cube.", "Stir in ground egusi until fully combined.", "Heat palm oil, sauté onion, tomato, scotch bonnet 2 min.", "Pour egg-egusi over vegetables, cook undisturbed 2 min.", "Fold and cook 1 more minute. Serve hot."],
    tags: ["Nigerian", "High-protein"], usesFrom: ["eggs", "egusi", "onion", "palm oil"],
  },
  {
    id: "r4", title: "Yam & Pepper Sauce", subtitle: "Earthy yam, fiery finish", origin: "Eastern NG",
    time: "25 min", cost: "₦1,000", servings: 2, difficulty: "Easy",
    ingredients: ["½ tuber yam, peeled and cubed", "2 tomatoes", "1 scotch bonnet", "1 onion", "2 tbsp palm oil", "1 seasoning cube", "Salt", "1 tsp crayfish"],
    steps: ["Boil yam in salted water until tender, ~15 min. Drain.", "Blend tomatoes, scotch bonnet, half the onion.", "Fry remaining onion in palm oil 2 min.", "Add blended sauce, fry thick — 8 min. Add crayfish, cube, salt.", "Serve yam with sauce poured over."],
    tags: ["Nigerian", "Vegan"], usesFrom: ["yam", "tomato", "palm oil", "onion"],
  },
  {
    id: "r5", title: "Fried Rice Revival", subtitle: "Yesterday's rice, today's meal", origin: "Fusion",
    time: "12 min", cost: "₦900", servings: 2, difficulty: "Easy",
    ingredients: ["2 cups day-old rice", "2 eggs", "2 tbsp soy sauce", "Mixed vegetables", "2 garlic cloves", "1 seasoning cube", "1 tbsp vegetable oil"],
    steps: ["Heat oil in wok until smoking.", "Add garlic, stir 20 sec.", "Stir-fry vegetables 2 min.", "Push aside, scramble eggs in centre.", "Add rice, toss everything. Add soy sauce and cube, fry 2 min."],
    tags: ["Fusion", "Leftovers"], usesFrom: ["rice", "eggs", "soy sauce", "vegetables"],
  },
  {
    id: "r6", title: "Beans & Plantain Pottage", subtitle: "Comfort food, deeply Nigerian", origin: "Pan-Nigeria",
    time: "40 min", cost: "₦950", servings: 3, difficulty: "Medium",
    ingredients: ["2 cups black-eyed beans", "2 ripe plantains, cubed", "1 onion, diced", "2 tbsp palm oil", "1 scotch bonnet", "1 seasoning cube", "Salt", "1 tsp crayfish"],
    steps: ["Soak beans 30 min, rinse.", "Boil beans with onion and scotch bonnet until almost soft.", "Add plantain, palm oil, crayfish, cube, salt.", "Cook uncovered 10 min. Mash a few pieces to thicken."],
    tags: ["Nigerian", "High-fibre"], usesFrom: ["beans", "plantain", "palm oil", "onion"],
  },
  {
    id: "r7", title: "Pasta Aglio e Uziza", subtitle: "Italian technique, Nigerian leaf", origin: "Fusion",
    time: "14 min", cost: "₦700", servings: 2, difficulty: "Easy",
    ingredients: ["200g spaghetti", "4 garlic cloves, sliced thin", "3 tbsp olive oil", "Pinch of scotch bonnet flakes", "Handful of uziza or parsley", "Salt & pasta water"],
    steps: ["Boil salted pasta until al dente.", "Warm olive oil, add garlic — golden, not burnt.", "Add scotch bonnet, stir 30 sec.", "Reserve ½ cup pasta water, drain. Toss with garlic oil and pasta water.", "Finish with uziza leaves."],
    tags: ["Fusion", "Vegan"], usesFrom: ["pasta", "garlic", "olive oil"],
  },
  {
    id: "r8", title: "Crayfish Tomato Omelette", subtitle: "A pan. Six minutes. Done.", origin: "Lagos, NG",
    time: "10 min", cost: "₦650", servings: 1, difficulty: "Easy",
    ingredients: ["3 eggs", "1 tomato, diced", "½ onion, diced", "1 tsp dried crayfish", "1 scotch bonnet, minced", "1 tbsp vegetable oil", "Salt & seasoning cube"],
    steps: ["Beat eggs with salt and seasoning cube.", "Sauté onion, tomato, scotch bonnet, crayfish 2 min.", "Pour eggs over, tilt to spread. Cook 2 min.", "Fold, cook 1 more minute. Serve with agege bread."],
    tags: ["Nigerian", "High-protein"], usesFrom: ["eggs", "tomato", "crayfish", "onion"],
  },
];

const QUICK_INGREDIENTS = ["eggs", "plantain", "yam", "rice", "tomato", "onion", "garlic", "palm oil", "egusi", "crayfish", "beans", "scotch bonnet", "pasta", "potato"];

// ─── Shared primitives ────────────────────────────────────────────────────────
function Label({ children, dim }: { children: React.ReactNode; dim?: boolean }) {
  return (
    <span
      className={`text-[10px] tracking-[0.2em] uppercase ${dim ? "text-muted-foreground/50" : "text-primary"}`}
      style={{ fontFamily: MONO }}
    >
      {children}
    </span>
  );
}

function HRule({ className = "" }: { className?: string }) {
  return <div className={`h-px bg-border ${className}`} />;
}

// ─── Login ────────────────────────────────────────────────────────────────────
function LoginPage({ onLogin }: { onLogin: (name: string) => void }) {
  const [mode, setMode]       = useState<"login" | "signup">("login");
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!email || !password) return setErr("All fields required.");
    if (mode === "signup" && !name.trim()) return setErr("Please enter your name.");
    setLoading(true);
    setTimeout(() => {
      onLogin(mode === "signup" ? name.trim() : email.split("@")[0]);
    }, 800);
  }

  return (
    <div className="min-h-screen bg-background flex overflow-hidden" style={{ fontFamily: SANS }}>
      {/* Brand column */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:flex lg:w-[52%] relative flex-col justify-between overflow-hidden"
        style={{ background: "linear-gradient(170deg,#111008 0%,#0c0a08 60%,#0a0c08 100%)" }}
      >
        {/* Corner gold lines */}
        <div className="absolute top-0 right-0 w-px h-40 bg-gradient-to-b from-primary/80 to-transparent" />
        <div className="absolute top-0 right-0 h-px w-40 bg-gradient-to-l from-primary/80 to-transparent" />
        <div className="absolute bottom-0 left-0 w-px h-40 bg-gradient-to-t from-primary/40 to-transparent" />

        {/* Subtle grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="g" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M60 0H0V60" fill="none" stroke="#c9a84c" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#g)" />
        </svg>

        {/* Content */}
        <div className="relative z-10 p-14">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border border-primary/30 flex items-center justify-center">
              <ChefHat size={14} className="text-primary" />
            </div>
            <Label>Smart Fridge</Label>
          </div>
        </div>

        <div className="relative z-10 px-14 pb-6">
          <Label dim>Kitchen Intelligence</Label>
          <h1 className="mt-4 text-[3.8rem] leading-[1.0] text-foreground" style={{ fontFamily: SERIF }}>
            Cook what<br />
            <em className="text-primary/90">you have.</em><br />
            Waste nothing.
          </h1>
          <p className="mt-6 text-muted-foreground font-light text-sm leading-relaxed max-w-sm">
            Nigerian and fusion recipes curated around your fridge — budget-first, always priced in Naira.
          </p>

          <div className="mt-10 space-y-4">
            {[
              { icon: <Flame size={12} />, text: "Jollof. Egusi. Pasta. All of it." },
              { icon: <Leaf size={12} />, text: "Zero food waste philosophy" },
              { icon: <Users size={12} />, text: "Budget-first, priced in ₦" },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-4">
                <span className="text-primary/60">{icon}</span>
                <span className="text-xs text-muted-foreground font-light tracking-wide">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 px-14 pb-14">
          <Label dim>© 2025 Smart Fridge</Label>
        </div>
      </motion.div>

      {/* Form column */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex-1 flex items-center justify-center px-8 py-16"
        style={{ background: "#0f0d0b" }}
      >
        <div className="w-full max-w-[340px]">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-14 lg:hidden">
            <div className="w-7 h-7 border border-primary/40 flex items-center justify-center">
              <ChefHat size={13} className="text-primary" />
            </div>
            <Label>Smart Fridge</Label>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <Label dim>{mode === "login" ? "Welcome back" : "Create account"}</Label>
              <h2 className="mt-3 mb-10 text-4xl text-foreground" style={{ fontFamily: SERIF }}>
                {mode === "login" ? <><em>Sign</em> in.</> : <><em>Join</em> us.</>}
              </h2>

              <form onSubmit={submit} className="space-y-6">
                {mode === "signup" && (
                  <InputField label="Your name" type="text" value={name} onChange={setName} placeholder="Amara Okafor" />
                )}
                <InputField label="Email" type="email" value={email} onChange={setEmail} placeholder="amara@example.com" />
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2" style={{ fontFamily: MONO }}>
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPw ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-transparent border-b border-border pb-3 text-sm text-foreground placeholder-muted-foreground/40 outline-none focus:border-primary transition-colors pr-8 font-light"
                    />
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-0 bottom-3 text-muted-foreground hover:text-primary transition-colors">
                      {showPw ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                  </div>
                </div>

                {err && <p className="text-[11px] text-destructive" style={{ fontFamily: MONO }}>{err}</p>}

                {mode === "login" && (
                  <div className="flex justify-end">
                    <button type="button" className="text-[10px] tracking-[0.15em] text-muted-foreground/50 hover:text-primary transition-colors uppercase" style={{ fontFamily: MONO }}>
                      Forgot password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2.5 bg-primary text-primary-foreground py-3.5 text-[11px] tracking-[0.15em] uppercase font-medium hover:opacity-90 disabled:opacity-30 transition-all"
                  style={{ fontFamily: MONO }}
                >
                  {loading
                    ? <Loader2 size={13} className="animate-spin" />
                    : <>{mode === "login" ? "Sign in" : "Create account"} <ArrowRight size={12} /></>
                  }
                </button>
              </form>

              <div className="flex items-center gap-4 my-8">
                <div className="flex-1 h-px bg-border" />
                <Label dim>or</Label>
                <div className="flex-1 h-px bg-border" />
              </div>

              <button
                onClick={() => onLogin("Guest")}
                className="w-full border border-border py-3.5 text-[11px] tracking-[0.15em] uppercase text-muted-foreground hover:border-primary/40 hover:text-foreground transition-all"
                style={{ fontFamily: MONO }}
              >
                Continue as guest
              </button>

              <p className="mt-8 text-center text-[11px] text-muted-foreground" style={{ fontFamily: MONO }}>
                {mode === "login" ? "New here? " : "Have an account? "}
                <button
                  onClick={() => { setMode(mode === "login" ? "signup" : "login"); setErr(""); }}
                  className="text-primary hover:underline underline-offset-2 transition-colors"
                >
                  {mode === "login" ? "Create account" : "Sign in"}
                </button>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

function InputField({ label, type, value, onChange, placeholder }: { label: string; type: string; value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div>
      <label className="block text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2" style={{ fontFamily: MONO }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-border pb-3 text-sm text-foreground placeholder-muted-foreground/40 outline-none focus:border-primary transition-colors font-light"
      />
    </div>
  );
}

// ─── Recipe expanded panel ────────────────────────────────────────────────────
function RecipePanel({ recipe, onClose }: { recipe: Recipe; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex"
      style={{ background: "rgba(8,7,6,0.85)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.55 }}
        className="ml-auto w-full max-w-[580px] h-full overflow-y-auto"
        style={{ background: "#111008", borderLeft: "1px solid rgba(201,168,76,0.12)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Panel header */}
        <div className="sticky top-0 z-10 px-10 py-6 flex items-center justify-between border-b border-border" style={{ background: "#111008" }}>
          <div className="flex items-center gap-4">
            <Label>{recipe.origin}</Label>
            <span className="w-4 h-px bg-border" />
            <Label dim>{recipe.difficulty}</Label>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 border border-border flex items-center justify-center text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            <X size={12} />
          </button>
        </div>

        <div className="px-10 py-10">
          <p className="text-muted-foreground font-light text-sm mb-2">{recipe.subtitle}</p>
          <h2 className="text-4xl text-foreground leading-tight mb-8" style={{ fontFamily: SERIF }}>
            {recipe.title}
          </h2>

          {/* Meta row */}
          <div className="grid grid-cols-4 gap-0 border border-border mb-10">
            {[
              { label: "Cost", value: recipe.cost },
              { label: "Time", value: recipe.time },
              { label: "Serves", value: String(recipe.servings) },
              { label: "Level", value: recipe.difficulty },
            ].map(({ label, value }, i) => (
              <div key={label} className={`px-4 py-4 ${i < 3 ? "border-r border-border" : ""}`}>
                <Label dim>{label}</Label>
                <p className="mt-1.5 text-sm text-foreground font-light">{value}</p>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex gap-2 mb-10">
            {recipe.tags.map((t) => (
              <span key={t} className="border border-border px-3 py-1 text-[10px] tracking-[0.15em] uppercase text-muted-foreground" style={{ fontFamily: MONO }}>
                {t}
              </span>
            ))}
          </div>

          <HRule className="mb-10" />

          {/* Two-col: ingredients + steps */}
          <div className="grid md:grid-cols-[1fr_1.5fr] gap-12">
            <div>
              <Label>Ingredients</Label>
              <ul className="mt-5 space-y-3">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground font-light leading-relaxed">
                    <span className="w-3 h-px bg-primary/50 flex-shrink-0 mt-[0.6em]" />
                    {ing}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Label>Method</Label>
              <ol className="mt-5 space-y-5">
                {recipe.steps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="text-primary/40 text-[10px] font-medium flex-shrink-0 mt-0.5" style={{ fontFamily: MONO }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm text-foreground/80 font-light leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Recipe row ───────────────────────────────────────────────────────────────
function RecipeRow({ recipe, index, onClick }: { recipe: Recipe; index: number; onClick: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
      onClick={onClick}
      className="w-full text-left border-b border-border py-6 group flex items-center gap-8 hover:bg-secondary/30 transition-colors px-2 -mx-2"
    >
      <span className="text-primary/30 text-[11px] w-6 flex-shrink-0 text-right" style={{ fontFamily: MONO }}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground font-light mb-1">{recipe.subtitle}</p>
        <h3
          className="text-lg md:text-xl text-foreground group-hover:text-primary transition-colors leading-snug"
          style={{ fontFamily: SERIF }}
        >
          {recipe.title}
        </h3>
      </div>
      <div className="hidden sm:flex items-center gap-6 flex-shrink-0">
        <div className="text-right">
          <Label dim>Time</Label>
          <p className="mt-0.5 text-xs text-foreground font-light">{recipe.time}</p>
        </div>
        <div className="text-right">
          <Label dim>Cost</Label>
          <p className="mt-0.5 text-xs text-foreground font-light">{recipe.cost}</p>
        </div>
        <div className="text-right">
          <Label dim>Level</Label>
          <p className={`mt-0.5 text-xs font-light ${recipe.difficulty === "Easy" ? "text-primary" : "text-muted-foreground"}`}>
            {recipe.difficulty}
          </p>
        </div>
      </div>
      <ArrowRight size={14} className="text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-0.5 transition-all flex-shrink-0" />
    </motion.button>
  );
}

// ─── Ingredient chip ──────────────────────────────────────────────────────────
function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.15 }}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border text-xs text-foreground font-light hover:border-primary/40 transition-colors group"
      style={{ fontFamily: MONO }}
    >
      {label}
      <button onClick={onRemove} className="text-muted-foreground group-hover:text-primary transition-colors">
        <X size={10} strokeWidth={1.5} />
      </button>
    </motion.span>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser]           = useState<string | null>(null);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [input, setInput]         = useState("");
  const [recipes, setRecipes]     = useState<Recipe[]>([]);
  const [loading, setLoading]     = useState(false);
  const [searched, setSearched]   = useState(false);
  const [selected, setSelected]   = useState<Recipe | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  if (!user) return <LoginPage onLogin={setUser} />;

  function add(raw: string) {
    const v = raw.trim().toLowerCase();
    if (!v || ingredients.includes(v)) return;
    setIngredients((p) => [...p, v]);
    setInput("");
  }

  function remove(item: string) { setIngredients((p) => p.filter((i) => i !== item)); }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(input); }
    if (e.key === "Backspace" && !input && ingredients.length > 0) {
      setIngredients((p) => p.slice(0, -1));
    }
  }

  function search() {
    if (!ingredients.length) return;
    setLoading(true);
    setRecipes([]);
    setSearched(false);
    setTimeout(() => {
      const scored = RECIPES.map((r) => ({
        recipe: r,
        score: r.usesFrom.filter((ing) => ingredients.some((u) => u.includes(ing) || ing.includes(u))).length,
      }));
      const result = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score).map((s) => s.recipe);
      setRecipes(result.length ? result : RECIPES.slice(0, 4));
      setLoading(false);
      setSearched(true);
    }, 1100);
  }

  function clear() {
    setIngredients([]);
    setRecipes([]);
    setSearched(false);
    inputRef.current?.focus();
  }

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: SANS }}>
      {/* Gold hairline top */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      {/* Navigation */}
      <nav className="px-8 md:px-16 h-14 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 border border-primary/30 flex items-center justify-center">
            <ChefHat size={13} className="text-primary" />
          </div>
          <Label>Smart Fridge</Label>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-xs text-muted-foreground font-light hidden sm:block">{user}</span>
          <button
            onClick={() => setUser(null)}
            className="flex items-center gap-1.5 text-muted-foreground/50 hover:text-primary transition-colors"
          >
            <LogOut size={12} />
            <span className="text-[10px] tracking-[0.15em] uppercase hidden sm:block" style={{ fontFamily: MONO }}>Sign out</span>
          </button>
        </div>
      </nav>

      {/* Two-column shell */}
      <div className="flex min-h-[calc(100vh-57px)]">
        {/* Left: input sidebar */}
        <aside className="w-full md:w-[340px] lg:w-[380px] border-r border-border flex-shrink-0 flex flex-col">
          <div className="p-8 md:p-10 flex-1">
            <div className="mb-8">
              <Label dim>Fridge contents</Label>
              <h2 className="mt-3 text-3xl text-foreground leading-tight" style={{ fontFamily: SERIF }}>
                What do you<br /><em>have?</em>
              </h2>
            </div>

            {/* Chip list */}
            <div className="min-h-[6rem] border border-border p-3 flex flex-wrap gap-2 content-start cursor-text mb-1 focus-within:border-primary/40 transition-colors" onClick={() => inputRef.current?.focus()}>
              <AnimatePresence>
                {ingredients.map((ing) => (
                  <Chip key={ing} label={ing} onRemove={() => remove(ing)} />
                ))}
              </AnimatePresence>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={ingredients.length === 0 ? "Type & press Enter…" : "Add more…"}
                className="flex-1 min-w-[120px] bg-transparent outline-none text-xs text-foreground placeholder-muted-foreground/40 font-light py-1"
                style={{ fontFamily: MONO }}
              />
            </div>
            <p className="text-[10px] text-muted-foreground/40 mb-6" style={{ fontFamily: MONO }}>
              Enter — add · Backspace — remove last
            </p>

            {/* Quick add */}
            <div className="mb-8">
              <Label dim>Quick add</Label>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {QUICK_INGREDIENTS.map((s) => (
                  <button
                    key={s}
                    onClick={() => !ingredients.includes(s) && setIngredients((p) => [...p, s])}
                    className={`text-[10px] px-2.5 py-1.5 border transition-colors ${ingredients.includes(s) ? "border-primary/40 text-primary" : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"}`}
                    style={{ fontFamily: MONO }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Count */}
            {ingredients.length > 0 && (
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] tracking-widest text-muted-foreground uppercase" style={{ fontFamily: MONO }}>
                  {ingredients.length} ingredient{ingredients.length !== 1 ? "s" : ""}
                </span>
                <button onClick={clear} className="text-[10px] text-muted-foreground/40 hover:text-primary transition-colors uppercase tracking-wider" style={{ fontFamily: MONO }}>
                  Clear
                </button>
              </div>
            )}

            {/* CTA */}
            <button
              onClick={search}
              disabled={ingredients.length === 0 || loading}
              className="w-full flex items-center justify-center gap-2.5 bg-primary text-primary-foreground py-4 text-[11px] tracking-[0.2em] uppercase font-medium hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              style={{ fontFamily: MONO }}
            >
              {loading
                ? <><Loader2 size={12} className="animate-spin" /> Searching</>
                : <>Find Recipes <ArrowRight size={12} /></>
              }
            </button>
          </div>

          {/* Sidebar footer */}
          <div className="px-10 py-6 border-t border-border">
            <Label dim>Zero waste • Naira-priced</Label>
          </div>
        </aside>

        {/* Right: results */}
        <main className="flex-1 flex flex-col min-h-full overflow-hidden">
          {/* Results header */}
          <div className="px-10 md:px-14 py-8 border-b border-border flex items-end justify-between">
            <div>
              {searched ? (
                <>
                  <Label>{recipes.length} recipe{recipes.length !== 1 ? "s" : ""} found</Label>
                  <h2 className="mt-1 text-2xl text-foreground" style={{ fontFamily: SERIF }}>
                    Your matches
                  </h2>
                </>
              ) : (
                <>
                  <Label dim>Results</Label>
                  <h2 className="mt-1 text-2xl text-muted-foreground/40" style={{ fontFamily: SERIF }}>
                    Awaiting search
                  </h2>
                </>
              )}
            </div>
            {searched && (
              <Label dim>Sorted by match</Label>
            )}
          </div>

          <div className="flex-1 px-10 md:px-14 py-2">
            {/* Loading */}
            {loading && (
              <div className="flex flex-col items-center justify-center h-64 gap-5">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-px bg-primary"
                      animate={{ height: ["12px", "32px", "12px"] }}
                      transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.15 }}
                    />
                  ))}
                </div>
                <Label dim>Searching your fridge</Label>
              </div>
            )}

            {/* Recipe list */}
            {searched && !loading && (
              <div>
                {recipes.map((r, i) => (
                  <RecipeRow key={r.id} recipe={r} index={i} onClick={() => setSelected(r)} />
                ))}
                <div className="py-12 text-center">
                  <Label dim>Click any recipe to view the full method</Label>
                </div>
              </div>
            )}

            {/* Empty state */}
            {!searched && !loading && (
              <div className="flex flex-col items-center justify-center h-72 gap-4">
                <div className="w-px h-16 bg-gradient-to-b from-primary/30 to-transparent" />
                <Label dim>Add ingredients to begin</Label>
                <p className="text-sm text-muted-foreground/40 font-light text-center max-w-xs leading-relaxed">
                  Enter what you have in your fridge on the left, then press Find Recipes.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Bottom gold rule */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Recipe slide-over */}
      <AnimatePresence>
        {selected && <RecipePanel recipe={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
