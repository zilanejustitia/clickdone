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
  ['Bagaimana cara memesan?','Pilih layanan, lengkapi detail pemesanan, dan periksa estimasi harga. Untuk layanan yang memakai formulir checkout, lengkapi detail setelah menambahkannya ke keranjang. Periksa ringkasannya dan buka tautan WhatsApp untuk admin yang menangani layanan tersebut. Tekan tombol Kirim di WhatsApp agar pesan diterima. Admin akan mengonfirmasi brief, penawaran harga, dan langkah berikutnya.'],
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
const estimateLabel = amount => amount === null ? quoteLabel : money(amount);

function configuredFields(service) {
  return [...(service.pricing ? [service.pricing] : []), ...service.fields];
}

function configuredPrice(service, details) {
  const rate = service.fixed ?? (service.pricing.choices.find(([name]) => name === details[service.pricing.key]) ?? service.pricing.choices[0])[1];
  if (rate === null) return {rate, subtotal: null, express: 0, total: null};
  const count = Number(details.pages);
  const validPages = Number.isSafeInteger(count) && count > 0 ? count : 1;
  const subtotal = rate * (service.minimum ? Math.max(service.minimum, validPages) : 1);
  const feeIndex = ['Ekspres 24 jam', 'Ekspres kurang dari 12 jam'].indexOf(details.speed);
  const express = service.id === 'handwriting-work' ? Math.round(subtotal * (additionalFees[feeIndex]?.rate ?? 0)) : 0;
  return {rate, subtotal, express, total: subtotal + express};
}

function configuredDetails(service, details) {
  return configuredFields(service).filter(field => (!field.when || details[field.when[0]] === field.when[1]) && details[field.key]?.trim())
    .map(field => [field.label, details[field.key].trim().replace(field.type === 'datetime-local' ? 'T' : /$^/, ' ')]);
}

function showConfiguredForm(container, service, item) {
  container.innerHTML = `<span class="eyebrow">${catById(service.category).name}</span><h2>${service.name}</h2><p>${service.desc}</p>
    <form id="configuredOrder" class="configured-order">
      <div class="detail-fields">${configuredFields(service).map(field => {
        const {key, label, type, choices, when, required} = field;
        const caption = ([name, rate]) => rate === undefined ? name : name + ' · ' + (rate === null ? 'Harga Sesuai Brief' : money(rate) + (service.minimum ? ' / halaman' : ''));
        if (type === 'radio') return `<fieldset class="full option-packages"><legend>${label}</legend><div>${choices.map((choice, index) => `<label><input type="radio" name="${key}" value="${choice[0]}" ${index === 0 ? 'checked' : ''}><strong>${caption(choice)}</strong><small>${choice[2]}</small></label>`).join('')}</div></fieldset>`;
        const attributes = `name="${key}" ${required ? 'required' : ''}`;
        let control = `<input type="${type}" ${attributes}>`;
        if (type === 'select') control = `<select ${attributes}>${choices.map(choice => `<option value="${choice[0]}">${caption(choice)}${key === 'speed' && choice[0] !== 'Reguler' ? ' (' + additionalFees[choice[0] === 'Ekspres 24 jam' ? 0 : 1].label + ')' : ''}</option>`).join('')}</select>`;
        if (type === 'textarea') control = `<textarea ${attributes} rows="3"></textarea>`;
        if (type === 'number') {
          control = `<input type="number" min="1" max="999999" step="1" inputmode="numeric" ${attributes} ${required ? 'value="1"' : ''}>`;
          if (service.minimum) return `<div><label>${label}${control}</label><div class="qty-control page-stepper"><button type="button" data-step="-1" aria-label="Kurangi jumlah halaman">−</button><button type="button" data-step="1" aria-label="Tambah jumlah halaman">+</button></div></div>`;
        }
        return `<label class="${type === 'textarea' ? 'full' : ''}" ${when ? 'data-conditional="' + key + '"' : ''}>${label}${control}</label>`;
      }).join('')}</div>
      <p class="detail-help" data-delivery-note hidden></p>
      <div class="task-estimate" data-new-estimate role="status"></div>
      <p class="detail-help">${service.note || ''} ${integrity}</p><p class="detail-help">${transparency}</p>
      <div class="detail-modal-actions"><button type="button" class="button button-outline" data-detail-close>Tutup</button><button class="button" type="submit">${item ? 'Simpan perubahan' : 'Tambah ke Keranjang +'}</button></div>
    </form>`;
  const form = container.querySelector('form');
  for (const [key, value] of Object.entries(item?.details ?? {})) {
    if (form.elements.namedItem(key)) form.elements.namedItem(key).value = value;
  }
  function refresh() {
    for (const field of configuredFields(service).filter(field => field.when)) {
      const input = form.elements.namedItem(field.key);
      input.disabled = form.elements.namedItem(field.when[0]).value !== field.when[1];
      input.parentElement.hidden = input.disabled;
    }
    const details = Object.fromEntries(new FormData(form));
    const note = form.querySelector('[data-delivery-note]');
    note.textContent = ({
      'Ambil langsung / COD sesuai kesepakatan': 'Lokasi dan waktu pengambilan akan dikonfirmasi melalui WhatsApp.',
      'Kurir atau pengiriman': 'Biaya pengiriman dikonfirmasi secara terpisah.',
      'Scan PDF': 'Hasil tulisan tangan akan dipindai menjadi dokumen digital.'
    })[details.delivery] || '';
    note.hidden = !note.textContent;
    const {rate, subtotal, express, total} = configuredPrice(service, details);
    const estimate = form.querySelector('[data-new-estimate]');
    if (form.elements.pages && !form.elements.pages.validity.valid) {
      estimate.textContent = 'Masukkan jumlah halaman berupa bilangan bulat positif.';
      return;
    }
    const breakdown = service.minimum ? `Tarif ${money(rate)} / halaman · ${details.pages} halaman (minimum biaya ${service.minimum} halaman)<br>Subtotal ${money(subtotal)}${service.id === 'handwriting-work' ? ' · Biaya ekspres ' + money(express) : ''}<br>` : '';
    estimate.innerHTML = breakdown + `<strong>Estimasi Total Harga · ${total === null ? 'Harga Sesuai Brief' : money(total)}</strong>` +
      (total === null ? '<br>' + quoteLabel : service.minimum ? '' : '<br>Estimasi awal per proyek.');
  }
  form.addEventListener('input', refresh);
  form.addEventListener('click', event => {
    const button = event.target.closest('[data-step]');
    if (!button) return;
    const input = form.elements.pages;
    const current = input.validity.valid ? Number(input.value) : 1;
    input.value = Math.max(1, Math.min(Number(input.max), current + Number(button.dataset.step)));
    refresh();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const details = Object.fromEntries(new FormData(form));
    const row = {id: service.id, qty: 1, selected: item?.selected ?? true, details};
    if (item) Object.assign(item, row);
    else cart.push(row);
    saveCart();
    closeServiceDetail();

    toast(item ? 'Detail pesanan diperbarui' : service.name + ' ditambahkan ke keranjang');
  });
  refresh();
}

