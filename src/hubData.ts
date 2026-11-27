export type TabId = "pipeline" | "finder" | "mert" | "uikit" | "premiere" | "ae" | "deploy";

export interface OrbitNode {
  id: string;
  label: string;
  sub: string;
  tab: TabId;
  color: string;
  angle: number;
  radius: number;
  y: number;
}

export interface PipelineStage {
  step: number;
  title: string;
  tool: string;
  tab: TabId;
  summary: string;
  actions: string[];
  command: string;
}

export interface FinderColor {
  key: string;
  name: string;
  hex: string;
  usage: string;
}

export interface FinderDemoFile {
  name: string;
  size: string;
  dur: string;
  tags: string[];
}

export interface MertApp {
  id: string;
  name: string;
  version: string;
  bundle: string;
  role: string;
  color: string;
  whenToUse: string;
  features: string[];
}

export interface CustomEntry {
  id: string;
  cat: "premiere" | "ae" | "mert" | "uikit";
  title: string;
  desc: string;
  tag: string;
  addedAt: string;
}

export const ORBIT_NODES: OrbitNode[] = [
  { id: "finder",   label: "Finder Etiket",   sub: "v1.3.2 • Recep",          tab: "finder",   color: "#FF453A", angle: 0.0,  radius: 2.35, y: 0.35 },
  { id: "mert",     label: "4'lü Mac Paketi", sub: "Kule•Fantom•Tezgah•Çakı", tab: "mert",     color: "#FF9F0A", angle: 1.25, radius: 2.65, y: -0.32 },
  { id: "uikit",    label: "13'lü UI Kit",    sub: "shadcn + 5 Registry",     tab: "uikit",    color: "#32D74B", angle: 2.51, radius: 2.40, y: 0.42 },
  { id: "premiere", label: "Premiere 2026",   sub: "25 Bölüm Rehber",         tab: "premiere", color: "#0A84FF", angle: 3.77, radius: 2.60, y: -0.25 },
  { id: "ae",       label: "After Effects",   sub: "70 Bölüm + Expressions",  tab: "ae",       color: "#BF5AF2", angle: 5.02, radius: 2.45, y: 0.24 }
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: 1,
    title: "Ham Çekim Eleme",
    tool: "Finder Renk Çubuğu v1.3.2",
    tab: "finder",
    summary: "Yüzlerce drone, A-Roll ve B-Roll dosyasını Premiere'e atmadan önce Finder içinde tek tuşla renk etiketleriyle ayır.",
    actions: [
      "Finder'da ham görüntü klasörünü aç, Space (Quick Look) ile büyük önizleme başlat.",
      "Alt Şerit veya Yüzen Ada'da '↓ Sonrakine Geç' butonunu aktif et.",
      "Control + 4 (Yeşil = Seçildi), Control + 1 (Kırmızı = Hatalı), Control + 3 (Sarı = B-Roll) ile boya; otomatik alttaki klibe geçsin.",
      "Üst üste ikinci renk gerekiyorsa Option + Tık veya Control + Option + 1..7 kullan."
    ],
    command: "Control + 1..7 (Tek Renk) | Control + 0 (Temizle) | ↓ Sonrakine Geç"
  },
  {
    step: 2,
    title: "Dosya, Görsel & Proxy Hazırlığı",
    tool: "Çakı v2.19 + Tezgah v2.20",
    tab: "mert",
    summary: "Kurgudan önce kaba kesimleri, 3 modlu toplu dosya adlandırmayı, AI dekupeyi ve görselden OCR metin kopyalamayı saniyelerde bitir.",
    actions: [
      "Çakı dairesel çarkına dosyaları bırak: 3 modlu Toplu Adlandırma, hızlı Video Kes, GIF Yap veya Proxy/Küçültme çalıştır.",
      "Tezgah'a marka görselini bırakıp Tek Tık AI Dekupe (arka plan silme) veya Apple Vision OCR ile görselden metin kopyala.",
      "Sık kullanılan logo, metin ve referansları Tezgah'ta Sabitle (60 sn TezgahRescue geri alma korumalı)."
    ],
    command: "Tezgah (Pano + AI Dekupe + OCR) • Çakı (Video Kes + GIF + 7z + Adlandır)"
  },
  {
    step: 3,
    title: "Hızlı Kurgu, Ses & Renk",
    tool: "Premiere Pro 2026 (25 Bölüm)",
    tab: "premiere",
    summary: "Auto Save (3 dk / 25 sürüm) kilidiyle başla; 1/2/Q/W Jump Cut, Synchronize ses eşleme ve Lumetri Scopes ile temiz kurgu çıkar.",
    actions: [
      "1 (Add Edit to All Tracks) + 2 (Ripple Delete) + Q/W ile sessizlikleri tek hareketle kes (müzik kanalını kilitle!).",
      "Kamera + harici mikrofonu sağ tık Synchronize ile eşle; müziği -22..-26 dB aralığına çek (Profaj VO kuralı: -18..-22 dB).",
      "Lumetri Scopes (0–255) eşliğinde Log → Rec.709, Creative Sharpen 20 ve Adjustment Layer ile toplu renk uygula.",
      "Reels/Shorts (1080×1920) için her 4–5 saniyede bir Scale (%115–%129) punch-in ile tempo koru."
    ],
    command: "1 (Hepsini Kes) • 2 (Ripple Delete) • Q / W • G (Audio Gain) • I / O"
  },
  {
    step: 4,
    title: "VFX, Tracking & Motion Graphics",
    tool: "After Effects (70 Bölüm)",
    tab: "ae",
    summary: "Roto Brush, 3D Camera Tracker, Lockdown yüz takibi, Speed Graph geçişleri ve 6 hazır Expression ile kurguyu üst lige taşı.",
    actions: [
      "Önizleme donarsa Preview > Cache Before Playback + Half/Quarter çözünürlük; ses yoksa Preferences > Audio Hardware kontrol et.",
      "Rotoscope için Full çözünürlükte Roto Brush + Freeze (Feather 13); 3D zemin yazısı için 3D Camera Tracker > Create Null and Camera.",
      "Yumuşak geçişlerde F9 + Speed Graph (çıkışta sağa, girişte sola dayalı tutamaçlar) + Motion Tile (Mirror Edges).",
      "Şeffaf çıktı için QuickTime Animation (qtrle) veya ProRes 4444 (RGB + Alpha) kullan."
    ],
    command: "A/P/S/R/T • U/UU • F9 • Ctrl+Shift+D (Böl) • Ctrl+Shift+C (Pre-compose)"
  },
  {
    step: 5,
    title: "İnteraktif Web, Motion UI & Sunum",
    tool: "13'lü Modern UI Ekosistemi",
    tab: "uikit",
    summary: "Müşteri sunumu, HyperFrames/Remotion sahnesi veya ekip içi araç yaparken 13 kütüphaneyi ve 5 registry'yi tek komutta çek.",
    actions: [
      "Önce pick-ui-library skill'iyle göreve en doğru tek kütüphaneyi seç (Toast→Sonner, Sayaç→NumberFlow, ⌘K→cmdk, Primitif→Base UI).",
      "Herhangi bir projede tek komutla 5 registry'yi (@magicui, @aceternity, @beautifului, @rareui, @shitui) bağla.",
      "shadcn veya magicui MCP üzerinden doğrudan bileşen kaynak kodunu projeye ekle."
    ],
    command: "ui-stack-kur --install && npx shadcn@latest add @magicui/blur-fade"
  },
  {
    step: 6,
    title: "RAM/Cache Hijyeni & Komuta Takibi",
    tool: "Fantom v3.19 + Kule v1.17",
    tab: "mert",
    summary: "Render sonrası şişen Adobe önbelleğini ve hayalet süreçleri temizle; tüm marka sohbetlerini ve görev sürelerini tek ekrandan izle.",
    actions: [
      "Fantom ile Premiere/AE Disk Cache, Media Cache, Preview ve boştaki hayalet 'aerender' süreçlerini temizle (aktif render varken kurgu dosyaları otomatik korunur).",
      "Kule ile aktif marka sohbetlerini (1M Context), görev zaman kaydını ve alt ajanları takip et.",
      "4'lü paket pencerelerini 8 px marjla ekran kenarına manyetik yapıştır (ince ayar için ⌥ Option basılı tut)."
    ],
    command: "Fantom (Cache + Hayalet Render Temizle) • Kule (1M Context + Görev)"
  }
];

