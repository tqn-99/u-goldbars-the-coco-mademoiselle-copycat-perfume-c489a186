# The Coco Mademoiselle Copycat Perfume Recipe Contest

[![make.fun · u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![rank](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/tqn-99/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/rank.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)
[![reward](https://make.fun/badge/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/tqn-99/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186/reward.svg)](https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186)

Kompetisi: https://make.fun/bounty/u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186 — hadiah $2, 5 dibayar, deadline 15 Des 2026 07:30 WIB.

## Entry

Resep eau de parfum 10,00 g terinspirasi Coco Mademoiselle (bukan salinan formula komersial): formula presisi lab — gram dua desimal (timbangan 0,01 g), persentase berjumlah tepat 100,00%, nama botani/kimia lengkap (Citrus bergamia FCF, Rosa centifolia, Jasminum grandiflorum, Pogostemon cablin, ethylene brassylate), akor leci dari phenethyl alcohol + rose oxide, maserasi 14 hari, dan batas keamanan IFRA + patch test. Program memvalidasi jumlah persentase = 100 sebelum menulis output.

## Cara tes lokal

Butuh Node.js 22 (standard library saja, tanpa dependensi).

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Program menulis teks entry ke `entry.txt` di direktori output (env `MAKEFUN_OUTPUT_DIR`, default `/output`), membuat direktori bila belum ada, lalu exit 0. Validasi internal memeriksa panjang 1–799 karakter, detail wajib, dan jumlah persentase tepat 100; exit 1 dengan pesan stderr bila gagal.
