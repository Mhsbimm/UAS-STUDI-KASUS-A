// PENCARIAN DAN FILTER
// Ambil elemen dari HTML
const inputCari = document.getElementById('cari');
const selectKategori = document.getElementById('kategori');
const kartu = document.querySelectorAll('.card');
const jumlahHasil = document.getElementById('jumlah-hasil');
const pesanKosong = document.getElementById('pesan-kosong');

// Menampilkan kartu yang cocok dengan kata kunci dan kategori
function saringKartu() {
  const kataKunci = inputCari.value.trim().toLowerCase();
  const kategori = selectKategori.value;
  let jumlah = 0; // menghitung kartu yang tampil

  kartu.forEach(function (item) {
    const cocokTeks = item.textContent.toLowerCase().includes(kataKunci);
    const cocokKategori = kategori === 'semua' || item.dataset.category === kategori;

    // Sembunyikan kartu jika salah satu tidak cocok
    item.hidden = !(cocokTeks && cocokKategori);
    if (!item.hidden) jumlah++;
  });

  jumlahHasil.textContent = 'Menampilkan ' + jumlah + ' dari ' + kartu.length + ' informasi.';
  pesanKosong.hidden = jumlah > 0; // pesan muncul jika jumlah 0
}

// Jalankan saat mengetik atau mengganti kategori
inputCari.addEventListener('input', saringKartu);
selectKategori.addEventListener('change', saringKartu);

// Agar tombol Enter tidak memuat ulang halaman
document.getElementById('form-cari').addEventListener('submit', function (event) {
  event.preventDefault();
});

// Tombol reset: kembalikan ke kondisi awal
document.getElementById('reset').addEventListener('click', function () {
  inputCari.value = '';
  selectKategori.value = 'semua';
  saringKartu();
});

// VALIDASI FORMULIR

const formMinat = document.getElementById('form-minat');
const pesanSukses = document.getElementById('pesan-sukses');

// Menampilkan pesan salah di bawah kolom.
// Jika pesan kosong, berarti kolom sudah benar.
function cek(id, pesanSalah) {
  document.getElementById('error-' + id).textContent = pesanSalah;
  document.getElementById(id).setAttribute('aria-invalid', pesanSalah !== '');
  return pesanSalah === '';
}

formMinat.addEventListener('submit', function (event) {
  event.preventDefault(); // data tidak dikirim ke server
  pesanSukses.textContent = '';

  // Ambil isi setiap kolom
  // trim() membuang spasi di awal dan akhir
  const nama = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const topik = document.getElementById('topik').value;
  const pesan = document.getElementById('pesan').value.trim();

  // Pola email sederhana: teks@teks.teks
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Periksa satu per satu
  const namaBenar = cek('nama', nama ? '' : 'Nama wajib diisi.');
  const emailBenar = cek('email', polaEmail.test(email) ? '' : 'Isi email yang valid.');
  const topikBenar = cek('topik', topik ? '' : 'Pilih salah satu topik.');
  const pesanBenar = cek('pesan', pesan ? '' : 'Pesan wajib diisi.');

  // Jika semua benar, tampilkan pesan berhasil dan kosongkan formulir
  if (namaBenar && emailBenar && topikBenar && pesanBenar) {
    pesanSukses.textContent = 'Terima kasih, ' + nama + '. Pertanyaan Anda berhasil dicatat.';
    formMinat.reset();
  }
});