const catById = id => categories.find(c=>c.id===id);
let cart = loadCart();
let activeOrder = loadOrder();
let toastTimer;
function loadCart(){try{const x=JSON.parse(localStorage.getItem('clickdone-cart')||'[]');return Array.isArray(x)?x.filter(i=>(services.some(s=>s.id===i.id)||packages.some(p=>p.id===i.id))&&Number(i.qty)>0).map(i=>({...i,selected:i.selected!==false})):[]}catch{return []}}
function loadOrder(){try{const order=JSON.parse(localStorage.getItem('clickdone-active-order')||'null');return order&&typeof order.code==='string'?order:null}catch{return null}}
function saveActiveOrder(){if(activeOrder)localStorage.setItem('clickdone-active-order',JSON.stringify(activeOrder));else localStorage.removeItem('clickdone-active-order')}
function makeOrderCode(){const now=new Date(),date=`${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}`,key=`clickdone-order-sequence-${date}`,sequence=(Number(localStorage.getItem(key))||0)+1;localStorage.setItem(key,String(sequence));return `CD-${date}-${String(sequence).padStart(3,'0')}`}
function createActiveOrder(){activeOrder={code:makeOrderCode(),customer:{name:'',phone:''},tasks:{}};saveActiveOrder();renderCart();return activeOrder}
function saveCart(){localStorage.setItem('clickdone-cart',JSON.stringify(cart));renderCart()}
function product(id){return services.find(s=>s.id===id)||packages.find(p=>p.id===id)}
function lineTotal(item){const p=product(item.id);return p?.configured ? configuredPrice(p,item.details || {}).total : p ? p.price*(item.qty||1) : 0}
function quantityLabel(service){if(service.unit==='halaman')return 'Jumlah halaman';if(service.unit==='slide')return 'Jumlah slide';if(service.unit==='desain')return 'Jumlah desain';if(service.unit==='file')return 'Jumlah file';if(service.unit==='sesi')return 'Jumlah sesi';if(service.unit==='grafik')return 'Jumlah grafik';if(service.unit==='5 slide')return 'Jumlah paket 5 slide';if(service.unit==='2 halaman')return 'Jumlah spread';if(service.unit==='paket')return 'Jumlah paket';if(service.category==='video')return 'Jumlah video';return 'Jumlah pekerjaan'}
function total(){return cart.reduce((sum,i)=>sum+(lineTotal(i)??0),0)}
function toast(msg){const el=document.querySelector('.toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
function addToCart(id){const p=product(id);if(!p)return;if(p.configured){showServiceDetail(id);return}const found=cart.find(i=>i.id===id);if(found){found.qty++;found.selected=true}else cart.push({id,qty:1,selected:true});saveCart();toast(`${p.name} ditambahkan ke keranjang`)}
function icon(name){const paths={file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',cap:'<path d="m2 10 10-5 10 5-10 5-10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6"/>',slides:'<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M12 16v5M8 21h8M7 8h10M7 11h6"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.5-3.3c-.6-.7-.1-1.7.8-1.7H17a4 4 0 0 0 4-4c0-5-4-9-9-9Z"/><path d="M7.5 10h.01M10 7.5h.01M14 7.5h.01M16.5 10h.01"/>',video:'<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',chart:'<path d="M3 3v18h18M8 15l4-4 3 3 6-7"/>',monitor:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'};return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.file}</svg>`}
function renderCatalog(){
  const tabs=document.getElementById('categoryTabs');
  const filter=document.getElementById('categoryFilter');
  const selected=filter.value||'all';
  const query=document.getElementById('serviceSearch').value.trim().toLowerCase();
  tabs.innerHTML=`<button class="category-tab" data-category="all">Semua kategori</button>`+categories.map(category=>`<button class="category-tab" data-category="${category.id}">${category.short}</button>`).join('');
  filter.innerHTML='<option value="all">Semua kategori</option>'+categories.map(category=>`<option value="${category.id}">${category.short}</option>`).join('');
  filter.value=selected;
  const groups=categories.map(category=>{
    const matches=services.filter(service=>service.category===category.id&&(!query||`${service.name} ${service.desc} ${category.name}`.toLowerCase().includes(query)));
    if((selected!=='all'&&selected!==category.id)||!matches.length)return '';
    const consultation=matches.filter(service=>service.kind==='consultation'),work=matches.filter(service=>service.kind!=='consultation');
    const cards=list=>list.map(service=>`<article class="service-card"><h4>${service.name}</h4><p class="service-desc">${service.desc}</p><p class="scope-note"><b>Cakupan:</b> ${service.scope||service.desc}</p><div class="service-bottom"><span class="price">${service.quote?'Hubungi admin untuk penawaran':`${service.estimate?'Estimasi, bukan harga final · ':''}${service.starting?`${service.starting} `:''}${money(service.price)}${service.unit?` / ${service.unit}`:''}`}</span><div class="service-actions"><button class="detail-button" data-detail="${service.id}">Lihat Detail</button><button class="add-button" data-add="${service.id}">Pilih layanan +</button></div></div></article>`).join('');
    return `<article class="service-category" id="group-${category.id}"><div class="category-head"><span class="category-symbol">${icon(category.icon)}</span><div><h3>${category.name}</h3><p>${category.desc}</p></div></div>${consultation.length?`<h4 class="service-kind-title">Konsultasi, Bimbingan & Arahan</h4><div class="service-list">${cards(consultation)}</div>`:''}${work.length?`<h4 class="service-kind-title">Revisi & Pengerjaan</h4><div class="service-list">${cards(work)}</div>`:''}</article>`;
  }).join('');
  document.getElementById('serviceGroups').innerHTML=groups||'<div class="no-results">Layanan tidak ditemukan. Coba kata kunci lain.</div>';
  document.querySelectorAll('.category-tab').forEach(button=>button.classList.toggle('active',button.dataset.category===selected));
}
function renderPackages(){const q=document.getElementById('serviceSearch').value.trim().toLowerCase(),selected=document.getElementById('categoryFilter').value;const visible=packages.filter(p=>(selected==='all'||p.category===selected)&&(!q||`${p.name} ${p.desc.join(' ')} ${catById(p.category).name}`.toLowerCase().includes(q)));document.getElementById('packageGrid').innerHTML=visible.map(p=>`<article class="package-card"><span class="pack-mark">${p.icon}</span><h3>${p.name}</h3><ul>${p.desc.map(d=>`<li>${d}</li>`).join('')}</ul><div class="package-price">${p.quote?'Hubungi admin untuk penawaran':`<small class="normal-price">${money(p.normalPrice)}</small><br>${money(p.price)} <small>/ paket hemat</small>`}</div><button class="add-button" data-add="${p.id}">Tambah paket +</button></article>`).join('')}
function showServiceDetail(id, fromCart = false){const service=services.find(item=>item.id===id);if(!service)return;const category=catById(service.category);const container=document.getElementById('serviceDetailContent');container.dataset.fromCart=String(fromCart);if(service.configured)showConfiguredForm(container,service,cart.find(item=>item.id===id));else container.innerHTML=`<span class="category-symbol">${icon(category.icon)}</span><span class="eyebrow">${category.name}</span><h2>${service.name}</h2><p>${service.desc}</p><div class="detail-price">${service.starting?`<span>${service.starting}</span>`:''}<strong>${money(service.price)}</strong>${service.unit?`<span> / ${service.unit}</span>`:''}</div><p class="detail-help">${service.variable?`Paket ${service.variant} dihitung per slide. Atur jumlah slide melalui jumlah layanan di keranjang.`:service.starting?'Harga awal sebagai estimasi; nilai akhir mengikuti brief dan kebutuhan pekerjaan.':'Harga mengikuti satuan yang tertera. Atur jumlah unit melalui kontrol keranjang.'}</p><div class="detail-modal-actions"><button class="button button-outline" data-detail-close>Tutup</button><button class="button" data-add="${service.id}" data-close-detail>Tambah ke Keranjang +</button></div>`;document.getElementById('serviceDetailModal').classList.add('open');document.getElementById('serviceDetailModal').setAttribute('aria-hidden','false');document.getElementById('overlay').classList.add('open');document.body.classList.add('locked');document.getElementById('serviceDetailModal').querySelector('button')?.focus()}
function renderFaq(){document.getElementById('faqList').innerHTML=faqData.map(([q,a],i)=>`<div class="faq-item"><button class="faq-question" aria-expanded="false" aria-controls="faq-${i}"><span>${q}</span><span>＋</span></button><div class="faq-answer" id="faq-${i}"><p>${a}</p></div></div>`).join('')}
function renderTerms(){document.getElementById('termsGrid').innerHTML=customerTerms.map((term,i)=>`<p><b>${String(i+1).padStart(2,'0')}</b><span>${term}</span></p>`).join('');document.getElementById('extraFees').innerHTML=additionalFees.map(f=>`<p><b>${f.name}</b><span>${f.label}</span></p>`).join('')}
function renderCart(){
  document.querySelectorAll('.cart-badge').forEach(badge=>badge.textContent=cart.reduce((sum,item)=>sum+item.qty,0));
  const content=document.getElementById('cartContent'),foot=document.getElementById('cartFoot');
  if(!cart.length){content.innerHTML='<div class="empty-cart"><div class="empty-icon">▢</div><h3>Keranjang masih kosong.</h3><p>Pilih layanan yang Anda butuhkan untuk mulai menyusun pesanan.</p><a class="button button-small" href="#services">Jelajahi Layanan ↗</a></div>';foot.innerHTML='';return}
  const selectedUnits=cart.filter(item=>item.selected!==false).reduce((sum,item)=>sum+item.qty,0);
  content.innerHTML=cart.map(item=>{const service=product(item.id),category=catById(service.category);if(service.configured)return `<div class="cart-item"><div class="cart-item-top"><label class="task-pick"><input type="checkbox" data-select-task="${item.id}" ${item.selected!==false?'checked':''}> Diproses sekarang</label><button class="remove-item" data-remove="${item.id}">Hapus</button></div><h3>${service.name}</h3><div class="cart-item-bottom"><button class="detail-button" data-edit="${item.id}">Ubah detail</button><span class="cart-item-price">${estimateLabel(lineTotal(item))}</span></div></div>`;return `<div class="cart-item"><div class="cart-item-top"><label class="task-pick"><input type="checkbox" data-select-task="${item.id}" ${item.selected!==false?'checked':''}><span>Diproses sekarang</span></label><button class="remove-item" data-remove="${item.id}">Hapus</button></div><div class="cart-item-title"><h3>${service.name}</h3><small>${category.short} · ${money(service.price)}${service.unit?` / ${service.unit}`:''}</small></div><div class="cart-item-bottom"><div class="qty-control"><button aria-label="Kurangi ${service.name}" data-qty="-1" data-id="${service.id}">−</button><b>${item.qty}</b><button aria-label="Tambah ${service.name}" data-qty="1" data-id="${service.id}">+</button></div><span class="cart-item-price">${money(lineTotal(item))}</span></div></div>`}).join('');
  foot.innerHTML=`<div class="subtotal-row"><span>Subtotal layanan berharga</span><span>${cart.some(i=>lineTotal(i)!==null)?money(total()):quoteLabel}</span></div><p class="selection-note">${selectedUnits} unit dipilih untuk checkout. Pilihan lainnya tetap di keranjang.</p>${cart.some(i=>lineTotal(i)===null)?`<p class="selection-note">Sebagian layanan ${quoteLabel.toLowerCase()}.</p>`:''}<p class="cart-rush-note">Biaya ekspres dihitung per tugas jika diminta dan tersedia.</p><button class="button" id="checkoutStart" ${selectedUnits?'':'disabled'}>${activeOrder?'Lanjutkan checkout '+activeOrder.code:'Lanjut ke pemesanan'} <span>↗</span></button>${activeOrder?'<button class="new-checkout" id="newCheckout">Mulai checkout baru</button>':''}<button class="clear-cart" id="clearCart">Kosongkan keranjang</button>`
}
function openCart(){document.getElementById('overlay').classList.add('open');document.getElementById('cartDrawer').classList.add('open');document.getElementById('cartDrawer').setAttribute('aria-hidden','false');document.body.classList.add('locked')}
function closeCart(){document.getElementById('overlay').classList.remove('open');document.getElementById('cartDrawer').classList.remove('open');document.getElementById('cartDrawer').setAttribute('aria-hidden','true');document.body.classList.remove('locked')}
function detailFields(service){const category=service.category;const fields={writing:`<label class="full">Jenis dokumen<input name="documentType" placeholder="Contoh: proposal, laporan"></label>`,thesis:`<label>Jenis pendampingan<input name="supportType" placeholder="Contoh: proofreading, konsultasi"></label><label>Topik penelitian<input name="topic" placeholder="Topik Anda"></label>`,ppt:`<label class="full">Materi presentasi<input name="material" placeholder="Ringkasan materi yang akan dikirim melalui WhatsApp"></label><label class="full">Arahan desain<input name="designDirection" placeholder="Gambarkan referensi desain atau gaya yang diinginkan"></label>`,design:`<label>Jenis desain<input name="designType" placeholder="Contoh: feed, poster"></label><label>Ukuran/format<input name="size" placeholder="Contoh: 1080 × 1080 px"></label>`,video:`<label>Durasi video<input name="duration" placeholder="Contoh: 45 detik"></label><label>Jenis editing<input name="editingType" placeholder="Contoh: subtitle, promo"></label><label class="full">Catatan footage<input name="footageNote" placeholder="Jelaskan bahan video yang akan dikirim melalui WhatsApp"></label>`,data:`<label>Jenis kebutuhan<input name="needType" placeholder="Contoh: input data, rumus"></label><label>Software<input name="software" placeholder="Contoh: Excel"></label><label class="full">Catatan data/materi<input name="dataNote" placeholder="Jelaskan jenis data atau materi yang akan dikirim melalui WhatsApp"></label>`,website:`<label>Jenis website<input name="websiteType" placeholder="Contoh: landing page, portfolio"></label><label>Jumlah halaman<input name="pages" type="number" min="1" placeholder="Jumlah halaman"></label><label class="full">Fitur yang dibutuhkan<input name="features" placeholder="Jelaskan fitur yang dibutuhkan"></label><label class="full">Referensi website<input name="siteReference" placeholder="Nama atau gambaran website referensi"></label>`};return fields[category]||''}
function openCheckout(){const selected=cart.filter(item=>item.selected!==false);if(!selected.length){toast('Pilih tugas yang ingin diproses terlebih dahulu');return}if(!activeOrder)createActiveOrder();closeCart();document.getElementById('overlay').classList.add('open');document.getElementById('checkoutModal').classList.add('open');document.getElementById('checkoutModal').setAttribute('aria-hidden','false');document.body.classList.add('locked');renderCheckoutItems();document.getElementById('checkoutForm').elements.name.focus()}
function startNewCheckout(){if(!cart.some(item=>item.selected!==false)){toast('Pilih tugas yang ingin diproses terlebih dahulu');return}createActiveOrder();openCheckout()}
function saveCheckoutDraft(){if(!activeOrder)return;const customerForm=document.getElementById('checkoutForm');activeOrder.customer={name:customerForm.elements.name.value,phone:customerForm.elements.phone.value};document.querySelectorAll('.task-checkout').forEach(section=>{const task={};section.querySelectorAll('[name]').forEach(field=>task[field.name]=field.value);activeOrder.tasks[section.dataset.taskId]=task});saveActiveOrder()}
function renderCheckoutItems(){const selected=cart.filter(item=>item.selected!==false);document.getElementById('checkoutItems').innerHTML=selected.map(item=>{const service=product(item.id),category=catById(service.category);if(service.configured)return configuredCheckoutItem(item,service,category);return `<section class="task-checkout" data-task-id="${item.id}" data-category="${service.category}"><div class="task-checkout-heading"><span class="eyebrow">${category.name}</span><h3>${service.name}</h3><p>${money(service.price)}${service.unit?` / ${service.unit}`:''}</p></div><div class="checkout-line"><label>${quantityLabel(service)}<input class="checkout-qty" data-id="${service.id}" type="number" min="1" step="1" value="${item.qty}" aria-label="${quantityLabel(service)} untuk ${service.name}"></label><strong data-line-total="${service.id}">${money(lineTotal(item))}</strong></div><div class="detail-fields">${detailFields(service)}<label>Tenggat tugas<input name="deadline" type="date"></label><label class="full">Brief atau instruksi khusus<textarea name="brief" rows="3" placeholder="Tuliskan instruksi untuk tugas ini"></textarea></label><label class="full">Permintaan pengerjaan ekspres<select name="rushType"><option value="">Tidak ada</option><option value="rush-24">Selesai dalam 24 jam (+30%, jika kapasitas tersedia)</option><option value="rush-12">Kurang dari 12 jam (+50%, jika kapasitas tersedia)</option></select></label></div><p class="task-estimate" data-task-estimate></p></section>`}).join('')+`<div class="checkout-grand-total" id="checkoutGrandTotal"></div>`;
  const form=document.getElementById('checkoutForm');form.elements.name.value=activeOrder.customer.name||'';form.elements.phone.value=activeOrder.customer.phone||'';
  document.querySelectorAll('.task-checkout').forEach(section=>{const saved=activeOrder.tasks[section.dataset.taskId]||{};section.querySelectorAll('[name]').forEach(field=>{if(saved[field.name]!==undefined)field.value=saved[field.name]})});updateCheckoutEstimates()}
function escapeText(value){return value.replace(/[&<>]/g, character=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[character])}
function configuredCheckoutItem(item,service,category){
  const details=configuredDetails(service,item.details||{});
  return `<section class="task-checkout" data-task-id="${item.id}"><span class="eyebrow">${category.name}</span><h3>${service.name}</h3><dl class="configured-summary">${details.map(([label,value])=>`<div><dt>${label}</dt><dd>${escapeText(value)}</dd></div>`).join('')}</dl><p class="task-estimate">Estimasi Total Harga · ${estimateLabel(lineTotal(item))}</p></section>`;
}
function taskDetails(id){const section=document.querySelector(`.task-checkout[data-task-id="${id}"]`),result={};section?.querySelectorAll('[name]').forEach(field=>result[field.name]=field.value);return result}
function updateCheckoutEstimates(){let totalEstimate=0;document.querySelectorAll('.task-checkout').forEach(section=>{const item=cart.find(row=>row.id===section.dataset.taskId);if(!item)return;if(product(item.id).configured){totalEstimate+=lineTotal(item)??0;return}const details=taskDetails(item.id),rush=additionalFees.find(fee=>fee.id===details.rushType),base=lineTotal(item),estimate=Math.round(base*(1+(rush?.rate||0)));totalEstimate+=estimate;section.querySelector('[data-line-total]').textContent=money(base);section.querySelector('[data-task-estimate]').textContent=`Estimasi tugas: ${money(estimate)}${rush?` (termasuk ${rush.label})`:''}`});const totalElement=document.getElementById('checkoutGrandTotal');if(totalElement)totalElement.innerHTML=`<span>Total estimasi tugas terpilih</span><strong>${cart.some(i=>i.selected!==false&&lineTotal(i)!==null)?money(totalEstimate):quoteLabel}</strong><small>${cart.some(i=>i.selected!==false&&lineTotal(i)===null)?quoteLabel + '. ':''}Harga “mulai dari” dan kebutuhan khusus dikonfirmasi admin. Permintaan ekspres bergantung pada kapasitas tim.</small>`}
function submitCheckout(e){
  e.preventDefault();
  const form=e.currentTarget;
  if(!form.reportValidity())return;
  saveCheckoutDraft();
  const selected=cart.filter(item=>item.selected!==false);
  if(!selected.length){toast('Pilih tugas yang ingin diproses terlebih dahulu');return}
  const adminGroups={};
  selected.forEach(item=>{const service=product(item.id),number=service.whatsappNumber||whatsappByCategory[service.category];(adminGroups[number]??=[]).push({item,service,details:taskDetails(item.id)})});
  const groupNumbers=Object.keys(adminGroups).sort((a,b)=>admins.findIndex(admin=>admin.number===a)-admins.findIndex(admin=>admin.number===b));
  const codeSuffix=number=>adminByNumber[number].code;
  const orderLinks=groupNumbers.map(number=>{
    const adminCode=`${activeOrder.code}-${codeSuffix(number)}`;
    const tasks=adminGroups[number];
    let subtotal=0,totalEstimate=0,priced=0,pending=0;
    const workDetails=tasks.map(({item,service,details},index)=>{
      if(service.configured){
        const details=item.details||{};
        const {rate,subtotal:base,express,total}=configuredPrice(service,details);
        if(total===null)pending++;
        else {priced++;subtotal+=base;totalEstimate+=total}
        const fields=configuredDetails(service,details).map(([label,value])=>label+': '+value);
        if(service.minimum)fields.push('Tarif per halaman: '+money(rate),'Subtotal: '+money(base));
        if(service.id==='handwriting-work')fields.push('Biaya ekspres: '+money(express));
        fields.push('Estimasi total: '+estimateLabel(total));
        return [`${index+1}. ${service.name}`,...fields].join('\n');
      }
      priced++;
      const base=lineTotal(item),rush=additionalFees.find(fee=>fee.id===details.rushType),estimate=Math.round(base*(1+(rush?.rate||0)));
      subtotal+=base;totalEstimate+=estimate;
      const specifics=Object.entries(details).filter(([key,value])=>value&& !['deadline','brief','rushType'].includes(key)).map(([key,value])=>`${key}: ${value}`).join('; ')||'-';
      return `${index+1}. ${service.name}\nKategori: ${catById(service.category).name}\nJumlah: ${item.qty}${service.unit?` ${service.unit}`:''}\nHarga estimasi tugas: ${money(estimate)}${rush?` (${rush.label})`:''}\nDeadline tugas: ${details.deadline||'-'}\nBrief/instruksi: ${details.brief||'-'}\nDetail pekerjaan: ${specifics}`;
    }).join('\n\n');
    const message=`Hallo Donchie! 👋\n\nSaya ingin mengirim pesanan ClickDone.\n\nNama pelanggan: ${activeOrder.customer.name}\nNomor WhatsApp pelanggan: ${activeOrder.customer.phone}\nKode pesanan utama: ${activeOrder.code}\nKode kelompok admin: ${adminCode}\n\nRincian pekerjaan:\n${workDetails}\n\nSubtotal estimasi: ${priced?money(subtotal):quoteLabel}\nTotal estimasi termasuk permintaan ekspres: ${priced?money(totalEstimate):quoteLabel}${pending&&priced?'\n'+pending+' layanan menunggu penawaran admin.':''}\nHarga akhir akan dikonfirmasi admin setelah brief ditinjau.\n\nSetelah chat terbuka, saya akan melampirkan sendiri foto tugas, dokumen, materi, atau referensi dan menekan tombol Kirim.`;
    const handwriting=tasks.some(({service})=>service.id==='handwriting-work');
    const admin=handwriting?(tasks.some(({service})=>service.category==='video')?'Admin 2 · Penulisan Tangan & Video Editing':'Admin 2 · Penulisan Tangan'):tasks.some(({service})=>service.configured)?'Admin 1 · Penulisan & Penelitian':adminByNumber[number].name;
    return {number,admin,code:adminCode, services:tasks.map(({service})=>service.name), summary:(priced?money(totalEstimate):quoteLabel)+(pending&&priced?' · '+pending+' menunggu penawaran':''),url:`https://wa.me/${number}?text=${encodeURIComponent(message)}`};
  });
  activeOrder.adminCodes=Object.fromEntries(orderLinks.map(link=>[link.number,link.code]));
  saveActiveOrder();
  document.getElementById('mainOrderCode').textContent=activeOrder.code;
  document.getElementById('waLinks').innerHTML=orderLinks.map(link=>`<article class="wa-order"><p><b>${link.admin}</b><span>${link.code}</span></p><ul>${link.services.map(name=>`<li>${name}</li>`).join('')}</ul><strong>${link.summary}</strong><a class="wa-link" href="${link.url}" target="_blank" rel="noopener noreferrer"><span>Kirim Pesanan ke ${link.admin}</span><span>Buka WhatsApp ↗</span></a></article>`).join('');
  closeCheckout();
  document.getElementById('successView').classList.add('open');
  document.body.classList.add('locked');
}
function closeServiceDetail(){const modal=document.getElementById('serviceDetailModal');if(!modal.classList.contains('open'))return;document.getElementById('serviceDetailModal').classList.remove('open');document.getElementById('serviceDetailModal').setAttribute('aria-hidden','true');document.getElementById('overlay').classList.remove('open');document.body.classList.remove('locked');if(document.getElementById('serviceDetailContent').dataset.fromCart==='true')openCart()}
function closeCheckout(){document.getElementById('checkoutModal').classList.remove('open');document.getElementById('checkoutModal').setAttribute('aria-hidden','true');document.getElementById('overlay').classList.remove('open');document.body.classList.remove('locked')}
function returnToCart(){closeCheckout();document.getElementById('successView').classList.remove('open');renderCart();openCart()}
function init(){
  document.getElementById('year').textContent=new Date().getFullYear();
  renderCatalog();renderPackages();renderFaq();renderTerms();renderCart();
  document.querySelectorAll('[data-portfolio]').forEach(link=>link.href=portfolioUrl);
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.getElementById('serviceDetailModal').classList.contains('open'))closeServiceDetail()});
  document.getElementById('serviceSearch').addEventListener('input',()=>{renderCatalog();renderPackages()});
  document.getElementById('categoryFilter').addEventListener('change',()=>{renderCatalog();renderPackages()});
  document.getElementById('categoryTabs').addEventListener('click',e=>{const button=e.target.closest('[data-category]');if(!button)return;document.getElementById('categoryFilter').value=button.dataset.category;renderCatalog();renderPackages()});
  document.addEventListener('click',e=>{
    const edit=e.target.closest('[data-edit]');if(edit){closeCart();showServiceDetail(edit.dataset.edit,true);return}
    const add=e.target.closest('[data-add]');if(add){addToCart(add.dataset.add);if(add.hasAttribute('data-close-detail'))closeServiceDetail();return}
    const detail=e.target.closest('[data-detail]');if(detail){showServiceDetail(detail.dataset.detail);return}
    if(e.target.closest('[data-detail-close]')){closeServiceDetail();return}
    const quantity=e.target.closest('[data-qty]');if(quantity){const item=cart.find(i=>i.id===quantity.dataset.id);if(item){item.qty=Math.max(1,item.qty+Number(quantity.dataset.qty));saveCart()}return}
    const remove=e.target.closest('[data-remove]');if(remove){cart=cart.filter(i=>i.id!==remove.dataset.remove);saveCart();return}
    const selection=e.target.closest('[data-select-task]');if(selection){const item=cart.find(row=>row.id===selection.dataset.selectTask);if(item){item.selected=selection.checked;saveCart()}return}
    const scroll=e.target.closest('[data-scroll]');if(scroll){document.getElementById(scroll.dataset.scroll)?.scrollIntoView({behavior:'smooth'});return}
    if(e.target.closest('#cartContent a[href="#services"]')){closeCart();return}
    if(e.target.closest('.cart-trigger')||e.target.closest('.cart-open')){openCart();return}
    if(e.target.closest('.icon-close')){closeCart();closeCheckout();closeServiceDetail();return}
    if(e.target.id==='checkoutStart'){openCheckout();return}
    if(e.target.id==='newCheckout'){startNewCheckout();return}
    if(e.target.closest('[data-return-cart]')){returnToCart();return}
    if(e.target.id==='clearCart'){if(confirm('Kosongkan semua isi keranjang?')){cart=[];activeOrder=null;saveActiveOrder();saveCart()}return}
    if(e.target.id==='overlay'){closeCart();closeCheckout();closeServiceDetail()}
  });
  document.getElementById('faqList').addEventListener('click',e=>{const button=e.target.closest('.faq-question');if(!button)return;const answer=document.getElementById(button.getAttribute('aria-controls')),open=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!open));answer.style.maxHeight=open?'0':`${answer.scrollHeight}px`});
  document.getElementById('checkoutForm').addEventListener('submit',submitCheckout);
  document.getElementById('checkoutForm').addEventListener('input',saveCheckoutDraft);
  document.getElementById('checkoutItems').addEventListener('input',e=>{if(e.target.matches('.checkout-qty'))return;saveCheckoutDraft()});
  document.getElementById('checkoutItems').addEventListener('change',e=>{const input=e.target.closest('.checkout-qty');if(input){const quantity=Math.max(1,Math.floor(Number(input.value)||1)),item=cart.find(row=>row.id===input.dataset.id);input.value=quantity;if(item){item.qty=quantity;saveCart()}}saveCheckoutDraft();updateCheckoutEstimates()});
  document.querySelector('.menu-toggle').addEventListener('click',e=>{const button=e.currentTarget,links=document.getElementById('navLinks'),open=links.classList.toggle('open');button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Tutup menu':'Buka menu')});
  document.getElementById('navLinks').addEventListener('click',e=>{if(e.target.closest('a')){document.getElementById('navLinks').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false')}});
  document.querySelector('.back-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  window.addEventListener('scroll',()=>document.querySelector('.back-top').classList.toggle('visible',window.scrollY>500));
}
document.addEventListener('DOMContentLoaded',init);
