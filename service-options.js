const writingAdmin = '62895321283030';
const handwritingAdmin = '6282241763106';
const portfolioUrl = 'https://drive.google.com/drive/folders/19y5JlxQ5ULhWOLvlslb2CEbMK20BeycX?usp=share_link';
const transparency = 'Harga mengikuti paket dan kebutuhan yang dipilih. Admin akan memeriksa kesesuaian layanan dengan brief sebelum pesanan dikonfirmasi. Penyesuaian harga hanya dilakukan atas persetujuan pelanggan.';
const integrity = 'Layanan akademik mengutamakan kontribusi asli pelanggan, referensi yang dapat diverifikasi, dan pemeriksaan manusia.';
const textField = (key, label, type = 'text', extra = {}) => ({key, label, type, ...extra});
const options = (key, label, values, type = 'select') => ({key, label, type, choices: values.map(value => typeof value === 'string' ? [value] : value)});
const topic = textField('topic', 'Judul atau topik', 'text', {required: true});
const pages = textField('pages', 'Jumlah halaman', 'number', {required: true});
const estimatedPages = textField('pages', 'Perkiraan jumlah halaman', 'number');
const deadline = textField('deadline', 'Deadline', 'datetime-local', {required: true});
const guide = textField('guide', 'Pedoman atau format penulisan');
const brief = textField('brief', 'Brief dan catatan tambahan', 'textarea');
const packagesFor = values => options('package', 'Paket', values, 'radio');
const newServices = [
  {
    id: 'makalah-work', name: 'Penyusunan Makalah',
    desc: 'Dukungan pengembangan struktur, pengolahan materi, referensi, penyuntingan, dan formatting makalah sesuai kebutuhan pelanggan.',
    minimum: 5,
    pricing: packagesFor([
      ['Basic', 5000, 'Struktur sederhana, pengolahan materi pelanggan, referensi dasar, formatting Word standar, daftar pustaka, dan maksimal dua revisi minor.'],
      ['Standard', 7500, 'Cakupan Basic ditambah penelusuran jurnal dan buku, pembahasan lebih mendalam, penyuntingan akademik, serta penyesuaian sitasi, daftar pustaka, dan pedoman.'],
      ['Advanced', 10000, 'Cakupan Standard ditambah penelusuran literatur mendalam, pengembangan analisis pelanggan, referensi spesifik, template khusus, serta pemeriksaan sitasi dan dokumen akhir.']
    ]),
    fields: [topic, pages, deadline, guide, brief],
    note: 'Semua paket memiliki standar kualitas minimum dan pemeriksaan manusia. Pilih paket berdasarkan cakupan, kedalaman, dan kompleksitas pekerjaan.'
  },
  {
    id: 'proposal-work', name: 'Penyusunan Proposal',
    desc: 'Dukungan pengembangan struktur dan penyusunan dokumen proposal berdasarkan ide, materi, data, serta kebutuhan pelanggan.',
    pricing: options('proposal', 'Jenis proposal', [['Proposal Kegiatan', 200000], ['Proposal Bisnis/Usaha', 350000]]),
    fields: [textField('title', 'Judul proposal', 'text', {required: true}), textField('purpose', 'Tujuan proposal'), estimatedPages, deadline, textField('format', 'Format dokumen'), brief]
  },
  {
    id: 'internship-report-work', name: 'Penyusunan Laporan PKL/Magang',
    desc: 'Dukungan pengembangan struktur, pengorganisasian dokumentasi kegiatan, penyuntingan, dan perapian laporan berdasarkan pengalaman serta data kegiatan pelanggan.',
    fixed: 300000,
    fields: [textField('title', 'Judul laporan', 'text', {required: true}), textField('institution', 'Nama instansi atau perusahaan'), textField('program', 'Jurusan atau program studi'), estimatedPages, textField('materials', 'Ketersediaan bahan dan dokumentasi'), deadline, guide, brief]
  },
  {
    id: 'research-proposal-work', name: 'Pengembangan Proposal Penelitian', category: 'thesis',
    desc: 'Dukungan pengembangan kerangka penelitian, review metodologi, pengembangan literatur, penyuntingan, sitasi, daftar pustaka, dan penyesuaian pedoman akademik berdasarkan kontribusi asli pelanggan.',
    pricing: options('level', 'Jenjang pendidikan', [['S1', 500000], ['S2', 1250000], ['S3', 2500000]]),
    fields: [textField('program', 'Program studi'), topic, textField('method', 'Metode penelitian'), textField('progress', 'Kondisi atau progres proposal'), textField('materials', 'Ketersediaan referensi dan data'), deadline, textField('guide', 'Pedoman kampus'), brief]
  },
  {
    id: 'journal-development-work', name: 'Pengembangan Artikel Ilmiah & Jurnal',
    desc: 'Dukungan pengembangan naskah ilmiah berdasarkan penelitian penulis, penelusuran literatur, penyuntingan akademik, penyesuaian sitasi, dan template jurnal tujuan.',
    pricing: options('target', 'Target jurnal', [['Artikel ilmiah reguler', 500000], ['SINTA 6', 750000], ['SINTA 5', 1000000], ['SINTA 4', 1500000], ['SINTA 3', 2000000], ['SINTA 2', 3000000], ['SINTA 1', 4500000], ['Scopus', null]]),
    fields: [topic, textField('journal', 'Nama jurnal tujuan'), textField('journalUrl', 'Link jurnal tujuan (opsional)', 'url'), textField('field', 'Bidang penelitian'), textField('method', 'Metode penelitian'),
      options('materials', 'Kondisi bahan penelitian', ['Data dan hasil penelitian sudah tersedia', 'Sudah memiliki draft artikel', 'Masih dalam tahap awal penelitian']),
      estimatedPages, options('language', 'Bahasa naskah', ['Indonesia', 'Inggris']), deadline, textField('template', 'Template jurnal'), brief],
    note: 'Biaya publikasi resmi, penerjemahan, dan kebutuhan tambahan dikonfirmasi terpisah. Keputusan penerimaan dan penerbitan berada pada jurnal tujuan. Data, hasil, substansi ilmiah, dan kepengarangan berasal dari kontribusi asli pelanggan.'
  },
  {
    id: 'handwriting-work', name: 'Penulisan Tangan (Handwriting Service)', whatsappNumber: handwritingAdmin,
    desc: 'Penyalinan materi dan dokumen secara manual dengan tulisan rapi, konsisten, dan sesuai format yang dibutuhkan pelanggan.',
    minimum: 3,
    pricing: packagesFor([
      ['Basic', 7000, 'Tulisan rapi dan terbaca, penyalinan teks biasa, serta format sederhana.'],
      ['Standard', 10000, 'Tulisan rapi dan konsisten, pengaturan margin dan paragraf, serta format khusus sederhana.'],
      ['Advanced', 15000, 'Format kompleks, penyalinan tabel, rumus, dan diagram, serta detail penulisan khusus.']
    ]),
    fields: [options('paper', 'Jenis kertas', ['Folio bergaris', 'Buku tulis', 'HVS A4', 'HVS F4', 'Kertas khusus']),
      textField('specialPaper', 'Jelaskan jenis kertas khusus', 'text', {when: ['paper', 'Kertas khusus'], required: true}), pages,
      options('speed', 'Waktu pengerjaan', ['Reguler', 'Ekspres 24 jam', 'Ekspres kurang dari 12 jam']), deadline,
      options('delivery', 'Metode penerimaan', ['Ambil langsung / COD sesuai kesepakatan', 'Kurir atau pengiriman', 'Scan PDF']),
      textField('city', 'Kota tujuan', 'text', {when: ['delivery', 'Kurir atau pengiriman'], required: true}),
      textField('shipping', 'Catatan pengiriman', 'textarea', {when: ['delivery', 'Kurir atau pengiriman']}),
      textField('ink', 'Warna tinta'), textField('margin', 'Ketentuan margin'), textField('format', 'Format tulisan'), textField('requirements', 'Ketentuan khusus'), brief],
    note: 'Satu halaman berarti satu sisi kertas yang ditulis. Ketersediaan ekspres dikonfirmasi admin sesuai jumlah halaman dan kapasitas tim. Biaya kertas khusus, pemindaian, dan pengiriman dikonfirmasi terpisah. Untuk kebutuhan akademik, penyalinan hanya berlaku untuk materi yang diperbolehkan dan pekerjaan yang boleh dibantu.'
  }
].map(service => ({
  category: 'writing', kind: 'work', starting: 'Mulai dari', whatsappNumber: writingAdmin, ...service,
  price: service.fixed ?? Math.min(...service.pricing.choices.map(([, rate]) => rate ?? Infinity)) * (service.minimum ?? 1),
  configured: true
}));