export const FINDER_APP = {
  name: "Finder Renk Çubuğu",
  version: "v1.3.2 (build 6)",
  author: "Recep Rıdvan Kızılağaç • RecApp's",
  bundleId: "com.profaj.finder-renk-cubugu",
  nasPath: "/Volumes/Profaj__Team/Recep/FinderRenkCubugu",
  driveFolder: "Google Drive → RecApp's / Finder Renk Çubuğu",
  releaseCmd: 'APP_VERSION=1.3.3 BUILD_NUMBER=7 RELEASE_NOTES="Güncelleme notu" ./build.sh && ./publish-drive.sh',
  colors: [
    { key: "1", name: "Kırmızı", hex: "#FF453A", usage: "Hatalı / Çöp / Kullanma" },
    { key: "2", name: "Turuncu", hex: "#FF9F0A", usage: "Revize / Kontrol Gerekli" },
    { key: "3", name: "Sarı",    hex: "#FFD60A", usage: "B-Roll / Detay Plan" },
    { key: "4", name: "Yeşil",   hex: "#32D74B", usage: "Seçildi / Ana Kurgu" },
    { key: "5", name: "Mavi",    hex: "#0A84FF", usage: "Drone / Özel Açı" },
    { key: "6", name: "Mor",     hex: "#BF5AF2", usage: "VFX / After Effects" },
    { key: "7", name: "Gri",     hex: "#8E8E93", usage: "Arşiv / Yedek" }
  ] as FinderColor[],
  modes: [
    { id: "bottom", name: "Alt Şerit", badge: "Önerilen • İzin Gerekmez", desc: "Finder penceresinin altında klasör yolu şeridinin üstüne sabit oturur. Solda seçili dosya sayısı, sağda 7 renk + Temizle + ↓." },
    { id: "inline", name: "Satır İçi", badge: "Ultra Minimal (46 px)", desc: "Liste görünümünde seçili mavi satırın sağ ucunda yalnızca Kırmızı & Mavi ince beyaz çerçeveli noktalar halinde durur; dosya adıyla çakışmaz." },
    { id: "island", name: "Yüzen Ada", badge: "Sürüklenebilir Kapsül", desc: "Ekranın alt ortasında yüzen cam kapsül. Kompakt / Normal / Büyük boyut seçilebilir ve ekranda istenen yere sürüklenebilir." }
  ],
  demoFiles: [
    { name: "A001_Drone_Cephe_4K50.mov", size: "1.42 GB", dur: "00:18", tags: ["5"] },
    { name: "A002_Uzman_Roportaj_CamA.mov", size: "3.18 GB", dur: "02:44", tags: ["4"] },
    { name: "A003_Broll_Detay_Macro.mov", size: "640 MB", dur: "00:11", tags: ["3"] },
    { name: "A004_Odak_Kacti_Tekrar.mov", size: "485 MB", dur: "00:09", tags: ["1"] },
    { name: "A005_Logo_Track_VFX.mov", size: "910 MB", dur: "00:14", tags: ["6"] }
  ] as FinderDemoFile[]
};

