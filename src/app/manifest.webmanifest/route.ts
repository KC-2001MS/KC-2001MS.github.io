import { buildWebManifest } from "@/lib/webManifest";

// 静的書き出し（output: "export"）で out/manifest.webmanifest を生成する（日本語版）
export const dynamic = "force-static";

export function GET() {
    return Response.json(buildWebManifest("ja"));
}
