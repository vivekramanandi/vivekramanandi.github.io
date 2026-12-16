(() => {
  const grid = document.getElementById('gallery-grid');
  const empty = document.getElementById('gallery-empty');
  if (!grid || !empty) return;
  const photos = Array.isArray(window.VHR_GALLERY) ? window.VHR_GALLERY : [];
  if (!photos.length) return;
  photos.forEach(photo => {
    const figure = document.createElement('figure');
    const link = document.createElement('a');
    link.href = photo.src;
    link.className = 'gallery-link';
    link.setAttribute('aria-label', 'Open full-size photograph: ' + photo.alt);
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    const caption = document.createElement('figcaption');
    caption.textContent = photo.caption;
    img.addEventListener('error', () => {
      figure.remove();
      empty.hidden = grid.children.length > 0;
    }, {once:true});
    link.append(img);
    figure.append(link,caption);
    grid.append(figure);
  });
  empty.hidden = grid.children.length > 0;
})();