export const MERT_APPS: MertApp[] = [
  {
    id: "kule",
    name: "Kule",
    version: "v1.17 (build 19)",
    bundle: "com.profaj.mackule",
    role: "Komuta, Görev Süresi & 1M Context Sohbet Merkezi",
    color: "#FF453A",
    whenToUse: "Aktif marka işlerini, Antigravity 1M Context sohbet doluluğunu ve alt ajan durumunu tek ekrandan izlemek istediğinde.",
    features: [
      "Aktif Proje Sohbetleri ve Ana Komuta Sohbeti canlı takibi",
      "Alt ajan (subagent) izleme ve görev zaman kaydı",
      "Gece Sessiz Modu ve ekranda sabitleme (Floating Panel)",
      "v1.17: Ekran kenarları ve Fantom/Tezgah/Çakı arasında 8 px manyetik pencere yapışması (⌥ Option ile serbest ayar)"
    ]
  },
  {
    id: "fantom",
    name: "Fantom",
    version: "v3.19 (build 31)",
    bundle: "com.profaj.mactemizleyici",
    role: "Adobe Cache, Video Proxy & Hayalet Render Temizleyici",
    color: "#FF9F0A",
    whenToUse: "Premiere/AE yavaşladığında, Mac diski Media Cache ile dolduğunda veya arkada takılı kalan hayalet render süreçleri RAM yediğinde.",
    features: [
      "Premiere Pro 2027, After Effects 2027, Media Encoder, Photoshop & Illustrator Disk/Media Cache ve Auto-Save temizliği",
      "Hayalet Süreç Avcısı: Boştaki 'aerender' ve Chrome pasif sekme video tamponlarını temizleyip RAM açar",
      "Akıllı Kurgu Kalkanı: Aktif render algıladığında kurgu ve önizleme dosyalarını otomatik korur",
      "v3.19: 8 px marjlı manyetik pencere yapışması + haptik hizalama"
    ]
  },
  {
    id: "tezgah",
    name: "Tezgah",
    version: "v2.20 (build 31)",
    bundle: "com.profaj.macaski",
    role: "Akıllı Pano, Geçici Dosya Rafı, AI Dekupe & Apple Vision OCR",
    color: "#32D74B",
    whenToUse: "Görselin arka planını 1 saniyede silmek, ekran görüntüsündeki metni kopyalamak veya kurguya atacağın dosyaları geçici rafta tutmak istediğinde.",
    features: [
      "Tek tıkla yerel AI Arka Plan Silme (AI Dekupe) ve Çiz & Kırp hızlı görsel editörü",
      "Apple Vision OCR: Herhangi bir görseldeki metni tarayıp anında panoya kopyalar",
      "Çoklu metin birleştirme, kalıcı Sabitleme ve TezgahRescue ile 60 saniye geri alma koruması",
      "v2.20: Aramaya odaklı hızlı açılış + 8 px manyetik yapışma"
    ]
  },
  {
    id: "caki",
    name: "Çakı",
    version: "v2.19 (build 30)",
    bundle: "com.profaj.maccark",
    role: "Dairesel Çarklı Çok Amaçlı Medya, Video Kes, GIF & Arşiv İsviçre Çakısı",
    color: "#0A84FF",
    whenToUse: "Premiere açmadan hızlı video kesmek, GIF üretmek, ses ayırmak/indirmek, proxy küçültmek, 7z/ZIP arşivlemek veya toplu adlandırma yapmak istediğinde.",
    features: [
      "Dairesel Çark (Dilime Bırak): Video Kes & Kaydet, GIF Yap, Proxy/Küçültme, Ses İndir",
      "3 modlu Toplu Dosya Adlandırma aracı (çekim günlerini standartlaştırmak için ideal)",
      "PDF araçları ve gömülü 7zz motoruyla yüksek sıkıştırmalı arşivleme",
      "v2.19: Ekranda sabitleme + diğer 3 Profaj uygulamasıyla 8 px manyetik snap"
    ]
  }
];

