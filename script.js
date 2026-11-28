// GuildOp · Interacciones locales de la Landing Page
// No conecta con Discord, IA, servicios de pago ni servidores externos.

const menuToggle = document.querySelector('#menuToggle');
const mainNav = document.querySelector('#mainNav');
const navLinks = [...document.querySelectorAll('.nav-link')];
const planDialog = document.querySelector('#planDialog');
const dialogTitle = document.querySelector('#dialogTitle');
const dialogDescription = document.querySelector('#dialogDescription');
const shareButton = document.querySelector('#shareButton');
const shareFeedback = document.querySelector('#shareFeedback');

function closeMenu() {
  mainNav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
}

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
});

navLinks.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

// La sección visible se destaca en el menú.
const sections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach(link => {
      const selected = link.getAttribute('href') === `#${visible.target.id}`;
      link.classList.toggle('is-active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-18% 0px -50% 0px', threshold: [0, 0.15, 0.4] });
  sections.forEach(section => observer.observe(section));
}

const planDetails = {
  free: {
    name: 'Plan Free',
    description: 'Diseño inicial para consultar actividad básica, vincular servidores autorizados y administrar accesos de GuildOp. Los límites específicos deberán definirse y comprobarse durante el desarrollo.'
  },
  premium: {
    name: 'Plan Premium',
    description: 'Propuesta de suscripción con mayores capacidades de análisis mediante IA, consultas y exportación de reportes. Los precios y cuotas definitivos aún no han sido establecidos.'
  }
};

document.querySelectorAll('[data-plan]').forEach(button => {
  button.addEventListener('click', () => {
    const plan = planDetails[button.dataset.plan];
    if (!plan) return;
    dialogTitle.textContent = plan.name;
    dialogDescription.textContent = plan.description;
    if (typeof planDialog.showModal === 'function') planDialog.showModal();
    else planDialog.setAttribute('open', '');
  });
});

function closeDialog() {
  if (typeof planDialog.close === 'function') planDialog.close();
  else planDialog.removeAttribute('open');
}
document.querySelector('#dialogClose').addEventListener('click', closeDialog);
document.querySelector('#dialogOkay').addEventListener('click', closeDialog);
planDialog.addEventListener('click', event => {
  if (event.target === planDialog) closeDialog();
});

// Compartir solamente el enlace de la página; no envía datos personales.
shareButton.addEventListener('click', async () => {
  const url = window.location.href.split('#')[0];
  let copied = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
      copied = true;
    } else {
      const temp = document.createElement('textarea');
      temp.value = url;
      temp.style.position = 'fixed';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      copied = document.execCommand('copy');
      temp.remove();
    }
  } catch (error) {
    copied = false;
  }
  shareFeedback.textContent = copied ? 'Enlace copiado. Ya puedes compartirlo.' : 'No se pudo copiar automáticamente. Copia la dirección desde el navegador.';
});

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
