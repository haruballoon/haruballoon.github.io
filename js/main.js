/* =========================================================
   Haru. EVENT BALLOON — main.js
   ========================================================= */
(function () {
  'use strict';

  /* ---------- header state ---------- */
  var header = document.getElementById('siteHeader');
  var onScroll = function () {
    if (window.scrollY > 12) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav ---------- */
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  function closeNav() {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '메뉴 열기');
  }

  navToggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  });

  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') closeNav();
  });

  /* ---------- reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- gallery filter ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#galleryGrid .card'));

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      var cat = btn.getAttribute('data-filter');
      cards.forEach(function (card) {
        var show = cat === 'all' || card.getAttribute('data-cat') === cat;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-in');
      });
    });
  });

  /* ---------- lightbox ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbVideo = document.getElementById('lbVideo');
  var lbTitle = document.getElementById('lbTitle');
  var lbSub = document.getElementById('lbSub');
  var lbCount = document.getElementById('lbCount');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var list = [];
  var index = 0;
  var lastFocus = null;

  function visibleCards() {
    return cards.filter(function (c) { return !c.classList.contains('is-hidden'); });
  }

  function stopVideo() {
    if (!lbVideo) return;
    lbVideo.pause();
    lbVideo.hidden = true;
    lbVideo.removeAttribute('src');
    lbVideo.removeAttribute('poster');
    lbVideo.load();
  }

  function render() {
    var card = list[index];
    if (!card) return;
    var videoSrc = card.getAttribute('data-video');

    if (videoSrc) {
      lbImg.hidden = true;
      lbImg.removeAttribute('src');
      lbImg.alt = '';
      lbVideo.hidden = false;
      lbVideo.setAttribute('poster', card.getAttribute('data-poster') || '');
      lbVideo.setAttribute('src', videoSrc);
      var play = lbVideo.play();
      if (play && play.catch) play.catch(function () {});
    } else {
      stopVideo();
      lbImg.hidden = false;
      lbImg.src = card.getAttribute('data-src');
      lbImg.alt = card.querySelector('img') ? card.querySelector('img').alt : '';
    }

    lbTitle.textContent = card.getAttribute('data-title') || '';
    lbSub.textContent = card.getAttribute('data-sub') || '';
    lbCount.textContent = (index + 1) + ' / ' + list.length;
  }

  function openLightbox(card) {
    list = visibleCards();
    index = list.indexOf(card);
    if (index < 0) index = 0;
    lastFocus = document.activeElement;
    render();
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
    stopVideo();
    setTimeout(function () {
      lb.hidden = true;
      lbImg.src = '';
    }, 320);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function step(dir) {
    if (!list.length) return;
    index = (index + dir + list.length) % list.length;
    render();
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () { openLightbox(card); });
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', function () { step(-1); });
  lbNext.addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') { closeLightbox(); }
    else if (e.key === 'ArrowLeft') { step(-1); }
    else if (e.key === 'ArrowRight') { step(1); }
  });

  /* touch swipe */
  var touchX = null;
  lb.addEventListener('touchstart', function (e) {
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1);
    touchX = null;
  }, { passive: true });

  /* ---------- phrase tabs ---------- */
  var ptabs = Array.prototype.slice.call(document.querySelectorAll('.ptab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.ppanel'));

  ptabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      ptabs.forEach(function (t) {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      var group = tab.getAttribute('data-group');
      panels.forEach(function (p) {
        p.classList.toggle('is-active', p.getAttribute('data-group') === group);
      });
    });
  });

  /* ---------- copy phrases ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2000);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        resolve();
      } catch (err) { reject(err); }
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('.chip'), function (chip) {
    chip.addEventListener('click', function () {
      var text = chip.getAttribute('data-copy') || chip.textContent.trim();
      copyText(text).then(function () {
        showToast('문구를 복사했어요 · ' + text);
      }).catch(function () {
        showToast('복사가 안 되면 문구를 길게 눌러 선택해 주세요');
      });
    });
  });

  /* ---------- year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