export const MERT_SCENARIOS = [
  { q: "Premiere/AE şişti, RAM veya disk doldu", appId: "fantom", tip: "Fantom'u aç → 'Hayalet Süreçler' ve 'Adobe Media/Disk Cache' kartlarını temizle. Aktif render varsa dosyaların otomatik korunur." },
  { q: "Görselden arka plan silmem veya metin almam lazım", appId: "tezgah", tip: "Görseli Tezgah paneline bırak → Tek tıkla 'AI Dekupe' veya 'OCR (Yazıyı Kopyala)' çalıştır." },
  { q: "Premiere açmadan klip kesip GIF veya toplu isim yapacağım", appId: "caki", tip: "Dosyaları Çakı çarkının ilgili dilimine bırak → 'Video Kes', 'GIF Yap' veya '3 Modlu Toplu Adlandır' anında halleder." },
  { q: "Hangi markada hangi sohbet/görev açık, 1M Context ne durumda?", appId: "kule", tip: "Kule panelini ekran kenarına manyetik sabitle → aktif marka sohbetlerini, alt ajanları ve görev süresini canlı gör." }
];

export const UI_PICKER_TASKS = [
  { task: "Dialog, Popover, Select, Menu (Erişilebilir Primitif)", pick: "Base UI (@base-ui/react)", reason: "Stilsiz, modern, focus-trap ve klavye erişilebilirliğini kusursuz çözen birincil primitif kütüphanesi.", cmd: "npm install @base-ui/react" },
  { task: "Toast / Bildirim Mesajları", pick: "Sonner (sonner)", reason: "Elle veya modal ile toast yapma; Sonner yığılma, kaydırma ve promise durumlarını hazır verir.", cmd: "npm install sonner" },
  { task: "Mobil & Masaüstü Drawer / Bottom Sheet", pick: "Vaul (vaul)", reason: "iOS hissi veren dokunmatik sürüklemeli alt çekmece bileşeni (bu sitedeki + Yeni Kayıt paneli de Vaul kullanır!).", cmd: "npm install vaul" },
  { task: "⌘K Komut Menüsü / Hızlı Arama Paleti", pick: "cmdk (cmdk)", reason: "Hızlı filtreleme, klavye navigasyonu ve grup yönetimi (bu sitede ⌘K basıp canlı dene!).", cmd: "npm install cmdk" },
  { task: "Animasyonlu Sayılar, Fiyatlar, İstatistik Sayaçları", pick: "NumberFlow (@number-flow/react)", reason: "Metni baştan render etmek yerine her rakamı mekanik tambur gibi akıcı kaydırır.", cmd: "npm install @number-flow/react" },
  { task: "Klasik shadcn / Radix Tabanlı Standart Bileşenler", pick: "shadcn/ui + Radix (radix-ui)", reason: "Kaynak kodu doğrudan projene kopyalanır, tam tasarım kontrolü verir.", cmd: "npx shadcn@latest add button dialog" },
  { task: "Hero, Kayan Şerit (Marquee), BlurFade, Bento Efektleri", pick: "Magic UI (@magicui + MCP)", reason: "Yüksek kaliteli motion/Tailwind pazarlama bileşenleri; global magicui MCP ile otomatik aranır.", cmd: "npx shadcn@latest add @magicui/blur-fade" },
  { task: "Dramatik Spotlight, 3D Kart & İleri Landing Efektleri", pick: "Aceternity UI (@aceternity)", reason: "Lansman sayfaları ve çarpıcı sunumlar için göz alıcı hazır efekt blokları.", cmd: "npx shadcn@latest add @aceternity/spotlight" },
  { task: "Modern Dashboard & AI-Native Arayüz Blokları", pick: "Beautiful UI (@beautifului)", reason: "Temiz, modern arayüz sistemleri ve shadcn uyumlu tasarım blokları.", cmd: "npx shadcn@latest add @beautifului/button" },
  { task: "Sıra Dışı Mikro-Animasyonlu Buton & Kartlar", pick: "RareUI (@rareui / @shitui)", reason: "Motion tabanlı yüksek karakterli mikro etkileşim bileşenleri.", cmd: "npx shadcn@latest add @rareui/utils" },
  { task: "Topluluk Tasarım Mühendisliği Pazarı & Hızlı Arama", pick: "21st.dev (@21st-dev/cli + MCP)", reason: "Onlarca tasarım mühendisinin bileşenlerini tek yerden keşfet ve indir.", cmd: "ui-stack-kur --21st-key <API_KEY>" }
];

