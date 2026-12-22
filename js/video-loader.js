/**
 * Daruthanzeel Academy — Seamless Full Video Loader
 * Uses direct Range streaming locally when available, and automatically assembles
 * chunked MP4 segments into an in-memory Blob on static hosts (GitHub Pages).
 */
(function () {
  'use strict';

  let manifestPromise = null;

  function loadManifest() {
    if (!manifestPromise) {
      manifestPromise = fetch('media/manifest.json')
        .then((res) => {
          if (!res.ok) throw new Error('Manifest unavailable');
          return res.json();
        });
    }
    return manifestPromise;
  }

  function formatMb(bytes) {
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  function attachOverlay(videoEl, key) {
    const wrapper = videoEl.closest('.video-showcase-media');
    if (!wrapper) return;

    const overlay = document.createElement('div');
    overlay.className = 'video-load-overlay';
    overlay.innerHTML = `
      <button type="button" class="video-load-btn" aria-label="Load and play full video">
        <span class="video-play-circle">&#9654;</span>
        <span class="video-load-label">Play Full Video</span>
      </button>
      <div class="video-load-progress" style="display:none;">
        <div class="video-load-bar"><span></span></div>
        <div class="video-load-status">Loading video...</div>
      </div>
    `;
    wrapper.appendChild(overlay);

    const btn = overlay.querySelector('.video-load-btn');
    const progWrap = overlay.querySelector('.video-load-progress');
    const barFill = overlay.querySelector('.video-load-bar span');
    const statusEl = overlay.querySelector('.video-load-status');
    const labelEl = overlay.querySelector('.video-load-label');

    let loading = false;

    loadManifest()
      .then((manifest) => {
        const entry = manifest[key];
        if (entry && entry.size) {
          labelEl.textContent = `Play Full Video (${formatMb(entry.size)})`;
        }
      })
      .catch(() => {});

    async function loadAndPlay() {
      if (loading) return;
      loading = true;
      btn.style.display = 'none';
      progWrap.style.display = 'flex';

      try {
        const manifest = await loadManifest();
        const entry = manifest[key];
        if (!entry || !entry.parts || !entry.parts.length) {
          throw new Error('Missing video manifest entry');
        }

        const totalParts = entry.parts.length;
        const buffers = new Array(totalParts);
        let loadedBytes = 0;
        const totalBytes = entry.size || 1;

        for (let i = 0; i < totalParts; i++) {
          const resp = await fetch(entry.parts[i]);
          if (!resp.ok) throw new Error(`Failed chunk ${i + 1}`);
          const buf = await resp.arrayBuffer();
          buffers[i] = buf;
          loadedBytes += buf.byteLength;
          const pct = Math.min(100, Math.round((loadedBytes / totalBytes) * 100));
          barFill.style.width = `${pct}%`;
          statusEl.textContent = `Loading full video... ${pct}% (${i + 1}/${totalParts})`;
        }

        const blob = new Blob(buffers, { type: entry.mime || 'video/mp4' });
        const blobUrl = URL.createObjectURL(blob);
        videoEl.innerHTML = '';
        videoEl.src = blobUrl;
        videoEl.load();
        overlay.remove();
        try {
          await videoEl.play();
        } catch (_) {
          // User can click native play if browser blocks autoplay
        }
      } catch (err) {
        loading = false;
        progWrap.style.display = 'none';
        btn.style.display = 'inline-flex';
        labelEl.textContent = 'Retry Full Video';
      }
    }

    btn.addEventListener('click', loadAndPlay);
  }

  async function initVideo(videoEl) {
    const key = videoEl.getAttribute('data-video-key');
    const directSrc = videoEl.getAttribute('data-direct-src');
    if (!key) return;

    if (directSrc) {
      try {
        const head = await fetch(encodeURI(directSrc), { method: 'HEAD' });
        if (head.ok) {
          videoEl.src = directSrc;
          return;
        }
      } catch (_) {
        // Fallback to chunked assembly
      }
    }

    attachOverlay(videoEl, key);
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('video[data-video-key]').forEach((el) => {
      initVideo(el);
    });
  });
})();
