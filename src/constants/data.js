// Data di bawah ini adalah data uji coba (dummy) untuk kebutuhan tampilan,
// bukan representasi data/sistem asli.

export const CEDANTS = [
  { code: 'CD-01', name: 'Cedant Contoh A' },
  { code: 'CD-02', name: 'Cedant Contoh B' },
  { code: 'CD-03', name: 'Cedant Contoh C' },
  { code: 'CD-04', name: 'Cedant Contoh D' },
  { code: 'CD-05', name: 'Cedant Contoh E' },
]

// ── Sidebar navigation ────────────────────────────────────────────────────────
// Item dengan `children` dirender sebagai grup dropdown (mis. "Bordero").
export const NAV_LINKS = [
  { key: 'dashboard', label: 'Dashboard', icon: 'bi-house' },
  { key: 'upload', label: 'Upload File', icon: 'bi-cloud-arrow-up' },
  {
    key: 'bordero',
    label: 'Bordero',
    icon: 'bi-table',
    children: [
      { key: 'bordero-premi', label: 'Bordero - Premi' },
      { key: 'bordero-claim', label: 'Bordero - Claim' },
    ],
  },
]

// ── Opsi COB (Class of Business) untuk tiap file yang diupload ────────────────
export const COB_OPTIONS = [
  'Fire',
  'tes',
  'test'
]

// ── Filter options untuk halaman Bordero (output) ─────────────────────────────
export const PRODUCTS = [
  { code: 'PR-01', name: 'Produk Contoh 1' },
  { code: 'PR-02', name: 'Produk Contoh 2' },
  { code: 'PR-03', name: 'Produk Contoh 3' },
]

export const PLANS = [
  { code: 'PL-01', name: 'Plan Contoh 1' },
  { code: 'PL-02', name: 'Plan Contoh 2' },
  { code: 'PL-03', name: 'Plan Contoh 3' },
]

// ── Struktur kolom tabel Bordero — generik, hanya untuk kebutuhan tampilan ────
export const BORDERO_PREMI_COLUMNS = Array.from({ length: 14 }, (_, i) => ({
  key: `col${i + 1}`,
  label: `Kolom ${i + 1}`,
}))
export const BORDERO_PREMI_DATA = []

export const BORDERO_CLAIM_COLUMNS = Array.from({ length: 12 }, (_, i) => ({
  key: `col${i + 1}`,
  label: `Kolom ${i + 1}`,
}))
export const BORDERO_CLAIM_DATA = []