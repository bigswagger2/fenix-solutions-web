// Places the phoenix in the free space above the headline (phones) or in its own column (desktop).
// It runs inline right after the hero, so the first paint is already in place. app.js runs it again on resize.
window.fit = () => {
  const $ = s => document.querySelector(s), stage = $('#stage'), film = $('#film'), copy = $('.hero-copy'), st = stage.style;
  const wide = innerWidth >= 1000, pw = film.offsetWidth / 1.37062, bird = pw * 1.199;
  const vh = Math.round((film.offsetTop - (parseFloat(st.getPropertyValue('--cy')) || 0)) * 2);
  // where the centre of the finished phone sits, relative to the middle of the screen
  const roomy = !wide && vh >= 780;
  const flat = !wide && innerWidth >= 560 && innerHeight < 480; // a phone lying down: the words on one side and the bird on the other
  const cy = wide ? 10 : roomy ? Math.min(26, (vh - 166 - pw * 2.072) / 2 + 74 + pw * 1.036 - vh / 2) : Math.min(0, 18 + pw * 1.036 - vh / 2);
  // with air on both sides: its wing does not touch the logo, nor its tail the headline
  const top = vh < 620 ? 52 : 58, bottom = flat ? copy.offsetHeight - 2 : $('h1').getBoundingClientRect().top - copy.getBoundingClientRect().top - Math.max(10, Math.min(24, vh * .028));
  const s = wide ? Math.min(1.42, (vh - 150) / bird) : Math.max(.3, Math.min(innerWidth >= 700 ? 1.45 : 1.12, (bottom - top) / bird));
  const y = wide ? -cy : (top + bottom) / 2 - (vh / 2 + cy);
  st.setProperty('--cy', `${cy.toFixed(1)}px`);
  st.setProperty('--fs', s.toFixed(4));
  st.setProperty('--fy', `${y.toFixed(1)}px`);
  // the hint goes in the free space under the phone, if there is enough
  const foot = vh / 2 + cy + pw * 1.036, free = vh - (wide ? 0 : 76) - foot;
  st.setProperty('--hint', free < 44 ? '-60px' : `${(foot + free / 2).toFixed(1)}px`);
  // what follows comes up close to the phone, or to its hint: the types of business or, where those sit above it, the note, which the contact bar hides while the phone is on show
  const at = roomy ? Math.min(vh - 60, Math.max(vh - 76, foot + 36)) : free < 44 ? foot + 26 : vh - 78;
  $('#after').style.marginTop = !wide && $('#top').classList.contains('play') ? `${Math.round(at - vh)}px` : '';
  return { wide, roomy, vh, s, y, cy, pw, tall: bird * s };
};
fit();
