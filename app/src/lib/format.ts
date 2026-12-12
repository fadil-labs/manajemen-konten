export const rp = (n: number) =>
  'Rp ' + Math.round(n).toLocaleString('id-ID')

export const rpShort = (n: number) => {
  if (Math.abs(n) >= 1_000_000_000) return 'Rp ' + (n / 1_000_000_000).toFixed(1).replace('.', ',') + ' M'
  if (Math.abs(n) >= 1_000_000) return 'Rp ' + (n / 1_000_000).toFixed(2).replace('.', ',') + ' jt'
  if (Math.abs(n) >= 1_000) return 'Rp ' + (n / 1_000).toFixed(0) + ' rb'
  return 'Rp ' + n
}

export const nf = (n: number) => n.toLocaleString('id-ID')

export const pct = (n: number, d = 1) => n.toFixed(d).replace('.', ',') + '%'

export const tanggalPendek = (iso: string) => {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
}

export const tanggalPanjang = (iso: string) => {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}
