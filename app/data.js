// data.js — seed data for Dompet Keluarga. One job: the example household's figures.
// Keluarga Santoso, Bekasi. All amounts in Indonesian rupiah (IDR).
export const HOUSEHOLD = {
  name: 'Keluarga Santoso',
  members: 'Andi & Sinta + Dimas (12) & Rania (8)',
  city: 'Bekasi, Jawa Barat',
};

export const CATEGORIES = [
  { id: 'gaji', name: 'Gaji & Pemasukan', color: '#1d5c3f', kind: 'income' },
  { id: 'belanja', name: 'Belanja Harian', color: '#2f7d4f', kind: 'expense' },
  { id: 'rumah', name: 'Rumah', color: '#8a6d2b', kind: 'expense' },
  { id: 'transport', name: 'Transportasi', color: '#2f5d8a', kind: 'expense' },
  { id: 'tagihan', name: 'Tagihan & Utilitas', color: '#6a4a8a', kind: 'expense' },
  { id: 'pendidikan', name: 'Pendidikan Anak', color: '#b3402e', kind: 'expense' },
  { id: 'kesehatan', name: 'Kesehatan', color: '#3d8a8a', kind: 'expense' },
  { id: 'makan', name: 'Makan di Luar', color: '#c96a1e', kind: 'expense' },
  { id: 'hiburan', name: 'Hiburan', color: '#a03d6e', kind: 'expense' },
  { id: 'lainnya', name: 'Lainnya', color: '#6b7268', kind: 'expense' },
];

export const DEFAULT_BUDGETS = {
  belanja: 2800000,
  rumah: 3200000,
  transport: 900000,
  tagihan: 1200000,
  pendidikan: 1500000,
  kesehatan: 500000,
  makan: 800000,
  hiburan: 600000,
  lainnya: 400000,
};

export const DEFAULT_GOALS = [
  { id: 'g-darurat', name: 'Dana Darurat', target: 20000000, saved: 12400000, note: '6 bulan biaya hidup, disimpan di tabungan terpisah.' },
  { id: 'g-liburan', name: 'Liburan Keluarga ke Yogyakarta', target: 8000000, saved: 3250000, note: 'Tiket kereta + hotel 3 malam, berangkat Juni 2027.' },
  { id: 'g-motor', name: 'Motor Baru untuk Andi', target: 18000000, saved: 5600000, note: 'Ganti motor lama yang sudah 9 tahun.' },
];

