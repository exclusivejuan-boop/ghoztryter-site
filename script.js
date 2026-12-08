(function () {
  'use strict';

  /* ==========================================================
     GHOZT FM playlist settings
     Paste the Spotify playlist ID between the quotes, e.g.
       const GHOZT_FM_SPOTIFY_PLAYLIST_ID = '37i9dQZF1DXcF6B6QPhFDv';
     (from the playlist link: open.spotify.com/playlist/<ID>)
     Optional YouTube playlist ID (youtube.com/playlist?list=<ID>). Leave empty to
     keep the YouTube playlist button hidden.
     ========================================================== */
  const GHOZT_FM_SPOTIFY_PLAYLIST_ID = '3mcJCUcxyWxYxGGFax2dXi';
  const GHOZT_FM_YOUTUBE_PLAYLIST_ID = '';

  function setupRadio() {
    var slot = document.getElementById('radioSlot');
    if (!slot) return;
    var sp = (GHOZT_FM_SPOTIFY_PLAYLIST_ID || '').trim();
    var yt = (GHOZT_FM_YOUTUBE_PLAYLIST_ID || '').trim();
    var spBtn = document.getElementById('followSpotify');
    var ytBtn = document.getElementById('followYouTube');
    if (sp && spBtn) spBtn.href = 'https://open.spotify.com/playlist/' + encodeURIComponent(sp);
    if (yt && ytBtn) { ytBtn.href = 'https://www.youtube.com/playlist?list=' + encodeURIComponent(yt); ytBtn.hidden = false; }

    if (sp) {
      slot.innerHTML = '<iframe title="Ghozt FM playlist on Spotify" src="https://open.spotify.com/embed/playlist/' +
        encodeURIComponent(sp) + '?utm_source=generator&theme=0" width="100%" height="380" frameborder="0" loading="lazy" ' +
        'allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>';
      slot.classList.add('has-embed');
    } else if (yt) {
      slot.innerHTML = '<iframe title="Ghozt FM playlist on YouTube" src="https://www.youtube-nocookie.com/embed/videoseries?list=' +
        encodeURIComponent(yt) + '" width="100%" height="380" frameborder="0" loading="lazy" ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
      slot.classList.add('has-embed');
    } else {
      slot.innerHTML =
        '<div class="slot-placeholder">' +
          '<span class="slot-tag">Placeholder embed slot</span>' +
          '<svg class="slot-ico" aria-hidden="true"><use href="#i-radio"/></svg>' +
          '<p class="slot-title">Ghozt FM playlist coming soon</p>' +
          '<p class="slot-text">The Spotify playlist player will appear here once the Ghozt FM playlist is created. ' +
          'Add its ID in <code>script.js</code> &rarr; <code>GHOZT_FM_SPOTIFY_PLAYLIST_ID</code>.</p>' +
        '</div>';
    }
  }
  setupRadio();

  // Mobile menu
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  // YouTube facade: load the player only after a tap (keeps the page fast)
  document.querySelectorAll('.yt-facade').forEach(function (el) {
    el.addEventListener('click', function () {
      var id = el.getAttribute('data-yt');
      var title = el.getAttribute('data-title') || 'Video';
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      f.title = title;
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      el.replaceWith(f);
    });
  });

  // Gallery lightbox
  var lb = document.getElementById('lightbox');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('.lb-cap');
    document.querySelectorAll('.gal-item').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        lbImg.src = a.getAttribute('data-full');
        var img = a.querySelector('img');
        lbImg.alt = img ? img.alt : '';
        lbCap.textContent = a.getAttribute('data-cap') || '';
        lb.showModal();
      });
    });
    lb.querySelector('.lb-close').addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  }

  // Demo forms (not connected to any service)
  function demoForm(id, message) {
    var form = document.getElementById(id);
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = form.querySelector('.form-note');
      if (!form.checkValidity()) { form.reportValidity(); return; }
      note.textContent = message;
    });
  }
  demoForm('summonForm', 'Thanks! This demo form isn’t connected yet, so your request wasn’t sent.');
  demoForm('joinForm', 'Thanks! This demo form isn’t connected yet, so your email wasn’t saved.');

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
