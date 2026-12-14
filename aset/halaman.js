(() => {
  const tujuan = window.LBH_TUJUAN || {};

  // Tautan edit formulir ditolak: pengunjung akan mendapat halaman "minta akses", bukan formulir.
  const formulir = (nama) => {
    const alamat = (tujuan[nama] || '').trim();
    if (/^https:\/\/(docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform|forms\.gle\/\w+)/.test(alamat)) return alamat;
    if (alamat) console.error(`tujuan.js: tautan "${nama}" bukan tautan pengisian Google Form.`);
    return '';
  };

  document.querySelectorAll('a[data-wa]').forEach((a) => {
    const nomor = /^\d{10,15}$/.test(tujuan.whatsapp || '') ? tujuan.whatsapp : a.pathname.slice(1);
    a.href = `https://wa.me/${nomor}` + (a.dataset.wa ? `?text=${encodeURIComponent(a.dataset.wa)}` : '');
  });

  document.querySelectorAll('a[data-formulir]').forEach((a) => {
    const alamat = formulir(a.dataset.formulir);
    if (!alamat) return;
    a.href = alamat;
    a.hidden = false;
    document.querySelectorAll('[data-belum]').forEach((e) => { e.hidden = true; });
    document.querySelectorAll('[data-siap]').forEach((e) => { e.hidden = false; });
  });

  const otomatis = document.querySelector('a[data-otomatis]:not([hidden])');
  if (otomatis) location.replace(otomatis.href);
})();
