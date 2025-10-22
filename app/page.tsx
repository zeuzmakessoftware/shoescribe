"use client"

import React, { useMemo, useState, useEffect } from "react"
import { Heart, ShoppingBag, User, Home, Bell, Search, ChevronRight, Check } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

const DEFAULT_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#111"/><stop offset="1" stop-color="#333"/></linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g fill="#fff" opacity="0.9">
    <rect x="250" y="540" width="1100" height="120" rx="60"/>
    <circle cx="420" cy="760" r="80"/><circle cx="1180" cy="760" r="80"/>
  </g>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#fff" font-family="Inter,Arial" font-size="64" opacity="0.9">Image unavailable</text>
</svg>`)

function ImageWithFallback({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [currentSrc, setCurrentSrc] = useState(src)
  useEffect(() => setCurrentSrc(src), [src])
  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      onError={() => currentSrc !== DEFAULT_IMG && setCurrentSrc(DEFAULT_IMG)}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
    />
  )
}

type ShoeProfile = { size: string; brands: string[]; activities: string[] }
const BRAND_OPTIONS = ["Nike", "Adidas", "Crocs", "Vans", "Puma", "New Balance", "Nike ACG", "Adidas Originals"]
const ACTIVITY_OPTIONS = ["Running", "Basketball", "Skate", "Hiking", "Casual", "Lifestyle", "Streetwear", "Outdoor"]

export default function ShoeSubscriptionApp() {
  const [activeTab, setActiveTab] = useState<"home" | "subscribe" | "profile">("home")
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null)
  const [likedShoes, setLikedShoes] = useState<number[]>([])
  const [query, setQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("All")
  const [showWelcome, setShowWelcome] = useState(true)

  // Quiz state (invoked from Profile only)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [obStep, setObStep] = useState(1)
  const [profileDraft, setProfileDraft] = useState<ShoeProfile>({ size: "", brands: [], activities: [] })
  const [profile, setProfile] = useState<ShoeProfile | null>(null)

  const filters = ["All", "New", "Running", "Basketball", "Skate", "Casual", "Hiking", "Formal", "Lifestyle", "Streetwear", "Outdoor"]

  const subscriptionPlans = [
    { id: 1, name: "Casual", price: 29.99, shoes: 1, style: "Everyday Comfort", perks: ["Free returns", "Member support"] },
    { id: 2, name: "Active", price: 49.99, shoes: 2, style: "Sports & Lifestyle", perks: ["Priority drops", "Free returns"] },
    { id: 3, name: "Premium", price: 79.99, shoes: 3, style: "Luxury Collection", perks: ["VIP access", "Priority drops", "Free returns"] },
  ]

  const shoeCollection = [
    { id: 1, name: "Air Flow Runner", brand: "Nike", price: 129.99, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop", category: "Running", tag: "New" },
    { id: 2, name: "Urban Stride", brand: "Adidas", price: 89.99, img: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1600&auto=format&fit=crop", category: "Casual", tag: "Trending" },
    { id: 3, name: "Trail Blazer", brand: "Nike ACG", price: 139.99, img: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop", category: "Hiking", tag: "Trail" },
    { id: 4, name: "Elite Basketball", brand: "Nike", price: 159.99, img: "https://images.unsplash.com/photo-1542291024-50e4f4fa2c5a?q=80&w=1600&auto=format&fit=crop", category: "Basketball", tag: "Pro" },
    { id: 5, name: "Classic Leather", brand: "Adidas Originals", price: 199.99, img: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1600&auto=format&fit=crop", category: "Lifestyle", tag: "Premium" },
    { id: 6, name: "Skate Pro", brand: "Vans", price: 79.99, img: "https://images.unsplash.com/photo-1542219550-37153d387c43?q=80&w=1600&auto=format&fit=crop", category: "Skate", tag: "Core" },
    { id: 7, name: "Air Zoom Pegasus", brand: "Nike", price: 119.99, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3e?q=80&w=1600&auto=format&fit=crop", category: "Running", tag: "Popular" },
    { id: 8, name: "Ultraboost 22", brand: "Adidas", price: 179.99, img: "https://images.unsplash.com/photo-1606813903275-05b7b8e02c63?q=80&w=1600&auto=format&fit=crop", category: "Running", tag: "Comfort" },
    { id: 9, name: "Crocs Classic Clog", brand: "Crocs", price: 49.99, img: "https://images.unsplash.com/photo-1606813902811-38de245bdf34?q=80&w=1600&auto=format&fit=crop", category: "Casual", tag: "Iconic" },
    { id: 10, name: "Yeezy Boost 350", brand: "Adidas", price: 249.99, img: "https://images.unsplash.com/photo-1600181955746-3f73a2798a1c?q=80&w=1600&auto=format&fit=crop", category: "Streetwear", tag: "Hyped" },
    { id: 11, name: "Puma RS-X³", brand: "Puma", price: 109.99, img: "https://images.unsplash.com/photo-1588361861040-4f3cdbc65f3a?q=80&w=1600&auto=format&fit=crop", category: "Lifestyle", tag: "Bold" },
    { id: 12, name: "New Balance 574", brand: "New Balance", price: 99.99, img: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?q=80&w=1600&auto=format&fit=crop", category: "Casual", tag: "Classic" },
    { id: 13, name: "Crocs Echo Clog", brand: "Crocs", price: 59.99, img: "https://images.unsplash.com/photo-1662394480127-14f3b1b36b64?q=80&w=1600&auto=format&fit=crop", category: "Casual", tag: "New Drop" },
    { id: 14, name: "Air Jordan 1 Retro", brand: "Nike", price: 199.99, img: "https://images.unsplash.com/photo-1595950653175-0f7bda837d3a?q=80&w=1600&auto=format&fit=crop", category: "Basketball", tag: "OG" },
    { id: 15, name: "Stan Smith", brand: "Adidas", price: 89.99, img: "https://images.unsplash.com/photo-1587574293340-ea23f3a0a2d8?q=80&w=1600&auto=format&fit=crop", category: "Lifestyle", tag: "Timeless" },
    { id: 16, name: "Crocs Crush Sandal", brand: "Crocs", price: 54.99, img: "https://images.unsplash.com/photo-1662394458599-c3f08ec87c7c?q=80&w=1600&auto=format&fit=crop", category: "Casual", tag: "Summer" },
    { id: 17, name: "Nike Dunk Low", brand: "Nike", price: 129.99, img: "https://images.unsplash.com/photo-1612902376641-0c9e7a9a58f9?q=80&w=1600&auto=format&fit=crop", category: "Streetwear", tag: "Trending" },
    { id: 18, name: "Adidas Forum Low", brand: "Adidas", price: 99.99, img: "https://images.unsplash.com/photo-1631729767186-f2cba4e25a60?q=80&w=1600&auto=format&fit=crop", category: "Lifestyle", tag: "Retro" },
    { id: 19, name: "Vans Old Skool", brand: "Vans", price: 69.99, img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1600&auto=format&fit=crop", category: "Skate", tag: "Essential" },
    { id: 20, name: "Air Max 270", brand: "Nike", price: 149.99, img: "https://images.unsplash.com/photo-1606813902793-22de2342e4c4?q=80&w=1600&auto=format&fit=crop", category: "Running", tag: "Best Seller" },
    { id: 21, name: "UltraRange EXO", brand: "Vans", price: 119.99, img: "https://images.unsplash.com/photo-1618561121518-3c1e447d9980?q=80&w=1600&auto=format&fit=crop", category: "Outdoor", tag: "Comfort" },
    { id: 22, name: "Puma Suede Classic", brand: "Puma", price: 79.99, img: "https://images.unsplash.com/photo-1552346154-73b9c82697b8?q=80&w=1600&auto=format&fit=crop", category: "Lifestyle", tag: "Vintage" },
    { id: 23, name: "New Balance 990v5", brand: "New Balance", price: 179.99, img: "https://images.unsplash.com/photo-1571731956672-64337bde0e9f?q=80&w=1600&auto=format&fit=crop", category: "Running", tag: "Premium" },
    { id: 24, name: "Adidas Samba OG", brand: "Adidas", price: 109.99, img: "https://images.unsplash.com/photo-1618336753977-90d5e0b7013f?q=80&w=1600&auto=format&fit=crop", category: "Streetwear", tag: "Hot" },
    { id: 25, name: "Crocs Mega Crush Clog", brand: "Crocs", price: 69.99, img: "https://images.unsplash.com/photo-1662394481703-9a9bda4e650b?q=80&w=1600&auto=format&fit=crop", category: "Casual", tag: "Bold" },
  ]

  const toggleLike = (id: number) => setLikedShoes((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))

  const matchesProfile = (s: (typeof shoeCollection)[number]) => {
    if (!profile) return 0
    const b = profile.brands.includes(s.brand) ? 2 : 0
    const a = profile.activities.includes(s.category) ? 2 : 0
    return b + a
  }

  const filteredShoes = useMemo(() => {
    const byFilter = activeFilter === "All" ? shoeCollection : shoeCollection.filter((s) => s.category === activeFilter || s.tag === activeFilter)
    const byQuery = query.trim()
      ? byFilter.filter((s) => `${s.name} ${s.brand} ${s.category}`.toLowerCase().includes(query.toLowerCase()))
      : byFilter
    return [...byQuery].sort((x, y) => matchesProfile(y) - matchesProfile(x))
  }, [activeFilter, query, profile])

  const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-md h-[100svh] flex flex-col">
        <header className="sticky top-0 z-20 bg-black/70 backdrop-blur border-b border-white/5">
          <div className="flex items-center justify-between px-5 pt-4 pb-3">
            <h1 className="text-xl font-extrabold tracking-tight">ShoeScribe</h1>
            <div className="flex items-center gap-3">
              <Bell className="w-6 h-6 text-white/80" />
              <button onClick={() => setActiveTab("profile")}><User className="w-7 h-7 text-white" /></button>
            </div>
          </div>
          <div className="px-5 pb-4">
            <div className="relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sneakers, brands, drops"
                className="w-full rounded-2xl bg-white/5 border border-white/10 px-11 py-3 text-sm placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
            </div>
            <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-2 rounded-full text-xs whitespace-nowrap transition ${
                    activeFilter === f ? "bg-white text-black font-semibold" : "bg-white/5 text-white/80"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto px-5 pb-28">{children}</main>
        <nav className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur border-t border-white/10">
          <div className="mx-auto max-w-md">
            <div className="grid grid-cols-3">
              <button onClick={() => setActiveTab("home")} className={`flex flex-col items-center py-3 ${activeTab === "home" ? "text-white" : "text-white/60"}`}>
                <Home className="w-6 h-6" /><span className="text-2xs mt-1">Home</span>
                <span className={`mt-2 h-1 w-8 rounded-full ${activeTab === "home" ? "bg-white" : "bg-transparent"}`} />
              </button>
              <button onClick={() => setActiveTab("subscribe")} className={`flex flex-col items-center py-3 ${activeTab === "subscribe" ? "text-white" : "text-white/60"}`}>
                <ShoppingBag className="w-6 h-6" /><span className="text-2xs mt-1">Subscribe</span>
                <span className={`mt-2 h-1 w-8 rounded-full ${activeTab === "subscribe" ? "bg-white" : "bg-transparent"}`} />
              </button>
              <button onClick={() => setActiveTab("profile")} className={`flex flex-col items-center py-3 ${activeTab === "profile" ? "text-white" : "text-white/60"}`}>
                <User className="w-6 h-6" /><span className="text-2xs mt-1">Profile</span>
                <span className={`mt-2 h-1 w-8 rounded-full ${activeTab === "profile" ? "bg-white" : "bg-transparent"}`} />
              </button>
            </div>
          </div>
        </nav>
      </div>
    </div>
  )

  const Price = ({ value }: { value: number }) => (
    <div className="inline-flex items-baseline gap-0.5">
      <span className="text-lg font-extrabold">${Math.floor(value)}</span>
      <span className="text-xs font-semibold opacity-80">.{String(Math.round((value % 1) * 100)).padStart(2, "0")}</span>
    </div>
  )

  const ShoeCard = ({ s }: { s: (typeof shoeCollection)[number] }) => {
    const score = matchesProfile(s)
    return (
      <div className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10">
        <div className="absolute left-3 top-3 z-10 px-2.5 py-1 rounded-full text-2xs bg-white text-black font-semibold">{s.tag}</div>
        {score > 0 && (
          <div className="absolute left-3 top-12 z-10 px-2 py-0.5 rounded-full text-2xs bg-green-400 text-black font-semibold flex items-center gap-1">
            <Check className="w-3 h-3" /> For you
          </div>
        )}
        <button onClick={() => toggleLike(s.id)} className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2">
          <Heart className={`w-5 h-5 ${likedShoes.includes(s.id) ? "fill-red-500 text-red-500" : "text-white"}`} />
        </button>
        <div className="aspect-[4/3] w-full overflow-hidden bg-black">
          <ImageWithFallback src={s.img} alt={s.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]" />
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xs uppercase tracking-wide text-white/50">{s.brand}</p>
              <h3 className="text-sm font-semibold">{s.name}</h3>
            </div>
            <div className="text-right">
              <Price value={s.price} />
              <p className="text-2xs text-white/50">{s.category}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const HomeTab = () => (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-600 opacity-90" />
        <div className="relative p-6">
          <p className="text-xs font-semibold uppercase tracking-widest">Monthly Drops</p>
          <h2 className="text-2xl font-extrabold mt-1">Subscribe & Save</h2>
          <p className="text-white/90 text-sm mt-1">Early access to heat, free returns, member pricing</p>
          <button onClick={() => setActiveTab("subscribe")} className="mt-4 inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-bold">
            Explore Plans <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      {profile && (
        <div className="rounded-2xl border border-white/10 p-4">
          <p className="text-sm font-semibold">Your picks</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="text-2xs px-2 py-1 rounded-full bg-white/10">Size {profile.size || "—"}</span>
            {profile.brands.map((b) => (<span key={b} className="text-2xs px-2 py-1 rounded-full bg-white/10">{b}</span>))}
            {profile.activities.map((a) => (<span key={a} className="text-2xs px-2 py-1 rounded-full bg-white/10">{a}</span>))}
          </div>
        </div>
      )}
      <div className="grid grid-cols-2 gap-4">
        {filteredShoes.map((s) => (<ShoeCard key={s.id} s={s} />))}
      </div>
    </div>
  )

  const SubscribeTab = () => (
    <div className="space-y-5">
      <h2 className="text-xl text-white font-extrabold">Choose Your Plan</h2>
      <div className="space-y-4">
        {subscriptionPlans.map((plan) => (
          <button
            key={plan.id}
            onClick={() => setSelectedPlan(plan.id)}
            className={`w-full text-left rounded-3xl p-5 border transition ${
              selectedPlan === plan.id ? "bg-white text-black border-white" : "bg-white/5 text-white border-white/10 hover:border-white/20"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span className="text-lg font-extrabold">{plan.name}</span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-2xs">{plan.shoes} {plan.shoes > 1 ? "pairs" : "pair"}/mo</span>
                </div>
                <p className={`${selectedPlan === plan.id ? "text-black/70" : "text-white/60"} text-sm mt-1`}>{plan.style}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {plan.perks.map((p) => (<span key={p} className={`text-2xs rounded-full px-2 py-1 ${selectedPlan === plan.id ? "bg-black/5" : "bg-white/10"}`}>{p}</span>))}
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-extrabold">${plan.price}</div>
                <div className={`${selectedPlan === plan.id ? "text-black/70" : "text-white/60"} text-2xs`}>per month</div>
              </div>
            </div>
          </button>
        ))}
      </div>
      {selectedPlan ? (
        <button className="w-full rounded-full bg-white text-black font-extrabold py-4">Subscribe Now</button>
      ) : (
        <button className="w-full rounded-full bg-white/10 text-white font-semibold py-4 border border-white/10">Select a plan</button>
      )}
      <div className="rounded-2xl border border-white/10 p-4">
        <div className="flex items-center gap-3">
          <ShoppingBag className="w-6 h-6 text-white/80" />
          <div>
            <p className="text-sm font-semibold">Free returns on all plans</p>
            <p className="text-2xs text-white/60">Cancel anytime. Member support 24/7.</p>
          </div>
        </div>
      </div>
    </div>
  )

  const ProfileTab = () => (
    <div className="space-y-6">
      <div className="flex flex-col items-center">
        <div className="size-24 rounded-full bg-gradient-to-tr from-yellow-400 via-orange-500 to-pink-600 grid place-items-center">
          <User className="w-12 h-12 text-black" />
        </div>
        <h2 className="mt-3 text-lg font-extrabold">Shoe Enthusiast</h2>
        <p className="text-white/60 text-sm">@sneakerhead</p>
      </div>

      {/* Quiz Entry Card */}
      <div className="rounded-2xl border border-white/10 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xs text-white/60">Shoe Profile Quiz</p>
            <p className="text-sm">{profile ? "Update your preferences" : "Take the quiz to personalize picks"}</p>
          </div>
          <Button
            className="bg-white text-black hover:bg-white/90"
            onClick={() => {
              setProfileDraft(profile || { size: "", brands: [], activities: [] })
              setObStep(1)
              setShowOnboarding(true)
            }}
          >
            {profile ? "Edit" : "Take Quiz"}
          </Button>
        </div>
        {profile && (
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="text-2xs px-2 py-1 rounded-full bg-white/10">Size {profile.size || "—"}</span>
            {profile.brands.map((b) => (<span key={b} className="text-2xs px-2 py-1 rounded-full bg-white/10">{b}</span>))}
            {profile.activities.map((a) => (<span key={a} className="text-2xs px-2 py-1 rounded-full bg-white/10">{a}</span>))}
          </div>
        )}
        {!profile && <p className="text-2xs text-white/60 mt-2">Takes ~20 seconds • Helps us rank shoes “For you”</p>}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-white/10 p-4 text-center">
          <div className="text-2xl font-extrabold">{likedShoes.length}</div>
          <div className="text-2xs text-white/60">Liked</div>
        </div>
        <div className="rounded-2xl border border-white/10 p-4 text-center">
          <div className="text-2xl font-extrabold">12</div>
          <div className="text-2xs text-white/60">Orders</div>
        </div>
        <div className="rounded-2xl border border-white/10 p-4 text-center">
          <div className="text-2xl font-extrabold">3</div>
          <div className="text-2xs text-white/60">Months</div>
        </div>
      </div>

      {/* Plan / Delivery */}
      <div className="space-y-3">
        <div className="rounded-2xl border border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xs text-white/60">Current Plan</p>
              <p className="font-semibold">Premium • $79.99/mo</p>
            </div>
            <ChevronRight className="w-5 h-5 text-white/60" />
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xs text-white/60">Next Delivery</p>
              <p className="font-semibold">November 1, 2025</p>
            </div>
            <ChevronRight className="w-5 h-5 text-white/60" />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <button className="w-full rounded-xl bg-white text-black font-extrabold py-3">Manage Membership</button>
        <button className="w-full rounded-xl bg-white/10 border border-white/10 text-white font-semibold py-3">Payment & Addresses</button>
      </div>
    </div>
  )

  // Welcome dialog actions (no auto-quiz)
  const claimOffer = () => {
    setShowWelcome(false)
    setActiveTab("subscribe")
  }
  const dismissOffer = () => {
    setShowWelcome(false)
  }

  const togglePick = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])
  const canNext = () => (obStep === 1 ? !!profileDraft.size : obStep === 2 ? profileDraft.brands.length > 0 : profileDraft.activities.length > 0)
  const saveProfile = () => {
    setProfile(profileDraft)
    setShowOnboarding(false)
  }

  return (
    <>
      <AppShell>
        {activeTab === "home" && <HomeTab />}
        {activeTab === "subscribe" && <SubscribeTab />}
        {activeTab === "profile" && <ProfileTab />}
      </AppShell>

      {/* Welcome Dialog */}
      <Dialog open={showWelcome} onOpenChange={setShowWelcome}>
        <DialogContent className="sm:max-w-[420px] bg-black text-white border border-white/10">
          <DialogHeader>
            <DialogTitle className="text-2xl font-extrabold">Welcome to ShoeScribe</DialogTitle>
            <DialogDescription className="text-white/70">Thanks for downloading. Unlock member perks with your first subscription.</DialogDescription>
          </DialogHeader>
          <div className="mt-2 space-y-3">
            <div className="rounded-xl border border-white/10 p-3">
              <p className="text-sm font-semibold">New member deal</p>
              <ul className="text-sm text-white/80 mt-2 space-y-1 list-disc pl-5">
                <li>30% off your first month</li>
                <li>50% any Air Force Jordans</li>
                <li>Early access to new drops</li>
                <li>Free returns, anytime</li>
                <li>Member support 24/7</li>
              </ul>
            </div>
            <p className="text-xs text-white/60">Want tailored picks? Open Profile → Take Quiz.</p>
          </div>
          <DialogFooter className="mt-2 flex gap-2">
            <Button className="bg-white/10 text-white hover:bg-white/20" onClick={dismissOffer}>Maybe later</Button>
            <Button className="bg-white text-black hover:bg-white/90" onClick={claimOffer}>Claim 30% Off</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Profile Quiz Dialog (opened from Profile) */}
      <Dialog open={showOnboarding} onOpenChange={setShowOnboarding}>
        <DialogContent className="sm:max-w-[420px] bg-black text-white border border-white/10">
          <DialogHeader>
            <DialogTitle className="text-2xl font-extrabold">Your Shoe Profile</DialogTitle>
            <DialogDescription className="text-white/70">3 quick steps to tailor picks</DialogDescription>
          </DialogHeader>

          {obStep === 1 && (
            <div className="space-y-3">
              <p className="text-sm font-semibold">What’s your size? (US)</p>
              <div className="grid grid-cols-4 gap-2">
                {["5","6","7","8","9","10","11","12","13"].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setProfileDraft((p) => ({ ...p, size: sz }))}
                    className={`py-2 rounded-xl border ${profileDraft.size === sz ? "bg-white text-black border-white" : "bg-white/5 border-white/10"}`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {obStep === 2 && (
            <div className="space-y-3">
              <p className="text-sm font-semibold">Favorite brands</p>
              <div className="flex flex-wrap gap-2">
                {BRAND_OPTIONS.map((b) => {
                  const active = profileDraft.brands.includes(b)
                  return (
                    <button
                      key={b}
                      onClick={() => setProfileDraft((p) => ({ ...p, brands: togglePick(p.brands, b) }))}
                      className={`text-xs px-3 py-2 rounded-full border ${active ? "bg-white text-black border-white" : "bg-white/5 border-white/10 text-white"}`}
                    >
                      {b}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {obStep === 3 && (
            <div className="space-y-3">
              <p className="text-sm font-semibold">Typical activities</p>
              <div className="flex flex-wrap gap-2">
                {ACTIVITY_OPTIONS.map((a) => {
                  const active = profileDraft.activities.includes(a)
                  return (
                    <button
                      key={a}
                      onClick={() => setProfileDraft((p) => ({ ...p, activities: togglePick(p.activities, a) }))}
                      className={`text-xs px-3 py-2 rounded-full border ${active ? "bg-white text-black border-white" : "bg-white/5 border-white/10 text-white"}`}
                    >
                      {a}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <DialogFooter className="flex items-center justify-between gap-2">
            <div className="text-2xs text-white/60">Step {obStep} of 3</div>
            <div className="flex gap-2">
              {obStep > 1 && <Button className="bg-white/10 text-white hover:bg-white/20" onClick={() => setObStep((s) => s - 1)}>Back</Button>}
              {obStep < 3 && (
                <Button className={`${canNext() ? "bg-white text-black hover:bg-white/90" : "bg-white/20 text-white/60 cursor-not-allowed"}`} disabled={!canNext()} onClick={() => setObStep((s) => s + 1)}>
                  Next
                </Button>
              )}
              {obStep === 3 && (
                <Button className={`${canNext() ? "bg-white text-black hover:bg-white/90" : "bg-white/20 text-white/60 cursor-not-allowed"}`} disabled={!canNext()} onClick={saveProfile}>
                  Save
                </Button>
              )}
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
