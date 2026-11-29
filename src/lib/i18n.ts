export type Locale = "en" | "id";

export const TRANSLATIONS = {
  en: {
    nav: {
      home: "Home",
      features: "Features",
      about: "About",
      sdgs: "SDGs",
      getStarted: "Get Started",
    },
    hero: {
      headlineStart: "Intelligence for a ",
      headlineHighlight: "Greener Planet.",
      description:
        "Discover environmental insights, identify potential problems, and turn information into meaningful action with AI.",
      explorePlatform: "Explore Platform",
      learnMore: "Learn More",
      explore: "Explore",
    },
    challenges: {
      eyebrow: "Environmental Challenges",
      title: "Critical planetary pressures we help communities surface",
      description:
        "Local environmental problems often go undocumented until damage escalates. TerraMind AI helps surface early signals across four urgent domains.",
      items: [
        {
          title: "Water Pollution",
          tag: "SDG 6",
          description:
            "Industrial runoff, river turbidity, and contaminated drainage threaten local freshwater ecosystems and community health.",
        },
        {
          title: "Waste Management",
          tag: "SDG 6 · 15",
          description:
            "Unmonitored dumping, plastic accumulation, and landfill overflow degrade soil quality and block urban waterways.",
        },
        {
          title: "Deforestation",
          tag: "SDG 15",
          description:
            "Rapid canopy clearing and habitat fragmentation accelerate biodiversity loss, landslides, and watershed instability.",
        },
        {
          title: "Climate Change",
          tag: "SDG 13",
          description:
            "Rising urban heat islands, erratic rainfall, and localized emissions demand faster community-level adaptation.",
        },
      ],
    },
    features: {
      eyebrow: "Platform Capabilities",
      title: "Four integrated modules built for ecological clarity",
      description:
        "From scanning raw observations to generating structured EcoReports, every tool works together in one unified workspace.",
      items: [
        {
          title: "AI Environmental Scanner",
          description:
            "Analyze field observations, site notes, and environmental indicators to pinpoint ecological issues and severity.",
          cta: "Open Scanner",
          href: "/dashboard/scanner",
        },
        {
          title: "Terra AI Assistant",
          description:
            "Conversational environmental advisor that explains potential root causes and guides community response steps.",
          cta: "Ask Terra AI",
          href: "/dashboard/assistant",
        },
        {
          title: "EcoReport",
          description:
            "Generate structured, shareable environmental reports formatted for local governments, NGOs, and community groups.",
          cta: "View EcoReports",
          href: "/dashboard/reports",
        },
        {
          title: "Earth Insights",
          description:
            "Explore macro-to-local sustainability indicators mapped directly to SDG 6, SDG 13, and SDG 15 targets.",
          cta: "Explore Insights",
          href: "/dashboard/insights",
        },
      ],
    },
    sdgs: {
      eyebrow: "SDG Alignment",
      title: "Grounded in global sustainability goals",
      description:
        "Every insight and report inside TerraMind AI aligns with United Nations Sustainable Development Goals 6, 13, and 15.",
      cta: "Explore SDG Impact",
      goals: [
        {
          code: "SDG 6" as const,
          title: "Clean Water and Sanitation",
          subtitle: "Watershed & Quality Monitoring",
          description:
            "Detect river turbidity, industrial runoff, and local sanitation risks early so communities can protect freshwater sources.",
          accent: "cyan" as const,
          focusAreas: [
            "Surface water contamination",
            "Drainage & sanitation stress",
            "Watershed health indicators",
          ],
        },
        {
          code: "SDG 13" as const,
          title: "Climate Action",
          subtitle: "Resilience & Emissions Signals",
          description:
            "Track urban heat islands, extreme weather impacts, and localized emission patterns to guide climate adaptation.",
          accent: "emerald" as const,
          focusAreas: [
            "Urban heat & air quality",
            "Flood & drought vulnerability",
            "Community resilience planning",
          ],
        },
        {
          code: "SDG 15" as const,
          title: "Life on Land",
          subtitle: "Ecosystem & Canopy Protection",
          description:
            "Surface deforestation signals, soil degradation, and habitat fragmentation to support rapid local conservation.",
          accent: "emerald" as const,
          focusAreas: [
            "Illegal clearing & land-use change",
            "Soil erosion & waste dumping",
            "Biodiversity corridor alerts",
          ],
        },
      ],
    },
    howItWorks: {
      eyebrow: "How It Works",
      title: "Three steps from field signal to actionable plan",
      description:
        "Designed so anyone in a community can turn raw environmental observations into clear, evidence-backed decisions.",
      steps: [
        {
          step: "01",
          title: "Upload environmental data",
          description:
            "Submit field observations, location context, or ecological notes through the TerraMind AI workspace.",
        },
        {
          step: "02",
          title: "AI analyzes the information",
          description:
            "Our intelligence pipeline structures the signals, identifies potential root causes, and maps SDG impact.",
        },
        {
          step: "03",
          title: "Receive recommendations",
          description:
            "Get clear, prioritized mitigation steps and an export-ready EcoReport for community action.",
        },
      ],
    },
    cta: {
      badge: "Start Your Environmental Assessment",
      title:
        "Ready to turn local signals into measurable climate & ecosystem action?",
      description:
        "Launch the TerraMind AI analyzer workspace or browse structured EcoReport templates aligned with SDG 6, 13, and 15.",
      primary: "Get Started",
      secondary: "Explore EcoReports",
    },
    footer: {
      mission:
        "Community-first environmental intelligence platform for identifying local ecological risks, tracing root causes, and generating structured sustainability reports.",
      platform: "Platform",
      statusTitle: "System Status",
      statusBadge: "Live API + AI Ready",
      statusNote:
        "Open-Meteo, NASA EONET, and Gemini AI endpoints integrated.",
      copyright: "© 2026 TerraMind AI. Built for sustainable communities.",
    },
    dashboard: {
      sidebar: {
        hub: "Intelligence Hub",
        overview: "Overview",
        scanner: "AI Scanner",
        assistant: "AI Assistant",
        reports: "EcoReport",
        insights: "Earth Insights",
        settings: "Settings",
        quickAccess: "Quick Access",
        scanEnv: "Scan Environment",
        askTerra: "Ask Terra AI",
        createReport: "Create Report",
        missionTitle: "Small actions, big impact.",
        missionBody: "Let's build a resilient, sustainable future together.",
        backHome: "Back to Landing Page",
      },
      topBar: {
        searchPlaceholder: "Search metrics, reports, SDGs...",
        demoMode: "Demo Data Mode",
        notifications: "Notifications",
      },
      overview: {
        last6Weeks: "Last 6 Weeks · Demo",
        allSdgs: "All SDGs (6, 13, 15)",
        weekly: "Weekly",
        sampleDemo: "Sample Demo Data",
        liveTitle: "Live Environmental Telemetry",
        liveSubtitle:
          "Real-time weather, air quality (AQI / PM2.5), and active global natural events — no API key required.",
        tempLabel: "Temperature",
        humidityLabel: "Humidity",
        rainLabel: "Rain",
        aqiLabel: "US Air Quality (AQI)",
        aqiSource: "Source: Open-Meteo Air Quality",
        pmLabel: "Particulate Matter",
        windLabel: "Wind & CO",
        nasaEventsTitle: "NASA EONET Active Events",
        globalTag: "GLOBAL",
        noEvents: "No active NASA EONET events returned right now.",
        reportsOverTime: "Environmental Reports Over Time",
        observationsGrowth: "Observations Growth",
        demoDataBadge: "Demo Data",
        stats: {
          "total-reports": {
            label: "Total Reports",
            delta: "+6 this week",
            sublabel: "Sample demo records",
          },
          "water-issues": {
            label: "Water Issues",
            delta: "SDG 6",
            sublabel: "Turbidity & runoff logs",
          },
          "waste-issues": {
            label: "Waste Issues",
            delta: "SDG 6 · 15",
            sublabel: "Dumping & drainage logs",
          },
          observations: {
            label: "Environmental Observations",
            delta: "4 active sectors",
            sublabel: "Community field notes",
          },
        },
        categories: {
          title: "Report Categories",
          subtitle: "Breakdown by environmental domain",
          demoTotal: "Demo Total",
          names: {
            "Water Pollution": "Water Pollution",
            "Waste Management": "Waste Management",
            Deforestation: "Deforestation",
            "Climate Stress": "Climate Stress",
          },
        },
        recentReports: {
          title: "Recent Environmental Reports",
          viewAll: "View all",
          colReport: "Report",
          colLocation: "Location",
          colSdg: "SDG",
          colStatus: "Status",
          colSignal: "Signal",
        },
        recentNotifications: {
          title: "Recent Notifications",
          viewAll: "View all",
          subtitle: "Sample activity feed item",
        },
        quickActions: {
          title: "Quick Actions",
          subtitle: "Jump directly into core intelligence workflows",
          items: [
            {
              title: "Scan Environment",
              description: "Analyze water, waste, or land observations",
              href: "/dashboard/scanner",
            },
            {
              title: "Ask Terra AI",
              description: "Explore causes & mitigation guidance",
              href: "/dashboard/assistant",
            },
            {
              title: "Create Report",
              description: "Draft an SDG-aligned EcoReport",
              href: "/dashboard/reports",
            },
          ],
        },
      },
      scanner: {
        title: "AI Environmental Scanner",
        subtitle:
          "Capture field observations to identify ecological issues, potential causes, and recommended actions with Gemini AI + Open-Meteo.",
        badge: "Interactive AI Ready",
        inputTitle: "Field Observation Input",
        selectSdg: "Select Target SDG",
        ready: "SCANNER READY",
        scanning: "SCANNING OBSERVATION...",
        locationPlaceholder:
          "Location / Watershed / District (e.g., Ciliwung Sector 4)",
        modeTyping: "Typing Mode",
        modeMap: "Google Maps Mode",
        mapSearchPlaceholder: "Search street, river, district, or place...",
        useMyLocation: "My Location",
        mapHint: "Search above or click the map to pin a location",
        resolvingLocation: "Resolving location name...",
        obsPlaceholder:
          "Describe what you observe (e.g., river water turned dark brown with foam after heavy rain, strong chemical odor near drainage outlet)...",
        runScan: "Run AI Scan",
        analyzing: "Analyzing...",
        outputTitle: "AI Intelligence Output",
        awaiting: "Awaiting Scan",
        causesTitle: "Potential Causes",
        actionsTitle: "Recommended Actions",
        emptyTitle: "Ready to analyze your observation",
        emptyBody:
          "Select a target SDG, describe what you observed on the left, and click Run AI Scan to receive structured causes and action steps.",
      },
      assistant: {
        title: "Terra AI Assistant",
        subtitle:
          "Conversational advisor for environmental causes, mitigation steps, and SDG guidance.",
        badge: "Interactive AI Ready",
        welcome:
          "Hello! I'm Terra AI Advisor. Ask me anything about local water quality, waste management, climate resilience, or SDG 6, 13, and 15.",
        advisorName: "Terra AI Advisor",
        youName: "You",
        thinking: "Terra AI is thinking...",
        quickQuestions: "Quick Questions",
        prompts: [
          "What causes sudden turbidity in urban rivers?",
          "How can communities document illegal waste dumping?",
          "Which SDG 15 indicators track local deforestation?",
        ],
        placeholder: "Ask Terra AI about an environmental issue...",
        send: "Send",
      },
      reportsPage: {
        title: "EcoReport Archive",
        subtitle:
          "Manage and export structured environmental reports aligned with SDG 6, 13, and 15.",
        newScan: "New Scan Report",
        notice:
          "Database persistence is not connected yet. Entries below are sample demo records.",
      },
      insightsPage: {
        title: "Earth Insights",
        subtitle:
          "SDG 6, SDG 13, and SDG 15 alignment across monitored community domains.",
        badge: "SDG Framework",
      },
      settingsPage: {
        title: "Workspace Settings",
        subtitle:
          "Configure community profile, notification preferences, and future API integrations.",
        badge: "Demo Profile",
        general: "General Preferences",
        displayName: "Display Name",
        primarySdg: "Primary SDG Focus",
        note: "Authentication and persistent user settings will be added in a future step.",
      },
    },
  },
  id: {
    nav: {
      home: "Beranda",
      features: "Fitur",
      about: "Tentang",
      sdgs: "SDGs",
      getStarted: "Mulai",
    },
    hero: {
      headlineStart: "Kecerdasan untuk ",
      headlineHighlight: "Planet yang Lebih Hijau.",
      description:
        "Temukan wawasan lingkungan, identifikasi potensi masalah sejak dini, dan ubah informasi menjadi aksi nyata bersama AI.",
      explorePlatform: "Jelajahi Platform",
      learnMore: "Pelajari Lebih Lanjut",
      explore: "Jelajahi",
    },
    challenges: {
      eyebrow: "Tantangan Lingkungan",
      title: "Tekanan ekologis kritis yang kami bantu petakan",
      description:
        "Masalah lingkungan lokal sering kali tidak terdokumentasi hingga dampaknya meluas. TerraMind AI membantu mendeteksi sinyal awal di empat bidang utama.",
      items: [
        {
          title: "Polusi Air",
          tag: "SDG 6",
          description:
            "Limbah industri, kekeruhan sungai, dan drainase tercemar mengancam sumber air bersih dan kesehatan masyarakat.",
        },
        {
          title: "Pengelolaan Sampah",
          tag: "SDG 6 · 15",
          description:
            "Pembuangan liar, penumpukan plastik, dan kelebihan TPA menurunkan kualitas tanah serta menyumbat saluran air.",
        },
        {
          title: "Deforestasi",
          tag: "SDG 15",
          description:
            "Pembukaan lahan dan fragmentasi habitat mempercepat hilangnya keanekaragaman hayati, longsor, dan krisis DAS.",
        },
        {
          title: "Perubahan Iklim",
          tag: "SDG 13",
          description:
            "Peningkatan suhu perkotaan, cuaca ekstrem, dan emisi lokal menuntut adaptasi komunitas yang lebih cepat.",
        },
      ],
    },
    features: {
      eyebrow: "Kapabilitas Platform",
      title: "Empat modul terpadu untuk kejelasan ekologis",
      description:
        "Mulai dari memindai observasi lapangan hingga menyusun EcoReport terstruktur, semua alat terhubung dalam satu ruang kerja.",
      items: [
        {
          title: "AI Environmental Scanner",
          description:
            "Analisa observasi lapangan, catatan lokasi, dan indikator lingkungan untuk menentukan masalah dan tingkat keparahannya.",
          cta: "Buka Scanner",
          href: "/dashboard/scanner",
        },
        {
          title: "Terra AI Assistant",
          description:
            "Asisten lingkungan interaktif yang menjelaskan kemungkinan akar masalah dan memandu langkah penanganan komunitas.",
          cta: "Tanya Terra AI",
          href: "/dashboard/assistant",
        },
        {
          title: "EcoReport",
          description:
            "Susun laporan lingkungan terstruktur yang siap dibagikan ke pemerintah daerah, NGO, dan komunitas.",
          cta: "Lihat EcoReport",
          href: "/dashboard/reports",
        },
        {
          title: "Earth Insights",
          description:
            "Jelajahi indikator keberlanjutan makro hingga lokal yang terpetakan langsung ke target SDG 6, SDG 13, dan SDG 15.",
          cta: "Lihat Wawasan",
          href: "/dashboard/insights",
        },
      ],
    },
    sdgs: {
      eyebrow: "Keselarasan SDG",
      title: "Berlandaskan tujuan keberlanjutan global",
      description:
        "Setiap wawasan dan laporan di TerraMind AI selaras dengan Tujuan Pembangunan Berkelanjutan PBB (SDG 6, 13, dan 15).",
      cta: "Lihat Dampak SDG",
      goals: [
        {
          code: "SDG 6" as const,
          title: "Air Bersih dan Sanitasi",
          subtitle: "Pemantauan DAS & Kualitas Air",
          description:
            "Deteksi kekeruhan sungai, limbah industri, dan risiko sanitasi sejak dini agar masyarakat dapat melindungi sumber air bersih.",
          accent: "cyan" as const,
          focusAreas: [
            "Pencemaran air permukaan",
            "Tekanan drainase & sanitasi",
            "Indikator kesehatan daerah aliran sungai",
          ],
        },
        {
          code: "SDG 13" as const,
          title: "Penanganan Perubahan Iklim",
          subtitle: "Sinyal Ketahanan & Emisi",
          description:
            "Pantau pulau panas perkotaan, dampak cuaca ekstrem, dan pola emisi lokal untuk memandu adaptasi iklim.",
          accent: "emerald" as const,
          focusAreas: [
            "Suhu perkotaan & kualitas udara",
            "Kerentanan banjir & kekeringan",
            "Perencanaan ketahanan komunitas",
          ],
        },
        {
          code: "SDG 15" as const,
          title: "Ekosistem Daratan",
          subtitle: "Perlindungan Ekosistem & Kanopi",
          description:
            "Identifikasi sinyal deforestasi, degradasi tanah, dan fragmentasi habitat untuk mendukung konservasi lokal.",
          accent: "emerald" as const,
          focusAreas: [
            "Pembukaan lahan ilegal & alih fungsi",
            "Erosi tanah & pembuangan sampah liar",
            "Peringatan koridor keanekaragaman hayati",
          ],
        },
      ],
    },
    howItWorks: {
      eyebrow: "Cara Kerja",
      title: "Tiga langkah dari sinyal lapangan menuju aksi nyata",
      description:
        "Dirancang agar siapa pun di komunitas dapat mengubah pengamatan lingkungan menjadi keputusan berbasis bukti.",
      steps: [
        {
          step: "01",
          title: "Unggah data lingkungan",
          description:
            "Masukkan hasil pengamatan lapangan, lokasi, atau catatan kondisi ekologis melalui workspace TerraMind AI.",
        },
        {
          step: "02",
          title: "AI menganalisa informasi",
          description:
            "Pipeline kecerdasan kami menyusun sinyal, mengidentifikasi potensi penyebab, dan memetakan dampak SDG.",
        },
        {
          step: "03",
          title: "Terima rekomendasi",
          description:
            "Dapatkan langkah mitigasi prioritas yang jelas dan draf EcoReport siap pakai untuk aksi komunitas.",
        },
      ],
    },
    cta: {
      badge: "Mulai Penilaian Lingkungan Anda",
      title:
        "Siap mengubah sinyal lokal menjadi aksi iklim & ekosistem yang terukur?",
      description:
        "Buka workspace penganalisa TerraMind AI atau jelajahi template EcoReport yang selaras dengan SDG 6, 13, dan 15.",
      primary: "Mulai Sekarang",
      secondary: "Jelajahi EcoReport",
    },
    footer: {
      mission:
        "Platform kecerdasan lingkungan berbasis komunitas untuk mengidentifikasi risiko ekologis, menelusuri penyebab, dan menyusun laporan keberlanjutan.",
      platform: "Platform",
      statusTitle: "Status Sistem",
      statusBadge: "Live API + AI Siap",
      statusNote:
        "Terintegrasi dengan Open-Meteo, NASA EONET, dan Gemini AI.",
      copyright: "© 2026 TerraMind AI. Dibangun untuk komunitas berkelanjutan.",
    },
    dashboard: {
      sidebar: {
        hub: "Pusat Kecerdasan",
        overview: "Ringkasan",
        scanner: "AI Scanner",
        assistant: "Asisten AI",
        reports: "EcoReport",
        insights: "Wawasan Bumi",
        settings: "Pengaturan",
        quickAccess: "Akses Cepat",
        scanEnv: "Pindai Lingkungan",
        askTerra: "Tanya Terra AI",
        createReport: "Buat Laporan",
        missionTitle: "Aksi kecil, dampak besar.",
        missionBody: "Mari bangun masa depan yang tangguh dan berkelanjutan.",
        backHome: "Kembali ke Beranda",
      },
      topBar: {
        searchPlaceholder: "Cari metrik, laporan, SDG...",
        demoMode: "Mode Data Demo",
        notifications: "Notifikasi",
      },
      overview: {
        last6Weeks: "6 Minggu Terakhir · Demo",
        allSdgs: "Semua SDG (6, 13, 15)",
        weekly: "Mingguan",
        sampleDemo: "Data Sampel Demo",
        liveTitle: "Telemetri Lingkungan Real-Time",
        liveSubtitle:
          "Cuaca terkini, kualitas udara (AQI / PM2.5), dan kejadian alam global aktif — tanpa API key.",
        tempLabel: "Suhu Udara",
        humidityLabel: "Kelembapan",
        rainLabel: "Curah Hujan",
        aqiLabel: "Kualitas Udara (US AQI)",
        aqiSource: "Sumber: Open-Meteo Air Quality",
        pmLabel: "Partikulat Udara",
        windLabel: "Angin & CO",
        nasaEventsTitle: "Event Aktif NASA EONET",
        globalTag: "GLOBAL",
        noEvents: "Tidak ada event aktif NASA EONET saat ini.",
        reportsOverTime: "Laporan Lingkungan dari Waktu ke Waktu",
        observationsGrowth: "Pertumbuhan Observasi",
        demoDataBadge: "Data Demo",
        stats: {
          "total-reports": {
            label: "Total Laporan",
            delta: "+6 minggu ini",
            sublabel: "Catatan sampel demo",
          },
          "water-issues": {
            label: "Masalah Air",
            delta: "SDG 6",
            sublabel: "Log kekeruhan & limbah",
          },
          "waste-issues": {
            label: "Masalah Sampah",
            delta: "SDG 6 · 15",
            sublabel: "Log sampah & drainase",
          },
          observations: {
            label: "Observasi Lingkungan",
            delta: "4 sektor aktif",
            sublabel: "Catatan lapangan komunitas",
          },
        },
        categories: {
          title: "Kategori Laporan",
          subtitle: "Proporsi berdasarkan domain lingkungan",
          demoTotal: "Total Demo",
          names: {
            "Water Pollution": "Polusi Air",
            "Waste Management": "Pengelolaan Sampah",
            Deforestation: "Deforestasi",
            "Climate Stress": "Tekanan Iklim",
          },
        },
        recentReports: {
          title: "Laporan Lingkungan Terbaru",
          viewAll: "Lihat semua",
          colReport: "Laporan",
          colLocation: "Lokasi",
          colSdg: "SDG",
          colStatus: "Status",
          colSignal: "Tren",
        },
        recentNotifications: {
          title: "Notifikasi Terbaru",
          viewAll: "Lihat semua",
          subtitle: "Item aktivitas sampel demo",
        },
        quickActions: {
          title: "Aksi Cepat",
          subtitle: "Langsung menuju alur kerja utama platform",
          items: [
            {
              title: "Pindai Lingkungan",
              description: "Analisa observasi air, sampah, atau lahan",
              href: "/dashboard/scanner",
            },
            {
              title: "Tanya Terra AI",
              description: "Telusuri penyebab & panduan mitigasi",
              href: "/dashboard/assistant",
            },
            {
              title: "Buat Laporan",
              description: "Susun EcoReport selaras SDG",
              href: "/dashboard/reports",
            },
          ],
        },
      },
      scanner: {
        title: "AI Environmental Scanner",
        subtitle:
          "Catat observasi lapangan untuk mengidentifikasi masalah ekologis, potensi penyebab, dan rekomendasi aksi dengan Gemini AI + Open-Meteo.",
        badge: "AI Interaktif Siap",
        inputTitle: "Input Observasi Lapangan",
        selectSdg: "Pilih Target SDG",
        ready: "SCANNER SIAP",
        scanning: "MEMINDAI OBSERVASI...",
        locationPlaceholder:
          "Lokasi / DAS / Kecamatan (mis. Sungai Ciliwung Sektor 4)",
        modeTyping: "Mode Ketik",
        modeMap: "Mode Peta",
        mapSearchPlaceholder: "Cari jalan, sungai, kecamatan, atau tempat...",
        useMyLocation: "Lokasi Saya",
        mapHint: "Cari di atas atau klik peta untuk menandai lokasi",
        resolvingLocation: "Mengambil nama lokasi...",
        obsPlaceholder:
          "Jelaskan apa yang Anda amati (mis. air sungai berubah cokelat gelap dan berbusa setelah hujan deras, bau kimia menyengat dekat saluran pembuangan)...",
        runScan: "Jalankan Scan AI",
        analyzing: "Menganalisa...",
        outputTitle: "Hasil Analisa AI",
        awaiting: "Menunggu Scan",
        causesTitle: "Potensi Penyebab",
        actionsTitle: "Rekomendasi Tindakan",
        emptyTitle: "Siap menganalisa observasi Anda",
        emptyBody:
          "Pilih target SDG, jelaskan temuan lapangan di sebelah kiri, lalu klik Jalankan Scan AI untuk melihat penyebab dan langkah penanganannya.",
      },
      assistant: {
        title: "Asisten Terra AI",
        subtitle:
          "Penasihat interaktif untuk penyebab masalah lingkungan, langkah mitigasi, dan panduan SDG.",
        badge: "AI Interaktif Siap",
        welcome:
          "Halo! Saya Terra AI Advisor. Tanyakan apa saja tentang kualitas air, pengelolaan sampah, ketahanan iklim, atau SDG 6, 13, dan 15.",
        advisorName: "Terra AI Advisor",
        youName: "Anda",
        thinking: "Terra AI sedang berpikir...",
        quickQuestions: "Pertanyaan Cepat",
        prompts: [
          "Apa penyebab kekeruhan mendadak di sungai perkotaan?",
          "Bagaimana komunitas mendokumentasikan pembuangan sampah ilegal?",
          "Indikator SDG 15 apa saja untuk memantau deforestasi lokal?",
        ],
        placeholder: "Tanyakan masalah lingkungan ke Terra AI...",
        send: "Kirim",
      },
      reportsPage: {
        title: "Arsip EcoReport",
        subtitle:
          "Kelola dan ekspor laporan lingkungan terstruktur yang selaras dengan SDG 6, 13, dan 15.",
        newScan: "Buat Scan Baru",
        notice:
          "Penyimpanan database belum dihubungkan. Daftar di bawah adalah data sampel demo.",
      },
      insightsPage: {
        title: "Wawasan Bumi",
        subtitle:
          "Keselarasan SDG 6, SDG 13, dan SDG 15 pada area pemantauan komunitas.",
        badge: "Kerangka SDG",
      },
      settingsPage: {
        title: "Pengaturan Workspace",
        subtitle:
          "Atur profil komunitas, preferensi notifikasi, dan integrasi API mendatang.",
        badge: "Profil Demo",
        general: "Preferensi Umum",
        displayName: "Nama Tampilan",
        primarySdg: "Fokus SDG Utama",
        note: "Autentikasi dan penyimpanan pengaturan pengguna akan ditambahkan pada tahap berikutnya.",
      },
    },
  },
} as const;
