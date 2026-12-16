// Informes de ejemplo. Reglas, puntos y acciones son los que aplica Rusticida.
const REPORTS = {
  pdf: {
    score: 50, level: 'mid', verdict: 'Sospechoso', rule: 'PE.ExtensionFalsa',
    why: 'Es un programa ejecutable, pero se presenta como .pdf.',
    action: 'Te avisa y lo deja en su sitio para que lo revises.',
  },
  ps1: {
    score: 60, level: 'mid', verdict: 'Sospechoso', rule: 'PowerShell_Download_Execute',
    why: 'Descarga código de Internet y lo ejecuta en memoria.',
    action: 'Te avisa y lo deja en su sitio: algunos instaladores legítimos también lo hacen.',
  },
  bat: {
    score: 80, level: 'high', verdict: 'Malicioso', rule: 'Ransomware_Recovery_Sabotage',
    why: 'Destruye copias de seguridad y opciones de recuperación, algo típico del ransomware.',
    action: 'Lo aísla en cuarentena, si la tienes activada.',
  },
  js: {
    score: 60, level: 'mid', verdict: 'Sospechoso', rule: 'Code_Executes_Encoded_Text',
    why: 'Descifra un texto oculto y lo ejecuta como código.',
    action: 'Te avisa y lo deja en su sitio: conviene leerlo antes de usarlo.',
  },
  jpg: {
    score: 0, level: 'low', verdict: 'Limpio', rule: 'Sin indicios',
    why: 'Es una imagen normal. No coincide con ninguna firma ni regla.',
    action: 'No hace nada ni te molesta.',
  },
};

const $ = (id) => document.getElementById(id);
const buttons = document.querySelectorAll('[data-f]');

buttons.forEach((button) => button.addEventListener('click', () => {
  const r = REPORTS[button.dataset.f];
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  for (const key of ['verdict', 'score', 'rule', 'why', 'action']) $(key).textContent = r[key];
  $('report').className = `report ${r.level}`;
  $('marker').style.left = `${r.score}%`;
}));

// ---------- Menú ----------
const menu = $('menu');
const nav = $('nav');

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) toggleMenu(false); });
document.addEventListener('click', (e) => { if (!e.target.closest('.top')) toggleMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

// Señala en el menú la sección que se está leyendo.
const links = [...nav.querySelectorAll('a:not(.nav-get)')];
const seen = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const link = links.find((a) => a.hash === `#${target.id}`);
    if (isIntersecting) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}, { rootMargin: '-35% 0px -64% 0px' });
links.forEach((a) => seen.observe(document.querySelector(a.hash)));

// ---------- Descarga desde un teléfono ----------
if (/Android/i.test(navigator.userAgent)) {
  $('apk').classList.remove('second');
  $('exe').classList.add('second');
  $('exe').before($('apk'));
  $('get-note').innerHTML = 'Beta gratuita, 1 MB. Para Android 8 o posterior.<br><a href="#android">Cómo instalarla</a>';
} else if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
  // Ahí no se puede instalar: lo útil es mandarse el enlace al ordenador.
  const share = $('share');
  const download = $('exe');
  const note = $('get-note');
  share.hidden = false;
  download.classList.add('second');
  share.after(download, $('apk'));
  note.firstChild.textContent = 'Rusticida es para Windows y Android: ábrela desde tu ordenador. Beta gratuita.';
  share.addEventListener('click', async () => {
    const url = 'https://ulopez293.github.io/rusticida/';
    try {
      if (navigator.share) await navigator.share({ title: 'Rusticida', url });
      else {
        await navigator.clipboard.writeText(url);
        share.textContent = 'Enlace copiado';
      }
    } catch (e) {
      // Cerrar el menú de compartir no es un fallo.
      if (e.name !== 'AbortError') share.textContent = 'ulopez293.github.io/rusticida';
    }
  });
}
