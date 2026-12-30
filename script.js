(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const roadNames = ['Wet multi-lane road', 'Intersection approach', 'Urban traffic queue', 'Wet tree-lined road'];
  let activeRoad = 1;

  function selectButton(buttons, selected) {
    buttons.forEach((button) => {
      const active = button === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  $$('[data-road]').forEach((button) => button.addEventListener('click', () => {
    const scene = Number(button.dataset.road);
    activeRoad = scene;
    selectButton($$('[data-road]'), button);
    const image = $('#road-image');
    image.src = `assets/scenes/road-${scene}.webp`;
    image.alt = `${roadNames[scene - 1]} with Baseline and ESD predicted trajectories projected onto the front-camera view.`;
    $('#road-grid').textContent = '2×2 grid';
    $('#road-grid').setAttribute('aria-pressed', 'false');
    $('#road-zoom').dataset.image = image.src;
    $('#road-zoom').dataset.alt = image.alt;
  }));

  $('#road-grid').addEventListener('click', () => {
    const button = $('#road-grid');
    if (button.getAttribute('aria-pressed') === 'true') {
      $(`[data-road="${activeRoad}"]`).click();
      return;
    }
    selectButton($$('[data-road]'), null);
    button.setAttribute('aria-pressed', 'true');
    button.textContent = `Scene ${activeRoad}`;
    const image = $('#road-image');
    image.src = 'assets/figures/road-grid.webp';
    image.alt = 'Two-by-two overview of all four real-road scenes with Baseline and ESD predicted trajectories.';
  });

  const dialog = $('#image-dialog');
  const dialogImage = $('#dialog-image');
  const dialogVideo = $('#dialog-video');
  const dialogCaption = $('#dialog-caption');

  function resetDialog() {
    dialog.classList.remove('video-mode');
    dialogVideo.pause();
    dialogVideo.removeAttribute('src');
    dialogVideo.hidden = true;
    dialogCaption.hidden = true;
    dialogImage.hidden = false;
  }

  function openImage(src, alt) {
    resetDialog();
    dialog.setAttribute('aria-label', 'Expanded figure');
    dialogImage.src = src;
    dialogImage.alt = alt || 'Expanded figure';
    dialog.showModal();
  }

  function openVideo(card) {
    resetDialog();
    const poster = card.querySelector('img');
    dialogImage.hidden = true;
    dialogVideo.poster = poster ? poster.src : '';
    dialogVideo.src = window.__ESD_ASSET__ ? window.__ESD_ASSET__(card.dataset.video) : card.dataset.video;
    dialog.setAttribute('aria-label', `${card.dataset.title} demonstration clip`);
    dialogCaption.textContent = `${card.dataset.title} · ${card.dataset.note}`;
    dialogCaption.hidden = false;
    dialogVideo.hidden = false;
    dialog.classList.add('video-mode');
    dialog.showModal();
    const playback = dialogVideo.play();
    if (playback) playback.catch(() => {});
  }

  $$('.video-card').forEach((card) => card.addEventListener('click', (event) => {
    event.preventDefault();
    openVideo(card);
  }));
  $$('.zoom-button').forEach((button) => button.addEventListener('click', () => {
    const source = button.id === 'road-zoom' ? $('#road-image') : button;
    openImage(source.dataset.image || source.src, source.dataset.alt || source.alt);
  }));
  // clicking a zoomable figure opens the same enlarged dialog as the Enlarge pill
  const zoomableFigures = $$('.teaser-frame > img, .road-viewer > img, .sequential-card .media-scroll > img');
  zoomableFigures.forEach((image) => {
    image.classList.add('zoomable');
    image.addEventListener('click', () => {
      const pill = image.closest('figure')?.querySelector('.zoom-button');
      openImage(image.dataset.image || image.src, (pill && pill.dataset.alt) || image.alt);
    });
  });
  $('#close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', resetDialog);

  $('#copy-bibtex').addEventListener('click', async () => {
    const text = $('#bibtex-content').textContent;
    const button = $('#copy-bibtex');
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied';
      $('#copy-status').textContent = 'Copied to clipboard.';
      window.setTimeout(() => { button.textContent = 'Copy'; }, 1800);
    } catch (_) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents($('#bibtex-content'));
      selection.removeAllRanges();
      selection.addRange(range);
      $('#copy-status').textContent = 'BibTeX selected; press Ctrl/Cmd+C to copy.';
    }
  });

  function bestValue(models, key, lower) {
    const values = models.map((model) => model[key]);
    return lower ? Math.min(...values) : Math.max(...values);
  }

  function renderTable(models) {
    const keys = ['ade3', 'ade5', 'fde3', 'fde5', 'dyn', 'stat', 'nc'];
    $('#results-table').innerHTML = models.map((model) => {
      const cells = keys.map((key) => {
        const best = bestValue(models, key, !['dyn', 'stat', 'nc'].includes(key));
        const value = model[key].toFixed(2);
        return `<td>${model[key] === best ? `<strong>${value}</strong>` : value}</td>`;
      }).join('');
      return `<tr><td>${model.name} <small>(${model.detail})</small></td>${cells}</tr>`;
    }).join('');
  }

  let warnedAboutAssets = false;
  function showAssetWarning() {
    if (warnedAboutAssets) return;
    warnedAboutAssets = true;
    const banner = document.createElement('div');
    banner.className = 'asset-warning';
    banner.setAttribute('role', 'alert');
    banner.innerHTML = '<strong>Some images could not be loaded.</strong> ' +
      'This page expects the <code>assets/</code> folder to sit next to <code>index.html</code>. ' +
      'Open the folder through a local server (for example <code>python3 -m http.server 8000</code>), ' +
      'or open <code>ESD-standalone.html</code> for a single-file version with embedded images.' +
      '<button type="button" aria-label="Dismiss image warning">×</button>';
    banner.querySelector('button').addEventListener('click', () => banner.remove());
    document.body.prepend(banner);
  }
  $$('img').forEach((image) => image.addEventListener('error', showAssetWarning));

  function updateScrollHints() {
    $$('.scroll-hint').forEach((hint) => {
      const scroller = hint.previousElementSibling || hint.parentElement;
      const overflows = scroller && scroller.scrollWidth > scroller.clientWidth + 2;
      hint.hidden = !overflows;
    });
  }
  updateScrollHints();
  window.addEventListener('resize', updateScrollHints);
  window.addEventListener('load', updateScrollHints);
  if ('ResizeObserver' in window) {
    $$('.media-scroll, .deployment-table-wrap').forEach((node) => new ResizeObserver(updateScrollHints).observe(node));
  }
  $$('details').forEach((details) => details.addEventListener('toggle', updateScrollHints));

  const navLinks = $$('.site-header nav a');
  const sections = navLinks.map((link) => $(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach((section) => observer.observe(section));
  }

  // Result data is embedded so the page also works when opened directly from disk
  // (browsers block fetch() of local JSON under the file:// protocol).
  // Source of truth for these numbers: manuscript Table 2, rounded as printed.
  const RESULTS = {
    models: [
      { name: 'Baseline', detail: '64G', ade3: 0.46, ade5: 1.06, fde3: 1.19, fde5: 2.73, dyn: 94.15, stat: 96.92, nc: 91.12 },
      { name: 'ESD-Nav', detail: '32G+32N', ade3: 0.42, ade5: 0.95, fde3: 1.07, fde5: 2.41, dyn: 96.21, stat: 97.86, nc: 94.09 },
      { name: 'ESD-Fut', detail: '64G + residual world model', ade3: 0.44, ade5: 1.02, fde3: 1.14, fde5: 2.61, dyn: 95.18, stat: 97.40, nc: 92.60 },
      { name: 'ESD-Rep', detail: '32G+32N + residual world model', ade3: 0.41, ade5: 0.92, fde3: 1.04, fde5: 2.33, dyn: 97.31, stat: 97.96, nc: 95.27 },
      { name: 'ESD-Rep + DriveOptimizer', detail: 'full post-trained model', ade3: 0.38, ade5: 0.83, fde3: 0.94, fde5: 2.09, dyn: 98.71, stat: 98.03, nc: 96.74 }
    ]
  };

  renderTable(RESULTS.models);
})();
