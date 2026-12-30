// Top menu (all pages)
document.querySelectorAll('[data-menu-toggle]').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const open = document.querySelector('[data-menu]').classList.toggle('open');
    document.querySelectorAll('[data-menu-toggle]').forEach(b => b.setAttribute('aria-expanded', open));
  });
});
document.addEventListener('click', () => document.querySelector('[data-menu]').classList.remove('open'));

// Fare's help menu: 19 modules. Entries are comma-separated.
// "parent sub" entries are grouped under their parent command.
const modules = [
  ['Owner', 'botbanner, boticon, dm, leaveguild'],
  ['AI', 'ai'],
  ['Bot Settings', 'customize, prefix'],
  ['Fun', 'advertise, airkiss, alert, angrystare, biden, bite, bleh, blur, blush, bonk, brofist, caption, cat, caution, celebrate, cheers, clap, clown, colorify, confused, cool, couldread, cry, cuddle, dance, dare, doublestruck, drake, drip, drool, eightball, emojipasta, evillaugh, facepalm, fact, factsmeme, greyscale, gun, hack, handhold, happy, headbang, huerotate, hug, huh, invert, jailed, joke, jokeoverhead, kiss, laugh, lick, love, mad, mnm, mock, morse, nervous, no, nokia, nom, nosebleed, nuzzle, nyah, oogway, opinion, pat, peek, pet, pickup, pikachu, pinch, poke, pooh, pout, punch, quote, reverse, roll, run, sad, sadcat, scared, shout, showerthought, shrug, shy, sigh, sing, sip, slap, sleep, slowclap, smack, smile, smug, sneeze, sorry, stare, stop, supreme, surprised, sweat, thumbsup, tickle, tired, token, truth, uncover, unforgivable, wanted, wave, whowouldwin, wink, yawn, yay, yes'],
  ['General', 'afk, avatar, banner, boostcount, botinfo, channelinfo, help, invite, joinedat, membercount, ownerinfo, ping, profile, profileedit, react, roleinfo, say, serverbanner, servericon, serverinfo, stats, uptime, userinfo, website'],
  ['Giveaway', 'gcancel, gcreate, gend, glist, gpause, greroll, gresume'],
  ['Moderation', 'ban, clone, hide, hideall, kick, lock, lockall, mute, nuke, purge, slowmode, snipe, softban, unban, unbanall, unhide, unhideall, unlock, unlockall, unmute, unslowmode, warn'],
  ['Music', '247, autoplay, clearqueue, filter, forcefix, forward, history, join, lavalink, leave, loop, lyrics, move, nowplaying, pause, play, queue, remove, replay, resume, rewind, seek, shuffle, skip, skipinto, volume'],
  ['Security', 'mainrole, panicmode, whitelist'],
  ['Settings', 'spotifyrole'],
  ['Tickets', 'ticket'],
  ['Utility', 'list, servers'],
];

const list = document.querySelector('[data-command-list]');
if (list) {
  const prefix = ',';
  const groups = modules.map(([name, text]) => {
    const map = new Map();
    text.split(',').map(s => s.trim()).filter(Boolean).forEach(item => {
      const [parent, ...rest] = item.split(/\s+/);
      if (!map.has(parent)) map.set(parent, []);
      if (rest.length) map.get(parent).push(rest.join(' '));
    });
    return { name, commands: [...map].map(([parent, subs]) => ({ parent, subs })) };
  });

  const count = document.querySelector('[data-count]');
  const search = document.querySelector('[data-search]');
  const select = document.querySelector('[data-cat]');
  const requestedModule = new URLSearchParams(window.location.search).get('module');
  let cat = groups.some(g => g.name.toLowerCase() === (requestedModule || '').toLowerCase())
    ? groups.find(g => g.name.toLowerCase() === requestedModule.toLowerCase()).name
    : 'all';
  let q = '';

  select.innerHTML = '<option value="all">All modules</option>' + groups.map(g => `<option value="${g.name}">${g.name}</option>`).join('');
  select.value = cat;

  function row(c) {
    if (!c.subs.length) return `<div class="cmd"><span class="cmd-name">${prefix}${c.parent}</span></div>`;
    const subs = c.subs.map(s => `<code>${prefix}${c.parent} ${s}</code>`).join('');
    const label = `${c.subs.length} subcommand${c.subs.length > 1 ? 's' : ''}`;
    return `<details class="cmd"><summary><span>${prefix}${c.parent}</span><small>${label}</small></summary><div class="subs">${subs}</div></details>`;
  }


  const slashNames = ['gcancel','gcreate','gend','glist','gpause','greroll','gresume','help','list','premium','premiumstatus','react','say','voicemaster'];
  const modeWrap = document.querySelector('[data-command-mode]');
  let mode = 'prefix';
  function render() {
    let shown = 0;
    if (mode === 'slash') {
      const filtered = slashNames.filter(name => !q || name.includes(q));
      list.innerHTML = filtered.length
        ? '<h3 class="cat">Slash commands</h3>' + filtered.map(name => `<div class="cmd"><span class="cmd-name">/${name}</span></div>`).join('')
        : '<p class="sub">No matching slash commands.</p>';
      count.textContent = `${filtered.length} slash commands`;
      return;
    }
    list.innerHTML = groups.filter(g => cat === 'all' || g.name === cat).map(g => {
      const rows = g.commands
        .filter(c => !q || c.parent.includes(q) || c.subs.some(s => s.includes(q)))
        .map(c => { shown++; return row(c); }).join('');
      return rows ? `<h3 class="cat">${g.name}</h3>${rows}` : '';
    }).join('') || '<p class="sub">No matching commands.</p>';
    count.textContent = `${shown} commands · prefix ,`;
  }
  if (modeWrap) modeWrap.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      mode = button.dataset.mode;
      modeWrap.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === button));
      select.disabled = mode === 'slash';
      select.style.opacity = mode === 'slash' ? '.45' : '1';
      render();
    });
  });
  search.addEventListener('input', () => { q = search.value.trim().toLowerCase(); render(); });
  select.addEventListener('change', () => { cat = select.value; render(); });
  render();
}