export const UI_STACK_ITEMS = [
  { name: "shadcn/ui", type: "CLI + MCP", pkg: "shadcn v4.23.1", url: "https://ui.shadcn.com" },
  { name: "Base UI", type: "Primitif", pkg: "@base-ui/react v1.9.0", url: "https://base-ui.com" },
  { name: "Radix", type: "Primitif", pkg: "radix-ui v1.8.1", url: "https://www.radix-ui.com" },
  { name: "Sonner", type: "Toast", pkg: "sonner v2.0.8", url: "https://sonner.emilkowal.ski" },
  { name: "Vaul", type: "Drawer", pkg: "vaul v1.1.2", url: "https://vaul.emilkowal.ski" },
  { name: "cmdk", type: "⌘K Menü", pkg: "cmdk v1.1.1", url: "https://cmdk.paco.me" },
  { name: "NumberFlow", type: "Rakam", pkg: "@number-flow/react v0.6.2", url: "https://number-flow.barvian.me" },
  { name: "pick-ui-library", type: "Global Skill", pkg: "emilkowalski/skills", url: "https://github.com/emilkowalski/skills" },
  { name: "Beautiful UI", type: "Registry", pkg: "@beautifului", url: "https://beautifului.dev" },
  { name: "RareUI", type: "Registry", pkg: "@rareui / @shitui", url: "https://rareui.in" },
  { name: "Magic UI", type: "Registry + MCP", pkg: "@magicui + @magicuidesign/mcp", url: "https://magicui.design" },
  { name: "Aceternity UI", type: "Registry", pkg: "@aceternity", url: "https://ui.aceternity.com" },
  { name: "21st.dev", type: "CLI + MCP", pkg: "@21st-dev/cli v1.18.1", url: "https://21st.dev" }
];

export const PREMIERE_KEYS = [
  { key: "1", name: "Add Edit to All Tracks (Özel)", desc: "Hızlı Jump Cut kuralı: Tüm açık katmanlara tek tuşla kesim atar. Önce müzik kanalını kilitle (Toggle Track Lock) ve V1–V4 track targeting mavi olsun." },
  { key: "2", name: "Ripple Delete (Özel)", desc: "Seçili kesiti siler ve arkadaki tüm klipleri boşluk bırakmadan sola çeker." },
  { key: "Q", name: "Ripple Trim Previous Edit", desc: "Playhead'in solundaki gereksiz başlangıcı tek tuşta silip sola kaydırır." },
  { key: "W", name: "Ripple Trim Next Edit", desc: "Playhead'in sağındaki boşluğu tek tuşta silip sonraki klibi çeker." },
  { key: "I / O", name: "Mark In / Mark Out", desc: "Source Monitor'de uzun ham videonun sadece gereken saniyelerini işaretleyip timeline'a çağırır." },
  { key: "G", name: "Audio Gain", desc: "Klip ses seviyesini hızlı dB ayarıyla düzenler (Müzik: -22..-26 dB, konuşma gerekiyorsa +2 dB)." },
  { key: "V / C / R", name: "Selection / Razor / Rate Stretch", desc: "V seçim, C manuel jilet, R klip ucunu çekerek hızlandırma/yavaşlatma." }
];

