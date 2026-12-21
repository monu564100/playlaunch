import type { Metadata } from "next";
import { SITE_URL } from "@/config/site";

export type IntlLocaleSlug =
  | "es/publicar-app-google-play"
  | "pt-br/publicar-app-google-play"
  | "id/publish-aplikasi-play-store"
  | "ar/nashr-tatbiq-google-play";

export const PLAY_STORE_PUBLISHING_HREFLANG: Record<string, string> = {
  en: `${SITE_URL}/play-store-publishing`,
  es: `${SITE_URL}/es/publicar-app-google-play`,
  "pt-BR": `${SITE_URL}/pt-br/publicar-app-google-play`,
  id: `${SITE_URL}/id/publish-aplikasi-play-store`,
  ar: `${SITE_URL}/ar/nashr-tatbiq-google-play`,
  "x-default": `${SITE_URL}/play-store-publishing`,
};

export interface IntlSwitcherItem {
  hreflang: string;
  label: string;
  nativeLabel: string;
  regionLabel: string;
  href: string;
}

export const INTL_LANGUAGE_SWITCHER: IntlSwitcherItem[] = [
  {
    hreflang: "en",
    label: "English",
    nativeLabel: "English",
    regionLabel: "Global / USA / UK / India",
    href: "/play-store-publishing",
  },
  {
    hreflang: "es",
    label: "Spanish",
    nativeLabel: "Español",
    regionLabel: "México · Colombia · España",
    href: "/es/publicar-app-google-play",
  },
  {
    hreflang: "pt-BR",
    label: "Portuguese",
    nativeLabel: "Português (BR)",
    regionLabel: "Brasil",
    href: "/pt-br/publicar-app-google-play",
  },
  {
    hreflang: "id",
    label: "Indonesian",
    nativeLabel: "Bahasa Indonesia",
    regionLabel: "Indonesia",
    href: "/id/publish-aplikasi-play-store",
  },
  {
    hreflang: "ar",
    label: "Arabic",
    nativeLabel: "العربية",
    regionLabel: "السعودية · الإمارات · مصر",
    href: "/ar/nashr-tatbiq-google-play",
  },
];

