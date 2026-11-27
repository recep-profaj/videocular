import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import NumberFlow from "@number-flow/react";
import { Toaster, toast } from "sonner";
import {
  Check,
  Command as CommandIcon,
  Copy,
  Download,
  Film,
  Layers,
  Moon,
  Plus,
  Rocket,
  Search,
  Sparkles,
  Sun,
  Tag,
  Wand2,
  Zap,
} from "lucide-react";
import { ThreeOrbitStage } from "@/ThreeOrbitStage";
import { CommandPalette } from "@/CommandPalette";
import { AddEntryDrawer } from "@/AddEntryDrawer";
import {
  AE_EXPRESSIONS,
  AE_GROUPS,
  AE_TOP10,
  FINDER_APP,
  MERT_APPS,
  MERT_SCENARIOS,
  PIPELINE_STAGES,
  PREMIERE_CHAPTERS,
  PREMIERE_KEYS,
  UI_PICKER_TASKS,
  UI_STACK_ITEMS,
  type CustomEntry,
  type FinderDemoFile,
  type TabId,
} from "@/hubData";
import { cn } from "@/utils";

const STORAGE_KEY = "profaj_videocular_custom_entries_v1";

const TABS: Array<{ id: TabId; label: string; icon: typeof Film }> = [
  { id: "pipeline", label: "Üretim Hattı", icon: Layers },
  { id: "finder", label: "Finder Etiket", icon: Tag },
  { id: "mert", label: "4'lü Mac Paketi", icon: Zap },
  { id: "uikit", label: "13'lü UI Kit", icon: Wand2 },
  { id: "premiere", label: "Premiere 2026 (25)", icon: Film },
  { id: "ae", label: "After Effects (70)", icon: Sparkles },
  { id: "deploy", label: "Ekip & Genişlet", icon: Rocket },
];

