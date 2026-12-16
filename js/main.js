(() => {
  const $ = (id) => document.getElementById(id);
  const hero = $('hero'), card = $('card'), sheet = $('sheet'), hint = $('hint');

  $('open').addEventListener('click', () => {
    hero.classList.add('opened');
    hint.textContent = '';
    const wait = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2800;
    setTimeout(() => {
      card.disabled = false;
      hint.textContent = 'Нажмите на приглашение';
      card.focus({ preventScroll: true });
    }, wait);
  });

  card.addEventListener('click', () => {
    const r = card.getBoundingClientRect();
    sheet.style.setProperty('--from', `${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px`);
    sheet.getBoundingClientRect(); // применить начальную форму до анимации
    sheet.classList.add('shown');
    sheet.inert = false;
    hero.inert = true;
    sheet.querySelector('h2').focus({ preventScroll: true });
  });

  $('close').addEventListener('click', () => {
    sheet.classList.remove('shown');
    sheet.inert = true;
    hero.inert = false;
    card.focus({ preventScroll: true });
  });
})();

(() => {
  const box = document.getElementById('flip');
  const front = document.getElementById('flip-btn');
  const back = document.getElementById('flip-back');
  const tap = document.getElementById('tap');
  const turn = (on) => {
    box.classList.toggle('turned', on);
    front.setAttribute('aria-expanded', on);
    back.inert = !on;
    front.inert = on;
    tap.textContent = on ? 'Нажмите на марку, чтобы вернуть' : 'Нажмите на марку';
  };
  front.addEventListener('click', () => turn(true));
  back.addEventListener('click', (e) => { if (!e.target.closest('a')) turn(false); });
})();
