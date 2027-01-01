const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
const header = document.querySelector('.nav-wrap');

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

header.classList.add('enhanced');
menu.hidden = false;
menu.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
window.matchMedia('(max-width: 740px)').addEventListener('change', () => setMenu(false));

const copy = document.querySelector('.copy');
const statusLabel = document.querySelector('.copy-status');
const email = document.querySelector('#email-address');
let copyTimer;
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(copyTimer);
    try {
      await navigator.clipboard.writeText(email.textContent);
      statusLabel.textContent = 'Copied!';
      copy.querySelector('use').setAttribute('href', '#check');
    } catch {
      window.getSelection().selectAllChildren(email);
      statusLabel.textContent = 'Email selected. Copy to clipboard.';
    }
    copyTimer = setTimeout(() => {
      statusLabel.textContent = '';
      copy.querySelector('use').setAttribute('href', '#copy');
    }, 2400);
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();
