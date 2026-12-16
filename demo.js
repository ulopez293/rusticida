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
