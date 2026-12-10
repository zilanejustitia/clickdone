/* ClickDone catalog: edit service and package prices here. */
const categories = [
  {id:'writing',name:'Writing, Journal & Document',short:'Writing & Dokumen',icon:'file',desc:'Perapian, penyuntingan, dan dukungan teknis dokumen akademik.'},
  {id:'thesis',name:'Thesis & Research',short:'Skripsi & Riset',icon:'cap',desc:'Pendampingan proses penelitian dan perapian dokumen skripsi.'},
  {id:'ppt',name:'PPT & Presentation',short:'PPT & Presentasi',icon:'slides',desc:'Harga per slide mengikuti tingkat kompleksitas visual; total dapat menyesuaikan konten dan kebutuhan ilustrasi, animasi, serta revisi.'},
  {id:'design',name:'Canva & Graphic Design',short:'Canva & Desain Grafis',icon:'palette',desc:'Desain sosial media, cetak, editorial, dan visual lainnya.'},
  {id:'video',name:'Video Editing / CapCut',short:'Editing Video',icon:'video',desc:'Harga dasar mengasumsikan footage disediakan pelanggan. Pengambilan video, voice-over, efek kompleks, dan kebutuhan khusus dapat dikenakan biaya tambahan.'},
  {id:'data',name:'Data & Excel',short:'Data & Belajar',icon:'chart',desc:'Bantuan praktis spreadsheet, grafik, dan sesi belajar.'},
  {id:'website',name:'Website Development',short:'Pengembangan Website',icon:'monitor',desc:'Paket website responsif. Domain, hosting, maintenance, backend/database, login, dashboard, payment gateway, dan layanan berbayar dihitung terpisah.'}
];
const admins = [
  {id:'main',name:'Admin Utama',number:'62895321283030',code:'A1',categories:['writing','thesis','ppt','design','data','website']},
  {id:'video',name:'Admin Khusus Video Editing',number:'6282241763106',code:'A2',categories:['video']}
];
const whatsappByCategory = Object.fromEntries(admins.flatMap(admin=>admin.categories.map(category=>[category,admin.number])));
const adminByNumber = Object.fromEntries(admins.map(admin=>[admin.number,admin]));
const services = [
  ['proofreading','writing','Proofreading','Pemeriksaan typo, ejaan, tanda baca, dan konsistensi bahasa.',4000,'halaman'],
  ['language-edit','writing','Editing bahasa & kalimat','Perbaikan kejelasan kalimat, alur, dan keterbacaan tanpa mengubah substansi.',5000,'halaman'],
  ['word-format','writing','Formatting Word','Pengaturan font, spasi, margin, heading, penomoran, dan tata letak.',2000,'halaman'],
  ['references','writing','Rapikan daftar pustaka','Perapian format dan konsistensi daftar referensi.',15000,'file'],
  ['reference-manager','writing','Setting Mendeley/Zotero','Bantuan pengaturan sitasi dan reference manager.',20000,'file'],
  ['resume','writing','Resume materi','Merangkum materi yang diberikan pelanggan.',5000,'halaman'],
  ['internship-edit','writing','Editing laporan PKL/magang','Penyuntingan dan perapian laporan.',30000,'','Mulai dari'],
  ['proposal-edit','writing','Editing proposal','Penyuntingan bahasa dan kerapian proposal yang sudah disusun pelanggan.',35000,'','Mulai dari'],
  ['proposal-format','writing','Formatting proposal','Penyesuaian format sesuai pedoman atau template.',30000,'','Mulai dari'],
  ['proposal-consult','writing','Konsultasi penyusunan proposal','Diskusi struktur, alur, dan pengembangan ide proposal.',35000,'sesi'],
  ['journal-edit','writing','Editing artikel ilmiah/jurnal','Penyuntingan bahasa, kejelasan, dan konsistensi naskah.',50000,'','Mulai dari'],
  ['journal-format','writing','Formatting artikel jurnal','Penyesuaian naskah mengikuti template jurnal.',35000,'','Mulai dari'],
  ['journal-consult','writing','Konsultasi struktur artikel ilmiah','Diskusi struktur dan bagian-bagian artikel ilmiah.',50000,'sesi'],
  ['journal-submit','writing','Pendampingan submit jurnal','Bantuan teknis proses pengiriman naskah ke platform jurnal.',50000,'','Mulai dari'],
  ['thesis-consult','thesis','Konsultasi struktur skripsi','Diskusi susunan bab, alur penelitian, dan struktur dokumen.',35000,'sesi'],
  ['thesis-proof','thesis','Proofreading skripsi','Pemeriksaan typo, ejaan, tanda baca, dan konsistensi bahasa.',5000,'halaman'],
  ['thesis-format','thesis','Formatting skripsi','Pengaturan format sesuai pedoman kampus.',3000,'halaman'],
  ['citation-check','thesis','Pemeriksaan konsistensi sitasi','Pengecekan kesesuaian sitasi dalam teks dan daftar pustaka.',30000,'','Mulai dari'],
  ['mendeley-help','thesis','Pendampingan Mendeley','Bantuan penggunaan reference manager dan sitasi.',35000,'sesi'],
  ['lecturer-revision','thesis','Konsultasi revisi dosen','Membahas catatan revisi dan langkah perbaikannya.',35000,'sesi'],
  ['research-proposal','thesis','Pendampingan proposal penelitian','Pendampingan memahami struktur dan mengembangkan proposal penelitian.',50000,'sesi','Mulai dari'],
  ['ppt-basic','ppt','PPT Basic','Template sederhana; pengaturan warna/font; tata letak teks dan gambar; dekorasi minimal.',5000,'slide','',true,'Basic'],
  ['ppt-creative','ppt','PPT Creative','Layout lebih bervariasi; palet warna khusus; ikon/grafik; visual lebih menarik dan terstruktur.',8000,'slide','',true,'Creative'],
  ['ppt-premium','ppt','PPT Premium','Konsep visual lebih custom; layout unik; infografik/visualisasi data; cover dan closing lebih detail.',12000,'slide','',true,'Premium'],
  ['ig-feed','design','Instagram feed','Satu desain feed statis.',20000,'desain'],
  ['carousel','design','Instagram carousel','Paket carousel hingga 5 slide.',40000,'5 slide'],
  ['ig-story','design','Instagram story','Satu desain story.',15000,'desain'],
  ['simple-poster','design','Poster sederhana','Poster dengan layout dan elemen sederhana.',20000,'desain'],
  ['custom-poster','design','Poster custom','Konsep visual dan komposisi lebih khusus.',35000,'desain'],
  ['brochure','design','Brochure','Desain brosur satu lembar/format sesuai brief.',35000,'desain'],
  ['certificate','design','Sertifikat','Desain sertifikat dengan data yang disediakan.',15000,'desain'],
  ['catalog','design','Katalog','Desain katalog berdasarkan jumlah halaman.',10000,'halaman'],
  ['infographic','design','Infografis','Informasi/data disajikan secara visual dengan teks, ikon, ilustrasi, atau grafik.',30000,'desain'],
  ['custom-canva','design','Custom Canva','Desain sesuai kebutuhan dan brief pelanggan.',25000,'','Mulai dari'],
  ['magazine-cover','design','Magazine cover','Desain sampul majalah.',35000,'desain'],
  ['editorial-layout','design','Magazine/editorial layout','Tata letak halaman majalah/editorial.',20000,'halaman'],
  ['booklet','design','Booklet','Layout booklet.',15000,'halaman'],
  ['editorial-spread','design','Editorial spread','Desain dua halaman yang saling terhubung.',35000,'2 halaman'],
  ['ebook-layout','design','E-book layout','Tata letak isi e-book.',15000,'halaman'],
  ['video-30','video','Video hingga 30 detik','Editing video pendek.',40000,''],
  ['video-60','video','Video 30–60 detik','Editing video pendek durasi menengah.',60000,''],
  ['video-3min','video','Video 1–3 menit','Editing video durasi 1 sampai 3 menit.',100000,''],
  ['video-5min','video','Video 3–5 menit','Editing video durasi 3 sampai 5 menit.',150000,''],
  ['subtitles','video','Subtitle','Penambahan subtitle pada video.',20000,'','Mulai dari'],
  ['cut-merge','video','Cut & merge','Memotong dan menggabungkan klip.',30000,'','Mulai dari'],
  ['presentation-video','video','Presentation video editing','Mengubah materi slide menjadi video dengan transisi, animasi sederhana, narasi/musik jika bahan disediakan.',75000,'','Mulai dari'],
  ['promo-video','video','Promo video','Video promosi sederhana untuk produk, layanan, atau kegiatan.',100000,'','Mulai dari'],
  ['excel-input','data','Input data Excel','Memasukkan data ke spreadsheet.',15000,'','Mulai dari'],
  ['table-clean','data','Rapikan tabel','Merapikan struktur, format, dan tampilan tabel.',20000,'','Mulai dari'],
  ['chart','data','Grafik/diagram','Membuat satu grafik dari data yang diberikan.',10000,'grafik'],
  ['excel-formula','data','Rumus Excel','Bantuan penerapan formula sesuai kebutuhan.',20000,'','Mulai dari'],
  ['math-consult','data','Konsultasi matematika','Sesi konsultasi/pembahasan materi.',25000,'sesi'],
  ['software-mentoring','data','Pendampingan software','Sesi bantuan penggunaan software/aplikasi.',35000,'sesi'],
  ['landing-basic','website','Landing Page Basic','Satu halaman, maksimal 5 section, responsive, dan tombol WhatsApp.',250000,''],
  ['business-website','website','Business Website','Maksimal 5 halaman (Home, About, Services, Gallery, Contact), desain custom, responsive, dan tombol WhatsApp.',500000,''],
  ['custom-website','website','Custom Website','Halaman/desain custom dan fitur interaktif atau form sesuai brief.',800000,'','Mulai dari'],
  ['consult-doc','writing','Konsultasi dokumen','Diskusi kebutuhan dokumen dan pilihan layanan; tidak termasuk pengerjaan file.',20000,'sesi'],
  ['consult-thesis-topic','thesis','Konsultasi judul & fokus penelitian','Diskusi fokus, ruang lingkup, dan kelayakan topik penelitian.',20000,'sesi'],
  ['consult-thesis-method','thesis','Konsultasi struktur & metode penelitian','Diskusi struktur penelitian dan pemahaman metode.',25000,'sesi'],
  ['full-thesis-assessment','thesis','Full Thesis Assessment','Konsultasi awal untuk memetakan kebutuhan, tahapan, dan ruang lingkup pendampingan.',35000,'sesi'],
  ['full-thesis-assistant','thesis','Full Thesis Assistant','Estimasi pendampingan dari perencanaan hingga tahap akhir; ruang lingkup ditentukan setelah assessment.',1000000,'proyek'],
  ['consult-ppt','ppt','Konsultasi konsep presentasi','Diskusi tujuan, audiens, alur, dan gaya visual presentasi.',20000,'sesi'],
  ['fix-ppt','ppt','Perbaikan PPT existing','Perapian desain dan layout file presentasi yang sudah ada.',3000,'slide','Mulai dari'],
  ['consult-design','design','Konsultasi konsep desain','Diskusi tema, ukuran, referensi, dan arah visual.',20000,'sesi'],
  ['photobooth-frame','design','Photo Booth Frame Design','Desain frame sesuai tema acara, ukuran, warna, dan referensi.',25000,'desain','Mulai dari'],
  ['consult-video','video','Konsultasi kebutuhan video','Diskusi tujuan, durasi, bahan, dan gaya editing.',20000,'sesi'],
  ['consult-excel','data','Konsultasi Excel','Diskusi kebutuhan spreadsheet, formula, atau pengolahan data.',20000,'sesi'],
  ['consult-website','website','Konsultasi ide & kebutuhan website','Diskusi tujuan, struktur halaman, target pengguna, dan fitur.',25000,'sesi'],
  ['fix-website','website','Perbaikan website existing','Perbaikan tampilan atau fungsi setelah pemeriksaan.',50000,'','Mulai dari'],
  ['website-section','website','Penambahan section/halaman','Penambahan bagian atau halaman; fitur backend kompleks dihitung terpisah.',25000,'section','Mulai dari']
].map(([id,category,name,desc,price,unit,starting='',variable=false,variant=''])=>({id,category,name,desc,price,unit,starting,variable,variant,kind:/^(Konsultasi|Pendampingan|Bimbingan|Full Thesis Assessment)/i.test(name)?'consultation':'work',scope:desc,estimate:name==='Full Thesis Assistant',whatsappNumber:id==='photobooth-frame'?'6282241763106':undefined,quote:['consult-doc','consult-thesis-topic','consult-thesis-method','consult-ppt','fix-ppt','consult-design','photobooth-frame','consult-video','consult-excel','consult-website','fix-website','website-section'].includes(id)}));
const packages = [
  {id:'pack-ppt',category:'ppt',name:'PPT Starter Pack',price:75000,normalPrice:80000,quote:true,unit:'paket',desc:['10 slide PPT paket Creative'],icon:'✳'},
  {id:'pack-social',category:'design',name:'Social Media Starter',price:50000,normalPrice:55000,quote:true,unit:'paket',desc:['2 desain feed','1 desain story'],icon:'✿'},
  {id:'pack-video',category:'video',name:'Video Starter',price:75000,normalPrice:80000,quote:true,unit:'paket',desc:['1 video maksimal 60 detik','Subtitle, musik sederhana, dan transisi'],icon:'▶'},
  {id:'pack-document',category:'writing',name:'Document Care Pack',price:27000,normalPrice:30000,quote:true,unit:'paket',desc:['Proofreading dan formatting untuk 5 halaman'],icon:'▤'}
];
const additionalFees = [
  {id:'rush-24',name:'Pengerjaan selesai dalam 24 jam',rate:0.30,label:'+30%'},
  {id:'rush-12',name:'Pengerjaan kurang dari 12 jam',rate:0.50,label:'+50%'},
  {id:'minor-revision',name:'Revisi minor di luar kuota',price:10000,label:'Mulai Rp10.000'},
  {id:'concept-change',name:'Perubahan konsep setelah disetujui',price:15000,label:'Mulai Rp15.000'}
];
const customerTerms = [
  'Minimum order yang disarankan: Rp20.000.',
  'Harga “mulai dari” adalah estimasi awal. Cakupan dan penyesuaian harga disepakati bersama sebelum pengerjaan.',
  'Pelanggan mengirim brief, materi, referensi, serta pedoman/template yang diperlukan sebelum pengerjaan dimulai.',
  'Deadline mulai dihitung setelah seluruh bahan dan informasi yang dibutuhkan diterima.',
  'Pengerjaan dimulai setelah brief dan penawaran harga disetujui.',
  'DP 50% setelah penawaran disetujui; pelunasan dilakukan sebelum file final tanpa watermark diserahkan.',
  'Termasuk maksimal 2 kali revisi minor. Revisi besar atau perubahan konsep dapat dikenakan biaya tambahan.',
  'Perubahan ruang lingkup, penambahan halaman/slide, atau permintaan di luar brief awal akan dihitung ulang.',
  'Untuk layanan akademik, pelanggan tetap bertanggung jawab atas isi, data, analisis, dan keaslian karya. Layanan berupa konsultasi, pendampingan, editing, proofreading, formatting, dan bantuan teknis.',
  'Biaya tambahan dihitung dari harga dasar atau penawaran yang disepakati.',
  'Pengerjaan ekspres hanya diterima jika kapasitas tim memungkinkan. Biaya tambahan dihitung dari harga dasar/penawaran yang disepakati.'
];
const faqData = [
  ['Bagaimana cara memesan?','Pilih kategori dan layanan, lalu masukkan layanan ke keranjang. Lengkapi detail saat checkout dan tinjau estimasi. Periksa ringkasannya dan buka tautan WhatsApp untuk admin yang menangani layanan tersebut. Tekan tombol Kirim di WhatsApp agar pesan diterima. Admin akan mengonfirmasi brief, penawaran harga, dan langkah berikutnya.'],
  ['Apakah harga sudah final?','Harga yang tertera adalah estimasi. Admin meninjau brief dan mengonfirmasi cakupan serta penawaran. Penyesuaian biaya memerlukan persetujuan Anda. Harga paket hemat mengikuti harga bundle yang tertera.'],
  ['Apakah bisa meminta deadline tertentu?','Sampaikan tenggat saat checkout. Deadline mulai dihitung setelah seluruh bahan dan informasi diterima. Pengerjaan ekspres 24 jam dikenakan tambahan 30%, sedangkan kurang dari 12 jam dikenakan 50%; keduanya hanya diterima jika kapasitas tim memungkinkan.'],
  ['Bagaimana sistem pembayaran?','DP 50% dibayarkan setelah penawaran harga disetujui. Pelunasan dilakukan sebelum file final tanpa watermark diserahkan.'],
  ['Berapa kali revisi?','Pesanan mencakup maksimal dua kali revisi minor. Revisi minor berikutnya mulai Rp10.000. Perubahan konsep setelah disetujui mulai Rp15.000.'],
  ['Bagaimana cara mengirim materi atau referensi?','Lampirkan foto, dokumen, materi, atau referensi langsung di chat WhatsApp admin setelah chat terbuka. Anda juga dapat menjelaskan kebutuhan kepada admin.'],
  ['Bagaimana jika ingin memesan lebih dari satu kategori?','Boleh. Checkout membuat ringkasan dan tautan WhatsApp terpisah untuk tiap nomor admin yang menangani layanan. Keranjang tetap tersimpan agar Anda dapat mengirim pesanan kategori lainnya.']
];
services.unshift(...newServices);
const rupiah = new Intl.NumberFormat('id-ID', {style:'currency', currency:'IDR', maximumFractionDigits:0});
const money = n => rupiah.format(n).replace(/\s/g,'');
const quoteLabel = 'Menunggu penawaran admin';
function icon(name){const paths={file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',cap:'<path d="m2 10 10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6"/>',slides:'<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M12 16v5M8 21h8M7 8h10M7 11h6"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.5-3.3c-.6-.7-.1-1.7.8-1.7H17a4 4 0 0 0 4-4c0-5-4-9-9-9Z"/><path d="M7.5 10h.01M10 7.5h.01M14 7.5h.01M16.5 10h.01"/>',video:'<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',chart:'<path d="M3 3v18h18M8 15l4-4 3 3 6-7"/>',monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'};return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.file}</svg>`}
function renderFaq(){document.getElementById('faqList').innerHTML=faqData.map(([q,a],i)=>`<div class="faq-item"><button class="faq-question" aria-expanded="false" aria-controls="faq-${i}"><span>${q}</span><span>＋</span></button><div class="faq-answer" id="faq-${i}"><p>${a}</p></div></div>`).join('')}
function renderTerms(){document.getElementById('termsGrid').innerHTML=customerTerms.map((term,i)=>`<p><b>${String(i+1).padStart(2,'0')}</b><span>${term}</span></p>`).join('');document.getElementById('extraFees').innerHTML=additionalFees.map(f=>`<p><b>${f.name}</b><span>${f.label}</span></p>`).join('')}

const catById = id => categories.find(category => category.id === id);
const $ = id => document.getElementById(id);
const product = id => services.find(service => service.id === id) || packages.find(service => service.id === id);
const kindOf = service => service.kind || 'work';
const helpKinds = {
  consultation: ['Konsultasi, Bimbingan & Arahan', 'Diskusi, arahan, dan pendampingan sesuai kebutuhan.'],
  work: ['Revisi & Pengerjaan', 'Bantuan teknis, penyuntingan, pengembangan, dan pengerjaan sesuai cakupan layanan.']
};
const catalogItems = [...services, ...packages];
const initialCategory = new URLSearchParams(location.search).get('category');
const browse = {category: catById(initialCategory)?.id || '', kind: '', filter: '', limit: 9};
const searchTerms = {
  writing: 'writing dokumen naskah makalah laporan jurnal artikel akademik',
  thesis: 'skripsi riset tesis disertasi penelitian',
  ppt: 'ppt powerpoint presentasi slide presentation',
  design: 'canva grafis desain design',
  video: 'editing video capcut',
  data: 'data spreadsheet excel',
  website: 'website situs web landing page'
};

function listPrice(service) {
  const price = money(service.price) + (service.unit ? ' / ' + service.unit : '');
  return (service.starting ? service.starting + ' ' : service.estimate ? 'Mulai dari ' : '') + price;
}

function renderCatalog() {
  const query = $('serviceSearch').value.trim().toLocaleLowerCase('id-ID');
  const searching = Boolean(query);
  const category = catById(browse.category);
  const types = Object.entries(helpKinds).map(([id, [label, description]]) => ({
    id, label, description, count: catalogItems.filter(service => service.category === browse.category && kindOf(service) === id).length
  })).filter(type => type.count);
  if (!types.some(type => type.id === browse.kind)) browse.kind = types.find(type => type.id === 'work')?.id || types[0]?.id || '';
  $('categoryTabs').innerHTML = categories.map(entry => `<button type="button" class="category-choice" data-category="${entry.id}" aria-pressed="${entry.id === browse.category}" aria-controls="serviceGroups">${icon(entry.icon)}<span>${entry.short}</span></button>`).join('');
  $('categoryTabs').hidden = searching;
  $('catalogReset').hidden = !category && !searching;
  $('helpTypes').hidden = !category || searching;
  $('helpTypes').innerHTML = !category ? '' : `<h3>${category.name}</h3><div class="help-choices">${types.map(type => `<button type="button" class="help-choice" data-kind="${type.id}" aria-pressed="${type.id === browse.kind}" aria-controls="serviceGroups"><strong>${type.label} <span>(${type.count})</span></strong><small>${type.description}</small></button>`).join('')}</div>`;
  $('searchKind').parentElement.hidden = !searching;
  $('searchKind').value = browse.filter;
  const matches = searching ? catalogItems.filter(service => {
    const text = [service.name, service.desc, catById(service.category).name, searchTerms[service.category], helpKinds[kindOf(service)][0]].flat().join(' ').toLocaleLowerCase('id-ID');
    return (!browse.filter || kindOf(service) === browse.filter) && query.split(/\s+/).every(word => text.includes(word));
  }) : catalogItems.filter(service => service.category === browse.category && kindOf(service) === browse.kind);
  $('catalogCount').textContent = searching || category ? `${matches.length} layanan ditemukan` : 'Pilih kategori untuk melihat jenis bantuan yang tersedia.';
  const cards = matches.slice(0, browse.limit).map(service => `<article class="market-card">
    ${searching ? `<small class="market-context">${catById(service.category).short} · ${helpKinds[kindOf(service)][0]}</small>` : ''}
    <h4>${service.name}</h4><strong class="market-price">${listPrice(service)}</strong>
    <div class="service-actions"><button type="button" class="detail-button" data-detail="${service.id}">Lihat Detail</button><button type="button" class="add-button" data-add="${service.id}">Pilih Layanan</button></div>
  </article>`).join('');
  $('serviceGroups').innerHTML = cards || (searching ? '<p class="no-results">Layanan belum ditemukan. Coba kata kunci lain atau reset filter.</p>' : '');
  $('catalogMore').hidden = matches.length <= browse.limit;
}

function renderPackages() {
  $('packageGrid').innerHTML = packages.map(service => `<article class="market-card">
    <h4>${service.name}</h4><strong class="market-price">${listPrice(service)}</strong>
    <div class="service-actions"><button type="button" class="detail-button" data-detail="${service.id}">Lihat Detail</button><button type="button" class="add-button" data-add="${service.id}">Pilih Layanan</button></div>
  </article>`).join('');
}

function showServiceDetail(id, trigger) {
  const service = product(id);
  if (!service) return;
  const pricing = service.pricing?.choices;
  const scope = Array.isArray(service.desc) ? service.desc : [service.scope || service.desc];
  const handwriting = id === 'handwriting-work';
  $('serviceDetailContent').innerHTML = `
    <span class="eyebrow">${catById(service.category).name}</span>
    <h2>${service.name}</h2><p>${helpKinds[kindOf(service)][0]}</p>
    <div class="detail-price"><strong>${listPrice(service)}</strong></div>
    <h3>Cakupan layanan</h3><ul class="detail-list">${scope.map(line => `<li>${line}</li>`).join('')}</ul>
    ${pricing ? `<h3>${service.pricing.label}</h3><ul class="detail-list">${pricing.map(choice => `<li><strong>${choiceCaption(choice, service)}</strong>${choice[2] ? `<p>${choice[2]}</p>` : ''}</li>`).join('')}</ul>` : ''}
    ${service.minimum ? `<p>Minimum biaya setara ${service.minimum} halaman.</p>` : ''}
    ${service.normalPrice ? `<p>Harga satuan sebelum bundel ${money(service.normalPrice)}.</p>` : ''}
    ${handwriting ? `<h3>Kertas, penerimaan, dan ekspres</h3><ul class="detail-list">${['paper', 'delivery'].map(key => `<li>${service.fields.find(field => field.key === key).choices.map(([label]) => label).join(' · ')}</li>`).join('')}<li>Reguler tanpa biaya tambahan. ${additionalFees.slice(0, 2).map(fee => fee.name + ' ' + fee.label).join(' · ')}.</li></ul>` : ''}
    ${service.note ? `<p>${service.note}</p>` : ''}
    ${service.quote ? '<p>Admin mengonfirmasi penawaran berdasarkan rincian pesanan.</p>' : ''}
    ${kindOf(service) === 'work' ? '<p>Ketentuan layanan mencakup maksimal dua revisi minor.</p>' : ''}
    ${['writing', 'thesis'].includes(service.category) ? `<p>${integrity}</p>` : ''}
    <div class="detail-modal-actions"><button type="button" class="button" data-add="${id}" data-close-detail>Pilih Layanan</button></div>`;
  showPanel('serviceDetailModal', trigger);
}

const legacyFields = {
  writing: [textField('documentType','Jenis dokumen'), textField('topic','Judul atau topik'), textField('guide','Pedoman atau template')],
  thesis: [textField('program','Program studi'), textField('topic','Topik penelitian'), textField('supportType','Jenis pendampingan'), textField('guide','Pedoman kampus')],
  ppt: [textField('topic','Topik presentasi'), textField('material','Materi yang tersedia'), textField('designDirection','Konsep atau gaya desain')],
  design: [textField('designType','Kebutuhan desain'), textField('size','Ukuran atau format'), textField('designDirection','Tema, warna, atau referensi')],
  video: [textField('duration','Durasi video'), textField('editingType','Jenis editing'), textField('format','Format output'), textField('footageNote','Footage yang tersedia'), textField('reference','Referensi editing')],
  data: [textField('needType','Kebutuhan data'), textField('software','Software'), textField('dataNote','Materi yang tersedia')],
  website: [textField('websiteType','Jenis website'), textField('pages','Jumlah halaman','number'), textField('purpose','Tujuan website'), textField('features','Fitur yang dibutuhkan'), textField('siteReference','Referensi desain'), textField('material','Materi yang tersedia')]
};
const thesisSupport = [
  options('level','Jenjang pendidikan',[['','Pilih jika relevan'],'S1','S2','S3']),
  textField('program','Program studi'), textField('topic','Topik penelitian'),
  textField('progress','Progres penelitian'), textField('supportType','Pendampingan yang dibutuhkan')
];
const unitLabels = {'5 slide':'Jumlah paket 5 slide', '2 halaman':'Jumlah spread', section:'Jumlah section atau halaman'};
const rushField = options('rushType','Permintaan pengerjaan ekspres', [
  ['','Reguler'], ...additionalFees.slice(0,2).map(fee => [fee.id, fee.name + ' (' + fee.label + ')'])
]);

function fieldsFor(service) {
  if (service.configured) return [...(service.pricing ? [service.pricing] : []), ...service.fields];
  const consultation = kindOf(service) === 'consultation';
  const thesisPlan = service.id === 'full-thesis-assistant' || service.id === 'full-thesis-assessment';
  const quantity = unitLabels[service.unit] || (service.unit ? 'Jumlah ' + service.unit : service.category === 'video' ? 'Jumlah video' : 'Jumlah pesanan');
  const specifics = thesisPlan ? thesisSupport : consultation ? [textField('topic','Topik konsultasi'), textField('needType','Kendala atau kebutuhan')] : legacyFields[service.category];
  return [
    ...specifics,
    textField('quantity',quantity,'number',{required:true}),
    textField('deadline',consultation ? 'Jadwal yang diinginkan' : 'Deadline','date',{required:true}),
    textField('brief',consultation ? 'Catatan tambahan' : 'Brief dan catatan tambahan','textarea'),
    ...(!consultation ? [rushField] : [])
  ];
}

function choiceCaption([value, rate], service) {
  if (typeof rate === 'string') return rate;
  if (rate === undefined) return value;
  return value + ' · ' + (rate === null ? 'Harga Sesuai Brief' : money(rate) + (service.minimum ? ' / halaman' : ''));
}

function calculate(service, details) {
  if (service.configured) {
    const rate = service.fixed ?? (service.pricing.choices.find(([name]) => name === details[service.pricing.key]) || service.pricing.choices[0])[1];
    if (rate === null) return {subtotal:null, express:0, total:null};
    const subtotal = rate * (service.minimum ? Math.max(service.minimum, Number(details.pages) || 1) : 1);
    const speed = {'Ekspres 24 jam':'rush-24', 'Ekspres kurang dari 12 jam':'rush-12'};
    const express = Math.round(subtotal * (additionalFees.find(fee => fee.id === speed[details.speed])?.rate || 0));
    return {rate, subtotal, express, total:subtotal + express};
  }
  const subtotal = service.price * (Number(details.quantity) || 1);
  const express = Math.round(subtotal * (additionalFees.find(fee => fee.id === details.rushType)?.rate || 0));
  return {subtotal, express, total:subtotal + express};
}

const checkoutFieldName = (row,key) => row.key + ':' + key;

function renderField(field, service, row) {
  const {key, label, type, choices, when, required} = field;
  const attributes = `name="${escapeText(checkoutFieldName(row,key))}" ${required ? 'required' : ''}`;
  if (type === 'radio') {
    return `<fieldset class="full option-packages"><legend>${label}</legend><div>${choices.map((choice, index) => `<label><input type="radio" ${attributes} value="${choice[0]}" ${index === 0 ? 'checked' : ''}><strong>${choiceCaption(choice, service)}</strong></label>`).join('')}</div></fieldset>`;
  }
  let input = `<input type="${type}" ${attributes}>`;
  if (type === 'select') input = `<select ${attributes}>${choices.map(choice => `<option value="${choice[0]}">${choiceCaption(choice, service)}</option>`).join('')}</select>`;
  if (type === 'textarea') input = `<textarea ${attributes} rows="3"></textarea>`;
  if (type === 'number') {
    input = `<input type="number" min="1" max="999999" step="1" inputmode="numeric" ${attributes}>`;
    if (service.minimum) return `<div><label>${label}${input}</label><div class="qty-control page-stepper"><button type="button" data-step="-1" aria-label="Kurangi jumlah halaman">−</button><button type="button" data-step="1" aria-label="Tambah jumlah halaman">+</button></div></div>`;
  }
  return `<label ${type === 'textarea' ? 'class="full"' : ''} ${when ? 'data-conditional hidden' : ''}>${label}${input}</label>`;
}

const cartKey = 'clickdone-cart';
const draftKey = 'clickdone-checkout-draft';
const newRowKey = () => crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
function readStorage(storage, key, fallback) {
  try {return JSON.parse(storage.getItem(key)) ?? fallback} catch {return fallback}
}
const priorOrder = readStorage(localStorage,'clickdone-active-order',{});
const savedRows = readStorage(localStorage,cartKey,[]);
const draft = readStorage(sessionStorage,draftKey,{});
let cart = Array.isArray(savedRows) ? savedRows.filter(row => product(row?.id)).map(row => {
  const key = typeof row.key === 'string' ? row.key : newRowKey();
  const details = draft[key] || row.details || priorOrder.tasks?.[row.id] || {};
  const service = product(row.id);
  if (!service.configured && !details.quantity) details.quantity = String(Math.max(1,Math.floor(Number(row.qty) || 1)));

  return {key, id:row.id, details, selected:row.selected !== false};
}) : [];
let orderCode = '';
let toastTimer;
let activePanel = '';
let panelTrigger;

function persistCart() {
  sessionStorage.setItem(draftKey,JSON.stringify(Object.fromEntries(cart.map(row => [row.key,row.details]))));
  localStorage.setItem(cartKey,JSON.stringify(cart.map(({key,id,selected}) => ({key,id,selected}))));
}
function saveCart() {
  persistCart();
  renderCart();
}
if ((Array.isArray(savedRows) && savedRows.some(row => !row?.key || row.details)) || priorOrder.code) saveCartStorageOnMigration();
function saveCartStorageOnMigration() {
  persistCart();
  localStorage.removeItem('clickdone-active-order');
}

function toast(message) {
  const notice = document.querySelector('.toast');
  notice.textContent = message;
  notice.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => notice.classList.remove('show'),2400);
}


function addToCart(id) {
  const service = product(id);
  if (!service) return;
  if (cart.some(row => row.id === id)) {
    toast('Layanan ini sudah ditambahkan ke keranjang.');
    return;
  }
  orderCode = '';
  cart.push({key:newRowKey(),id,details:{},selected:true});
  saveCart();
  toast(service.name + ' ditambahkan ke keranjang.');
}

function selectedRows() {
  return cart.filter(row => row.selected);
}

function updateCartSelection() {
  const all = $('cartSelectAll');
  if (!all) return;
  const count = selectedRows().length;
  all.checked = count === cart.length;
  all.indeterminate = count > 0 && count < cart.length;
  $('cartSelectionCount').textContent = count + ' layanan dipilih';
  $('checkoutStart').textContent = 'Checkout (' + count + ')';
  $('checkoutStart').disabled = count === 0;
}

function renderCart() {
  document.querySelectorAll('.cart-badge').forEach(badge => badge.textContent = cart.length);
  const items = cart.map(row => {
    const service = product(row.id);
    return `<article class="cart-item cart-choice">
      <label class="cart-choice-label">
        <input type="checkbox" data-select-row="${escapeText(row.key)}" ${row.selected ? 'checked' : ''}>
        <span><small>${catById(service.category).short}</small><strong>${service.name}</strong><small class="market-price">${listPrice(service)}</small></span>
      </label>
      <button type="button" class="remove-item" data-remove="${escapeText(row.key)}" aria-label="Hapus ${service.name}">Hapus</button>
    </article>`;
  }).join('');
  $('cartContent').innerHTML = items ? `
    <div class="cart-selection"><label><input type="checkbox" id="cartSelectAll"> Pilih Semua</label><small id="cartSelectionCount" role="status"></small></div>
    ${items}` : '<div class="empty-cart"><h3>Keranjang masih kosong.</h3><p>Pilih layanan untuk memulai pesanan.</p></div>';
  $('cartFoot').innerHTML = `
    ${items ? '<p class="selection-note">Estimasi harga akan dihitung setelah detail pemesanan dilengkapi.</p><button type="button" class="button" id="checkoutStart"></button>' : ''}
    <a class="button button-outline" href="#services" data-continue-shopping>Lanjut Pilih Layanan</a>`;
  updateCartSelection();
}
function showPanel(id, trigger) {
  if (!activePanel) panelTrigger = trigger || document.activeElement;
  if (activePanel) {
    $(activePanel).classList.remove('open');
    $(activePanel).setAttribute('aria-hidden','true');
  }
  activePanel = id;
  if (id) {
    $(id).classList.add('open');
    $(id).setAttribute('aria-hidden','false');
  }
  $('overlay').classList.toggle('open',Boolean(id) && id !== 'successView');
  document.body.classList.toggle('locked',Boolean(id));
  document.querySelectorAll('body > header, body > main, body > footer, body > .back-top').forEach(node => node.inert = Boolean(id));
  if (id) $(id).querySelector('.icon-close, [tabindex="-1"]')?.focus();
  else if (panelTrigger?.isConnected) panelTrigger.focus();
}


const deliveryNotes = {
  'Ambil langsung / COD sesuai kesepakatan':'Lokasi dan waktu pengambilan dikonfirmasi melalui WhatsApp.',
  'Kurir atau pengiriman':'Biaya pengiriman dikonfirmasi secara terpisah.',
  'Scan PDF':'Hasil tulisan tangan dipindai menjadi dokumen digital.'
};

function captureCheckoutItem(section, row) {
  const service = product(row.id);
  const fields = fieldsFor(service);
  const form = $('checkoutForm');
  for (const field of fields.filter(field => field.when)) {
    const control = form.elements.namedItem(checkoutFieldName(row,field.key));
    const parent = form.elements.namedItem(checkoutFieldName(row,field.when[0]));
    control.disabled = parent.value !== field.when[1];
    control.parentElement.hidden = control.disabled;
  }
  for (const {key} of fields) {
    const control = form.elements.namedItem(checkoutFieldName(row,key));
    if (!control.disabled) row.details[key] = control.value;
  }
  const delivery = section.querySelector('[data-delivery-note]');
  delivery.textContent = deliveryNotes[row.details.delivery] || '';
  delivery.hidden = !delivery.textContent;
  const estimate = section.querySelector('[data-task-estimate]');
  const invalid = [...section.querySelectorAll('input[type="number"]')].some(input => !input.validity.valid);
  section.dataset.invalidQuantity = String(invalid);
  estimate.innerHTML = invalid ? 'Masukkan jumlah berupa bilangan bulat positif.' : priceBreakdown(service,row.details);
}

function refreshCheckout() {
  const rows = selectedRows();
  for (const section of $('checkoutItems').querySelectorAll('[data-task-id]')) {
    const row = rows.find(row => row.key === section.dataset.taskId);
    if (row) captureCheckoutItem(section,row);
  }
  $('checkoutGrandTotal').textContent = $('checkoutItems').querySelector('[data-invalid-quantity="true"]')
    ? 'Periksa jumlah yang dimasukkan'
    : totals(rows);
  persistCart();
}
function priceBreakdown(service, details) {
  const {rate,subtotal,express,total} = calculate(service,details);
  if (total === null) return '<strong>' + quoteLabel + '</strong>';
  const unit = service.minimum ? `Tarif ${money(rate)} / halaman · Minimum biaya ${service.minimum} halaman<br>` : '';
  const rush = express || service.id === 'handwriting-work' ? ` · Biaya ekspres ${money(express)}` : '';
  return `${unit}Subtotal ${money(subtotal)}${rush}<br><strong>Estimasi Total Harga · ${money(total)}</strong>`;
}


function openCheckout() {
  const rows = selectedRows();
  if (!rows.length) return;
  document.querySelector('.toast').classList.remove('show');
  $('checkoutItems').innerHTML = rows.map(row => {
    const service = product(row.id);
    const fields = fieldsFor(service);
    const quantities = fields.filter(field => field.key === 'pages' || field.key === 'quantity');
    const details = fields.filter(field => !quantities.includes(field));
    return `<section class="task-checkout configured-order" data-task-id="${escapeText(row.key)}">
      <div class="task-checkout-heading"><span class="eyebrow">${catById(service.category).name}</span><h3>${service.name}</h3><p>${listPrice(service)}</p></div>
      ${quantities.length ? `<div class="checkout-line detail-fields">${quantities.map(field => renderField(field,service,row)).join('')}</div>` : ''}
      <div class="detail-fields">${details.map(field => renderField(field,service,row)).join('')}</div>
      <p data-delivery-note class="detail-help" hidden></p>
      <p class="task-estimate" data-task-estimate role="status"></p>
      ${service.note ? `<p class="detail-help">${service.note}</p>` : ''}
    </section>`;
  }).join('') + `<div class="checkout-grand-total"><span>Estimasi Total Harga</span><strong id="checkoutGrandTotal" role="status"></strong><small>${transparency}</small></div>`;
  const form = $('checkoutForm');
  for (const row of rows) {
    for (const field of fieldsFor(product(row.id))) {
      const control = form.elements.namedItem(checkoutFieldName(row,field.key));
      const stored = row.details[field.key] ?? (field.required && field.type === 'number' ? '1' : undefined);
      if (stored !== undefined) control.value = stored;
    }
  }
  refreshCheckout();
  showPanel('checkoutModal');
  form.elements.name.focus();
}
const escapeText = value => String(value).replace(/[&<>"]/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[character]));

function detailPairs(service, details) {
  return fieldsFor(service).filter(field => !field.when || details[field.when[0]] === field.when[1]).flatMap(field => {
    const value = details[field.key]?.trim();
    if (!value) return [];
    const choice = field.choices?.find(([label]) => label === value);
    const display = typeof choice?.[1] === 'string' ? choice[1] : value;
    return [[field.label, field.type === 'datetime-local' ? display.replace('T',' ') : display]];
  });
}

function totals(rows) {
  const amounts = rows.map(row => calculate(product(row.id),row.details));
  const priced = amounts.filter(amount => amount.total !== null);
  const pending = amounts.length - priced.length;
  return (priced.length ? money(priced.reduce((sum,amount) => sum + amount.total,0)) : quoteLabel) +
    (priced.length && pending ? ' · ' + pending + ' layanan menunggu penawaran admin' : '');
}

function makeOrderCode() {
  const now = new Date();
  const date = now.getFullYear() + String(now.getMonth()+1).padStart(2,'0') + String(now.getDate()).padStart(2,'0');
  const key = 'clickdone-order-sequence-' + date;
  const sequence = (Number(localStorage.getItem(key)) || 0) + 1;
  localStorage.setItem(key,String(sequence));
  return 'CD-' + date + '-' + String(sequence).padStart(3,'0');
}

function showConfirmation(rows,customer) {
  if (!orderCode) orderCode = makeOrderCode();
  const groups = new Map();
  for (const row of rows) {
    const service = product(row.id);
    const number = service.whatsappNumber || whatsappByCategory[service.category];
    if (!groups.has(number)) groups.set(number,[]);
    groups.get(number).push(row);
  }
  $('mainOrderCode').textContent = orderCode;
  $('waLinks').innerHTML = [...groups].map(([number,rows]) => {
    const admin = adminByNumber[number];
    const handwriting = rows.some(row => row.id === 'handwriting-work');
    const name = handwriting ? (rows.length === rows.filter(row => row.id === 'handwriting-work').length ? 'Admin 2 · Penulisan Tangan' : 'Admin 2') : rows.some(row => product(row.id).configured) ? 'Admin 1 · Penulisan & Penelitian' : admin.name;
    const code = orderCode + '-' + admin.code;
    const summary = totals(rows);
    const work = rows.map((row,index) => {
      const service = product(row.id);
      const {subtotal,express,total} = calculate(service,row.details);
      const costs = total === null ? [quoteLabel] : ['Subtotal: ' + money(subtotal), ...(express ? ['Biaya ekspres: ' + money(express)] : []), 'Estimasi total: ' + money(total)];
      return [`${index + 1}. ${service.name}`, ...detailPairs(service,row.details).map(([label,value]) => label + ': ' + value), ...costs].join('\n');
    }).join('\n\n');
    const message = [
      'Hello Donchie! 👋',
      'Saya ingin mengonfirmasi pesanan di ClickDone.',
      `*Informasi Pelanggan*\nNama: ${customer.name}\nWhatsApp: ${customer.phone}`,
      `*Detail Pesanan*\nKode: ${code}\n\n${work}`,
      `*Estimasi Harga*\nEstimasi kelompok: ${summary}`,
      'Mohon konfirmasi ketersediaan dan detail pengerjaannya ya, Donchie. Terima kasih! 💙',
      '*Click it. Done it.*'
    ].join('\n\n');
    return `<article class="wa-order"><p><b>${name}</b><span>${code}</span></p><ul>${rows.map(row => `<li>${product(row.id).name}</li>`).join('')}</ul><strong>${summary}</strong><a class="wa-link" href="https://wa.me/${number}?text=${encodeURIComponent(message)}" target="_blank" rel="noopener noreferrer">Buka WhatsApp ↗</a></article>`;
  }).join('');
  showPanel('successView');
}

function init() {
  $('year').textContent = new Date().getFullYear();
  document.querySelectorAll('[data-portfolio]').forEach(link => link.href = portfolioUrl);
  renderCatalog();
  renderPackages();
  renderFaq();
  renderTerms();
  renderCart();
  $('serviceSearch').addEventListener('input', () => {browse.limit = 9; renderCatalog()});
  $('searchKind').addEventListener('change',event => {browse.filter = event.target.value; browse.limit = 9; renderCatalog()});

  $('cartContent').addEventListener('change',event => {
    const input = event.target;
    if (input.id === 'cartSelectAll') {
      for (const row of cart) row.selected = input.checked;
      $('cartContent').querySelectorAll('[data-select-row]').forEach(checkbox => checkbox.checked = input.checked);
    } else {
      const row = cart.find(row => row.key === input.dataset.selectRow);
      if (!row) return;
      row.selected = input.checked;
    }
    orderCode = '';
    persistCart();
    updateCartSelection();
  });
  $('checkoutItems').addEventListener('input',refreshCheckout);
  $('checkoutForm').addEventListener('submit',event => {
    event.preventDefault();
    const rows = selectedRows();
    if (!rows.length) return;
    const {name,phone} = event.currentTarget.elements;
    const customer = {name:name.value.trim(),phone:phone.value.trim()};
    if (!customer.name) {name.focus(); toast('Masukkan nama Anda.'); return}
    refreshCheckout();
    showConfirmation(rows,customer);
  });
  document.addEventListener('click',event => {
    const button = event.target.closest('button');
    const actions = button?.dataset || {};
    if (actions.category || actions.kind || button?.id === 'catalogReset' || button?.id === 'catalogMore') {
      if (actions.category) Object.assign(browse,{category:actions.category,kind:'',limit:9});
      if (actions.kind) Object.assign(browse,{kind:actions.kind,limit:9});
      if (button.id === 'catalogReset') {
        Object.assign(browse,{category:'',kind:'',filter:'',limit:9});
        $('serviceSearch').value = '';
      }
      if (button.id === 'catalogMore') browse.limit += 9;
      renderCatalog();
      if (actions.category) $('categoryTabs').querySelector('[aria-pressed="true"]').focus();
      if (actions.kind) $('helpTypes').querySelector('[aria-pressed="true"]').focus();
      if (button.id === 'catalogReset') $('serviceSearch').focus();
      if (button.id === 'catalogMore' && button.hidden) $('serviceGroups').lastElementChild?.querySelector('button')?.focus();
      return;
    }
    if (actions.detail) {showServiceDetail(actions.detail,button); return}
    if (actions.add) {
      addToCart(actions.add);
      if ('closeDetail' in actions) showPanel('');
      return;
    }
    if (actions.remove) {
      cart = cart.filter(row => row.key !== actions.remove);
      orderCode = '';
      saveCart();
      ($('cartContent').querySelector('[data-remove]') || $('cartDrawer').querySelector('.icon-close')).focus();
      return;
    }

    if (actions.step) {
      const section = button.closest('[data-task-id]');
      const row = selectedRows().find(row => row.key === section.dataset.taskId);
      const pages = $('checkoutForm').elements.namedItem(checkoutFieldName(row,'pages'));
      pages.value = Math.max(1,Math.min(Number(pages.max),(Number(pages.value) || 1) + Number(actions.step)));
      refreshCheckout();
      return;
    }
    if ('returnCart' in actions) {renderCart(); showPanel('cartDrawer'); return}
    if (button?.id === 'checkoutStart') {openCheckout(); return}
    if (event.target.closest('.cart-trigger, .cart-open')) {showPanel('cartDrawer',button); return}
    if (event.target.closest('[data-continue-shopping]')) {
      event.preventDefault();
      showPanel('');
      $('services').scrollIntoView({block:'start'});
      $('serviceSearch').focus({preventScroll:true});
      return;
    }
    if (event.target.id === 'overlay' || button?.classList.contains('icon-close')) {showPanel(''); return}
    if (button?.classList.contains('faq-question')) {
      const answer = $(button.getAttribute('aria-controls'));
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded',String(!open));
      answer.style.maxHeight = open ? '0' : answer.scrollHeight + 'px';
    }
  });
  document.addEventListener('keydown',event => {
    if (!activePanel) return;
    if (event.key === 'Escape') {event.preventDefault(); showPanel(''); return}
    if (event.key !== 'Tab') return;
    const focusable = [...$(activePanel).querySelectorAll('button, a[href], input, select, textarea')].filter(node => node.getClientRects().length && !node.disabled);
    const first = focusable[0], last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {event.preventDefault(); last?.focus()}
    if (!event.shiftKey && document.activeElement === last) {event.preventDefault(); first?.focus()}
  });
  const menu = document.querySelector('.menu-toggle');
  const nav = $('navLinks');
  function setMenu(open) {
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open ? 'Tutup menu' : 'Buka menu');
  }
  menu.addEventListener('click',() => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click',event => {if (event.target.closest('a')) setMenu(false)});
  const back = document.querySelector('.back-top');
  back.addEventListener('click',() => window.scrollTo({top:0,behavior:'smooth'}));
  window.addEventListener('scroll',() => back.classList.toggle('visible',window.scrollY > 500));
}
document.addEventListener('DOMContentLoaded',init);
