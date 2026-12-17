// ホーム画面に追加したときのWebアプリの設定（Web App Manifest）
// iOS 26（Safari 26）からは、ホーム画面に追加したサイトはすべてWebアプリとして開くため、名前・起動ページ・アイコンを指定する
// 日本語と英語でアプリ名と起動ページを分け、それぞれのレイアウト（metadata.manifest）から読み込む

type WebManifestLanguage = "ja" | "en";

const manifests = {
    ja: {
        name: "いろいろポートフォリオ",
        short_name: "いろいろ",
        description: "茅根啓介（活動名：いろいろ）のポートフォリオサイトです。Appleプラットフォームでアプリケーションを展開しております。このサイトでは、App Storeでリリースしたアプリの情報とサポート等を行います。",
        start_url: "/",
    },
    en: {
        name: "Iroiro's portfolio",
        short_name: "Iroiro",
        description: "Keisuke Chinone's (activity name: Iroiro) portfolio site, I'm developing applications on Apple platforms. This site provides information and support for applications released on the App Store.",
        start_url: "/en",
    },
} as const;

export const buildWebManifest = (lang: WebManifestLanguage) => ({
    ...manifests[lang],
    // 日本語版と英語版を別のWebアプリとして区別する
    id: manifests[lang].start_url,
    lang,
    dir: "ltr",
    // どちらの言語から追加しても、もう一方の言語のページへ移ったときにアプリの外（Safari）へ出ないよう、サイト全体を範囲にする
    scope: "/",
    display: "standalone",
    // ライト・ダークで色を切り替えられないため、背景色とテーマ色は指定しない（Safari 26はページの背景色で上端を染める）
    icons: [
        { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png", purpose: "any" },
    ],
});