// Transactions: id, date (YYYY-MM-DD), kind, category, note, amount (positive number).
export const SEED_TRANSACTIONS = [
  // --- November 2026: income ---
  { id: 't-nov-01', date: '2026-11-01', kind: 'income', category: 'gaji', note: 'Gaji Andi — PT Nusantara Jaya', amount: 12500000 },
  { id: 't-nov-02', date: '2026-11-01', kind: 'income', category: 'gaji', note: 'Gaji Sinta — Guru SD Harapan', amount: 6800000 },
  { id: 't-nov-03', date: '2026-11-15', kind: 'income', category: 'gaji', note: 'Jualan online Sinta — hijab & tas', amount: 1450000 },
  { id: 't-nov-04', date: '2026-11-20', kind: 'income', category: 'gaji', note: 'Bunga tabungan', amount: 86000 },
  // --- November 2026: housing & bills ---
  { id: 't-nov-05', date: '2026-11-02', kind: 'expense', category: 'rumah', note: 'Sewa rumah November', amount: 3000000 },
  { id: 't-nov-06', date: '2026-11-05', kind: 'expense', category: 'tagihan', note: 'Listrik PLN', amount: 420000 },
  { id: 't-nov-07', date: '2026-11-06', kind: 'expense', category: 'tagihan', note: 'Air PDAM', amount: 185000 },
  { id: 't-nov-08', date: '2026-11-07', kind: 'expense', category: 'tagihan', note: 'Internet & TV kabel', amount: 350000 },
  { id: 't-nov-09', date: '2026-11-10', kind: 'expense', category: 'tagihan', note: 'Pulsa & paket data keluarga', amount: 240000 },
  // --- November 2026: groceries ---
  { id: 't-nov-10', date: '2026-11-03', kind: 'expense', category: 'belanja', note: 'Belanja mingguan — Pasar Baru', amount: 685000 },
  { id: 't-nov-11', date: '2026-11-08', kind: 'expense', category: 'belanja', note: 'Supermarket — beras, minyak, telur', amount: 742000 },
  { id: 't-nov-12', date: '2026-11-14', kind: 'expense', category: 'belanja', note: 'Belanja mingguan — sayur & lauk', amount: 610000 },
  { id: 't-nov-13', date: '2026-11-19', kind: 'expense', category: 'belanja', note: 'Supermarket — susu & buah', amount: 518000 },
  { id: 't-nov-14', date: '2026-11-24', kind: 'expense', category: 'belanja', note: 'Belanja mingguan — Pasar Baru', amount: 655000 },
  // --- November 2026: transport ---
  { id: 't-nov-15', date: '2026-11-04', kind: 'expense', category: 'transport', note: 'Bensin motor', amount: 150000 },
  { id: 't-nov-16', date: '2026-11-12', kind: 'expense', category: 'transport', note: 'Ojek online — antar Dimas les', amount: 96000 },
  { id: 't-nov-17', date: '2026-11-18', kind: 'expense', category: 'transport', note: 'Bensin motor + parkir', amount: 168000 },
  { id: 't-nov-18', date: '2026-11-25', kind: 'expense', category: 'transport', note: 'KRL — Andi ke kantor (mingguan)', amount: 210000 },
  // --- November 2026: education & health ---
  { id: 't-nov-19', date: '2026-11-05', kind: 'expense', category: 'pendidikan', note: 'SPP Dimas — SMP Harapan', amount: 850000 },
  { id: 't-nov-20', date: '2026-11-07', kind: 'expense', category: 'pendidikan', note: 'Les piano Rania', amount: 400000 },
  { id: 't-nov-21', date: '2026-11-16', kind: 'expense', category: 'pendidikan', note: 'Buku & alat tulis Dimas', amount: 235000 },
  { id: 't-nov-22', date: '2026-11-21', kind: 'expense', category: 'kesehatan', note: 'Rania periksa ke dokter gigi', amount: 320000 },
  { id: 't-nov-23', date: '2026-11-22', kind: 'expense', category: 'kesehatan', note: 'Vitamin & obat flu', amount: 145000 },
  // --- November 2026: food out & fun ---
  { id: 't-nov-24', date: '2026-11-08', kind: 'expense', category: 'makan', note: 'Makan malam keluarga — warung soto', amount: 185000 },
  { id: 't-nov-25', date: '2026-11-15', kind: 'expense', category: 'makan', note: 'Jajan akhir pekan — bakso & es teh', amount: 142000 },
  { id: 't-nov-26', date: '2026-11-22', kind: 'expense', category: 'makan', note: 'Makan siang — nasi padang', amount: 168000 },
  { id: 't-nov-27', date: '2026-11-14', kind: 'expense', category: 'hiburan', note: 'Bioskop — film animasi anak-anak', amount: 260000 },
  { id: 't-nov-28', date: '2026-11-26', kind: 'expense', category: 'lainnya', note: 'Servis motor — ganti oli', amount: 185000 },
  // --- October 2026 (for the month switcher) ---
  { id: 't-oct-01', date: '2026-10-01', kind: 'income', category: 'gaji', note: 'Gaji Andi — PT Nusantara Jaya', amount: 12500000 },
  { id: 't-oct-02', date: '2026-10-01', kind: 'income', category: 'gaji', note: 'Gaji Sinta — Guru SD Harapan', amount: 6800000 },
  { id: 't-oct-03', date: '2026-10-12', kind: 'income', category: 'gaji', note: 'Jualan online Sinta', amount: 980000 },
  { id: 't-oct-04', date: '2026-10-02', kind: 'expense', category: 'rumah', note: 'Sewa rumah Oktober', amount: 3000000 },
  { id: 't-oct-05', date: '2026-10-05', kind: 'expense', category: 'tagihan', note: 'Listrik PLN', amount: 398000 },
  { id: 't-oct-06', date: '2026-10-06', kind: 'expense', category: 'tagihan', note: 'Air PDAM + internet', amount: 520000 },
  { id: 't-oct-07', date: '2026-10-03', kind: 'expense', category: 'belanja', note: 'Belanja mingguan — Pasar Baru', amount: 640000 },
  { id: 't-oct-08', date: '2026-10-10', kind: 'expense', category: 'belanja', note: 'Supermarket — beras & lauk', amount: 715000 },
  { id: 't-oct-09', date: '2026-10-17', kind: 'expense', category: 'belanja', note: 'Belanja mingguan', amount: 598000 },
  { id: 't-oct-10', date: '2026-10-24', kind: 'expense', category: 'belanja', note: 'Supermarket — susu & buah', amount: 540000 },
  { id: 't-oct-11', date: '2026-10-04', kind: 'expense', category: 'transport', note: 'Bensin motor', amount: 145000 },
  { id: 't-oct-12', date: '2026-10-15', kind: 'expense', category: 'transport', note: 'Ojek online & parkir', amount: 132000 },
  { id: 't-oct-13', date: '2026-10-05', kind: 'expense', category: 'pendidikan', note: 'SPP Dimas — SMP Harapan', amount: 850000 },
  { id: 't-oct-14', date: '2026-10-07', kind: 'expense', category: 'pendidikan', note: 'Les piano Rania', amount: 400000 },
  { id: 't-oct-15', date: '2026-10-11', kind: 'expense', category: 'makan', note: 'Makan malam keluarga', amount: 175000 },
  { id: 't-oct-16', date: '2026-10-18', kind: 'expense', category: 'hiburan', note: 'Taman bermain anak', amount: 310000 },
  { id: 't-oct-17', date: '2026-10-20', kind: 'expense', category: 'kesehatan', note: 'Cek kesehatan Andi', amount: 275000 },
  { id: 't-oct-18', date: '2026-10-26', kind: 'expense', category: 'lainnya', note: 'Perbaiki kran bocor', amount: 120000 },
];

export const MONTHS = [
  { id: '2026-10', label: 'Oktober 2026' },
  { id: '2026-11', label: 'November 2026' },
];
