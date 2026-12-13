# Data riil TikTok Affiliate

Sumber: folder Drive pengguna, diunduh 13 Des 2026.

| Berkas | Isi | Dipakai untuk |
|---|---|---|
| `affiliate_orders_7718632289907689217.xlsx` | 148 pesanan, 16 Sep – 12 Des 2026, 48 kolom | `app/src/data/tiktokRiil.ts` |
| `*.jpg` (21 berkas) | screenshot dashboard Video & Produk (GMV, tayangan, unit) | `efisiensiKonten`, `dashboardPekan` |

## Cara membaca ulang

```bash
python3 -m venv /tmp/v && /tmp/v/bin/pip install openpyxl
/tmp/v/bin/python3 - <<'PY'
import openpyxl
wb = openpyxl.load_workbook('data-riil/affiliate_orders_7718632289907689217.xlsx', data_only=True)
rows = list(wb.active.iter_rows(values_only=True))
print(rows[0])          # 48 kolom
print(len(rows) - 1)    # 148 pesanan
PY
```

## Aturan angka yang dipakai aplikasi

- `GMV` = jumlah seluruh GMV pesanan, **termasuk** yang batal.
- `Komisi cair` = kolom *Total penghasilan akhir* untuk pesanan berstatus **Sudah dibayar**.
- `Komisi potensi` = *Perkiraan komisi standar* + *Perkiraan komisi Iklan Toko*
  bila semua lunas = Rp 3.463.750. **Jangan** pakai kolom *Perkiraan acuan
  komisi*: isinya harga produk, bukan komisi (kolom ini yang dulu membuat rate
  tampak 93–100%).
- **Rate efektif = komisi cair ÷ GMV** — ini angka yang dipakai memilih produk.

Angka kunci: GMV Rp 100.756.240 · komisi cair Rp 826.458 (0,82%) ·
komisi potensi Rp 3.463.750 (3,44%) · 57 dari 148 pesanan batal.

## Catatan

Berkas ini berisi data penjualan pribadi. Jangan diunggah ke tempat publik
tanpa perlu; aplikasi hanya membaca angka agregat yang sudah ada di
`tiktokRiil.ts`, bukan berkas mentah ini.
