/* Halaman blog: filter, pencarian, dan pemutar video pendek */
(function () {
  'use strict';

  var posts = (window.POCI_POSTS || []).slice().sort(function (a, b) {
    return String(b.date).localeCompare(String(a.date));
  });

  var feed = document.getElementById('feed');
  if (!feed) return;

  var featuredEl = document.getElementById('featured');
  var emptyEl = document.getElementById('empty');
  var resultInfo = document.getElementById('resultInfo');
  var searchInput = document.getElementById('blogSearch');
  var clearBtn = document.getElementById('clearSearch');
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));

  var LABEL = { tips: 'Tips', micro: 'Micro Blog', video: 'Video' };
  var state = { type: 'all', q: '' };

  /* ---------- pembantu ---------- */
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function plain(value) {
    return String(value == null ? '' : value).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function formatDate(iso) {
    var date = new Date(String(iso) + 'T00:00:00');
    if (isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
  }

  function readTime(post) {
    if (post.type === 'video') return duration(post) + ' detik';
    if (post.type === 'micro') return '&lt; 1 menit';
    var words = plain(post.body).split(/\s+/).length;
    return Math.max(1, Math.round(words / 200)) + ' menit baca';
  }

  function duration(post) {
    var secs = Number(post.duration) || 0;
    var m = Math.floor(secs / 60);
    var s = secs % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function postUrl(post) {
    return 'post.html?id=' + encodeURIComponent(post.id);
  }

  function coverClass(post) {
    return 'cover-' + (post.cover || 'a');
  }

  function tagHtml(tags) {
    return (tags || []).slice(0, 3).map(function (tag) {
      return '<span class="rounded-full border border-forest/15 px-2.5 py-0.5 text-[11px] font-semibold text-forest/65">#' + esc(tag) + '</span>';
    }).join('');
  }

  /* ---------- kartu ---------- */
  function tipsCard(post) {
    return '<article class="mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-forest/10 bg-white/80 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-soft">' +
      '<a href="' + postUrl(post) + '" class="block">' +
        '<div class="poci-cover ' + coverClass(post) + ' relative aspect-[16/10]">' +
          '<span class="absolute left-4 top-4 z-10 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest">Tips</span>' +
          '<span class="absolute -bottom-3 right-4 z-10 font-display text-7xl leading-none text-cream/15" aria-hidden="true">' + esc(post.title.charAt(0)) + '</span>' +
        '</div>' +
        '<div class="p-5">' +
          '<h3 class="font-display text-xl font-semibold leading-snug text-forest">' + esc(post.title) + '</h3>' +
          '<p class="mt-2 line-clamp-3 text-sm leading-relaxed text-forest/70">' + esc(post.excerpt) + '</p>' +
          '<div class="mt-4 flex items-center justify-between gap-3 text-xs font-medium text-forest/60">' +
            '<span>' + formatDate(post.date) + ' &middot; ' + readTime(post) + '</span>' +
            '<span class="font-semibold text-clay">Baca &rarr;</span>' +
          '</div>' +
        '</div>' +
      '</a>' +
    '</article>';
  }

  function microCard(post) {
    return '<article class="mb-5 break-inside-avoid rounded-2xl border border-forest/10 bg-sand/70 p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-soft">' +
      '<a href="' + postUrl(post) + '" class="block">' +
        '<div class="flex items-center justify-between gap-3">' +
          '<span class="rounded-full bg-forest px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cream">Micro Blog</span>' +
          '<span class="text-xs font-medium text-forest/60">' + formatDate(post.date) + '</span>' +
        '</div>' +
        '<svg viewBox="0 0 24 24" class="mt-5 h-7 w-7 text-clay/40" fill="currentColor" aria-hidden="true">' +
          '<path d="M7.2 17.5c-2.4 0-4.2-1.9-4.2-4.3 0-3.8 2.4-7 6.1-8.7l1 1.8c-2.4 1.2-3.9 3-4.2 5 .3-.1.7-.2 1.1-.2 1.8 0 3.1 1.3 3.1 3.2 0 1.9-1.3 3.2-2.9 3.2Zm9.6 0c-2.4 0-4.2-1.9-4.2-4.3 0-3.8 2.4-7 6.1-8.7l1 1.8c-2.4 1.2-3.9 3-4.2 5 .3-.1.7-.2 1.1-.2 1.8 0 3.1 1.3 3.1 3.2 0 1.9-1.3 3.2-2.9 3.2Z" />' +
        '</svg>' +
        '<p class="mt-3 font-display text-lg leading-snug text-forest">' + esc(post.excerpt) + '</p>' +
        '<div class="mt-5 flex items-center justify-between gap-3 text-xs font-medium text-forest/60">' +
          '<span>' + esc(post.author) + '</span>' +
          '<span class="font-semibold text-clay">Baca &rarr;</span>' +
        '</div>' +
      '</a>' +
    '</article>';
  }

  function videoCard(post) {
    return '<article class="mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-forest/10 bg-forest text-cream shadow-sm">' +
      '<button type="button" data-video="' + esc(post.id) + '" class="group block w-full text-left" aria-label="Putar video: ' + esc(post.title) + '">' +
        '<div class="poci-cover ' + coverClass(post) + ' relative aspect-[9/16]">' +
          '<span class="absolute right-2.5 top-2.5 z-10 rounded-md bg-black/55 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-cream">' + duration(post) + '</span>' +
          '<span class="absolute inset-0 z-10 flex items-center justify-center">' +
            '<span class="grid h-14 w-14 place-items-center rounded-full bg-cream/90 text-forest shadow-lg transition duration-300 group-hover:scale-110">' +
              '<svg viewBox="0 0 24 24" class="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" /></svg>' +
            '</span>' +
          '</span>' +
          '<div class="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 pt-14">' +
            '<p class="text-[11px] font-bold uppercase tracking-widest text-gold">Video</p>' +
            '<h3 class="mt-1 font-display text-lg font-semibold leading-snug text-cream">' + esc(post.title) + '</h3>' +
          '</div>' +
        '</div>' +
      '</button>' +
    '</article>';
  }

  function featuredCard(post) {
    return '<article class="mb-8 overflow-hidden rounded-3xl border border-forest/10 bg-white/80 shadow-soft">' +
      '<a href="' + postUrl(post) + '" class="grid gap-0 lg:grid-cols-2">' +
        '<div class="poci-cover ' + coverClass(post) + ' relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px]">' +
          '<div class="absolute inset-0 flex flex-col justify-between p-6">' +
            '<div class="flex items-center gap-2">' +
              '<span class="rounded-full bg-cream/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest">Pilihan</span>' +
              '<span class="rounded-full border border-cream/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cream/90">Tips</span>' +
            '</div>' +
            '<span class="font-display text-8xl leading-none text-cream/15" aria-hidden="true">' + esc(post.title.charAt(0)) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="flex flex-col justify-center p-6 sm:p-9">' +
          '<h2 class="font-display text-3xl font-semibold leading-tight text-forest sm:text-4xl">' + esc(post.title) + '</h2>' +
          '<p class="mt-4 text-base leading-relaxed text-forest/70">' + esc(post.excerpt) + '</p>' +
          '<div class="mt-5 flex flex-wrap gap-2">' + tagHtml(post.tags) + '</div>' +
          '<div class="mt-6 flex items-center justify-between gap-4 text-xs font-medium text-forest/60">' +
            '<span>' + formatDate(post.date) + ' &middot; ' + readTime(post) + '</span>' +
            '<span class="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream">Baca artikel</span>' +
          '</div>' +
        '</div>' +
      '</a>' +
    '</article>';
  }

  function cardFor(post) {
    if (post.type === 'video') return videoCard(post);
    if (post.type === 'micro') return microCard(post);
    return tipsCard(post);
  }

  /* ---------- filter & pencarian ---------- */
  function matches(post) {
    if (state.type !== 'all' && post.type !== state.type) return false;
    if (!state.q) return true;
    var haystack = [post.title, post.excerpt, post.author, plain(post.body), (post.tags || []).join(' ')].join(' ').toLowerCase();
    return haystack.indexOf(state.q.toLowerCase()) !== -1;
  }

  function updateFilterButtons() {
    filterBtns.forEach(function (btn) {
      var active = btn.getAttribute('data-filter') === state.type;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('bg-forest', active);
      btn.classList.toggle('text-cream', active);
      btn.classList.toggle('border-forest', active);
      btn.classList.toggle('bg-white/70', !active);
      btn.classList.toggle('text-forest', !active);
      btn.classList.toggle('border-forest/15', !active);
    });
  }

  function render() {
    var list = posts.filter(matches);
    var featured = null;

    if (state.type === 'all' && !state.q && list.length) {
      featured = list.filter(function (p) { return p.featured; })[0] || list[0];
    }

    var rest = featured ? list.filter(function (p) { return p.id !== featured.id; }) : list;

    featuredEl.innerHTML = featured ? featuredCard(featured) : '';
    feed.innerHTML = rest.map(cardFor).join('');

    if (emptyEl) emptyEl.classList.toggle('hidden', list.length > 0);

    if (resultInfo) {
      if (state.q) {
        resultInfo.textContent = list.length + ' hasil untuk \u201c' + state.q + '\u201d';
      } else if (state.type !== 'all') {
        resultInfo.textContent = list.length + ' konten ' + LABEL[state.type];
      } else {
        resultInfo.textContent = list.length + ' konten';
      }
    }

    if (clearBtn) clearBtn.classList.toggle('hidden', !state.q);
    updateFilterButtons();
  }

  /* Jumlah per kategori */
  var counts = { all: posts.length, tips: 0, micro: 0, video: 0 };
  posts.forEach(function (p) { if (counts[p.type] != null) counts[p.type] += 1; });
  Object.keys(counts).forEach(function (key) {
    var el = document.querySelector('[data-count="' + key + '"]');
    if (el) el.textContent = String(counts[key]);
  });

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.type = btn.getAttribute('data-filter');
      render();
    });
  });

  if (searchInput) {
    var timer = null;
    searchInput.addEventListener('input', function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        state.q = searchInput.value.trim();
        render();
      }, 140);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      if (searchInput) searchInput.value = '';
      state.q = '';
      render();
      if (searchInput) searchInput.focus();
    });
  }

  var resetBtn = document.getElementById('resetFilters');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state.type = 'all';
      state.q = '';
      if (searchInput) searchInput.value = '';
      render();
    });
  }

  /* ---------- pemutar video ---------- */
  var dialog = document.getElementById('videoDialog');
  var player = document.getElementById('videoPlayer');
  var videoTitle = document.getElementById('videoTitle');
  var videoDesc = document.getElementById('videoDesc');
  var videoMeta = document.getElementById('videoMeta');
  var videoTags = document.getElementById('videoTags');
  var videoShare = document.getElementById('videoShare');
  var videoFallback = document.getElementById('videoFallback');
  var fallbackPath = document.getElementById('fallbackPath');
  var closeVideo = document.getElementById('closeVideo');
  var lastFocus = null;

  function openVideo(id, silent) {
    var post = posts.filter(function (p) { return p.id === id && p.type === 'video'; })[0];
    if (!post || !dialog || !player) return;

    lastFocus = document.activeElement;
    videoTitle.textContent = post.title;
    videoDesc.textContent = post.excerpt;
    videoMeta.textContent = 'Video \u00b7 ' + duration(post) + ' \u00b7 ' + formatDate(post.date);
    videoTags.innerHTML = tagHtml(post.tags);

    var shareUrl = location.origin + location.pathname + '?video=' + encodeURIComponent(post.id);
    if (location.protocol === 'file:') shareUrl = 'post.html?id=' + encodeURIComponent(post.id);
    videoShare.href = 'https://wa.me/?text=' + encodeURIComponent(post.title + ' \u2014 ' + shareUrl);

    if (videoFallback) videoFallback.classList.add('hidden');
    if (fallbackPath) fallbackPath.textContent = post.src;

    player.pause();
    player.src = post.src;
    player.load();
    player.play().catch(function () { /* autoplay boleh ditolak browser */ });

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.documentElement.style.overflow = 'hidden';

    if (!silent) {
      try {
        history.replaceState(null, '', '?video=' + encodeURIComponent(post.id));
      } catch (err) { /* file:// kadang membatasi history */ }
    }
  }

  function closePlayer() {
    if (!dialog) return;
    if (player) {
      player.pause();
      player.removeAttribute('src');
      player.load();
    }
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    try {
      history.replaceState(null, '', location.pathname);
    } catch (err) { /* abaikan */ }
  }

  feed.addEventListener('click', function (event) {
    var trigger = event.target.closest ? event.target.closest('[data-video]') : null;
    if (trigger) openVideo(trigger.getAttribute('data-video'));
  });

  if (featuredEl) {
    featuredEl.addEventListener('click', function (event) {
      var trigger = event.target.closest ? event.target.closest('[data-video]') : null;
      if (trigger) openVideo(trigger.getAttribute('data-video'));
    });
  }

  if (closeVideo) closeVideo.addEventListener('click', closePlayer);

  if (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closePlayer();
    });
    dialog.addEventListener('close', function () {
      if (player) {
        player.pause();
        player.removeAttribute('src');
        player.load();
      }
      document.documentElement.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
      try {
        history.replaceState(null, '', location.pathname);
      } catch (err) { /* abaikan */ }
    });
  }

  if (player && videoFallback) {
    player.addEventListener('error', function () {
      videoFallback.classList.remove('hidden');
    });
  }

  /* Tautan langsung: blog.html?video=id */
  var params = new URLSearchParams(location.search);
  var deepLink = params.get('video');
  if (deepLink) openVideo(deepLink, true);

  render();
})();
