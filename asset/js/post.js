/* Halaman detail: merender satu tulisan dari asset/data/posts.js */
(function () {
  'use strict';

  var posts = window.POCI_POSTS || [];
  var params = new URLSearchParams(location.search);
  var id = params.get('id');
  var post = posts.filter(function (p) { return p.id === id; })[0];

  var article = document.getElementById('postArticle');
  var notFound = document.getElementById('postNotFound');
  var LABEL = { tips: 'Tips', micro: 'Micro Blog', video: 'Video' };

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
    return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  }

  function duration(secs) {
    var total = Number(secs) || 0;
    return Math.floor(total / 60) + ':' + (total % 60 < 10 ? '0' : '') + (total % 60);
  }

  function metaText(item) {
    if (item.type === 'video') return duration(item.duration) + ' detik';
    if (item.type === 'micro') return 'kurang dari 1 menit';
    var words = plain(item.body).split(/\s+/).length;
    return Math.max(1, Math.round(words / 200)) + ' menit baca';
  }

  function postUrl(item) {
    return 'post.html?id=' + encodeURIComponent(item.id);
  }

  if (!post) {
    if (article) article.classList.add('hidden');
    if (notFound) notFound.classList.remove('hidden');
    var relatedSection = document.getElementById('related');
    if (relatedSection) relatedSection.classList.add('hidden');
    document.title = 'Tulisan tidak ditemukan — Blog VCT Masbagik Baru';
    return;
  }

  document.title = post.title + ' — Blog VCT Masbagik Baru';
  var descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute('content', post.excerpt);

  var typeEl = document.getElementById('postType');
  if (typeEl) {
    typeEl.textContent = LABEL[post.type] || 'Tulisan';
  }

  var titleEl = document.getElementById('postTitle');
  if (titleEl) titleEl.textContent = post.title;

  var excerptEl = document.getElementById('postExcerpt');
  if (excerptEl) excerptEl.textContent = post.excerpt;

  var metaEl = document.getElementById('postMeta');
  if (metaEl) {
    metaEl.innerHTML = '<span>' + formatDate(post.date) + '</span>' +
      '<span aria-hidden="true">&middot;</span>' +
      '<span>' + esc(post.author) + '</span>' +
      '<span aria-hidden="true">&middot;</span>' +
      '<span>' + metaText(post) + '</span>';
  }

  /* Media: sampul untuk tips, pemutar untuk video */
  var mediaEl = document.getElementById('postMedia');
  if (mediaEl) {
    if (post.type === 'video') {
      mediaEl.innerHTML =
        '<div class="relative mx-auto w-fit max-w-full">' +
          '<div class="overflow-hidden rounded-3xl bg-forest shadow-soft">' +
            '<video id="postVideo" class="mx-auto aspect-[9/16] h-[min(70vh,600px)] w-auto max-w-full bg-black object-cover" controls playsinline preload="metadata" src="' + esc(post.src) + '">' +
              'Peramban kamu tidak mendukung pemutar video.' +
            '</video>' +
          '</div>' +
          '<div id="postVideoFallback" class="absolute inset-0 z-10 hidden flex flex-col items-center justify-center gap-2 rounded-3xl bg-forest px-6 text-center">' +
            '<p class="font-display text-lg font-semibold text-cream">Video belum tersedia</p>' +
            '<p class="text-xs leading-relaxed text-cream/70">Letakkan berkas di <span class="rounded bg-cream/10 px-1.5 py-0.5">' + esc(post.src) + '</span></p>' +
            '<p class="text-[11px] text-cream/50">Durasi 30–60 detik &middot; format MP4</p>' +
          '</div>' +
        '</div>';
      var postVideo = document.getElementById('postVideo');
      var postVideoFallback = document.getElementById('postVideoFallback');
      if (postVideo && postVideoFallback) {
        postVideo.addEventListener('error', function () {
          postVideoFallback.classList.remove('hidden');
        });
      }
    } else if (post.type === 'tips') {
      mediaEl.innerHTML =
        '<div class="poci-cover cover-' + esc(post.cover || 'a') + ' relative aspect-[16/8] overflow-hidden rounded-3xl">' +
          '<span class="absolute bottom-4 right-6 font-display text-8xl leading-none text-cream/15" aria-hidden="true">' + esc(post.title.charAt(0)) + '</span>' +
        '</div>';
    }
  }

  var bodyEl = document.getElementById('postBody');
  if (bodyEl) bodyEl.innerHTML = post.body || '<p>' + esc(post.excerpt) + '</p>';

  var tagsEl = document.getElementById('postTags');
  if (tagsEl) {
    tagsEl.innerHTML = (post.tags || []).map(function (tag) {
      return '<span class="rounded-full border border-forest/15 bg-white/60 px-3 py-1 text-xs font-semibold text-forest/70">#' + esc(tag) + '</span>';
    }).join('');
  }

  /* Bagikan */
  var shareUrl = location.href;
  var waBtn = document.getElementById('shareWhatsapp');
  if (waBtn) {
    waBtn.href = 'https://wa.me/?text=' + encodeURIComponent(post.title + ' \u2014 ' + shareUrl);
  }

  var copyBtn = document.getElementById('copyLink');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var original = copyBtn.textContent;
      function done() {
        copyBtn.textContent = 'Tautan tersalin';
        window.setTimeout(function () { copyBtn.textContent = original; }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(done).catch(function () { window.prompt('Salin tautan ini:', shareUrl); });
      } else {
        window.prompt('Salin tautan ini:', shareUrl);
      }
    });
  }

  /* Tulisan terkait */
  var relatedEl = document.getElementById('relatedPosts');
  if (relatedEl) {
    var tags = post.tags || [];
    var related = posts
      .filter(function (p) { return p.id !== post.id; })
      .map(function (p) {
        var score = p.type === post.type ? 1 : 0;
        (p.tags || []).forEach(function (tag) { if (tags.indexOf(tag) !== -1) score += 2; });
        return { post: p, score: score };
      })
      .sort(function (a, b) { return b.score - a.score || String(b.post.date).localeCompare(String(a.post.date)); })
      .slice(0, 3)
      .map(function (item) { return item.post; });

    relatedEl.innerHTML = related.map(function (item) {
      return '<a href="' + postUrl(item) + '" class="group flex flex-col rounded-2xl border border-forest/10 bg-white/70 p-5 transition hover:-translate-y-0.5 hover:shadow-soft">' +
        '<span class="text-[11px] font-bold uppercase tracking-wider text-clay">' + (LABEL[item.type] || 'Tulisan') + '</span>' +
        '<h3 class="mt-2 font-display text-lg font-semibold leading-snug text-forest">' + esc(item.title) + '</h3>' +
        '<span class="mt-auto pt-4 text-xs font-medium text-forest/55">' + formatDate(item.date) + '</span>' +
      '</a>';
    }).join('');

    if (!related.length) {
      var relatedSectionEmpty = document.getElementById('related');
      if (relatedSectionEmpty) relatedSectionEmpty.classList.add('hidden');
    }
  }

  /* Bilah kemajuan baca */
  var progress = document.getElementById('readingProgress');
  if (progress) {
    var update = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var ratio = max > 0 ? doc.scrollTop / max : 0;
      progress.style.width = Math.min(100, Math.max(0, ratio * 100)) + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();
