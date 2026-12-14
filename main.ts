// Resep parfum terinspirasi Coco Mademoiselle, bukan salinan.
// Pelajaran Sauvage/Baccarat: formula presisi lab, bukan tetes.
// Semua bahan ditimbang gram dua desimal pada timbangan 0,01 g.
// Persentase tiap bahan dijumlahkan tepat 100,00%.
// Konsentrat 20,00% dalam etanol = eau de parfum.
// Top: bergamot FCF dan jeruk Sisilia yang cerah.
// Heart: mawar Mei, melati, dan akor leci.
// Base: patchouli, vetiver, vanillin, musk putih.
// Nama kimia/botani lengkap ditulis untuk tiap bahan kunci.
// Leci dibuat dari phenethyl alcohol plus rose oxide.
// Urutan campur: vanillin larut dulu, lalu base-heart-citrus.
// Maserasi 14 hari gelap, kocok harian, istirahat 48 jam.
// Keamanan: batas IFRA pemasok, patch test 24 jam.
// Bergamot FCF menghindari fototoksisitas bergapten.
// Gate kompetisi 800 karakter, validasi menjaga di bawahnya.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "Coco-inspired, not a copy: 10.00g eau de parfum (20.00% concentrate), 0.01g scale.",
  "ethanol 8.00g/80.00%; bergamot FCF (Citrus bergamia) 0.40g/4.00%; Sicilian orange (Citrus sinensis) 0.30g/3.00%; May rose absolute (Rosa centifolia) 0.25g/2.50%; jasmine absolute (Jasminum grandiflorum) 0.20g/2.00%; lychee accord (phenethyl alcohol+rose oxide) 0.15g/1.50%; patchouli (Pogostemon cablin) 0.30g/3.00%; vetiver (Chrysopogon zizanioides) 0.10g/1.00%; vanillin 0.10g/1.00%; ethylene brassylate (white musk) 0.20g/2.00%. Total 10.00g=100.00%.",
  "Dissolve vanillin in ethanol; add base, heart, citrus; shake 30s. Macerate 14 days dark, 18-22C, shake daily; rest 48h; spray.",
  "Safety: FCF bergamot only; stay within each supplier IFRA fine-fragrance limit; patch-test 24h; not on broken skin.",
];
const text = lines.join("\n");

if (text.length < 1 || text.length > 799) {
  throw new Error(`entry length ${text.length} outside 1-799`);
}
for (const required of ["100.00%", "IFRA", "Citrus bergamia", "ethylene brassylate", "0.01g"]) {
  if (!text.includes(required)) {
    throw new Error(`entry missing required detail: ${required}`);
  }
}
// Persentase formula harus berjumlah tepat 100.
const percents = [80, 4, 3, 2.5, 2, 1.5, 3, 1, 1, 2];
const total = percents.reduce((a, b) => a + b, 0);
if (Math.abs(total - 100) > 1e-9) {
  throw new Error(`formula percents sum to ${total}, not 100`);
}

if (!text.trim()) throw new Error("entry empty");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
console.log(`chars=${text.length}`);
// Selesai: 10,00 g, 100,00%, siap maserasi 14 hari.