export default function App() {
  const [dark, setDark] = useState(true);
  const [activeTab, setActiveTab] = useState<TabId>("pipeline");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Interactive states
  const [activeStage, setActiveStage] = useState(1);
  const [finderMode, setFinderMode] = useState<"bottom" | "inline" | "island">("bottom");
  const [finderAutoNext, setFinderAutoNext] = useState(true);
  const [finderSelectedIdx, setFinderSelectedIdx] = useState(0);
  const [finderFiles, setFinderFiles] = useState<FinderDemoFile[]>(() =>
    FINDER_APP.demoFiles.map((f) => ({ ...f, tags: [...f.tags] }))
  );
  const [mertScenarioIdx, setMertScenarioIdx] = useState(0);
  const [uiPickerIdx, setUiPickerIdx] = useState(0);
  const [premiereSearch, setPremiereSearch] = useState("");
  const [premiereCat, setPremiereCat] = useState("Tümü");
  const [premiereKey, setPremiereKey] = useState("1");
  const [aeSearch, setAeSearch] = useState("");
  const [aeCat, setAeCat] = useState("Tümü");

  const [customEntries, setCustomEntries] = useState<CustomEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CustomEntry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customEntries));
    } catch {
      // ignore storage quota
    }
  }, [customEntries]);

  const copyText = useCallback((text: string, label?: string) => {
    const done = () => toast.success(`Kopyalandı: ${label || text.slice(0, 42)}`);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      });
    }
  }, []);

  const applyFinderTag = useCallback(
    (colorKey: string, multiMode: boolean) => {
      setFinderFiles((prev) =>
        prev.map((f, idx) => {
          if (idx !== finderSelectedIdx) return f;
          if (colorKey === "0") return { ...f, tags: [] };
          if (multiMode) {
            const exists = f.tags.includes(colorKey);
            return { ...f, tags: exists ? f.tags.filter((t) => t !== colorKey) : [...f.tags, colorKey] };
          }
          if (f.tags.length === 1 && f.tags[0] === colorKey) return { ...f, tags: [] };
          return { ...f, tags: [colorKey] };
        })
      );
      if (finderAutoNext && colorKey !== "0" && !multiMode) {
        setFinderSelectedIdx((i) => (i + 1) % FINDER_APP.demoFiles.length);
      }
    },
    [finderAutoNext, finderSelectedIdx]
  );

  // Finder keyboard support when on Finder tab
  useEffect(() => {
    if (activeTab !== "finder" || cmdOpen || drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes((document.activeElement?.tagName || "").toUpperCase())) return;
      if (e.key >= "1" && e.key <= "7") {
        e.preventDefault();
        applyFinderTag(e.key, e.altKey);
      } else if (e.key === "0") {
        e.preventDefault();
        applyFinderTag("0", false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setFinderSelectedIdx((i) => (i + 1) % finderFiles.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFinderSelectedIdx((i) => (i - 1 + finderFiles.length) % finderFiles.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeTab, applyFinderTag, cmdOpen, drawerOpen, finderFiles.length]);

  const handleSelectOrbitNode = useCallback((tab: TabId) => {
    setActiveTab(tab);
  }, []);

  const handleAddEntry = (entry: CustomEntry) => {
    setCustomEntries((prev) => [entry, ...prev]);
    toast.success(`Yeni ekip kaydı eklendi: ${entry.title}`);
    setActiveTab(entry.cat);
  };

  const handleExportJson = () => {
    const payload = {
      name: "Videocular • Profaj Video Ekibi Referans Merkezi",
      exportedAt: new Date().toISOString(),
      finderApp: FINDER_APP,
      mertApps: MERT_APPS,
      uiStack: UI_STACK_ITEMS,
      premiereChaptersCount: PREMIERE_CHAPTERS.length,
      aeGroupsCount: AE_GROUPS.length,
      customEntries,
    };
    copyText(JSON.stringify(payload, null, 2), "Tüm Hub Verisi (JSON)");
  };

  // Merged chapters with custom additions
  const filteredPremiere = useMemo(() => {
    const customP = customEntries
      .filter((e) => e.cat === "premiere")
      .map((e, i) => ({
        no: 26 + i,
        ts: "Ekip",
        cat: "Jump Cut & Kurgu",
        title: e.title,
        note: e.desc + (e.tag ? ` • ${e.tag}` : ""),
      }));
    const all = [...customP, ...PREMIERE_CHAPTERS];
    const q = premiereSearch.trim().toLowerCase();
    return all.filter((c) => {
      if (premiereCat !== "Tümü" && c.cat !== premiereCat) return false;
      if (q && !(c.title + " " + c.note + " " + c.cat).toLowerCase().includes(q)) return false;
      return true;
    });
  }, [customEntries, premiereCat, premiereSearch]);

  const filteredAeGroups = useMemo(() => {
    const customAe = customEntries.filter((e) => e.cat === "ae");
    const baseGroups =
      customAe.length > 0
        ? [
            {
              cat: "Ekip Özel Tarifleri",
              range: `${customAe.length} yeni kayıt`,
              items: customAe.map((e) => ({
                ch: "Özel",
                ts: e.addedAt,
                title: e.title,
                detail: e.desc + (e.tag ? ` • ${e.tag}` : ""),
              })),
            },
            ...AE_GROUPS,
          ]
        : AE_GROUPS;
    const q = aeSearch.trim().toLowerCase();
    return baseGroups
      .filter((g) => aeCat === "Tümü" || g.cat === aeCat)
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (it) => !q || (it.title + " " + it.detail + " " + it.ch + " " + g.cat).toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [aeCat, aeSearch, customEntries]);

  const colorMap = useMemo(() => Object.fromEntries(FINDER_APP.colors.map((c) => [c.key, c])), []);
  const currentStage = PIPELINE_STAGES.find((s) => s.step === activeStage) || PIPELINE_STAGES[0];
  const activePremiereKey = PREMIERE_KEYS.find((k) => k.key === premiereKey) || PREMIERE_KEYS[0];
  const activeUiPick = UI_PICKER_TASKS[uiPickerIdx];
  const activeMertScenario = MERT_SCENARIOS[mertScenarioIdx];

  const renderFinderBar = () => {
    const curFile = finderFiles[finderSelectedIdx];
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 py-2">
        <span className="text-xs font-medium text-muted-foreground">1 öğe seçili • {curFile.name}</span>
        <div className="flex flex-wrap items-center gap-2">
          {FINDER_APP.colors.map((c) => (
            <button
              key={c.key}
              onClick={(e) => {
                e.stopPropagation();
                applyFinderTag(c.key, e.altKey);
              }}
              title={`${c.name} (Control+${c.key}) • ${c.usage}`}
              className="h-[18px] w-[18px] rounded-full border-2 border-foreground/30 transition-transform hover:scale-125 cursor-pointer"
              style={{ backgroundColor: c.hex }}
            />
          ))}
          <span className="h-4 w-px bg-border" />
          <button
            onClick={(e) => {
              e.stopPropagation();
              applyFinderTag("0", false);
            }}
            className="rounded-md border border-border bg-content px-2 py-0.5 text-xs hover:bg-accent cursor-pointer"
          >
            ✕ Temizle
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setFinderAutoNext((v) => !v);
            }}
            className={cn(
              "rounded-md border px-2 py-0.5 text-xs font-semibold cursor-pointer",
              finderAutoNext
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-content text-muted-foreground"
            )}
          >
            ↓ Sonrakine Geç: {finderAutoNext ? "AÇIK" : "KAPALI"}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster richColors position="bottom-right" theme={dark ? "dark" : "light"} />
      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} onJump={setActiveTab} onCopy={copyText} />
      <AddEntryDrawer open={drawerOpen} onOpenChange={setDrawerOpen} onAdd={handleAddEntry} />

      <div className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6">
        {/* TOP HEADER */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-base font-extrabold text-primary-foreground shadow-sm">
              V
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight">Videocular</h1>
                <span className="rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                  Profaj Video Ekibi Referans Merkezi
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Three.js 3D • Finder Renk Çubuğu • Kule, Fantom, Tezgah, Çakı • 13'lü UI Ekosistemi • Premiere 2026 &amp; After Effects
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setCmdOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Hızlı Ara</span>
              <span className="kbd-key inline-flex items-center gap-0.5">
                <CommandIcon className="h-3 w-3" />K
              </span>
            </button>

            <button
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Yeni Kayıt
            </button>

            <button
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-medium hover:bg-accent cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              JSON
            </button>

            <button
              onClick={() => setDark((d) => !d)}
              title="Tema değiştir"
              className="rounded-xl border border-border bg-card p-2 text-foreground hover:bg-accent cursor-pointer"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* ANIMATED NUMBERFLOW METRICS BAR */}
        <section className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            { label: "Profaj Mac Uygulaması", val: 5, suffix: " App", note: "Finder + 4'lü Paket Güncel" },
            { label: "Modern UI Ekosistemi", val: 13 + customEntries.filter((c) => c.cat === "uikit").length, suffix: " Kit", note: "shadcn + 5 Registry + MCP" },
            { label: "Premiere Pro 2026", val: 25 + customEntries.filter((c) => c.cat === "premiere").length, suffix: " Bölüm", note: "Jump Cut • Lumetri • Export" },
            { label: "After Effects Master", val: 70 + customEntries.filter((c) => c.cat === "ae").length, suffix: " Bölüm", note: "6 Expression • Top 10 Efekt" },
          ].map((m) => (
            <div key={m.label} className="rounded-xl border border-border bg-card px-3.5 py-2.5">
              <div className="text-xs text-muted-foreground">{m.label}</div>
              <div className="mt-0.5 flex items-baseline gap-1 text-xl font-extrabold tracking-tight">
                <NumberFlow value={m.val} />
                <span className="text-xs font-semibold text-primary">{m.suffix}</span>
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">{m.note}</div>
            </div>
          ))}
        </section>

        {/* REAL THREE.JS 3D INTERACTIVE ORBIT HERO */}
        <ThreeOrbitStage activeTab={activeTab} dark={dark} onSelectNode={handleSelectOrbitNode} />

        {/* MOTION SPRING NAVIGATION TABS */}
        <nav className="flex flex-wrap gap-2" role="tablist">
          {TABS.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={cn(
                  "relative inline-flex items-center gap-1.5 rounded-xl border border-border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  isActive ? "border-primary text-primary-foreground" : "bg-card text-foreground hover:bg-accent"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTabPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-xl bg-primary"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </nav>

        {/* TAB PANELS WITH MOTION TRANSITION */}
        <AnimatePresence mode="wait">
          <motion.main
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-4 pb-8"
          >
            {/* 1. ÜRETİM HATTI */}
            {activeTab === "pipeline" && (
              <>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                  {PIPELINE_STAGES.map((s) => (
                    <button
                      key={s.step}
                      onClick={() => setActiveStage(s.step)}
                      className={cn(
                        "rounded-xl border p-3 text-left transition cursor-pointer",
                        s.step === activeStage
                          ? "border-primary bg-primary text-primary-foreground shadow-sm"
                          : "border-border bg-card text-foreground hover:bg-accent"
                      )}
                    >
                      <div className="font-mono text-xs opacity-80">ADIM 0{s.step}</div>
                      <div className="mt-1 text-xs font-bold leading-snug">{s.title}</div>
                      <div className="mt-1 truncate text-xs opacity-75">{s.tool}</div>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                  <div className="space-y-4 rounded-2xl border border-border bg-card p-5 lg:col-span-2">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="rounded-md border border-border bg-content px-2 py-0.5 font-mono text-xs text-muted-foreground">
                          ADIM 0{currentStage.step} / 06
                        </span>
                        <h2 className="mt-1.5 text-base font-bold">
                          {currentStage.title} — {currentStage.tool}
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">{currentStage.summary}</p>
                      </div>
                      <button
                        onClick={() => setActiveTab(currentStage.tab)}
                        className="rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 cursor-pointer"
                      >
                        İlgili Modüle Git →
                      </button>
                    </div>

                    <div className="space-y-2">
                      {currentStage.actions.map((a, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 rounded-xl border border-border bg-content p-3">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
                            {idx + 1}
                          </span>
                          <span className="text-xs leading-relaxed">{a}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-content p-3">
                      <code className="font-mono text-xs">{currentStage.command}</code>
                      <button
                        onClick={() => copyText(currentStage.command, currentStage.title)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-medium hover:bg-accent cursor-pointer"
                      >
                        <Copy className="h-3 w-3" /> Kopyala
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
                    <h3 className="text-sm font-bold">Doğrulanmış Stüdyo Sürümleri</h3>
                    <p className="text-xs text-muted-foreground">Mac kurulumları ve Google Drive manifestleriyle canlı eşleştirildi:</p>
                    <div className="space-y-2 text-xs">
                      {[
                        { name: "🏷️ Finder Renk Çubuğu", ver: "v1.3.2" },
                        { name: "🗼 Kule (Mert)", ver: "v1.17" },
                        { name: "👻 Fantom (Mert)", ver: "v3.19" },
                        { name: "🧰 Tezgah (Mert)", ver: "v2.20" },
                        { name: "⚙️ Çakı (Mert)", ver: "v2.19" },
                        { name: "🧩 13'lü UI + 95 Ders", ver: "Aktif" },
                      ].map((row) => (
                        <div key={row.name} className="flex items-center justify-between rounded-xl border border-border bg-content p-2.5">
                          <span className="font-semibold">{row.name}</span>
                          <span className="inline-flex items-center gap-1 font-mono text-emerald-500">
                            {row.ver} <Check className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* 2. FINDER RENK ÇUBUĞU */}
            {activeTab === "finder" && (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="space-y-4 rounded-2xl border border-border bg-card p-5 lg:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold">🏷️ {FINDER_APP.name} • Canlı Eleme Simülatörü</h2>
                      <p className="text-xs text-muted-foreground">
                        Renk noktasına tıkla (<span className="kbd-key">⌥ Option</span> + tık çoklu renk). Klavyede <span className="kbd-key">1–7</span>, <span className="kbd-key">0</span> ve <span className="kbd-key">↑/↓</span> çalışır!
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {FINDER_APP.modes.map((m) => (
                        <button
                          key={m.id}
                          onClick={() => setFinderMode(m.id as "bottom" | "inline" | "island")}
                          className={cn(
                            "rounded-lg border px-2.5 py-1 text-xs font-medium cursor-pointer",
                            finderMode === m.id
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-content text-foreground hover:bg-accent"
                          )}
                        >
                          {m.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Simulated macOS Finder Window */}
                  <div className="overflow-hidden rounded-xl border border-border bg-content">
                    <div className="flex items-center justify-between border-b border-border bg-card px-3 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                        <span className="ml-2 text-xs font-semibold text-muted-foreground">Recep_SSD / İşler / Görüntüler</span>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        Mod: {FINDER_APP.modes.find((m) => m.id === finderMode)?.name}
                      </span>
                    </div>

                    <div className="divide-y divide-border">
                      {finderFiles.map((f, idx) => {
                        const sel = idx === finderSelectedIdx;
                        return (
                          <div
                            key={f.name}
                            onClick={() => setFinderSelectedIdx(idx)}
                            className={cn(
                              "flex items-center justify-between gap-3 px-3 py-2.5 text-xs transition cursor-pointer",
                              sel ? "bg-primary/15" : "hover:bg-accent/60"
                            )}
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span className="font-mono text-muted-foreground">{sel ? "▶" : "•"}</span>
                              <span className={cn("truncate", sel ? "font-bold" : "font-medium")}>{f.name}</span>
                              <span className="flex flex-wrap items-center gap-1">
                                {f.tags.map((t) => (
                                  <span
                                    key={t}
                                    className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-1.5 py-0.5 text-[11px]"
                                  >
                                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colorMap[t].hex }} />
                                    {colorMap[t].name}
                                  </span>
                                ))}
                              </span>
                            </div>
                            <div className="flex shrink-0 items-center gap-3">
                              {finderMode === "inline" && sel && (
                                <span
                                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2 py-0.5"
                                  title="Satır İçi Ultra Minimal (46 px)"
                                >
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      applyFinderTag("1", e.altKey);
                                    }}
                                    className="h-3.5 w-3.5 rounded-full border border-white bg-[#FF453A] cursor-pointer"
                                  />
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      applyFinderTag("5", e.altKey);
                                    }}
                                    className="h-3.5 w-3.5 rounded-full border border-white bg-[#0A84FF] cursor-pointer"
                                  />
                                </span>
                              )}
                              <span className="font-mono text-muted-foreground">{f.dur}</span>
                              <span className="hidden font-mono text-muted-foreground sm:inline">{f.size}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className={cn("border-t border-border p-2.5", finderMode === "island" && "subtle-grid flex justify-center py-4")}>
                      {finderMode === "bottom" && renderFinderBar()}
                      {finderMode === "island" && <div className="w-full max-w-xl rounded-2xl shadow-lg">{renderFinderBar()}</div>}
                      {finderMode === "inline" && (
                        <div className="text-center text-xs text-muted-foreground">
                          Satır İçi Mod aktif: Seçili satırın sağ ucundaki Kırmızı/Mavi noktalara tıkla veya <span className="kbd-key">1–7</span> tuşlarını kullan.
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
                    {FINDER_APP.modes.map((m) => (
                      <div
                        key={m.id}
                        className={cn(
                          "space-y-1 rounded-xl border bg-content p-3",
                          finderMode === m.id ? "border-primary" : "border-border"
                        )}
                      >
                        <div className="text-xs font-bold">{m.name}</div>
                        <div className="text-xs font-medium text-primary">{m.badge}</div>
                        <p className="text-xs leading-relaxed text-muted-foreground">{m.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2.5 rounded-2xl border border-border bg-card p-4">
                    <h3 className="text-sm font-bold">Ekip Renk Standardı &amp; Kısayollar</h3>
                    <div className="space-y-1.5">
                      {FINDER_APP.colors.map((c) => (
                        <div key={c.key} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-content p-2 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: c.hex }} />
                            <span className="font-semibold">{c.name}</span>
                            <span className="text-muted-foreground">— {c.usage}</span>
                          </div>
                          <span className="kbd-key">⌃{c.key}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5 rounded-2xl border border-border bg-card p-4">
                    <h3 className="text-sm font-bold">Otomatik Güncelleme &amp; Yayın</h3>
                    <p className="text-xs text-muted-foreground">
                      Ortak NAS bağlıyken her <strong>30 dk</strong> otomatik kontrol eder ve tek tıkla günceller. Ofis dışı kurulum her zaman <strong>Google Drive → RecApp's</strong> klasöründedir.
                    </p>
                    <div className="break-all rounded-lg border border-border bg-content p-2.5 font-mono text-xs">{FINDER_APP.nasPath}</div>
                    <button
                      onClick={() => copyText(FINDER_APP.releaseCmd, "Finder Renk Çubuğu Yayın Komutu")}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-content py-2 text-xs font-semibold hover:bg-accent cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" /> Sürüm Yayınlama Komutunu Kopyala
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 3. MERT'İN 4'LÜ PAKETİ */}
            {activeTab === "mert" && (
              <>
                <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold">⚡ Hangi İş İçin Hangi Profaj Uygulaması?</h2>
                      <p className="text-xs text-muted-foreground">
                        İhtiyacını seç → doğru uygulama vurgulansın. Dördü de birbirine 8 px marjla manyetik yapışır (⌥ Option ile serbest ayar).
                      </p>
                    </div>
                    <span className="rounded-full border border-border bg-content px-2.5 py-1 font-mono text-xs text-emerald-500">
                      4/4 Drive ile Güncel ✓
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    {MERT_SCENARIOS.map((s, idx) => (
                      <button
                        key={s.q}
                        onClick={() => setMertScenarioIdx(idx)}
                        className={cn(
                          "rounded-xl border p-3 text-left text-xs transition cursor-pointer",
                          idx === mertScenarioIdx
                            ? "border-primary bg-primary font-semibold text-primary-foreground"
                            : "border-border bg-content text-foreground hover:bg-accent"
                        )}
                      >
                        {s.q}
                      </button>
                    ))}
                  </div>
                  <div className="rounded-xl border border-primary/40 bg-content p-3 text-xs">
                    <strong>Önerilen Akış:</strong> {activeMertScenario.tip}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {MERT_APPS.map((a) => {
                    const hl = activeMertScenario.appId === a.id;
                    return (
                      <div
                        key={a.id}
                        className={cn(
                          "space-y-3 rounded-2xl border bg-card p-5 transition",
                          hl ? "border-primary ring-1 ring-primary" : "border-border"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: a.color }} />
                              <h3 className="text-base font-bold">{a.name}</h3>
                              <span className="rounded-md border border-border bg-content px-2 py-0.5 font-mono text-xs">{a.version}</span>
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">{a.role}</p>
                          </div>
                          <span className="font-mono text-[11px] text-muted-foreground">{a.bundle}</span>
                        </div>
                        <div className="rounded-xl border border-border bg-content p-2.5 text-xs">
                          <span className="font-semibold">Ne zaman aç:</span> {a.whenToUse}
                        </div>
                        <ul className="space-y-1.5 text-xs">
                          {a.features.map((f) => (
                            <li key={f} className="flex items-start gap-2">
                              <span style={{ color: a.color }}>▸</span>
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* 4. 13'LÜ UI EKOSİSTEMİ */}
            {activeTab === "uikit" && (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="space-y-4 rounded-2xl border border-border bg-card p-5 lg:col-span-2">
                  <div>
                    <h2 className="text-base font-bold">🧩 İnteraktif UI Kütüphane Seçici (pick-ui-library + 5 Registry)</h2>
                    <p className="text-xs text-muted-foreground">
                      Bu portalın kendisi bile kurduğumuz Three.js + Sonner + cmdk + Vaul + NumberFlow + Motion + Tailwind v4 stack'i ile çalışıyor!
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {UI_PICKER_TASKS.map((t, idx) => (
                      <button
                        key={t.pick}
                        onClick={() => setUiPickerIdx(idx)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1.5 text-xs transition cursor-pointer",
                          idx === uiPickerIdx
                            ? "border-primary bg-primary font-semibold text-primary-foreground"
                            : "border-border bg-content text-foreground hover:bg-accent"
                        )}
                      >
                        {t.task}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5 rounded-xl border border-primary/50 bg-content p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-primary">Seçim: {activeUiPick.pick}</span>
                      <span className="font-mono text-xs text-muted-foreground">Ana Proje: Araclar/ui-kit</span>
                    </div>
                    <p className="text-xs leading-relaxed">{activeUiPick.reason}</p>
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card p-2.5">
                      <code className="truncate font-mono text-xs">{activeUiPick.cmd}</code>
                      <button
                        onClick={() => copyText(activeUiPick.cmd, activeUiPick.pick)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-content px-2.5 py-1 text-xs font-medium hover:bg-accent cursor-pointer"
                      >
                        <Copy className="h-3 w-3" /> Kopyala
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                    {UI_STACK_ITEMS.map((it) => (
                      <a
                        key={it.name}
                        href={it.url}
                        target="_blank"
                        rel="noreferrer"
                        className="space-y-0.5 rounded-xl border border-border bg-content p-2.5 transition hover:border-primary"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-bold">{it.name}</span>
                          <span className="rounded border border-border bg-card px-1.5 py-0.5 text-[11px] text-muted-foreground">
                            {it.type}
                          </span>
                        </div>
                        <div className="truncate font-mono text-[11px] text-muted-foreground">{it.pkg}</div>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
                    <h3 className="text-sm font-bold">Tek Komut: ui-stack-kur</h3>
                    <p className="text-xs text-muted-foreground">
                      Herhangi bir yeni veya mevcut proje klasöründe çalıştır; 5 registry ve 7 çekirdek NPM paketi otomatik bağlansın.
                    </p>
                    <div className="space-y-2">
                      {[
                        { lbl: "Sadece 5 registry ekle", cmd: "ui-stack-kur" },
                        { lbl: "Registry + 7 NPM paketi kur", cmd: "ui-stack-kur --install" },
                        { lbl: "21st.dev MCP anahtarını bağla", cmd: 'ui-stack-kur --21st-key "<API_KEY>"' },
                      ].map((c) => (
                        <div key={c.lbl} className="space-y-1 rounded-xl border border-border bg-content p-2.5">
                          <div className="text-xs text-muted-foreground">{c.lbl}</div>
                          <div className="flex items-center justify-between gap-2">
                            <code className="truncate font-mono text-xs">{c.cmd}</code>
                            <button
                              onClick={() => copyText(c.cmd, c.lbl)}
                              className="rounded border border-border bg-card px-2 py-0.5 text-xs hover:bg-accent cursor-pointer"
                            >
                              Kopyala
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 5. PREMIERE PRO 2026 */}
            {activeTab === "premiere" && (
              <>
                <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold">🎞️ Premiere Pro 2026 • Hızlı Kurgu Klavyesi &amp; 25 Bölüm</h2>
                      <p className="text-xs text-muted-foreground">Bir tuşa tıkla → kurgu masasında tam ne işe yaradığını gör.</p>
                    </div>
                    <span className="rounded-lg border border-border bg-content px-2.5 py-1 font-mono text-xs">Auto Save: 3 dk • 25 Sürüm</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PREMIERE_KEYS.map((k) => (
                      <button
                        key={k.key}
                        onClick={() => setPremiereKey(k.key)}
                        className={cn(
                          "rounded-xl border px-3 py-2 font-mono text-xs font-bold transition cursor-pointer",
                          k.key === premiereKey
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-content text-foreground hover:bg-accent"
                        )}
                      >
                        {k.key} <span className="ml-1 font-sans font-normal opacity-80">{k.name.split(" (")[0]}</span>
                      </button>
                    ))}
                  </div>
                  <div className="rounded-xl border border-border bg-content p-3 text-xs">
                    <strong className="text-primary">
                      [{activePremiereKey.key}] {activePremiereKey.name}:
                    </strong>{" "}
                    {activePremiereKey.desc}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={premiereSearch}
                    onChange={(e) => setPremiereSearch(e.target.value)}
                    placeholder="25 bölümde ara (ör: Lumetri, Jump Cut, 126 Mbps, Object Mask)..."
                    className="min-w-[220px] flex-1 rounded-xl border border-border bg-card px-3.5 py-2 text-xs outline-none focus:border-primary"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {["Tümü", "Kurulum & Ayarlar", "Jump Cut & Kurgu", "Ses & Miksaj", "Renk & Lumetri", "Maske & Altyazı", "Reels & Export"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setPremiereCat(cat)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1.5 text-xs cursor-pointer",
                          premiereCat === cat
                            ? "border-primary bg-primary font-semibold text-primary-foreground"
                            : "border-border bg-card text-foreground hover:bg-accent"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {filteredPremiere.map((c) => (
                    <div key={`${c.no}-${c.title}`} className="space-y-1.5 rounded-xl border border-border bg-card p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded border border-border bg-content px-1.5 py-0.5 font-mono text-xs">
                          #{String(c.no).padStart(2, "0")} • {c.ts}
                        </span>
                        <span className="text-xs text-muted-foreground">{c.cat}</span>
                      </div>
                      <div className="text-xs font-bold">{c.title}</div>
                      <p className="text-xs leading-relaxed text-muted-foreground">{c.note}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* 6. AFTER EFFECTS */}
            {activeTab === "ae" && (
              <>
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                  <div className="space-y-3 rounded-2xl border border-border bg-card p-5 lg:col-span-2">
                    <h2 className="text-base font-bold">✨ Tek Tıkla Kopyalanabilir After Effects Expression Kodları</h2>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {AE_EXPRESSIONS.map((ex) => (
                        <div key={ex.name} className="flex flex-col justify-between space-y-1.5 rounded-xl border border-border bg-content p-3">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold">{ex.name}</span>
                              <button
                                onClick={() => copyText(ex.code, ex.name)}
                                className="inline-flex shrink-0 items-center gap-1 rounded border border-border bg-card px-2 py-0.5 text-xs hover:bg-accent cursor-pointer"
                              >
                                <Copy className="h-3 w-3" /> Kopyala
                              </button>
                            </div>
                            <div className="mt-0.5 text-[11px] text-muted-foreground">{ex.where}</div>
                          </div>
                          <pre className="m-0 overflow-x-auto rounded-lg border border-border bg-card p-2 font-mono text-[11px]">
                            {ex.code}
                          </pre>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
                    <h3 className="text-sm font-bold">🏆 After Effects En İyi 10 Stok Efekt</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {AE_TOP10.map((ef) => (
                        <span key={ef} className="rounded-lg border border-border bg-content px-2.5 py-1 text-xs font-medium">
                          {ef}
                        </span>
                      ))}
                    </div>
                    <div className="space-y-1 rounded-xl border border-border bg-content p-3 text-xs text-muted-foreground">
                      <div className="font-bold text-foreground">Profaj AE 2027 Kalkanı:</div>
                      <div>• <code className="font-mono">ae-jsx</code> içinde <code className="font-mono">save/purge/open</code> öncesi <code className="font-mono">endUndoGroup()</code> kapat.</div>
                      <div>• Şeffaf UI/başlık kartlarında hızlı <code className="font-mono">qtrle</code> .mov veya ProRes 4444 (RGB+Alpha) kullan.</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={aeSearch}
                    onChange={(e) => setAeSearch(e.target.value)}
                    placeholder="70 bölümde ara (ör: Roto Brush, Lockdown, Saber, Graph Editor, Holomatrix)..."
                    className="min-w-[220px] flex-1 rounded-xl border border-border bg-card px-3.5 py-2 text-xs outline-none focus:border-primary"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {["Tümü", ...AE_GROUPS.map((g) => g.cat)].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setAeCat(cat)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1.5 text-xs cursor-pointer",
                          aeCat === cat
                            ? "border-primary bg-primary font-semibold text-primary-foreground"
                            : "border-border bg-card text-foreground hover:bg-accent"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredAeGroups.map((g) => (
                    <div key={g.cat} className="space-y-3 rounded-2xl border border-border bg-card p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2">
                        <h3 className="text-sm font-bold">{g.cat}</h3>
                        <span className="font-mono text-xs text-muted-foreground">{g.range}</span>
                      </div>
                      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
                        {g.items.map((it) => (
                          <div key={`${it.ch}-${it.title}`} className="space-y-1 rounded-xl border border-border bg-content p-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-xs font-semibold text-primary">Bölüm {it.ch}</span>
                              <span className="font-mono text-xs text-muted-foreground">{it.ts}</span>
                            </div>
                            <div className="text-xs font-bold">{it.title}</div>
                            <p className="text-xs leading-relaxed text-muted-foreground">{it.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* 7. EKİP & GENİŞLET */}
            {activeTab === "deploy" && (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
                  <h2 className="text-base font-bold">🚀 Canlı Mimari &amp; Sürekli Genişletme</h2>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Bu portal <strong>GitHub (<code className="font-mono">recep-profaj/videocular</code>)</strong> + <strong>Vercel (<code className="font-mono">Videocular</code>)</strong> üzerinde canlı yayınlanır. <code className="font-mono">src/data/hubData.ts</code> dosyasına yeni bir uygulama, efekt veya eğitim eklendiği an otomatik güncellenir.
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="rounded-xl border border-border bg-content p-3">
                      <strong>⌘K Hızlı Arama (cmdk):</strong> Klavyeden <span className="kbd-key">⌘K</span> basıp tüm Mac uygulamaları, 13 UI kiti, 25 Premiere ve 70 AE dersi içinde anında arama yapabilirsin.
                    </div>
                    <div className="rounded-xl border border-border bg-content p-3">
                      <strong>Gerçek Three.js WebGL Sahnesi:</strong> Üstteki 3D yörüngedeki 5 küreden birine tıkla → kamera yumuşakça odaklanır ve ilgili sekme açılır.
                    </div>
                    <div className="rounded-xl border border-border bg-content p-3">
                      <strong>Yerel Kalıcılık + JSON Export:</strong> Sağ üstteki <strong>+ Yeni Kayıt</strong> çekmecesinden (Vaul) eklenen notlar tarayıcıda saklanır ve tek tıkla JSON kopyalanır.
                    </div>
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold">Ekip Tarafından Eklenen Kayıtlar ({customEntries.length})</h3>
                    <button
                      onClick={() => setDrawerOpen(true)}
                      className="rounded-lg bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground cursor-pointer"
                    >
                      + Yeni Ekle
                    </button>
                  </div>
                  {customEntries.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
                      Henüz özel kayıt eklenmedi. Yeni bir kısayol, şablon veya araç notu eklemek için <strong>+ Yeni Ekle</strong> butonunu kullan.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {customEntries.map((item) => (
                        <div key={item.id} className="space-y-1 rounded-xl border border-border bg-content p-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold">{item.title}</span>
                            <span className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[11px]">{item.cat}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                          {item.tag && <code className="block pt-1 font-mono text-xs text-primary">{item.tag}</code>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