export const PREMIERE_CHAPTERS = [
  { no: 1,  ts: "00:00:00", cat: "Kurulum & Ayarlar", title: "Premiere Pro 2026 Tanıtımı", note: "Sektör standardı kurgu akışı ve 2026 eğitim yol haritası." },
  { no: 2,  ts: "00:01:09", cat: "Kurulum & Ayarlar", title: "2026 Yeni Özellikleri", note: "Yeni yapay zeka destekli Object Mask Tool ile tek tık nesne/kişi maskesi ve takibi." },
  { no: 3,  ts: "00:02:04", cat: "Kurulum & Ayarlar", title: "İndirme ve Kurulum", note: "Adobe Creative Cloud üzerinden doğru sürüm kurulumu ve İngilizce arayüz önerisi." },
  { no: 4,  ts: "00:04:59", cat: "Kurulum & Ayarlar", title: "Yeni Proje & Klasör Disiplini", note: "Tüm dosyalar tek kök klasörde (Proje, A-Roll, B-Roll, Logolar, Müzik) tutulur; kırık medya önlenir." },
  { no: 5,  ts: "00:08:40", cat: "Kurulum & Ayarlar", title: "Çalışma Alanı (Workspace)", note: "Editing / Vertical çalışma alanları, panel düzenleme ve Reset to Saved Layout." },
  { no: 6,  ts: "00:10:57", cat: "Kurulum & Ayarlar", title: "Dosya Aktarma & Bin Düzeni", note: "Project panelinde Bin klasörleme, proxy/medya eşleme ve önizleme." },
  { no: 7,  ts: "00:13:05", cat: "Kurulum & Ayarlar", title: "Premiere Pro Tüm Ayarları", note: "Edit > Preferences > Auto Save: Her 3 dakikada bir, maksimum 20–25 versiyon! Media Cache SSD'ye alınır." },
  { no: 8,  ts: "00:15:11", cat: "Kurulum & Ayarlar", title: "Sekans Oluşturma & Kalite", note: "Yatay 1920×1080 / 3840×2160, Dikey 1080×1920; 25/30/50 FPS. Standart sosyal medyada Maximum Render Quality kapalı." },
  { no: 9,  ts: "00:20:25", cat: "Jump Cut & Kurgu",  title: "Video Düzenleme ve Timeline", note: "Playhead kontrolü, zoom (+/-), Snap (S) ve timeline okuma mantığı." },
  { no: 10, ts: "00:21:43", cat: "Jump Cut & Kurgu",  title: "Katman Mantığı (V1–V4 / A1–A3)", note: "Video katmanlarında en üstteki önde görünür; ses katmanları aynı anda üst üste çalar." },
  { no: 11, ts: "00:24:40", cat: "Jump Cut & Kurgu",  title: "Temel Araçlar", note: "Selection (V), Track Select Forward (A), Ripple Edit (B), Razor (C), Rate Stretch (R), Slip (Y), Pen (P), Type (T)." },
  { no: 12, ts: "00:33:16", cat: "Jump Cut & Kurgu",  title: "Efekt Ayarları & Yakınlaşma", note: "Effect Controls > Motion > Scale & Position keyframe'leri ile dinamik yakınlaşma (Zoom-in)." },
  { no: 13, ts: "00:36:02", cat: "Jump Cut & Kurgu",  title: "Hızlı Jump Cut Taktiği", note: "1 = Add Edit to All Tracks, 2 = Ripple Delete + Q/W kısayolları. İşlem öncesi V1–V4 mavi, müzik kanalı kilitli!" },
  { no: 14, ts: "00:40:04", cat: "Maske & Altyazı",   title: "Köşe Kamera (Facecam) & Opacity Mask", note: "Klip üzerine şekil çizip sağ tık 'Change to Opacity Mask' ile yuvarlak/köşeli kamera kırpma." },
  { no: 15, ts: "00:43:40", cat: "Ses & Miksaj",      title: "Ses Eşleme & Müzik Seviyesi", note: "Sağ tık Synchronize → Solo Track kontrolü → kamera sesini Delete Track. Müzik: -22..-26 dB (Profaj: Constant Power/Gain)." },
  { no: 16, ts: "00:46:25", cat: "Renk & Lumetri",    title: "Lumetri Color & Scopes", note: "Lumetri Scopes (0–255) kontrolü, Log→Rec.709 LUT, Basic Correction, Creative (Sharpen: 20), Curves S-eğrisi, HSL Secondary." },
  { no: 17, ts: "00:51:54", cat: "Jump Cut & Kurgu",  title: "Geçiş Efektleri", note: "Cross Dissolve, Dip to Black ve ses kesimlerinde Constant Power kullanımı." },
  { no: 18, ts: "00:53:50", cat: "Maske & Altyazı",   title: "Mozaik Sansürleme", note: "Mosaic (100×100 / 200×200) + maske çizimi + Track Selected Mask Forward ile hareketli sansür." },
  { no: 19, ts: "00:54:32", cat: "Renk & Lumetri",    title: "Adjustment Layer Gücü", note: "En üst V kanalına koyup altındaki tüm kliplere tek seferde renk, keskinlik veya stil uygulama." },
  { no: 20, ts: "00:56:45", cat: "Maske & Altyazı",   title: "Yazı Ekleme & Properties", note: "Type Tool (T) ve yeni Properties paneli (eski Essential Graphics) üzerinden toplu stil ve hizalama." },
  { no: 21, ts: "00:59:45", cat: "Maske & Altyazı",   title: "Türkçe Altyazı Çözümleri", note: "Yerleşik oto-altyazıda Türkçe yok → Manuel track, harici .srt (Profaj: ElevenLabs scribe_v1 30/1/7) veya FireCut." },
  { no: 22, ts: "01:02:11", cat: "Jump Cut & Kurgu",  title: "Spunkram Library Kullanımı", note: "Hazır geçiş, ses efekti ve grafik kütüphanesi entegrasyonu." },
  { no: 23, ts: "01:04:05", cat: "Jump Cut & Kurgu",  title: "I & O ile Bölüm Çağırma", note: "Uzun çekimi timeline'a yığmak yerine Source Monitor'de I/O ile kesit çekme." },
  { no: 24, ts: "01:05:05", cat: "Reels & Export",    title: "Temel Reels & YT Shorts", note: "1080×1920 dikey sekans + izleyiciyi tutmak için her 4–5 saniyede Scale (%129 vb.) punch-in." },
  { no: 25, ts: "01:10:23", cat: "Reels & Export",    title: "Render & Export Ayarları", note: "Quick Export / H.264: 4K 50 FPS ~126 Mbps, 1080p 50 FPS ~20 Mbps hedef bitrate." }
];

export const AE_EXPRESSIONS = [
  {
    name: "1. Otomatik Giriş/Çıkış Fade (Opacity)",
    where: "Opacity (T) — Alt/Option + Kronometre",
    code: "fadeInTime = .5;\nfadeOutTime = .5;\nMath.min(linear(time, inPoint, inPoint + fadeInTime, 0, 100), linear(time, outPoint - fadeOutTime, outPoint, 100, 0))"
  },
  {
    name: "2. Sonsuz Döngü (Loop)",
    where: "Herhangi keyframe'li özellik",
    code: 'loopOut("cycle")'
  },
  {
    name: "3. Sürekli Dönüş / Akış (Time)",
    where: "Rotation (R) veya Evolution",
    code: "time * 150"
  },
  {
    name: "4. Titreşim / Kamera Sallantısı (Wiggle)",
    where: "Position (P) — (frekans, piksel şiddeti)",
    code: "wiggle(6, 25)"
  },
  {
    name: "5. Elastik Sekme (Inertial Bounce)",
    where: "Position / Scale (2 keyframe sonrası)",
    code: "amp = .1; freq = 2.0; decay = 5.0;\nn = 0;\nif (numKeys > 0){ n = nearestKey(time).index; if (key(n).time > time){ n--; } }\nif (n == 0){ t = 0; } else { t = time - key(n).time; }\nif (n > 0 && t < 1){ v = velocityAtTime(key(n).time - thisComp.frameDuration/10); value + v*amp*Math.sin(freq*t*2*Math.PI)/Math.exp(decay*t); } else { value; }"
  },
  {
    name: "6. Kronometre / Sayaç (Slider Control)",
    where: "Text > Source Text",
    code: 's = Math.floor(effect("Slider Control")("Slider"));\nm = Math.floor(s / 60);\nr = s % 60;\n(m < 10 ? "0" + m : m) + ":" + (r < 10 ? "0" + r : r)'
  }
];

