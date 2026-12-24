/* ==========================================================================
   Paramore.Design — Streaming theme: TV-remote keys and small feedback
   Loaded by every streaming page (Base.astro and streaming.astro), before the
   page's own scripts. No dependencies.

   Remote keys
     Arrows          move to the nearest control in that direction
     Space / Enter   open it
     Escape          close what is open, otherwise go back a page

   Browse pages (home, Work, Journal, 404) respond to arrows straight away.
   Reading pages keep normal arrow scrolling for everyone else, and only act
   like a remote once the visitor is using it: they arrived with the keys, they
   pressed left/right, or a control already has keyboard focus.

   Pages opt out with <body data-remote="off"> or a path in OFF below.
   ========================================================================== */
(() => {
  'use strict';

  const OFF = /^\/lehichiropractic/; // client pitches aren't part of the TV
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const trim = (p) => (p.length > 1 ? p.replace(/\/$/, '') : p);
  const path = trim(location.pathname);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const store = (area) => ({
    get(k) { try { return JSON.parse(window[area].getItem(k)); } catch { return null; } },
    set(k, v) { try { window[area].setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
    del(k) { try { window[area].removeItem(k); } catch { /* private mode */ } },
  });
  const session = store('sessionStorage');
  const local = store('localStorage');

  /* ---------- Toast ---------- */
  let toastEl, toastTimer, toastFrom;
  function hideToast() {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    const had = toastEl.contains(document.activeElement);
    toastEl.classList.remove('is-on');
    if (had && toastFrom && toastFrom.isConnected) toastFrom.focus({ preventScroll: true });
  }
  function armToast(ms) {
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      // Never pull it away while someone is on it.
      if (toastEl.matches(':hover, :focus-within')) armToast(2000);
      else hideToast();
    }, ms);
  }
  /** toast('Text', { label, run }, focusButton?) */
  function toast(text, action, takeFocus) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.innerHTML = '<span class="toast__text" role="status"></span><button type="button" class="toast__btn" hidden></button>';
      document.body.append(toastEl);
    }
    const btn = toastEl.lastElementChild;
    if (!toastEl.contains(document.activeElement)) toastFrom = document.activeElement;
    toastEl.firstElementChild.textContent = text;
    btn.hidden = !action;
    if (action) { btn.textContent = action.label; btn.onclick = action.run; }
    void toastEl.offsetWidth; // so the first one animates in too
    toastEl.classList.add('is-on');
    if (action && takeFocus) btn.focus({ preventScroll: true });
    armToast(action ? 9000 : 2600);
  }

  /* ---------- Email links: open the mail app AND offer a copy ---------- */
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
  }
  document.addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!link || e.defaultPrevented) return;
    const address = decodeURIComponent(link.getAttribute('href').slice(7).split('?')[0]);
    const byKey = e.detail === 0;
    toast(address, {
      label: 'Copy email',
      run: async () => {
        const ok = await copyText(address);
        if (toastEl.contains(document.activeElement) && toastFrom) toastFrom.focus({ preventScroll: true });
        toast(ok ? 'Copied' : `Couldn\u2019t copy. It\u2019s ${address}`);
        if (!ok) armToast(9000);
      },
    }, byKey);
  });

  /* ---------- Artwork and reading progress on tiles ---------- */
  const PROGRESS = 'pd-progress'; // { "/projects/mutual": 0.42 }, this browser only
  const progress = () => local.get(PROGRESS) || {};
  const partial = (p) => p > 0.05 && p < 0.95;

  function hrefPath(href) {
    try {
      const u = new URL(href, location.href);
      return u.origin === location.origin ? trim(u.pathname) : null;
    } catch { return null; }
  }
  function decorate(root = document) {
    $$('.nf-tile img', root).forEach((img) => {
      if (img.complete) return;
      img.classList.add('is-loading');
      const done = () => img.classList.remove('is-loading');
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
    const seen = progress();
    $$('.nf-tile', root).forEach((tile) => {
      tile.querySelectorAll('.tile-progress, .tile-progress__text').forEach((n) => n.remove());
      const p = seen[hrefPath(tile.dataset.href || tile.getAttribute('href') || '#')];
      if (!partial(p) || hrefPath(tile.dataset.href || tile.getAttribute('href') || '') === path) return;
      const bar = document.createElement('span');
      bar.className = 'tile-progress';
      bar.setAttribute('aria-hidden', 'true');
      bar.innerHTML = `<i style="width:${Math.round(p * 100)}%"></i>`;
      tile.append(bar);
      // Logo tiles and image tiles both read their name first, then this.
      const text = document.createElement('span');
      text.className = 'tile-progress__text sr-only';
      text.textContent = `, ${Math.round(p * 100)}% read`;
      (tile.querySelector('.nf-tile__title') || tile).append(text);
    });
  }

  const isReading = /^\/(projects\/|blog\/posts\/)/.test(path);
  function trackReading() {
    const fraction = () => {
      const more = document.querySelector('.rows--more') || document.querySelector('.footer');
      const end = (more ? more.getBoundingClientRect().top + scrollY : document.body.scrollHeight) - innerHeight;
      return { end, p: end > 0 ? Math.min(1, scrollY / end) : 1 };
    };
    let moved = false;
    const save = () => {
      if (!moved) return;
      const all = progress();
      all[path] = Number(fraction().p.toFixed(3));
      local.set(PROGRESS, all);
    };

    const saved = progress()[path];
    const nav = performance.getEntriesByType('navigation')[0];
    const fresh = !nav || nav.type === 'navigate';
    if (fresh && !location.hash && partial(saved)) {
      // Wait for the layout above the saved spot, or it lands in the wrong place.
      const go = () => {
        if (scrollY > 40) return; // they already started moving
        scrollTo({ top: fraction().end * saved, behavior: 'instant' });
        toast('Picked up where you left off', {
          label: 'Start over',
          run: () => {
            scrollTo({ top: 0, behavior: calm.matches ? 'instant' : 'smooth' });
            hideToast();
          },
        });
      };
      if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
    }

    let timer;
    addEventListener('scroll', () => {
      moved = true;
      clearTimeout(timer);
      timer = setTimeout(save, 250);
    }, { passive: true });
    addEventListener('pagehide', save);
  }

  /* ---------- Section tabs: sliding underline ---------- */
  function sectionTabs() {
    const nav = document.querySelector('.title-tabs');
    if (!nav) return;
    const tabs = $$('a[href^="#"]', nav)
      .map((a) => ({ a, target: document.getElementById(a.getAttribute('href').slice(1)) }))
      .filter((t) => t.target);
    if (!tabs.length) return;
    const bar = document.createElement('span');
    bar.className = 'title-tabs__bar';
    nav.append(bar);
    let current = null;

    const place = () => {
      if (!current) return;
      bar.style.transform = `translateX(${current.a.offsetLeft}px) scaleX(${current.a.offsetWidth / 100})`;
    };
    const update = () => {
      const line = nav.getBoundingClientRect().bottom + innerHeight * 0.25;
      let next = null;
      tabs.forEach((t) => { if (t.target.getBoundingClientRect().top <= line) next = t; });
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) {
        const last = tabs[tabs.length - 1];
        if (last.target.getBoundingClientRect().top < innerHeight) next = last;
      }
      if (next === current) return;
      const first = !current;
      if (current) current.a.removeAttribute('aria-current');
      current = next;
      bar.classList.toggle('is-on', !!current);
      if (!current) return;
      current.a.setAttribute('aria-current', 'location');
      // Coming from nothing, appear in place instead of flying in from the left.
      bar.classList.toggle('is-placing', first);
      place();
      if (nav.scrollWidth > nav.clientWidth) {
        nav.scrollTo({ left: current.a.offsetLeft - 24, behavior: calm.matches ? 'instant' : 'smooth' });
      }
    };
    let queued = false;
    addEventListener('scroll', () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; update(); });
    }, { passive: true });
    addEventListener('resize', place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    update();
  }

  /* ---------- "← All Work" slides the page back, not forward ---------- */
  document.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
    if (e.target.closest && e.target.closest('a.title-back')) session.set('pd-slide', 'back');
  });

  /* ---------- Tooltip: names on logo tiles ----------
     One label for the whole page. It waits before the first tile, glides
     between tiles while it is showing, and leaves quickly. Screen readers
     already get the name from the tile itself, so this is hidden from them. */
  function tooltips() {
    if (!$$('.nf-tile--logo').length) return;
    const tip = document.createElement('div');
    tip.className = 'tip';
    tip.setAttribute('aria-hidden', 'true');
    document.body.append(tip);
    const nameOf = (el) => (el.getAttribute('aria-label') || '').trim();
    let target = null;
    let timer, frame, last;
    let off = { x: 0, y: 0 }; // distance still to travel from the previous tile
    let at = null;

    const spot = () => {
      const r = target.getBoundingClientRect();
      const half = tip.offsetWidth / 2 + 12;
      return {
        x: Math.min(innerWidth - half, Math.max(half, r.left + r.width / 2)),
        y: r.bottom + 12 + tip.offsetHeight > innerHeight ? r.top - 12 - tip.offsetHeight : r.bottom + 12,
      };
    };
    // Rows slide under the pointer, so follow the tile for as long as it shows.
    const follow = (now) => {
      if (!target || !target.isConnected) { hide(); return; }
      const left = Math.exp(-(now - last) / 55);
      last = now;
      off = { x: off.x * left, y: off.y * left };
      const s = spot();
      at = { x: s.x + off.x, y: s.y + off.y };
      tip.style.translate = `calc(${at.x.toFixed(1)}px - 50%) ${at.y.toFixed(1)}px`;
      frame = requestAnimationFrame(follow);
    };
    function show(el) {
      const showing = tip.classList.contains('is-on');
      target = el;
      tip.textContent = nameOf(el);
      const s = spot();
      off = showing && at && !calm.matches ? { x: at.x - s.x, y: at.y - s.y } : { x: 0, y: 0 };
      last = performance.now();
      cancelAnimationFrame(frame);
      follow(last);
      tip.classList.add('is-on');
    }
    function hide() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      target = null;
      tip.classList.remove('is-on');
    }
    const enter = (el) => {
      if (el === target) { clearTimeout(timer); return; }
      clearTimeout(timer);
      if (tip.classList.contains('is-on')) show(el);
      else timer = setTimeout(show, 300, el);
    };
    // The gap between two tiles shouldn't count as leaving.
    const leave = () => { clearTimeout(timer); timer = setTimeout(hide, 90); };
    const logo = (e) => e.target.closest && e.target.closest('.nf-tile--logo');

    document.addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse') return;
      const el = logo(e);
      if (el) enter(el); else if (target || timer) leave();
    });
    document.documentElement.addEventListener('pointerleave', leave);
    document.addEventListener('focusin', (e) => {
      const el = logo(e);
      if (el && el.matches(':focus-visible')) enter(el); else leave();
    });
    document.addEventListener('focusout', (e) => { if (logo(e)) leave(); });
    addEventListener('pointerdown', hide, true);
    addEventListener('pagehide', hide);
  }

  /* ---------- TV remote ---------- */
  const DIRS = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' };
  const REMOTE = 'pd-remote';     // the visitor is steering with keys (this tab)
  const LAST = 'pd-remote-last';  // { path: key of the control they left from }
  const UP = 'pd-remote-up';
  const remoteOff = () => OFF.test(path) || document.body.dataset.remote === 'off';
  const isBrowse = () => !!document.querySelector('main.rows#rows');
  let steering = !!session.get(REMOTE);

  const setSteering = (on) => {
    if (steering === on) return;
    steering = on;
    session.set(REMOTE, on);
  };
  addEventListener('pointerdown', () => setSteering(false), true);

  // A control is remembered by what it opens and which row it sits in.
  const keyOf = (el) => [
    el.closest('.row__scroller')?.id || '',
    el.dataset.open || el.dataset.p || el.getAttribute('href') || el.id || '',
  ].join('|');

  const overlay = () => document.querySelector('.modal-bg.open, .lightbox.open, dialog[open]');
  const typing = (el) => !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT|AUDIO|VIDEO|IFRAME)$/.test(el.tagName));

  function controls(scope) {
    return $$('a[href], button:not([disabled]), summary, [tabindex="0"]', scope).filter((el) => {
      if (el.matches('.row-arrow, [tabindex="-1"]') || el.closest('.toast, [inert], [hidden]')) return false;
      const r = el.getBoundingClientRect();
      return r.width > 1 && r.height > 1 && getComputedStyle(el).visibility !== 'hidden';
    });
  }

  const navBottom = () => document.getElementById('nfNav')?.getBoundingClientRect().bottom || 0;
  /** Section tabs stuck under the top bar are always on screen, so "up" skips them. */
  const isStuck = (el) => {
    const tabs = el.closest('.title-tabs');
    return !!tabs && scrollY > 40 && tabs.getBoundingClientRect().top <= navBottom() + 24;
  };

  /** Nearest control in a direction: straight-line distance, with drift costing extra. */
  function nearest(from, dir, list) {
    const vertical = dir === 'up' || dir === 'down';
    let best = null;
    let bestScore = Infinity;
    for (const el of list) {
      const r = el.getBoundingClientRect();
      let gap, drift;
      if (vertical) {
        const cy = r.top + r.height / 2;
        if (dir === 'down' ? cy <= from.bottom - 1 : cy >= from.top + 1) continue;
        gap = Math.max(0, dir === 'down' ? r.top - from.bottom : from.top - r.bottom);
        drift = Math.max(0, r.left - from.right, from.left - r.right)
          + Math.abs(r.left - from.left) * 0.15;
        gap *= 3; // finish this line before looking further away
      } else {
        const overlap = Math.min(r.bottom, from.bottom) - Math.max(r.top, from.top);
        if (overlap <= 2) continue; // left/right stays on the same line
        const cx = r.left + r.width / 2;
        if (dir === 'right' ? cx <= from.right - 1 : cx >= from.left + 1) continue;
        gap = Math.max(0, dir === 'right' ? r.left - from.right : from.left - r.right);
        drift = Math.abs((r.top + r.bottom) / 2 - (from.top + from.bottom) / 2);
      }
      const score = gap + drift;
      if (score < bestScore) { best = el; bestScore = score; }
    }
    return best;
  }

  const smooth = () => (calm.matches ? 'instant' : 'smooth');

  /** Focus a control and bring it into view the way a TV row does. */
  function land(el, dir) {
    el.focus({ preventScroll: true, focusVisible: true });
    const box = el.closest('.modal-box');
    if (box) { el.scrollIntoView({ block: 'nearest', behavior: smooth() }); return; }
    if (el.closest('.lightbox')) return;

    const scroller = el.closest('.row__scroller');
    if (scroller) {
      const tiles = [...scroller.children];
      const other = tiles.find((t) => t !== el && !t.matches(':hover'));
      const gap = parseFloat(getComputedStyle(scroller).columnGap) || 0;
      const step = (other || el).offsetWidth + gap;
      const at = tiles.indexOf(el) * step;
      const wide = step * 1.6;
      // Sideways, the focused tile holds still and the row slides under it.
      // From another row, only move if the tile would be cut off.
      if (dir === 'left' || dir === 'right') scroller.scrollTo({ left: at, behavior: smooth() });
      else if (at + wide > scroller.scrollLeft + scroller.clientWidth || at < scroller.scrollLeft) {
        scroller.scrollTo({ left: Math.max(0, at + wide - scroller.clientWidth), behavior: smooth() });
      }
    }
    if (el.closest('.nf-nav, .stage-hero, .title-hero')) { scrollTo({ top: 0, behavior: smooth() }); return; }
    if (isStuck(el)) return;
    const block = scroller ? el.closest('.row') : el;
    const r = block.getBoundingClientRect();
    const top = navBottom() + 24;
    const room = innerHeight - top;
    if (scroller && r.height < room) {
      scrollBy({ top: r.top - top - (room - r.height) / 2, behavior: smooth() });
    } else if (r.top < top || r.bottom > innerHeight - 24) {
      scrollBy({ top: r.top - top - Math.max(0, (room - r.height) / 2), behavior: smooth() });
    }
  }

  function start() {
    const first = document.querySelector('.stage-hero .btn, .title-hero .btn');
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= innerHeight;
    };
    if (first && visible(first)) return first;
    return controls(document.body).find((el) => !el.closest('.nf-nav') && visible(el)) || first;
  }

  /** Returns true when the key was used. */
  function move(dir) {
    const open = overlay();
    const scope = open || document.body;
    const active = document.activeElement;
    const held = active && active !== document.body && scope.contains(active) && !active.closest('.toast') ? active : null;

    if (!held) {
      if (open) { const c = controls(open)[0]; if (c) land(c); return true; }
      if (!isBrowse() && !steering && (dir === 'up' || dir === 'down')) return false;
      const el = start();
      if (!el) return false;
      setSteering(true);
      land(el);
      return true;
    }
    const vertical = dir === 'up' || dir === 'down';
    // Focus left behind by a mouse click isn't a request for remote mode.
    if (vertical && !open && !isBrowse() && !steering && !held.matches(':focus-visible')) return false;
    // A plain scrolling strip (screenshots) keeps its own left/right.
    if (held.matches('[role="region"]') && (dir === 'left' || dir === 'right')) return false;

    setSteering(true);
    const scroller = held.closest('.row__scroller');
    if (scroller && !vertical) {
      const next = dir === 'right' ? held.nextElementSibling : held.previousElementSibling;
      if (next) land(next, dir);
      return true;
    }

    const box = open && open.querySelector('.modal-box');
    const view = box ? box.getBoundingClientRect() : { top: held.closest('.nf-nav') ? 0 : navBottom(), bottom: innerHeight };
    const all = controls(scope).filter((el) => el !== held);
    const inNav = (el) => !!el.closest('.nf-nav');
    const r = held.getBoundingClientRect();

    if (!vertical) {
      const next = nearest(r, dir, all.filter((el) => inNav(el) === inNav(held)));
      if (next) land(next, dir);
      return true;
    }

    // If the page has scrolled past the held control, set off from the edge of the screen.
    let from = r;
    if (!inNav(held) && r.bottom < view.top) from = { left: r.left, right: r.right, top: view.top, bottom: view.top };
    else if (!inNav(held) && r.top > view.bottom) from = { left: r.left, right: r.right, top: view.bottom, bottom: view.bottom };

    // Browse pages can jump to the next shelf below the fold. Reading pages only
    // move to what is on screen and scroll in between, so nothing gets skipped.
    const reach = isBrowse() && !open ? innerHeight : 0;
    const list = all.filter((el) => {
      if (inNav(el) || (isStuck(el) && dir === 'up')) return false;
      const b = el.getBoundingClientRect();
      if (b.bottom > view.bottom + reach || b.top < view.top - reach) {
        // Taller than the screen still counts once its top is showing.
        if (!(b.height > innerHeight * 0.6 && b.top < view.bottom && b.bottom > view.top)) return false;
      }
      const row = el.closest('.row__scroller');
      const mid = b.left + b.width / 2;
      return !row || (mid > 0 && mid < innerWidth);
    });
    const next = nearest(from, dir, list);
    if (next) { land(next, dir); return true; }

    const sign = dir === 'down' ? 1 : -1;
    const pane = box || document.documentElement;
    const at = box ? box.scrollTop : scrollY;
    const max = pane.scrollHeight - (box ? box.clientHeight : innerHeight);
    if (dir === 'up' && !open && at < 40) {
      const tab = document.querySelector('.nf-tab.active') || document.querySelector('.nf-tab');
      if (tab && !inNav(held)) land(tab, dir);
      return true;
    }
    if (sign > 0 ? at < max - 2 : at > 2) {
      (box || window).scrollBy({ top: sign * (box ? box.clientHeight : innerHeight) * 0.6, behavior: smooth() });
    }
    return true;
  }

  const parent = () => {
    if (path.startsWith('/blog/posts/')) return '/blog/';
    if (path.startsWith('/projects/') || path.startsWith('/brands/')) return '/work';
    return '/';
  };
  function back() {
    if (path === '/' || path === '/streaming') {
      const el = document.querySelector('.stage-hero .btn');
      if (el) land(el);
      return;
    }
    let internal = false;
    try { internal = new URL(document.referrer).origin === location.origin; } catch { /* typed or external */ }
    // UP marks a page we climbed to from a direct visit: "back" from there would
    // return to the page just left, so keep climbing instead.
    if (internal && history.length > 1 && session.get(UP) !== path) history.back();
    else { session.set('pd-slide', 'back'); session.set(UP, trim(parent())); location.assign(parent()); }
  }

  function remember(control) {
    // Inside an open window, the page has already said which tile it came from.
    if (!control && overlay()) return;
    const el = control || document.activeElement;
    if (!steering || !el || el === document.body) return;
    const all = session.get(LAST) || {};
    all[path] = keyOf(el);
    session.set(LAST, all);
  }

  /** After a page opens with the remote: back where they were, or on the main button. */
  function resumeFocus(restored) {
    if (!steering || remoteOff() || overlay()) return;
    if (document.activeElement && document.activeElement !== document.body) return;
    const nav = performance.getEntriesByType('navigation')[0];
    const returning = restored || (nav && nav.type === 'back_forward');
    const key = returning && (session.get(LAST) || {})[path];
    const el = key && controls(document.body).find((c) => keyOf(c) === key);
    if (el) land(el);
    else if (scrollY < 40) {
      const s = document.querySelector('.stage-hero .btn, .title-hero .btn') || document.querySelector('.title-back');
      if (s) s.focus({ preventScroll: true, focusVisible: true });
    }
  }

  // Capture phase: runs before a page's own Escape handler closes its window,
  // so one press never closes the window and leaves the page.
  addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.isComposing) return;
    if (remoteOff() || typing(document.activeElement)) return;

    if (e.key === 'Escape') {
      if (e.repeat || document.fullscreenElement) return;
      if (toastEl && toastEl.classList.contains('is-on') && toastEl.contains(document.activeElement)) {
        e.stopPropagation();
        hideToast();
      } else if (!overlay()) {
        e.preventDefault();
        remember();
        back();
      }
      return;
    }
    if (e.key === ' ') {
      const el = document.activeElement;
      if (el && el.matches('a[href]') && (steering || el.matches('.nf-tile, .btn'))) {
        e.preventDefault();
        if (!e.repeat) el.click();
      }
      return;
    }
    const dir = DIRS[e.key];
    if (!dir) return;
    const open = overlay();
    // The picture viewer turns left/right into previous/next itself.
    if (open && open.matches('.lightbox')) return;
    if (move(dir)) e.preventDefault();
  }, true);

  addEventListener('pagehide', () => remember());
  // Restored whole from the browser's back cache: nothing re-runs, so catch up here.
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    steering = !!session.get(REMOTE);
    decorate();
    dispatchEvent(new Event('pd:return')); // lets the homepage put its preview away
    resumeFocus(true);
  });

  window.PD = { toast, decorate, progress, partial, hrefPath, session, remember, calm };

  const boot = () => {
    decorate();
    sectionTabs();
    tooltips();
    if (isReading) trackReading();
    resumeFocus();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
