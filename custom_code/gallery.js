(function () {
  const style = document.createElement('style');
  style.textContent = `
    .eco-gallery {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 6px;
      max-width: 280px;
    }
    .eco-gallery img {
      width: 84px;
      height: 64px;
      object-fit: cover;
      border-radius: 4px;
      border: 1px solid #ccc;
      cursor: pointer;
      transition: transform 0.15s ease;
    }
    .eco-gallery img:hover {
      transform: scale(1.05);
      border-color: #1B7A43;
    }
    #eco-lightbox {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.85);
      z-index: 99999;
      align-items: center;
      justify-content: center;
      cursor: zoom-out;
    }
    #eco-lightbox img {
      max-width: 90vw;
      max-height: 90vh;
      border-radius: 6px;
      box-shadow: 0 4px 24px rgba(0, 0, 0, 0.5);
    }
  `;
  document.head.appendChild(style);

  const lightbox = document.createElement('div');
  lightbox.id = 'eco-lightbox';
  lightbox.innerHTML = '<img id="eco-lightbox-img" src="" alt="Project Photo" />';
  lightbox.onclick = () => (lightbox.style.display = 'none');
  document.body.appendChild(lightbox);
  const lightboxImg = document.getElementById('eco-lightbox-img');

  function renderGalleries(root) {
    // qgis2web renders inline-labeled fields as: <strong>Photo1</strong><br />./images/Folder/pic.jpg
    root.querySelectorAll('td, li, div, p').forEach((el) => {
      if (el.dataset.galleryDone) return;
      if (!el.textContent.includes('./images/')) return;

      const hasBlockChildren = Array.from(el.children).some(
        (c) => c.tagName !== 'BR' && c.tagName !== 'STRONG' && c.tagName !== 'B'
      );
      if (hasBlockChildren) return;

      const matches = el.textContent.match(/\.\/images\/[^\n\r<]+/g);
      if (!matches || matches.length === 0) return;

      el.dataset.galleryDone = 'true';

      // Strip the raw ./images/... lines and Photo1..Photo6 labels, then build one clean grid
      el.innerHTML = el.innerHTML
        .replace(/<(strong|b)>Photo\d+<\/(strong|b)>\s*(<br\s*\/?>)?/gi, '')
        .replace(/\.\/images\/[^<\n\r]+(<br\s*\/?>)?/g, '');

      const gallery = document.createElement('div');
      gallery.className = 'eco-gallery';

      matches.forEach((rawPath) => {
        const cleanPath = rawPath.trim();
        const safeUrl = encodeURI(cleanPath);
        const img = document.createElement('img');
        img.src = safeUrl;
        img.alt = cleanPath.split('/').pop();
        img.loading = 'lazy';
        img.onclick = (e) => {
          e.stopPropagation();
          lightboxImg.src = safeUrl;
          lightbox.style.display = 'flex';
        };
        gallery.appendChild(img);
      });

      el.appendChild(gallery);
    });
  }

  const observer = new MutationObserver(() => {
    const popup = document.getElementById('popup-content') || document.body;
    renderGalleries(popup);
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();