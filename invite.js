/* زرار "📨 دعوة": لينك الأبلكيشن + QR + كارت دعوة جاهز للمشاركة.
   اختياري على تاج السكريبت: data-url (لينك غير لينك الصفحة)، data-name (اسم الأبلكيشن)، data-pos="top" */
(function () {
  if (window.__inviteReady) return; window.__inviteReady = true;
  const me = document.currentScript || document.querySelector('script[src*="invite.js"]');
  const base = me ? me.src.replace(/invite\.js.*$/, '') : '';
  const opt = k => me && me.dataset ? me.dataset[k] : '';
  const AR = (document.documentElement.dir || document.body.dir || '') === 'rtl' || /^ar/.test(document.documentElement.lang || '') || !/^en/.test(document.documentElement.lang || 'ar');
  const T = AR ? { btn: '📨 دعوة', title: 'دعوة', hint: 'ابعت اللينك أو خلّيه يصوّر الكود بكاميرا الموبايل', copy: '📋 نسخ اللينك', copied: '✔ اتنسخ اللينك', share: '📤 ابعت اللينك', card: '🖼 ابعت كارت الدعوة', save: '⬇ حفظ الكارت', close: 'إغلاق', scan: 'امسح الكود أو افتح اللينك', inv: 'دعوة للدخول على', msg: 'ادخل على' }
                 : { btn: '📨 Invite', title: 'Invite', hint: 'Send the link, or let them scan the code with their phone camera', copy: '📋 Copy link', copied: '✔ Link copied', share: '📤 Send link', card: '🖼 Send invite card', save: '⬇ Save card', close: 'Close', scan: 'Scan the code or open the link', inv: 'You are invited to', msg: 'Open' };
  const url = () => opt('url') || (location.origin + location.pathname.replace(/index\.html$/, ''));
  const appName = () => opt('name') || (document.querySelector('meta[name="application-name"]') || {}).content || document.title.split(/[—|–-]/)[0].trim() || 'App';
  const theme = () => (document.querySelector('meta[name="theme-color"]') || {}).content || '#2f5f8f';
  const icon = () => { const l = document.querySelector('link[rel="apple-touch-icon"]') || document.querySelector('link[rel~="icon"]'); return l ? l.href : ''; };

  const css = document.createElement('style');
  css.textContent = `
  .inv-fab{position:fixed;top:${opt('pos') === 'top' ? '70px' : '46%'};left:0;z-index:9998;border:0;border-radius:0 14px 14px 0;padding:8px 7px 8px 5px;font:700 11px 'Cairo',Tahoma,sans-serif;line-height:1.2;color:#fff;background:var(--inv-c);box-shadow:0 6px 16px -8px #0009;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;opacity:.92}
  .inv-fab b{font-size:18px;line-height:1}
  .inv-bg{position:fixed;inset:0;z-index:9999;background:#0007;display:flex;align-items:center;justify-content:center;padding:14px}
  .inv-box{background:#fff;color:#1f2a26;border-radius:20px;max-width:380px;width:100%;max-height:94vh;overflow:auto;padding:18px;font-family:'Cairo',Tahoma,sans-serif;text-align:center;direction:${AR ? 'rtl' : 'ltr'}}
  .inv-box h3{margin:0 0 2px;font-size:19px}.inv-box p{margin:0 0 10px;color:#5d6b65;font-size:13px}
  .inv-qr{display:flex;justify-content:center;margin:6px 0 10px}.inv-qr img{width:210px;height:210px;image-rendering:pixelated;border-radius:10px}
  .inv-link{direction:ltr;background:#f2f5f4;border-radius:10px;padding:8px;font-size:12.5px;word-break:break-all;margin-bottom:10px;user-select:all}
  .inv-b{display:block;width:100%;border:0;border-radius:12px;padding:11px;margin:6px 0;font:700 14.5px 'Cairo',Tahoma,sans-serif;cursor:pointer;color:#fff;background:var(--inv-c)}
  .inv-b.l{background:#eef2f1;color:#1f2a26}
  @media print{.inv-fab{display:none}}`;
  document.head.appendChild(css);

  let qrReady = null;
  const loadQR = () => qrReady || (qrReady = new Promise((ok, no) => { if (window.qrcode) return ok(); const s = document.createElement('script'); s.src = base + 'invite-qr.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }));
  const qrCanvas = (text, size) => { const q = window.qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(), m = 2, cell = Math.floor(size / (n + m * 2)), c = document.createElement('canvas'); c.width = c.height = cell * (n + m * 2); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#111'; for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) x.fillRect((k + m) * cell, (r + m) * cell, cell, cell); return c; };
  const toast = t => { const d = document.createElement('div'); d.textContent = t; d.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#1f2a26;color:#fff;padding:8px 16px;border-radius:12px;z-index:10000;font:600 14px Cairo,Tahoma,sans-serif'; document.body.appendChild(d); setTimeout(() => d.remove(), 1800); };
  const img = src => new Promise(ok => { if (!src) return ok(null); const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

  async function card(){
    await loadQR();
    const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    try { await document.fonts.load('700 60px Cairo'); } catch (e) {}
    const col = theme(); const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, col); g.addColorStop(1, '#16212b'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect ? x.roundRect(90, 300, W - 180, 900, 48) : x.rect(90, 300, W - 180, 900); x.fill();
    const ic = await img(icon()); if (ic) { x.save(); x.beginPath(); x.roundRect ? x.roundRect(W / 2 - 80, 70, 160, 160, 36) : x.rect(W / 2 - 80, 70, 160, 160); x.clip(); x.drawImage(ic, W / 2 - 80, 70, 160, 160); x.restore(); }
    x.textAlign = 'center'; x.direction = AR ? 'rtl' : 'ltr'; x.fillStyle = '#fff';
    x.font = "600 38px Cairo, Tahoma, sans-serif"; x.fillText(T.inv, W / 2, ic ? 275 : 200);
    x.fillStyle = '#1f2a26'; let fs = 64; x.font = `800 ${fs}px Cairo, Tahoma, sans-serif`; while (x.measureText(appName()).width > W - 260 && fs > 30) { fs -= 4; x.font = `800 ${fs}px Cairo, Tahoma, sans-serif`; } x.fillText(appName(), W / 2, 400);
    const q = qrCanvas(url(), 560); x.imageSmoothingEnabled = false; x.drawImage(q, (W - 560) / 2, 450, 560, 560);
    x.fillStyle = '#5d6b65'; x.font = "600 34px Cairo, Tahoma, sans-serif"; x.fillText(T.scan, W / 2, 1075);
    x.direction = 'ltr'; x.fillStyle = col; let us = 30; x.font = `700 ${us}px Tahoma, sans-serif`; while (x.measureText(url()).width > W - 240 && us > 16) { us -= 2; x.font = `700 ${us}px Tahoma, sans-serif`; } x.fillText(url(), W / 2, 1140);
    return new Promise(ok => c.toBlob(ok, 'image/png'));
  }

  async function open(){
    const bg = document.createElement('div'); bg.className = 'inv-bg'; bg.style.setProperty('--inv-c', theme());
    bg.innerHTML = `<div class="inv-box" role="dialog" aria-label="${T.title}"><h3>📨 ${T.title} — ${appName().replace(/</g, '&lt;')}</h3><p>${T.hint}</p>
      <div class="inv-qr">…</div><div class="inv-link"></div>
      <button class="inv-b" data-a="share">${T.share}</button><button class="inv-b" data-a="card">${T.card}</button>
      <button class="inv-b l" data-a="copy">${T.copy}</button><button class="inv-b l" data-a="save">${T.save}</button><button class="inv-b l" data-a="x">${T.close}</button></div>`;
    bg.querySelector('.inv-link').textContent = url();
    document.body.appendChild(bg);
    bg.onclick = async e => {
      if (e.target === bg) return bg.remove();
      const a = e.target.dataset && e.target.dataset.a; if (!a) return;
      if (a === 'x') return bg.remove();
      if (a === 'copy') { try { await navigator.clipboard.writeText(url()); } catch (x) { const t = document.createElement('textarea'); t.value = url(); document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); } return toast(T.copied); }
      if (a === 'share') { const text = T.msg + ' ' + appName() + ': ' + url(); if (navigator.share) { try { await navigator.share({ title: appName(), text: T.msg + ' ' + appName(), url: url() }); } catch (x) {} } else location.href = 'https://wa.me/?text=' + encodeURIComponent(text); return; }
      if (a === 'card' || a === 'save') {
        const b = await card(); if (!b) return; const f = new File([b], 'invite-' + appName().replace(/\s+/g, '-') + '.png', { type: 'image/png' });
        if (a === 'card' && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], text: T.msg + ' ' + appName() + ': ' + url() }); } catch (x) {} return; }
        const l = document.createElement('a'); l.href = URL.createObjectURL(b); l.download = f.name; document.body.appendChild(l); l.click(); setTimeout(() => { URL.revokeObjectURL(l.href); l.remove(); }, 2000);
      }
    };
    try { await loadQR(); const q = qrCanvas(url(), 420), i = new Image(); i.src = q.toDataURL(); i.alt = 'QR'; const box = bg.querySelector('.inv-qr'); box.innerHTML = ''; box.appendChild(i); } catch (e) { bg.querySelector('.inv-qr').textContent = ''; }
  }
  window.openInvite = open; window.inviteCard = card;
  function addFab(){ if (document.querySelector('.inv-fab') || opt('fab') === 'off') return; const b = document.createElement('button'); b.className = 'inv-fab'; b.type = 'button'; b.innerHTML = '<b>📨</b>' + T.btn.replace('📨 ', ''); b.setAttribute('aria-label', T.btn); b.style.setProperty('--inv-c', theme()); b.onclick = open; document.body.appendChild(b); }
  if (document.body) addFab(); else document.addEventListener('DOMContentLoaded', addFab);
})();
