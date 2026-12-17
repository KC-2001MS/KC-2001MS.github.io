import type { Metadata, Viewport } from "next";
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollbarWidth from '@/components/ScrollbarWidth';
import CodeCopyButtons from '@/components/CodeCopyButtons';
import LazyEmbeds from '@/components/LazyEmbeds';
import "@styles/var.css";
import "@styles/foundation.css";
import "@styles/content.css";
import "@styles/accessibility.css";

// ライト・ダークの両方に対応していることをブラウザに伝える（<meta name="color-scheme" content="light dark">）
// Safari 27.3のAdaptive Dark Modeは、これを宣言していない明るいページを自動で暗く変換するため
export const viewport: Viewport = {
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  title: "【SwiftUIアプリ開発】いろいろポートフォリオ",
  description: "茅根啓介（活動名：いろいろ）のポートフォリオサイトです。Appleプラットフォームでアプリケーションを展開しております。このサイトでは、App Storeでリリースしたアプリの情報とサポート等を行います。",
  abstract: '茅根啓介（活動名：いろいろ）のポートフォリオサイトです。Appleプラットフォームでアプリケーションを展開しております。このサイトでは、App Storeでリリースしたアプリの情報とサポート等を行います。',
  applicationName: 'いろいろポートフォリオ',
  authors: [
    {
      name: '茅根啓介',
      url: 'https://iroiro.dev',
    },
  ],
  creator: "茅根啓介",
  publisher: "茅根啓介",
  generator: 'Next.js',
  keywords: ["SwiftUI", "茅根啓介"],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://iroiro.dev/",
    languages: {
      ja: "https://iroiro.dev/",
      en: "https://iroiro.dev/en/",
    },
  },
  // ホーム画面に追加したときのWebアプリの設定（src/lib/webManifest.ts）
  manifest: "/manifest.webmanifest",
  icons: [
    { rel: 'icon', url: 'https://iroiro.dev/favicon.ico' },
    { rel: 'apple-touch-icon', url: 'https://iroiro.dev/apple-touch-icon.png' },
  ],
  openGraph: {
    type: 'article',
    url: 'https://iroiro.dev',
    title: '【SwiftUIアプリ開発】いろいろポートフォリオ',
    description: '茅根啓介（活動名：いろいろ）のポートフォリオサイトです。Appleプラットフォームでアプリケーションを展開しております。このサイトでは、リリースしたアプリの情報とサポート等を行います。',
    siteName: 'いろいろのポートフォリオ',
    images: [
      {
        url: 'https://iroiro.dev/images/出雲大社1080.jpg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@IroIro1234work',
    creator: '@IroIro1234work',
    images: 'https://iroiro.dev/images/出雲大社1080.jpg',
  },
  appleWebApp: {
    capable: true,
    title: 'いろいろポートフォリオ',
    statusBarStyle: 'black-translucent'
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;

  return (
    <html lang="ja">
      <head prefix="og: https://ogp.me/ns#">
        <Script async src={"https://www.googletagmanager.com/gtag/js?id=G-L32Y5LGJEB"} />
        <Script id='google-analytics' strategy='afterInteractive'>
          {`
        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        gtag('js', new Date());

        gtag('config', 'G-L32Y5LGJEB');
      `}
        </Script>
        <link rel="preload" href="/fonts/material-symbols-outlined-subset.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <meta name="date" content={formattedDate} />
        <meta name="google" content="nositelinkssearchbox" />
        <meta name="language" content="Japanese" />
        <meta httpEquiv="content-language" content="ja" />
        <meta name="author" content="茅根啓介" />
        <meta name="copyright" content="© 2024 Keisuke Chinone" />
        <meta httpEquiv='x-dns-prefetch-control' content='on' />
        <meta httpEquiv="Expires" content="604800" />
        <link rel="me" href="https://mastodon.social/@Iroiro" />
        <ScrollbarWidth />
      </head>
      <body>
        <a className="skipLink" href="#content">本文へ移動</a>
        <Header />
        <span id="content" tabIndex={-1} />
        {children}
        <CodeCopyButtons />
        <LazyEmbeds />
        <Footer />
      </body>
    </html>
  );
}
