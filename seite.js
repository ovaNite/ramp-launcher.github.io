// RAMPE Website. Lädt nichts von fremden Servern
{
  const $ = s => document.querySelector(s), kopf = $('header'), leiste = $('.reiter'), bild = $('#ansicht img'), text = $('#ansicht figcaption');
  const fest = () => kopf.classList.toggle('fest', scrollY > 24); addEventListener('scroll', fest, { passive: true }); fest();

  const ansichten = [
    ['Start', 'start', 'Startseite von RAMPE mit SLIDESHOT und Neuigkeiten', 'Neuigkeiten aus deinen Spielen, und mit einem Klick geht es dort weiter, wo du aufgehört hast.'],
    ['Bibliothek', 'bibliothek', 'Bibliothek mit den Umschlägen beider Spiele', 'Alle Spiele mit Umschlag und Spielzeit. Auch Programme von deinem PC lassen sich hinzufügen.'],
    ['Downloads', 'downloads', 'Laufender Download mit Geschwindigkeitskurve', 'Tempo, Restzeit und wie viel schon da war. Anhalten geht jederzeit.'],
    ['Updates', 'updates', 'Updates-Seite mit dem nächsten Termin am Freitag', 'Was am Freitag kommt, steht hier schon vorher.'],
    ['Entwickler', 'entwickler', 'Formular zum Veröffentlichen eines eigenen Spiels', 'Eigenes Spiel gebaut? Ordner wählen, Umschlag dazu, und RAMPE macht ein Paket daraus.']
  ];
  const knoepfe = ansichten.map(([name], i) => { const b = document.createElement('button'); b.type = 'button'; b.id = 'r' + i; b.role = 'tab'; b.setAttribute('aria-controls', 'ansicht'); b.textContent = name; b.onclick = () => zeig(i); leiste.append(b); return b; });
  function zeig(i, fokus) {
    const [, datei, alt, satz] = ansichten[i]; knoepfe.forEach((b, k) => { b.setAttribute('aria-selected', k == i); b.tabIndex = k == i ? 0 : -1; });
    bild.src = `bilder/fenster-${datei}.webp`; bild.alt = alt; text.textContent = satz; $('#ansicht').setAttribute('aria-labelledby', 'r' + i); if (fokus) knoepfe[i].focus();
  }
  leiste.addEventListener('keydown', e => { const i = knoepfe.indexOf(document.activeElement), n = knoepfe.length, z = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key]; if (i < 0 || z === undefined) return; e.preventDefault(); zeig(z, true); });
  zeig(0);

  // download/stand.json beschreibt den Installer. Fehlt sie, bleibt "kommt bald" stehen
  fetch('download/stand.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).then(s => {
    if (!/^https:\/\/github\.com\/ramp-launcher\/[\w./-]+\.exe$/.test(s.adresse) || !/^[0-9a-f]{64}$/i.test(s.sha256)) return;
    const a = document.createElement('a'), p = document.createElement('p'), q = document.createElement('p'), c = document.createElement('code');
    a.className = 'knopf'; a.href = s.adresse; a.textContent = 'RAMPE herunterladen'; p.textContent = `Version ${s.version}, ${(s.groesse / 1e6).toLocaleString('de-DE', { maximumFractionDigits: 1 })} MB`;
    q.textContent = 'Prüfsumme (SHA-256)'; c.textContent = s.sha256.toLowerCase(); q.append(c); $('#stand').replaceChildren(a, p, q);
  }).catch(() => {});
}
