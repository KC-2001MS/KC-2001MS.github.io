import { buildWebManifest } from "@/lib/webManifest";

// 静的書き出し（output: "export"）で out/en/manifest.webmanifest を生成する（英語版）
export const dynamic = "force-static";

export function GET() {
    return Response.json(buildWebManifest("en"));
}
