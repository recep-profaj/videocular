import { useEffect } from "react";
import { Command } from "cmdk";
import { Search, Copy, ArrowRight } from "lucide-react";
import {
  AE_EXPRESSIONS,
  AE_GROUPS,
  MERT_APPS,
  PREMIERE_CHAPTERS,
  UI_PICKER_TASKS,
  type TabId,
} from "@/hubData";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onJump: (tab: TabId) => void;
  onCopy: (text: string, label: string) => void;
}

export function CommandPalette({ open, onOpenChange, onJump, onCopy }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-background/75 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Videocular Hızlı Komut Paleti">
          <div className="flex items-center gap-2 border-b border-border px-3.5 py-2.5">
            <Search className="h-4 w-4 text-muted-foreground shrink-0" />
            <Command.Input
              autoFocus
              placeholder="Ara: Finder, Fantom, Kule, Sonner, Jump Cut, Roto Brush, Wiggle..."
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <span className="kbd-key">ESC</span>
          </div>

          <Command.List className="max-h-[380px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-xs text-muted-foreground">
              Eşleşen araç, ders veya expression bulunamadı.
            </Command.Empty>

            <Command.Group heading="Mac Uygulamaları">
              <Command.Item
                onSelect={() => {
                  onJump("finder");
                  onOpenChange(false);
                }}
              >
                <span>🏷️ Finder Renk Çubuğu v1.3.2 (Recep)</span>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
              </Command.Item>
              {MERT_APPS.map((a) => (
                <Command.Item
                  key={a.id}
                  value={`${a.name} ${a.role} ${a.version}`}
                  onSelect={() => {
                    onJump("mert");
                    onOpenChange(false);
                  }}
                >
                  <span>
                    ⚡ {a.name} <span className="text-xs text-muted-foreground">({a.version}) — {a.role}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="After Effects Expression Kodları (Tek Tık Kopyala)">
              {AE_EXPRESSIONS.map((ex) => (
                <Command.Item
                  key={ex.name}
                  value={`${ex.name} ${ex.where} ${ex.code}`}
                  onSelect={() => {
                    onCopy(ex.code, ex.name);
                    onOpenChange(false);
                  }}
                >
                  <span className="truncate">✨ {ex.name}</span>
                  <Copy className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="13'lü UI Kit Komutları">
              {UI_PICKER_TASKS.map((t) => (
                <Command.Item
                  key={t.pick}
                  value={`${t.task} ${t.pick} ${t.cmd}`}
                  onSelect={() => {
                    onCopy(t.cmd, t.pick);
                    onJump("uikit");
                    onOpenChange(false);
                  }}
                >
                  <span className="truncate">🧩 {t.pick} — {t.task}</span>
                  <Copy className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Premiere Pro 2026 (25 Bölüm)">
              {PREMIERE_CHAPTERS.map((c) => (
                <Command.Item
                  key={c.no}
                  value={`premiere ${c.title} ${c.note} ${c.cat}`}
                  onSelect={() => {
                    onJump("premiere");
                    onOpenChange(false);
                  }}
                >
                  <span className="truncate">🎞️ #{String(c.no).padStart(2, "0")} {c.title}</span>
                  <span className="font-mono text-xs text-muted-foreground">{c.ts}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="After Effects (70 Bölüm)">
              {AE_GROUPS.flatMap((g) =>
                g.items.map((it) => (
                  <Command.Item
                    key={`${g.cat}-${it.ch}`}
                    value={`ae after effects ${it.title} ${it.detail} ${g.cat}`}
                    onSelect={() => {
                      onJump("ae");
                      onOpenChange(false);
                    }}
                  >
                    <span className="truncate">⚡ Bölüm {it.ch}: {it.title}</span>
                    <span className="font-mono text-xs text-muted-foreground">{it.ts}</span>
                  </Command.Item>
                ))
              )}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
