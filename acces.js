/* Ouvre un module acheté. Placé tout en haut de la page, avant le reste.
   Sans achat : il ne fait rien, la page gratuite s'affiche comme d'habitude.
   Avec un achat : il arrête la page gratuite, demande le module au serveur avec le ticket de l'appareil, et l'affiche à la place. */
(() => {
  if (window.PAYE) return;
  const m = document.currentScript.dataset.m, S = 'https://montype.mezusky.workers.dev';
  const lit = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, met = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  let a = lit('mt-acces'); const code = lit('mt-code');
  if (!a || !code || a.c !== code.slice(-4)) return;
  const veut = (d) => m === 'espace' ? d.length : m === 'ciel' ? ['ciel', 'planetes', 'animaux', 'abo'].some((k) => d.includes(k)) : d.includes(m);
  if (!Array.isArray(a.d) || !veut(a.d)) return;
  try { if (sessionStorage.getItem('mt-gratuit')) { sessionStorage.removeItem('mt-gratuit'); return; } } catch {}
  document.write('<plaintext style="display:none">');
  const o = document.createElement('div');
  o.style.cssText = 'position:fixed;inset:0;z-index:99;background:#260b16;color:#ffe9e2;display:grid;place-content:center;justify-items:center;gap:18px;padding:24px;text-align:center;font:700 21px/1.35 system-ui,sans-serif';
  o.innerHTML = '<p role="status" style="margin:0;max-width:30ch">Bob cherche tes clés…</p>';
  (document.body || document.documentElement).append(o);
  const prend = async (f) => { const r = await fetch(S + '/payant/' + f + '?j=' + encodeURIComponent(a.j)); if (!r.ok) throw r.status; return r.text(); };
  const ticket = async () => {
    const r = await (await fetch(S + '/achat/ouvre', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code }) })).json();
    if (r.ok) { a = r.d.length ? { d: r.d, j: r.j, fin: r.fin, c: code.slice(-4) } : null; met('mt-acces', a); return true; }
    if (r.erreur === 'inconnu') { a = null; met('mt-acces', null); return true; }
    throw r.erreur || 'non';
  };
  const colle = (t) => '<script>' + t.replace(/<\/script/gi, '<\\/script') + '<\/script>';
  const met2 = (s, re, f) => { if (!re.test(s)) throw 'page'; return s.replace(re, f); };
  const page = async () => {
    const publique = () => fetch(location.pathname, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw r.status; return r.text(); });
    if (m === 'ciel') {
      // Les planètes et l'abonnement sont des pages entières. Les animaux sont un texte en plus, glissé dans la page.
      const f = [(a.d.includes('planetes') || a.d.includes('ciel')) && 'ciel', a.d.includes('abo') && 'abo'].filter(Boolean).join('-');
      const [s, an] = await Promise.all([f ? prend('ciel/' + f + '.txt') : publique(), a.d.includes('animaux') ? prend('ciel/animaux.js') : '']);
      return an ? met2(s, /<script src="chinois\.js"><\/script>/, (x) => colle(an) + x) : s;
    }
    const [h, ...L] = await Promise.all([publique(),
      ...(m === 'villa' ? [prend('villa/saison.js'), prend('villa/voix.js')] : m === 'lettres' ? [prend('lettres/lettres.js'), prend('lettres/metiers.js').catch(() => '')] : [a.d.includes('lettres') ? prend('lettres/lettres.js') : '', a.d.includes('bilan') ? prend('espace/bilan.js') : ''])]);
    if (m === 'villa') return met2(met2(h, /<script src="debut3\.js"><\/script>/, () => ''), /<script src="voix\.js"><\/script>/, (x) => colle(L[0]) + x + colle(L[1]));
    const s = L[0] ? met2(h, /<script src="[^"]*lettres\.js"><\/script>/, () => colle(L[0])) : h;
    if (m === 'lettres' && L[1]) return met2(s, /<script src="metiers\.js"><\/script>/, () => colle(L[1]));
    return m === 'espace' && L[1] ? met2(s, /<script src="espace\.js"><\/script>/, (x) => x + colle(L[1])) : s;
  };
  const libre = () => { try { sessionStorage.setItem('mt-gratuit', '1'); } catch {} location.reload(); };
  (async () => {
    try {
      let neuf = false;
      if (!(a.fin > Date.now() + 36e5)) { await ticket(); neuf = true; }
      if (!a || !veut(a.d)) return location.reload();
      let h;
      try { h = await page(); } catch (e) { if (e !== 403 || neuf) throw e; await ticket(); if (!a || !veut(a.d)) return location.reload(); h = await page(); }
      window.PAYE = { m, d: a.d, u: (f) => S + '/payant/villa/' + f + '?j=' + encodeURIComponent(a.j) };
      document.open(); document.write(h); document.close();
    } catch (e) {
      o.innerHTML = '<p style="margin:0;max-width:32ch">Pas de panique.</p><p style="margin:0;font-weight:400;max-width:32ch">Ton achat est bien enregistré, et il t’attend. C’est juste la porte qui coince. Réessaie dans une minute.</p><button data-r style="font:inherit;border:0;border-radius:99px;min-height:54px;padding:10px 28px;background:#d92b4b;color:#fff;cursor:pointer">Réessayer</button><button data-l style="font:inherit;border:0;border-radius:99px;min-height:50px;padding:8px 24px;background:#5a2a3a;color:#ffe9e2;cursor:pointer">Voir la version gratuite</button><p style="margin:0;font-size:17px;font-weight:400;max-width:34ch">Si ça dure : contact.mezusky@gmail.com' + (/^MT-[A-Z0-9-]{9}$/.test(lit('mt-num') || '') ? ', avec ton numéro client ' + lit('mt-num') : '') + '</p>';
      o.querySelector('[data-r]').onclick = () => location.reload(); o.querySelector('[data-l]').onclick = libre;
    }
  })();
})();