export const AE_TOP10 = [
  "1. Puppet Pin Tool", "2. Roto Brush", "3. Leave Color", "4. Warp Stabilizer", "5. Keylight (1.2)",
  "6. Echo", "7. 3D Camera / Motion Tracker", "8. CC Light Burst 2.5", "9. Glow", "10. Curves / Lumetri Color"
];

export const AE_GROUPS = [
  {
    cat: "Temel & Performans", range: "Bölüm 01–08, 15, 17, 19–20, 32",
    items: [
      { ch: "01–02", ts: "00:00–01:00", title: "Arayüz, Katman Anahtarları & Caps Lock Tuzağı", detail: "Shy, Frame Blending, Motion Blur, 3D anahtarları; Caps Lock açık kalırsa önizleme donar!" },
      { ch: "03, 19", ts: "01:00 / 02:39", title: "Hız, Slow Motion, Freeze Frame & Dahili Twixtor", detail: "Time Stretch (50/200/-50), Freeze Frame ve Pixel Motion (Frame Blending) ile akıcı ağır çekim." },
      { ch: "04, 07", ts: "01:05 / 01:26", title: "Donma & Ses Sorunu Kesin Çözümü", detail: "Preview > Cache Before Playback + Play Cached Frames + Half/Quarter; ses yoksa Preferences > Audio Hardware." },
      { ch: "06, 17, 32", ts: "01:16 / 02:34 / 04:11", title: "Render, Şeffaf Video & Collect Files", detail: "Render Queue QuickTime/ProRes RGB+Alpha; Media Encoder H.264 (<=30fps: 10 Mbps, >30fps: 16 Mbps); Collect Files (All)." },
      { ch: "15, 20", ts: "02:14 / 02:41", title: "Kısayollar & Detail-Preserving Upscale", detail: "A, P, S, R, T, U, UU, M, MM, G, B, N, F9, Ctrl+D, Ctrl+Shift+D; Detail-Preserving Upscale + Lumetri keskinleştirme." }
    ]
  },
  {
    cat: "Tracking & Roto", range: "Bölüm 21–22, 30, 36, 46, 58–62, 67",
    items: [
      { ch: "21", ts: "02:46–03:01", title: "Roto Brush ile Profesyonel Rotoscope", detail: "Full çözünürlükte boya, kenar iyileştir (Feather = 13) ve mutlaka Freeze ile kilitle." },
      { ch: "22, 30, 62", ts: "03:01 / 03:55 / 10:36", title: "Track Motion (Kafa, El, T-Shirt Call-Out)", detail: "Yüksek enstantane (1/6000) ile motion blur'u azalt, Analyze Forward/Backward → Edit Target > Null Object." },
      { ch: "36", ts: "04:37", title: "Göze HUD Efekti", detail: "Çift göz için ayrı Null Object + Mask Tracker ile göz içine bilim-kurgu HUD yerleştirme." },
      { ch: "46, 61", ts: "06:52 / 10:32", title: "Content-Aware Fill & Karıncalanma Denoise", detail: "İstenmeyen nesneyi maskeleyip Alpha Expansion: 10 ile silme; Remove Grain (Final Output) ile temizleme." },
      { ch: "58, 60", ts: "09:54 / 10:26", title: "3D Camera Tracker (Zemin Logo & Ateş)", detail: "Çoklu nokta seç → Create Null and Camera → nesneyi 3D Layer yapıp Null'a ebeveynle." },
      { ch: "67", ts: "11:46", title: "Lockdown: Yüze Dövme / Mesh Takibi", detail: "Organik hareket eden yüzeylere 9 adımlı mesh takibiyle gerçekçi dövme ve makyaj bindirme." }
    ]
  },
  {
    cat: "Ses Reaktif", range: "Bölüm 33–34, 39–41, 66",
    items: [
      { ch: "33–34", ts: "04:17–04:33", title: "Audio Amplitude (Bass Zoom, Shake & Parlama)", detail: "Convert Audio to Keyframes (Both Channels) → Slider değerini Scale / Exposure / Brightness'a bağla." },
      { ch: "39–40", ts: "05:15–05:44", title: "Audio Spectrum (Düz, Dairesel, Mask Path)", detail: "Digital / Analog Lines, 0–300 Hz bandı ve çok katmanlı Revealed Music React." },
      { ch: "41", ts: "05:44", title: "Audition ile Saf Bass İzolasyonu", detail: "Adobe Audition Graphic Equalizer (20 Bands) ile <180 Hz dışını kesip saf vuruş keyframe'i üret." },
      { ch: "66", ts: "11:28", title: "Instagram 1500×1500 Şarkı Videosu", detail: "Trim Paths ilerleme barı, Wave Warp (Width=400) ve Slider Control kronometre birleşimi." }
    ]
  },
  {
    cat: "Expression & Tipografi", range: "Bölüm 09–11, 23, 25–27, 31, 37, 49–50, 59",
    items: [
      { ch: "09–11", ts: "01:29–02:00", title: "Instagram Kare Şablon, Süre Çubuğu & Kurumsal İntro", detail: "1000×1000 şablon (çift ses Peak uyarısı!), Solid+Mask Path süre çubuğu, Gradient Ramp + Elastic intro." },
      { ch: "23, 25, 31", ts: "03:05 / 03:25 / 04:06", title: "Saber Neon, Pixel Polly & Uzun Gölge", detail: "Video Copilot Saber (Text Layer çekirdek + GPU), CC Pixel Polly parçalanma, CC Radial Fast Blur + Matte Choker + Fill uzun gölge." },
      { ch: "26–27, 59", ts: "03:33 / 03:46 / 10:22", title: "Kronometre & Alpha Matte (Harf İçi Video)", detail: "Slider Control kronometre (Stretch %2 ile 50 dk→1 dk) ve Track Matte (Alpha Matte) ile video içinden yazı." },
      { ch: "37, 49–50", ts: "04:53 / 07:13 / 07:24", title: "5 Temel Expression, Typewriter & TypeMonkey", detail: "Fade, loopOut, time*150, Wiggle, Elastic Bounce; TypeMonkey'de [...] ile kelime gruplama ve 3D Z-Position ayarı." }
    ]
  },
  {
    cat: "VFX & 3D", range: "Bölüm 05, 08, 12–14, 16, 18, 28–29, 35, 42–45, 47–48, 51–57, 68",
    items: [
      { ch: "05, 08, 16, 28", ts: "01:15 / 01:28 / 02:32 / 03:52", title: "Curves, Optics Compensation, Leave Color & Tint", detail: "S-eğrisi kontrast, Reverse Lens Distortion balık gözü, Leave Color tek renk izolasyonu, Tint." },
      { ch: "12–14, 29, 35", ts: "02:00 / 03:53 / 04:33", title: "Flicker, RGB, Echo, Pixel Sorter & 8-BIT", detail: "Set Channels + Add 3 kanallı RGB; 4 adımlı 8-BIT (Posterize 10 > Cartoon 3/3 > Mosaic 250 > Unsharp Mask 150)." },
      { ch: "18, 43–44, 47", ts: "02:37 / 06:10 / 06:58", title: "Puppet Pin, Pluginsiz Yüz Rötuşu, VHS & Bayrak", detail: "Puppet Pin sabitleme pini tuzağı; Tracker + Fast Box Blur %80 rötuş; Shift Channels VHS; Displacement Map (25/25) + Hard Light bayrak." },
      { ch: "42, 45, 48, 54–55", ts: "05:55 / 06:35 / 08:23", title: "Banner GIF, Element 3D Logo, Alevli Lowerthird & PUBG", detail: "CC Light Burst 2.5 GIF; Element 3D + Auto-trace + Saber 3D logo; Photoshop Editable Layer Styles + Color Balance (HLS) mavi alev; Unmult." },
      { ch: "51–53, 56–57, 68", ts: "07:44 / 09:25 / 11:55", title: "Scribble Neon, Disintegration, Karakter Tanıtımı & Holomatrix", detail: "Brush Single Frame + Paint on Transparent; Shatter (Glass, Repetitions=200, Extrusion=0) dağılma; Roto+Stroke karakter kartı; Holomatrix II (Disable Time FX)." }
    ]
  },
  {
    cat: "Graph Editor & Geçişler", range: "Bölüm 24, 38, 63–65, 69–70",
    items: [
      { ch: "24, 38", ts: "03:14 / 04:59", title: "Speed Remapping & Buttercup Edit", detail: "Enable Time Remapping + Graph Editor hız rampaları; 3 kare sıkıştırmalı ritim vuruşları (Glow + Hue/Saturation + Exposure)." },
      { ch: "63", ts: "10:43", title: "Graph Editor: Duygusal Slayt & AMV Edit", detail: "Motion Tile (200/400, Mirror Edges) + F9 Speed Graph (çıkışta tutamaç sağa, girişte sola dayalı)." },
      { ch: "64–65", ts: "11:05–11:28", title: "Yürüyen Model Maske Geçişi & Zoom/Flash", detail: "Mask Path + Feather ile obje arkası geçiş; Transform (Shutter Angle=180) + Brightness & Contrast Zoom/Flash." },
      { ch: "69–70", ts: "12:06–12:18", title: "After Effects'in En İyi 10 Stok Efekti", detail: "Eklentisiz ustalaşılması gereken 10 temel dahili efekt listesi." }
    ]
  }
];