export interface IntlPublishConfig {
  slug: IntlLocaleSlug;
  assetKey: string;
  hreflang: "es" | "pt-BR" | "id" | "ar";
  langTag: string;
  dir: "ltr" | "rtl";
  ogLocale: string;
  countryFocus: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroImage: string;
  ogImage: string;
  ui: {
    homeLabel: string;
    breadcrumbCurrent: string;
    eyebrow: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    languageSwitcherLabel: string;
    stepsHeading: string;
    stepsSubheading: string;
    localHeading: string;
    pricingHeading: string;
    pricingSubheading: string;
    faqHeading: string;
    englishMarketsHeading: string;
    timelineFootnote: string;
  };
  h1: string;
  intro: string;
  trustChips: string[];
  steps: Array<{
    stepNum: string;
    title: string;
    timing: string;
    detail: string;
  }>;
  localPoints: Array<{
    title: string;
    detail: string;
  }>;
  pricingCards: Array<{
    tier: string;
    estimate: string;
    badge: string;
    includes: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  whatsappMessage: string;
}

export const INTL_PUBLISH_PAGES: Record<IntlLocaleSlug, IntlPublishConfig> = {
  "es/publicar-app-google-play": {
    slug: "es/publicar-app-google-play",
    assetKey: "es-publicar-app-google-play",
    hreflang: "es",
    langTag: "es",
    dir: "ltr",
    ogLocale: "es_ES",
    countryFocus: "México · Colombia · España · LATAM",
    seoTitle: "Publicar App en Google Play (2–3 Días*) | PlayLaunch",
    seoDescription:
      "Servicio para publicar apps en Google Play sin bloqueo de 12 testers 14 días. Auditoría, ASO, publicación en 2–3 días* y transferencia en <48h.",
    keywords: [
      "publicar app en google play",
      "servicio para publicar apps en play store",
      "12 testers 14 días google play",
      "transferir app play console",
      "publicar aplicación android méxico colombia españa",
    ],
    heroImage: "/images/intl/es-publicar-app-google-play-960.webp",
    ogImage: "/og/es-publicar-app-google-play.png",
    ui: {
      homeLabel: "Inicio",
      breadcrumbCurrent: "Publicar App en Google Play (ES)",
      eyebrow: "México · Colombia · España · Soporte WhatsApp Global",
      primaryCtaLabel: "Reservar llamada por WhatsApp",
      secondaryCtaLabel: "Ver catálogo de servicios",
      languageSwitcherLabel: "Idiomas disponibles:",
      stepsHeading: "Nuestro proceso de 4 pasos para lanzar tu app",
      stepsSubheading:
        "Auditoría técnica, diseño ASO profesional, publicación en cuenta de organización verificada y transferencia oficial de propiedad.",
      localHeading:
        "Soluciones pensadas para desarrolladores de México, Colombia y España",
      pricingHeading: "Planes transparentes en USD para Latinoamérica y España",
      pricingSubheading:
        "Precios claros desde tu primera llamada de menos de 30 minutos por WhatsApp. Pagos internacionales sencillos sin complicaciones.",
      faqHeading: "Preguntas frecuentes sobre publicación en Google Play",
      englishMarketsHeading: "También operamos en mercados en inglés",
      timelineFootnote:
        "Los plazos dependen de la preparación de la aplicación y de los tiempos oficiales de revisión de Google Play.",
    },
    h1: "Publicar tu App en Google Play en 2–3 Días* con Transferencia Completa",
    intro:
      "¿Atascado con el requisito de 12 testers durante 14 días en cuentas personales o con rechazos constantes de Play Console? PlayLaunch audita tu APK/AAB, crea tus creatividades ASO, publica en nuestra cuenta de organización establecida en 2–3 días* y transfiere la propiedad total a tu consola en menos de 48 horas*.",
    trustChips: [
      "Auditoría técnica previa",
      "Imágenes e ícono ASO",
      "Cuenta de Organización verificada",
      "Transferencia oficial en <48h*",
    ],
    steps: [
      {
        stepNum: "01",
        title: "Auditoría de Cumplimiento y API 36",
        timing: "Día 0",
        detail:
          "Revisamos permisos sensibles, SDKs, formulario de Seguridad de Datos (Data Safety), política de privacidad, targetSdk 36 y riesgos de rechazo antes de subir el AAB.",
      },
      {
        stepNum: "02",
        title: "Activos Visuales y Copy ASO",
        timing: "Día 1",
        detail:
          "Diseñamos ícono, gráfico de funciones 1024×500, capturas de pantalla profesionales en español y descripciones optimizadas para búsquedas en Play Store.",
      },
      {
        stepNum: "03",
        title: "Publicación en Google Play",
        timing: "Días 2–3*",
        detail:
          "Subimos y gestionamos la publicación desde la cuenta corporativa establecida de PlayLaunch evitando el embudo inicial de 12 testers por 14 días de cuentas nuevas.",
      },
      {
        stepNum: "04",
        title: "Transferencia de Propiedad Total",
        timing: "<48 Horas*",
        detail:
          "Una vez activa en Play Store, transferimos oficialmente el paquete, usuarios e historial a tu propia cuenta de Google Play Console.",
      },
    ],
    localPoints: [
      {
        title: "Evita el bloqueo de 12 testers durante 14 días",
        detail:
          "Las cuentas personales creadas después del 13 de noviembre de 2023 requieren 12 testers activos por 14 días continuos. Nuestro servicio lanza mediante consola de organización establecida de forma totalmente transparente.",
      },
      {
        title: "Verificación D-U-N-S, tarjetas internacionales y cumplimiento",
        detail:
          "Muchos equipos en México y Colombia sufren bloqueos al verificar identidades o tarjetas en USD. Publica a tiempo hoy y recibe la transferencia en cuanto tu consola esté aprobada.",
      },
      {
        title: "Soporte real para Flutter, React Native, Kotlin y WebView",
        detail:
          "Auditamos aplicaciones construidas con FlutterFlow, Android Nativo, Expo o WebViews legítimos para garantizar que Google verifique tu app sin sorpresas.",
      },
    ],
    pricingCards: [
      {
        tier: "Asistencia de Publicación en Play Store",
        estimate: "Desde $39 USD*",
        badge: "Envío guiado + checklist",
        includes:
          "Revisión de AAB, configuración de Seguridad de Datos y preparación de ficha comercial.",
      },
      {
        tier: "Lanzamiento Completo 4 Pasos + Transferencia",
        estimate: "Cotización en llamada de 30 min",
        badge: "Publicación 2–3 Días* + Transferencia <48h*",
        includes:
          "Auditoría profunda API 36, diseño gráfico ASO completo, lanzamiento corporativo y transferencia oficial.",
      },
      {
        tier: "Desarrollo Express Web & App (<1 Día*)",
        estimate: "Desde $15 / $69 USD*",
        badge: "Plantillas preconstruidas probadas",
        includes:
          "Lanzamiento rápido de tiendas ecommerce, delivery o páginas corporativas listas para producción.",
      },
    ],
    faqs: [
      {
        question: "¿Cómo funciona exactamente la regla de 12 testers durante 14 días en Google Play?",
        answer:
          "Google exige que las cuentas personales registradas después del 13 de noviembre de 2023 completen una prueba cerrada con al menos 12 testers inscritos durante 14 días seguidos. PlayLaunch utiliza su propia cuenta de organización establecida para publicar en 2–3 días* y luego transfiere la app a tu consola.",
      },
      {
        question: "¿Mantengo el 100% de la propiedad y código fuente de mi app?",
        answer:
          "Sí. Tu código fuente, firmas y usuarios siguen siendo completamente tuyos. Usamos la herramienta oficial de transferencia de Google Play Console para mover la ficha en vivo a tu cuenta en menos de 48 horas*.",
      },
      {
        question: "¿Pueden ayudarme si Google rechazó mi app anteriormente?",
        answer:
          "Sí. Nuestra Auditoría previa detecta permisos innecesarios, URLs rotas de eliminación de cuentas o inconsistencias en Seguridad de Datos que causan rechazos repetidos.",
      },
      {
        question: "¿En qué idioma podemos hacer la llamada por WhatsApp?",
        answer:
          "Atendemos en inglés y español escrito/por WhatsApp (+91 87896 01387) en menos de 30 minutos para definir alcance, tiempos y presupuesto.",
      },
    ],
    whatsappMessage:
      "¡Hola PlayLaunch! Quiero publicar mi app Android en Google Play. ¿Podemos agendar una llamada rápida de menos de 30 minutos?",
  },

  "pt-br/publicar-app-google-play": {
    slug: "pt-br/publicar-app-google-play",
    assetKey: "pt-br-publicar-app-google-play",
    hreflang: "pt-BR",
    langTag: "pt-BR",
    dir: "ltr",
    ogLocale: "pt_BR",
    countryFocus: "Brasil · São Paulo, Rio & Remoto",
    seoTitle: "Publicar App na Play Store (2–3 Dias*) | PlayLaunch",
    seoDescription:
      "Serviço para publicar app na Play Store sem trava de 12 testadores por 14 dias. Auditoria, ASO, publicação em 2–3 dias* e transferência em <48h.",
    keywords: [
      "publicar app na play store",
      "serviço de publicação de aplicativos",
      "12 testadores 14 dias google play",
      "transferir aplicativo google play console",
      "publicar app android brasil",
    ],
    heroImage: "/images/intl/pt-br-publicar-app-google-play-960.webp",
    ogImage: "/og/pt-br-publicar-app-google-play.png",
    ui: {
      homeLabel: "Início",
      breadcrumbCurrent: "Publicar App na Play Store (PT-BR)",
      eyebrow: "Brasil · Atendimento Global para Startups & Agências",
      primaryCtaLabel: "Falar no WhatsApp Agora",
      secondaryCtaLabel: "Ver Catálogo de Serviços",
      languageSwitcherLabel: "Idiomas disponíveis:",
      stepsHeading: "Como publicamos seu aplicativo em 4 etapas",
      stepsSubheading:
        "Auditoria completa de políticas, artes ASO de alta conversão, lançamento via conta organizacional e transferência oficial.",
      localHeading:
        "Por que desenvolvedores e agências do Brasil escolhem a PlayLaunch",
      pricingHeading: "Investimento Transparente (Referência USD / Pix & Global)",
      pricingSubheading:
        "Orçamento fechado em uma conversa de menos de 30 minutos no WhatsApp, sem taxas escondidas.",
      faqHeading: "Dúvidas Frequentes — Google Play Brasil",
      englishMarketsHeading: "Também atendemos mercados em inglês",
      timelineFootnote:
        "Os prazos dependem da prontidão do aplicativo e dos tempos oficiais de revisão do Google Play.",
    },
    h1: "Publicar App na Google Play Store em 2–3 Dias* com Transferência Total",
    intro:
      "Cansado da exigência de 12 testadores por 14 dias em contas pessoais ou demora na validação D-U-N-S do CNPJ? A PlayLaunch audita seu app Android, produz artes ASO profissionais, publica pela nossa conta organizacional em 2–3 dias* e transfere a titularidade total para o seu Play Console em menos de 48 horas*.",
    trustChips: [
      "Auditoria de Política & API 36",
      "Artes ASO & Descrição em PT-BR",
      "Console Organizacional Verificado",
      "Transferência em menos de 48h*",
    ],
    steps: [
      {
        stepNum: "01",
        title: "Auditoria Técnica & LGPD",
        timing: "Dia 0",
        detail:
          "Verificamos permissões no AndroidManifest, Segurança dos Dados (Data Safety), exclusão de conta, alvo API 36 (Android 16) e riscos de reprovação.",
      },
      {
        stepNum: "02",
        title: "Pacote Visual ASO",
        timing: "Dia 1",
        detail:
          "Criamos ícone 512×512, banner de destaque 1024×500, screenshots otimizados em português e textos pensados para rankeamento na Play Store.",
      },
      {
        stepNum: "03",
        title: "Publicação na Play Store",
        timing: "Dias 2–3*",
        detail:
          "Publicamos seu AAB através da conta de organização estabelecida da PlayLaunch com meta de aprovação entre 2 e 3 dias*.",
      },
      {
        stepNum: "04",
        title: "Transferência de Titularidade",
        timing: "<48 Horas*",
        detail:
          "Transferência oficial via Google Play Console levando pacote, avaliações e base de usuários direto para sua conta.",
      },
    ],
    localPoints: [
      {
        title: "Sem espera de 12 testadores por 14 dias",
        detail:
          "Contas individuais criadas após 13/11/2023 exigem teste fechado com 12 testadores por 14 dias seguidos. Lançar com nossa conta organizacional evita atrasar o seu go-to-market.",
      },
      {
        title: "Solução durante validação de CNPJ & D-U-N-S",
        detail:
          "Não espere semanas pela emissão ou atualização de dados da Receita Federal / Dun & Bradstreet no Google Console: publique agora e receba a transferência depois.",
      },
      {
        title: "Pronto para FlutterFlow, React Native, Kotlin & SaaS",
        detail:
          "Especialistas em aplicativos de delivery, e-commerce, saúde, fintech e micro-SaaS no Brasil.",
      },
    ],
    pricingCards: [
      {
        tier: "Assistência de Publicação Play Store",
        estimate: "A partir de $39 USD*",
        badge: "Revisão guiada + envio",
        includes:
          "Checagem prévia do arquivo AAB, preenchimento de Segurança dos Dados e suporte de ficha.",
      },
      {
        tier: "Lançamento Completo 4 Etapas + Transferência",
        estimate: "Orçamento na chamada (<30 min)",
        badge: "Live em 2–3 Dias* + Transferência <48h*",
        includes:
          "Auditoria API 36, design ASO completo, lançamento pela conta organizacional e transferência oficial.",
      },
      {
        tier: "Apps & Sites Prontos Express (<1 Dia*)",
        estimate: "A partir de $15 / $69 USD*",
        badge: "Modelos testados de alta velocidade",
        includes:
          "Implantação ágil de lojas virtuais, aplicativos de entrega ou landing pages comerciais.",
      },
    ],
    faqs: [
      {
        question: "Como funciona o serviço sem esperar 12 testadores por 14 dias?",
        answer:
          "A regra de 12 testadores por 14 dias aplica-se a contas pessoais novas no Google Play Console. A PlayLaunch publica em nossa conta organizacional já estabelecida e, após o app ficar no ar, realiza a transferência oficial para a sua conta.",
      },
      {
        question: "O aplicativo realmente passa a ser 100% meu após a transferência?",
        answer:
          "Sim. Você recebe a titularidade completa do aplicativo, ID do pacote e base instalada diretamente no seu Google Play Console em menos de 48 horas*.",
      },
      {
        question: "Vocês atendem apps rejeitados por política ou falta de link de exclusão?",
        answer:
          "Sim. Na etapa de Auditoria (Dia 0) ajustamos declarações de permissões, links de exclusão de conta e acesso de revisor antes do reenvio.",
      },
      {
        question: "Quanto tempo leva para começar após o contato no WhatsApp?",
        answer:
          "Respondemos em minutos no WhatsApp (+91 87896 01387) para uma triagem rápida de até 30 minutos e início imediato no mesmo dia.",
      },
    ],
    whatsappMessage:
      "Olá PlayLaunch! Quero publicar meu aplicativo Android na Google Play Store no Brasil. Podemos fazer uma chamada rápida de 30 min?",
  },

  "id/publish-aplikasi-play-store": {
    slug: "id/publish-aplikasi-play-store",
    assetKey: "id-publish-aplikasi-play-store",
    hreflang: "id",
    langTag: "id",
    dir: "ltr",
    ogLocale: "id_ID",
    countryFocus: "Indonesia · Jakarta, Bandung, Surabaya & Bali",
    seoTitle: "Jasa Publish Aplikasi Play Store (<48 Jam) | PlayLaunch",
    seoDescription:
      "Jasa upload & publish aplikasi ke Google Play tanpa kendala 12 tester 14 hari. Audit, aset ASO, rilis 2–3 hari* & transfer kepemilikan penuh <48 jam.",
    keywords: [
      "jasa publish aplikasi ke play store",
      "jasa upload aplikasi ke play store",
      "jasa 12 tester google play",
      "transfer kepemilikan aplikasi play console",
      "jasa rilis aplikasi android indonesia",
    ],
    heroImage: "/images/intl/id-publish-aplikasi-play-store-960.webp",
    ogImage: "/og/id-publish-aplikasi-play-store.png",
    ui: {
      homeLabel: "Beranda",
      breadcrumbCurrent: "Jasa Publish Aplikasi Play Store (ID)",
      eyebrow: "Indonesia · Layanan Rilis Android Cepat & Resmi",
      primaryCtaLabel: "Konsultasi via WhatsApp",
      secondaryCtaLabel: "Lihat Katalog Layanan",
      languageSwitcherLabel: "Pilih Bahasa:",
      stepsHeading: "Alur 4 Langkah Jasa Upload Aplikasi Google Play",
      stepsSubheading:
        "Audit kebijakan menyeluruh, desain grafis ASO, rilis di akun Organisasi resmi (2–3 hari*), lalu transfer kepemilikan penuh.",
      localHeading:
        "Solusi Praktis untuk Developer, UMKM, Startup & Agensi Indonesia",
      pricingHeading: "Estimasi Biaya Jasa Publish & Rilis Aplikasi",
      pricingSubheading:
        "Harga transparan sesuai cakupan proyek, dibahas tuntas dalam panggilan atau chat WhatsApp di bawah 30 menit.",
      faqHeading: "Pertanyaan yang Sering Diajukan (FAQ Indonesia)",
      englishMarketsHeading: "Layanan Negara Berbahasa Inggris",
      timelineFootnote:
        "Waktu tayang bergantung pada kesiapan aplikasi dan durasi tinjauan resmi Google Play.",
    },
    h1: "Jasa Publish Aplikasi ke Google Play Store 2–3 Hari* + Transfer Penuh",
    intro:
      "Terhambat aturan 12 tester selama 14 hari di akun developer pribadi atau verifikasi D-U-N-S? PlayLaunch membantu audit AAB, desain aset ASO siap konversi, publish melalui akun Organisasi resmi kami dalam target 2–3 hari*, dan transfer kepemilikan penuh ke Google Play Console Anda dalam <48 jam*.",
    trustChips: [
      "Audit Kebijakan & API 36",
      "Desain Ikon, Banner & Screenshot ASO",
      "Akun Organisasi Terverifikasi",
      "Transfer Akun Penuh <48 Jam*",
    ],
    steps: [
      {
        stepNum: "01",
        title: "Audit Aplikasi & Data Safety",
        timing: "Hari 0",
        detail:
          "Pemeriksaan izin sensitif (kamera/lokasi/SMS), kebijakan privasi, tautan hapus akun, Target SDK 36, dan pencegahan risiko penolakan Google.",
      },
      {
        stepNum: "02",
        title: "Pembuatan Aset Visual ASO",
        timing: "Hari 1",
        detail:
          "Desain ikon aplikasi, feature graphic 1024×500, screenshot rapi berbahasa Indonesia/Inggris, serta copy judul & deskripsi kaya kata kunci.",
      },
      {
        stepNum: "03",
        title: "Upload & Tayang di Play Store",
        timing: "Hari 2–3*",
        detail:
          "Kami rilis aplikasi melalui akun Developer Organisasi PlayLaunch yang sudah mapan sehingga tidak perlu antre closed testing 14 hari akun personal baru.",
      },
      {
        stepNum: "04",
        title: "Serah Terima Kepemilikan Penuh",
        timing: "<48 Jam*",
        detail:
          "Setelah aplikasi live, kami jalankan fitur resmi transfer aplikasi Play Console agar package name dan pengguna sepenuhnya menjadi milik Anda.",
      },
    ],
    localPoints: [
      {
        title: "Tanpa Terjebak Antrean 12 Tester 14 Hari",
        detail:
          "Akun pribadi yang dibuat setelah 13 Nov 2023 wajib menyelesaikan uji tertutup 12 tester selama 14 hari penuh. Melalui konsol Organisasi kami, aplikasi siap rilis jauh lebih cepat.",
      },
      {
        title: "Solusi Kartu Kredit $25 & Verifikasi NIB / D-U-N-S",
        detail:
          "Banyak developer di Indonesia terkendala kartu USD untuk pendaftaran $25 atau proses verifikasi bisnis. Tayangkan produk Anda lebih dulu dan terima transfer ketika akun Anda siap.",
      },
      {
        title: "Mendukung Flutter, React Native, Kodular, FlutterFlow & Kotlin",
        detail:
          "Kami memeriksa file .aab agar sesuai standar 64-bit, target Android 16 (API 36), serta panduan Data Safety dan akun demo bagi tim peninjau Google.",
      },
    ],
    pricingCards: [
      {
        tier: "Jasa Pendampingan Upload Play Store",
        estimate: "Mulai $39 USD*",
        badge: "Cek AAB + setup listing",
        includes:
          "Pemeriksaan kelayakan file AAB, pengisian Data Safety & konten rating sebelum unggah.",
      },
      {
        tier: "Paket Lengkap 4 Langkah + Transfer <48 Jam",
        estimate: "Penawaran via chat <30 menit",
        badge: "Tayang 2–3 Hari* + Transfer Penuh",
        includes:
          "Audit kode & izin, desain lengkap aset ASO, publish akun organisasi, serta serah terima konsol resmi.",
      },
      {
        tier: "Paket Website & Aplikasi Kilat (<1 Hari*)",
        estimate: "Mulai $15 / $69 USD*",
        badge: "Solusi template siap pakai",
        includes:
          "Pembuatan toko online, aplikasi PPOB/kurir, booking klinik, atau web bisnis cepat.",
      },
    ],
    faqs: [
      {
        question: "Apakah ini jasa 12 tester atau publish langsung lewat akun organisasi?",
        answer:
          "PlayLaunch menawarkan jalur jauh lebih efisien bagi produk siap rilis: kami menerbitkan aplikasi Anda melalui akun Developer Organisasi resmi yang sudah mapan dalam 2–3 hari*, lalu mentransfer kepemilikan penuh ke akun Anda setelah live.",
      },
      {
        question: "Apakah hak cipta dan kepemilikan aplikasi aman 100%?",
        answer:
          "Sangat aman. Kami memakai proses transfer aplikasi resmi dari Google Play Console. Setelah transfer selesai (<48 jam*), aplikasi berada sepenuhnya di dalam konsol Google Play milik Anda sendiri.",
      },
      {
        question: "Bagaimana jika aplikasi pernah ditolak oleh Google Play?",
        answer:
          "Tim kami memulai setiap proyek dengan Audit Hari 0 untuk memperbaiki penyebab penolakan seperti metadata menyesatkan, izin berlebih, atau tautan hapus data pengguna.",
      },
      {
        question: "Bagaimana cara memulai proses bersama PlayLaunch?",
        answer:
          "Klik tombol WhatsApp (+91 87896 01387) untuk sesi diskusi singkat di bawah 30 menit mengenai nama aplikasi, status build AAB, dan kebutuhan aset ASO.",
      },
    ],
    whatsappMessage:
      "Halo PlayLaunch! Saya dari Indonesia dan ingin menggunakan jasa publish aplikasi ke Google Play. Bisa diskusi singkat <30 menit?",
  },

  "ar/nashr-tatbiq-google-play": {
    slug: "ar/nashr-tatbiq-google-play",
    assetKey: "ar-nashr-tatbiq-google-play",
    hreflang: "ar",
    langTag: "ar",
    dir: "rtl",
    ogLocale: "ar_SA",
    countryFocus: "السعودية · الإمارات · مصر · الشرق الأوسط",
    seoTitle: "نشر تطبيق على جوجل بلاي خلال 2-3 أيام* | PlayLaunch",
    seoDescription:
      "خدمة رفع التطبيقات على متجر جوجل بلاي: فحص السياسات، تحسين ASO، النشر خلال 2–3 أيام* عبر حساب مؤسسي ونقل الملكية الكاملة في أقل من 48 ساعة.",
    keywords: [
      "نشر تطبيق على جوجل بلاي",
      "خدمة رفع التطبيقات على متجر بلاي",
      "نقل ملكية تطبيق جوجل بلاي",
      "تجاوز 12 مختبر 14 يوم جوجل بلاي",
      "رفع تطبيق أندرويد السعودية الإمارات مصر",
    ],
    heroImage: "/images/intl/ar-nashr-tatbiq-google-play-960.webp",
    ogImage: "/og/ar-nashr-tatbiq-google-play.png",
    ui: {
      homeLabel: "الرئيسية",
      breadcrumbCurrent: "نشر تطبيق على جوجل بلاي",
      eyebrow: "السعودية · الإمارات · مصر · مكتب الإطلاق العالمي",
      primaryCtaLabel: "تواصل عبر واتساب الآن",
      secondaryCtaLabel: "استعرض قائمة الخدمات",
      languageSwitcherLabel: "اللغات المتاحة:",
      stepsHeading: "رحلة نشر تطبيقك في 4 خطوات احترافية",
      stepsSubheading:
        "فحص شامل للسياسات، تصميم ملفات المتجر، نشر عبر حساب مؤسسة موثّق خلال 2–3 أيام*، ونقل الملكية الكاملة لحسابك.",
      localHeading:
        "حلول مخصصة لرواد الأعمال والشركات في السعودية والإمارات ومصر",
      pricingHeading: "خطط مرنة وواضحة للمشاريع الناشئة والشركات",
      pricingSubheading:
        "نحدّد التكلفة النهائية بشفافية كاملة خلال مكالمة أو محادثة واتساب لا تتجاوز 30 دقيقة.",
      faqHeading: "الأسئلة الشائعة حول رفع التطبيقات على جوجل بلاي",
      englishMarketsHeading: "صفحات الإطلاق باللغة الإنجليزية",
      timelineFootnote:
        "تعتمد المدة النهائية على جاهزية ملف التطبيق وزمن المراجعة الرسمي من Google Play.",
    },
    h1: "نشر تطبيقك على جوجل بلاي خلال 2–3 أيام* مع نقل الملكية الكاملة في أقل من 48 ساعة",
    intro:
      "هل يواجه مشروعك تأخير شرط 12 مختبرًا لمدة 14 يومًا في الحسابات الشخصية الجديدة أو رفض المراجعة المتكرر؟ فريق PlayLaunch يفحص ملف AAB، ويصمم صور المتجر وتحسين البحث ASO، وينشر تطبيقك عبر حساب مؤسسة موثّق خلال 2–3 أيام* ثم ينقل الملكية الكاملة إلى حسابك الرسمي في أقل من 48 ساعة*.",
    trustChips: [
      "فحص السياسات وAPI 36",
      "تصميم أيقونة وصور ASO",
      "نشر عبر حساب مؤسسة معتمد",
      "نقل الملكية خلال <48 ساعة*",
    ],
    steps: [
      {
        stepNum: "01",
        title: "فحص التوافق والسياسات",
        timing: "اليوم 0",
        detail:
          "مراجعة الأذونات، نموذج أمان البيانات (Data Safety)، سياسة الخصوصية، رابط حذف الحساب، واستهداف Android 16 (API 36) قبل الرفع.",
      },
      {
        stepNum: "02",
        title: "تصميم ملفات المتجر ASO",
        timing: "اليوم 1",
        detail:
          "تصميم الأيقونة، صورة الغلاف 1024×500، لقطات شاشة متجاوبة باللغتين العربية والإنجليزية، وصياغة وصف متوافق مع بحث جوجل بلاي.",
      },
      {
        stepNum: "03",
        title: "الإطلاق المباشر على جوجل بلاي",
        timing: "أيام 2–3*",
        detail:
          "نشر ملف التطبيق عبر حساب مؤسسة PlayLaunch المعتمد دون الانتظار الطويل في طابور الاختبار المغلق لـ 12 مختبرًا مدة 14 يومًا.",
      },
      {
        stepNum: "04",
        title: "نقل الملكية الكاملة لحسابك",
        timing: "<48 ساعة*",
        detail:
          "نقل رسمي عبر أداة Google Play Console لتنتقل حزمة التطبيق والمستخدمون بالكامل إلى حسابك الشخصي أو التجاري.",
      },
    ],
    localPoints: [
      {
        title: "تجاوز عقبة 12 مختبرًا لمدة 14 يومًا بشكل نظامي",
        detail:
          "تفرض Google Play على الحسابات الشخصية المنشأة بعد 13 نوفمبر 2023 اختبارًا مغلقًا مع 12 مختبرًا لمدة 14 يومًا. النشر عبر حساب المؤسسة الموثق يختصر وقت الإطلاق للأسواق الخليجية والعربية.",
      },
      {
        title: "تذليل عقبات التحقق من الهوية ورقم D-U-N-S",
        detail:
          "لا تؤخر إطلاق تطبيقك التجاري في الرياض أو دبي أو القاهرة بانتظار توثيق D-U-N-S؛ انشر التطبيق اليوم واستلم الملكية الكاملة فور جهوزية حسابك.",
      },
      {
        title: "دعم متكامل لتطبيقات Flutter وReact Native والأنظمة البرمجية",
        detail:
          "نتأكد من جاهزية بيانات الدخول التجريبية للمراجعين (Reviewer Demo Access) وتوافق بوابات الدفع في الشرق الأوسط قبل تقديم الطلب.",
      },
    ],
    pricingCards: [
      {
        tier: "مساعدة رفع وإعداد التطبيق",
        estimate: "ابتداءً من 39 دولار*",
        badge: "فحص وإعداد متكامل",
        includes:
          "مراجعة ملف AAB، ضبط نموذج أمان البيانات، ومراجعة النصوص قبل الإرسال.",
      },
      {
        tier: "الباقة الشاملة (4 خطوات + نقل الملكية)",
        estimate: "عرض سعر خلال مكالمة 30 دقيقة",
        badge: "نشر خلال 2–3 أيام* + نقل <48 ساعة*",
        includes:
          "فحص تقني عميق، تصميم ملفات ASO كاملة، النشر عبر حساب المؤسسة، ونقل الملكية الرسمي.",
      },
      {
        tier: "تطوير مواقع وتطبيقات جاهزة سريعة (<1 يوم*)",
        estimate: "ابتداءً من 15 / 69 دولار*",
        badge: "نماذج إنتاجية جاهزة ومجربة",
        includes:
          "متاجر إلكترونية، تطبيقات توصيل وحجز مواعيد، ومواقع شركات بتسليم سريع.",
      },
    ],
    faqs: [
      {
        question: "هل أنقل ملكية التطبيق لحسابي الخاص بعد النشر؟",
        answer:
          "نعم بالتأكيد. فور نشر التطبيق وظهوره على متجر Google Play، نقوم بتنفيذ طلب النقل الرسمي من Play Console بحيث تنتقل الملكية الكاملة واسم الحزمة إلى حسابك خلال أقل من 48 ساعة*.",
      },
      {
        question: "لماذا يفضّل أصحاب التطبيقات النشر عبر حساب مؤسسة PlayLaunch؟",
        answer:
          "الحسابات الشخصية الجديدة تخضع لشرط 12 مختبرًا لمدة 14 يومًا قبل السماح بالإنتاج، بينما يتمتع حسابنا المؤسسي بسجل موثوق يتيح التقديم المباشر للإطلاق خلال 2–3 أيام*.",
      },
      {
        question: "هل تساعدون في حل رفض تطبيق مرفوض سابقًا على جوجل بلاي؟",
        answer:
          "نعم، نبدأ دائمًا بفحص شامل لتحديد أسباب الرفض مثل الأذونات غير الضرورية أو عدم تطابق سياسة الخصوصية وحذف الحساب قبل إعادة الإرسال.",
      },
      {
        question: "كيف نبدأ العمل اليوم؟",
        answer:
          "تواصل معنا مباشرة عبر زر واتساب (+91 87896 01387) لجلسة تعريفية سريعة أقل من 30 دقيقة لمراجعة التطبيق والاتفاق على الخطة.",
      },
    ],
    whatsappMessage:
      "مرحباً PlayLaunch! أرغب في نشر تطبيقي على متجر Google Play والحصول على استشارة سريعة لمدة أقل من 30 دقيقة.",
  },
};

export function buildIntlMetadata(slug: IntlLocaleSlug): Metadata {
  const page = INTL_PUBLISH_PAGES[slug];
  const canonicalUrl = `${SITE_URL}/${page.slug}`;

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    keywords: page.keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: PLAY_STORE_PUBLISHING_HREFLANG,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: "PlayLaunch",
      title: page.seoTitle,
      description: page.seoDescription,
      locale: page.ogLocale,
      images: [
        {
          url: `${SITE_URL}${page.ogImage}`,
          width: 1200,
          height: 630,
          alt: page.h1,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle,
      description: page.seoDescription,
      images: [`${SITE_URL}${page.ogImage}`],
    },
  };
}
