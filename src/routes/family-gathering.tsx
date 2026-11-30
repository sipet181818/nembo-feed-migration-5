import { createFileRoute } from "@tanstack/react-router";
import bannerWeb from "@/assets/family-gathering-banner-web.jpg.asset.json";
import bannerFull from "@/assets/family-gathering-banner.png.asset.json";

export const Route = createFileRoute("/family-gathering")({
  head: () => ({ meta: [{ title: "Banner Family Gathering GGS · Pangalengan 2026–2027" }] }),
  component: FamilyGatheringPage,
});

function FamilyGatheringPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground">
      <div className="mx-auto max-w-6xl space-y-4">
        <h1 className="text-2xl font-bold">Banner Family Gathering</h1>
        <p className="text-muted-foreground">GGS Hair Studio · Pangalengan 2026–2027 · ukuran cetak 200×100 cm</p>
        <img src={bannerWeb.url} alt="Banner Family Gathering GGS Hair Studio Pangalengan 2026–2027" width={2400} height={1200} className="aspect-[2/1] h-auto w-full rounded-lg shadow-lg" />
        <a href={bannerFull.url} download="banner-family-gathering-200x100cm.png" className="inline-block rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground">Download untuk cetak (PNG 200×100 cm)</a>
      </div>
    </main>
  );
}
