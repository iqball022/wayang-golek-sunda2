/* Pencarian isi ensiklopedia Wayang Golek Sunda */
(() => {
  'use strict';

  const input = document.querySelector('#cari');
  const cards = Array.from(document.querySelectorAll('.page-card'));
  const links = Array.from(document.querySelectorAll('#page-links a'));
  const emptyMessage = document.querySelector('#kosong');

  if (!input || cards.length === 0) return;

  // Hubungkan tautan daftar halaman dengan kartu berdasarkan ID, bukan urutan.
  const linkByTarget = new Map(
    links.map((link) => [link.getAttribute('href')?.slice(1), link])
  );

  function normalize(value) {
    return value
      .toLocaleLowerCase('id-ID')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function searchPages() {
    const query = normalize(input.value);
    let visibleCount = 0;

    cards.forEach((card) => {
      // textContent tetap membaca isi <pre> walau panel detail belum dibuka.
      const pageText = normalize(card.textContent || '');
      const matches = query === '' || pageText.includes(query);
      card.hidden = !matches;

      const matchingLink = linkByTarget.get(card.id);
      if (matchingLink) matchingLink.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount !== 0;
      emptyMessage.textContent = query
        ? `Tidak ditemukan halaman yang cocok dengan “${input.value.trim()}”.`
        : '';
    }
  }

  input.addEventListener('input', searchPages);
  searchPages();
})();
