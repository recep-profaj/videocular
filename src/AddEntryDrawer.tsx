import { useState, type FormEvent } from "react";
import { Drawer } from "vaul";
import { Plus, X } from "lucide-react";
import type { CustomEntry } from "@/hubData";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (entry: CustomEntry) => void;
}

export function AddEntryDrawer({ open, onOpenChange, onAdd }: Props) {
  const [cat, setCat] = useState<CustomEntry["cat"]>("premiere");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tag, setTag] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) return;
    onAdd({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      cat,
      title: title.trim(),
      desc: desc.trim(),
      tag: tag.trim(),
      addedAt: new Date().toLocaleString("tr-TR"),
    });
    setTitle("");
    setDesc("");
    setTag("");
    onOpenChange(false);
  };

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-background/70 backdrop-blur-xs" />
        <Drawer.Content className="fixed right-0 bottom-0 left-0 z-50 mx-auto max-w-xl rounded-t-2xl border border-border bg-card p-5 outline-none shadow-2xl">
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-border" />
          <div className="mb-4 flex items-center justify-between">
            <div>
              <Drawer.Title className="text-base font-bold text-foreground">
                Ekip Referansına Yeni Kayıt Ekle (Vaul Drawer)
              </Drawer.Title>
              <Drawer.Description className="text-xs text-muted-foreground">
                Eklenen notlar tarayıcıda kalıcı saklanır ve JSON olarak dışa aktarılabilir.
              </Drawer.Description>
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="rounded-lg border border-border p-1.5 text-muted-foreground hover:bg-accent cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Hedef Modül</label>
              <select
                value={cat}
                onChange={(e) => setCat(e.target.value as CustomEntry["cat"])}
                className="w-full rounded-xl border border-border bg-content px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
              >
                <option value="premiere">Premiere Pro 2026 Tarifi</option>
                <option value="ae">After Effects Tarifi / Expression</option>
                <option value="mert">Mac Uygulama İpucu</option>
                <option value="uikit">UI Kütüphane / Registry</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Başlık</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Örn: Reels İçin Hızlı 3D Kamera Geçişi"
                className="w-full rounded-xl border border-border bg-content px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Özet &amp; Uygulanış</label>
              <textarea
                required
                rows={3}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Kısayollar, sayısal ayarlar veya adım adım uygulama..."
                className="w-full rounded-xl border border-border bg-content px-3 py-2 text-xs text-foreground outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Komut / Kısayol (Opsiyonel)</label>
              <input
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="Örn: npx shadcn@latest add @magicui/marquee"
                className="w-full rounded-xl border border-border bg-content px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-primary"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="rounded-xl border border-border bg-content px-3.5 py-2 text-xs font-medium text-foreground hover:bg-accent cursor-pointer"
              >
                İptal
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Ekle ve Kaydet
              </button>
            </div>
          </form>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
