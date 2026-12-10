import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import { Header, Footer, TabBar } from "@/components/Header";
import { Offline } from "@/components/Offline";
import { ArtDefs } from "@/components/art";

// Fonts are downloaded at build time and served from our own domain:
// the site needs no outside request and works offline.
// Дизайн NOMAD: заголовки — Cormorant Garamond, текст — Plus Jakarta Sans.
// У Jakarta нет кириллицы, поэтому русский текст набирается Inter.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], variable: "--font-jakarta", display: "swap" });
const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin", "cyrillic"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Конок — юрты и гостевые дома Кыргызстана",
  description: "Бронирование юрт на жайлоо и гостевых домов в сёлах Кыргызстана. Честно о быте, живые хозяева, оплата картой.",
  manifest: `${base}/manifest.webmanifest`,
  applicationName: "Конок",
  appleWebApp: { capable: true, title: "Конок", statusBarStyle: "default" },
  openGraph: {
    type: "website",
    siteName: "Конок",
    title: "Конок — юрты и гостевые дома Кыргызстана",
    description: "Ночь в юрте под звёздами Тянь-Шаня. Честно о быте, живые хозяева, оплата картой.",
    locale: "ru_RU",
    images: [{ url: `${base}/icon-512.png`, width: 512, height: 512, alt: "Конок" }],
  },
  twitter: {
    card: "summary",
    title: "Конок — юрты и гостевые дома Кыргызстана",
    description: "Ночь в юрте под звёздами Тянь-Шаня.",
    images: [`${base}/icon-512.png`],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f3530" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${jakarta.variable} ${inter.variable} ${cormorant.variable}`}>
      <head>
        {/* Анимации включаются только когда скрипт работает: без него текст виден сразу. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('has-js')" }} />
        {/*
          Самолечение. Если телефон достал из офлайн-кэша старую страницу, её файл
          стилей на сервере уже не существует — сайт открывается голым текстом.
          Этот кусок проверяет, доехали ли стили, и если нет — один раз стирает
          кэш, снимает офлайн-обработчик и перезагружает страницу начисто.
          Он намеренно встроен в HTML: работает, даже когда ни один скрипт сайта
          не загрузился.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){function h(){try{" +
              "var ok=getComputedStyle(document.documentElement).getPropertyValue('--color-cream').trim()!=='';" +
              "if(ok){try{sessionStorage.removeItem('konok:heal')}catch(e){}return}" +
              "try{if(sessionStorage.getItem('konok:heal'))return;sessionStorage.setItem('konok:heal','1')}catch(e){}" +
              "var p=[];" +
              "if(window.caches&&caches.keys)p.push(caches.keys().then(function(k){return Promise.all(k.map(function(n){return caches.delete(n)}))}));" +
              "if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations)p.push(navigator.serviceWorker.getRegistrations().then(function(r){return Promise.all(r.map(function(x){return x.unregister()}))}));" +
              "var done=false;var go=function(){if(done)return;done=true;location.reload()};" +
              "Promise.all(p).then(go,go);setTimeout(go,2500)" +
              "}catch(e){}}" +
              "if(document.readyState==='complete')h();else addEventListener('load',h)})()",
          }}
        />
        <link rel="apple-touch-icon" href={`${base}/icon-180.png`} />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='11' fill='%230f3530'/%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='2.4'%3E%3Ccircle cx='24' cy='24' r='13'/%3E%3Ccircle cx='24' cy='24' r='6.5'/%3E%3Cpath d='M24 11v5M24 32v5M11 24h5M32 24h5'/%3E%3C/g%3E%3C/svg%3E"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <ArtDefs />
        <LangProvider>
          <Offline />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <TabBar />
        </LangProvider>
      </body>
    </html>
  );
}
