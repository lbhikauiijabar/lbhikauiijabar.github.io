(() => {
  const adaKonfigurasi = Boolean(window.LBH_TUJUAN && typeof window.LBH_TUJUAN === 'object');
  const tujuan = adaKonfigurasi ? window.LBH_TUJUAN : {};
  const POLA_FORMULIR = /^https:\/\/(docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform|forms\.gle\/\w+)/;

  if (!adaKonfigurasi) {
    console.error('tujuan.js: konfigurasi LBH_TUJUAN tidak ditemukan.');
  }

  document.querySelectorAll('a[data-wa]').forEach((a) => {
    const nomor = /^\d{10,15}$/.test(tujuan.whatsapp || '') ? tujuan.whatsapp : a.pathname.slice(1);
    a.href = `https://wa.me/${nomor}` + (a.dataset.wa ? `?text=${encodeURIComponent(a.dataset.wa)}` : '');
  });

  // Tautan edit formulir ditolak supaya pengunjung tidak diarahkan ke halaman permintaan akses internal.
  document.querySelectorAll('a[data-formulir]').forEach((a) => {
    const nama = a.dataset.formulir;
    const wadah = a.closest('[data-wadah-formulir]') || document;
    const elBelum = wadah.querySelectorAll('[data-belum]');
    const elSiap = wadah.querySelectorAll('[data-siap]');
    const elMuat = wadah.querySelectorAll('[data-memuat]');
    const elGalat = wadah.querySelectorAll('[data-galat]');

    if (!adaKonfigurasi) {
      elBelum.forEach((e) => { e.hidden = true; });
      elMuat.forEach((e) => { e.hidden = true; });
      elGalat.forEach((e) => { e.hidden = false; });
      return;
    }

    const mentah = (tujuan[nama] || '').trim();
    if (!mentah) return;

    if (!POLA_FORMULIR.test(mentah)) {
      console.error(`tujuan.js: tautan "${nama}" bukan tautan pengisian Google Form.`);
      elBelum.forEach((e) => { e.hidden = true; });
      elMuat.forEach((e) => { e.hidden = true; });
      elGalat.forEach((e) => { e.hidden = false; });
      return;
    }

    a.href = mentah;
    a.hidden = false;
    elBelum.forEach((e) => { e.hidden = true; });
    elGalat.forEach((e) => { e.hidden = true; });
    elSiap.forEach((e) => { e.hidden = false; });
    a.addEventListener('click', () => {
      elMuat.forEach((e) => { e.hidden = false; });
    });
  });

  const otomatis = document.querySelector('a[data-otomatis]:not([hidden])');
  if (otomatis) {
    const wadah = otomatis.closest('[data-wadah-formulir]') || document;
    wadah.querySelectorAll('[data-memuat]').forEach((e) => { e.hidden = false; });
    location.replace(otomatis.href);
  }
})();
