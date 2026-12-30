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
  ['General', 'afk, membercount, boostcount, joinedat, serverinfo, userinfo, channelinfo, roleinfo, avatar, banner, servericon, serverbanner, profile, vote, invite, stats, botinfo, ping, uptime, users, documentation, website, variables, purchase, list, list bots, list admins, list mods, list roles, list inrole, list early, list createdat, list bans, list invoice, list activedeveloper, list bughunters, list hypesquad, list pending, list channels, list users, list timeouts, list joinedat, list hasperms, list boosters, list emojis'],
  ['Security', 'antinuke, antinuke disable, antinuke logging, antinuke autorecovery, antinuke whitelist, antinuke manage, antinuke betrayalguard, antinuke enable, antinuke whitelisted, antinuke limit, antinuke owneronly, antinuke config, antinuke wizard, mainrole, mainrole remove, mainrole add, mainrole show, mainrole reset, panicmode, panicmode enable, panicmode reset, panicmode setup, panicmode deactivate, panicmode activate, panicmode disable, panicmode show'],
  ['Automod', 'automod, automod reset, automod settings, automod whitelist, automod disable, automod enable, automod wlshow, automod logging, automod manage, blword, blword reset, blword add, blword remove, blword show, blword guide'],
  ['Moderation', 'ban, softban, kick, mute, unmute, unban, nick, clone, nuke, hideall, unhideall, lockall, unlockall, unbanall, lock, unlock, hide, unhide, slowmode, unslowmode, channel, channel create, channel deleteafter, channel rename, channel transfer, channel delete, enlarge, steal, deleteemoji, deletesticker, snipe, role, role delete, role remove, role icon, role add, role bots, role colour, role taskcancel, role rename, role all, role create, role humans, rrole, rrole bots, rrole humans, rrole all, clear, clear user, clear bots, clear image, clear reactions, clear contain, clear embed, clear all, clear emoji, clear files, clear mentions, purgeuser, purgebots, quarantine, quarantine show, quarantine config, quarantine add, quarantine setup, quarantine remove, quarantine reset, unquarantine'],
  ['Embed System', 'embed, embed save, embed edit, embed create, embed import, embed export, embed send, embed rename, embed delete, embed show, variables'],
  ['Utility', 'media, media show, media add, media reset, media bypass, media bypass remove, media bypass add, media bypass reset, media bypass show, media remove, reactionrole, reactionrole remove, reactionrole add, reactionrole format, reactionrole addmany, reactionrole maxroles, reactionrole edit, reactionrole clear, reactionrole show, reactionrole clone, reactionrole info'],
  ['Autoresponders', 'autoresponder, autoresponder reset, autoresponder add, autoresponder editreply, autoresponder remove, autoresponder rename, autoresponder show, autoreact, autoreact reset, autoreact rename, autoreact remove, autoreact editemojis, autoreact add, autoreact show'],
  ['Timer', 'tstart, tpause, tresume, tend'],
  ['Giveaway', 'gcreate, gend, greroll, gpause, gresume, gcancel, glist'],
  ['Music', 'play, nowplaying, autoplay, history, queue, lavalink, join, leave, forcefix, pause, resume, volume, replay, seek, forward, rewind, loop, 247, shuffle, clearqueue, remove, move, skip, skipinto, lyrics, filter, filter toggle, filter reset'],
  ['Fun Commands', 'airkiss, angrystare, bite, bonk, brofist, cuddle, handhold, hug, kiss, lick, nom, nuzzle, pat, pinch, poke, punch, slap, smack, stare, tickle, wave, bleh, blush, celebrate, cheers, clap, confused, cool, cry, dance, drool, evillaugh, facepalm, happy, headbang, huh, laugh, love, mad, nervous, no, nosebleed, nyah, peek, pout, roll, run, sad, scared, shout, shrug, shy, sigh, sing, sip, sleep, slowclap, smile, smug, sneeze, sorry, stop, surprised, sweat, thumbsup, tired, wink, yawn, yay, yes, eightball, reverse, mock, doublestruck, emojipasta, morse, biden, pikachu, oogway, drake, pooh, sadcat, factsmeme, unforgivable, caution, opinion, drip, blur, invert, greyscale, advertise, mnm, pickup, showerthought, clown, jailed, wanted, pet, alert, supreme, whowouldwin, nokia, uncover, jokeoverhead, huerotate, quote, couldread, caption, colorify, cat, joke, fact, truth, dare, hack, token'],
  ['Sticky', 'sticky, sticky show, sticky channel, sticky channel remove, sticky channel add, sticky remove, sticky bump, sticky reset, sticky add'],
  ['Tickets', 'ticket, ticket add, ticket close, ticket delete, ticket panel, ticket remove, ticket rename, ticket reopen, ticket setup, ticket transcript'],
  ['Logging', 'logging, logging setup, logging setup channel, logging setup auto, logging setup clear, logging disable, logging enable, logging wizard, logging config, logging remove, logging ignore, logging ignore remove, logging ignore add, logging ignore voice, logging ignore embed'],
  ['Voice Commands', 'voice, voice unlock, voice mute, voice unprivate, voice undeafenall, voice deafen, voice muteall, voice moveall, voice pullall, voice private, voice deafenall, voice move, voice unmute, voice kick, voice lock, voice kickall, voice unmuteall, voice pull, voice undeafen, vcrole, vcrole set, vcrole disable, vcrole enable, vcrole show, vcrole reset, voicemaster, voicemaster remove, voicemaster chatlock, voicemaster unhide, voicemaster reset, voicemaster unlock, voicemaster lock, voicemaster config, voicemaster limit, voicemaster interface, voicemaster permit, voicemaster ban, voicemaster claim, voicemaster edit, voicemaster transfer, voicemaster rename, voicemaster setup, voicemaster chatunlock, voicemaster add, voicemaster hide'],
  ['Bot Settings', 'profile, profileedit, customize, prefix, prefix show, prefix set, prefix add, prefix reset, prefix remove'],
  ['Invite Tracker', 'invites, invite, inviter, invites leaderboard, invites info, invites reset, invites add, invites remove, invites fake, invites joins, invites leaves, invites setup, invites config'],
  ['AI', 'ai'],
  ['Premium', 'premium']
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

  function render() {
    let shown = 0;
    list.innerHTML = groups.filter(g => cat === 'all' || g.name === cat).map(g => {
      const rows = g.commands
        .filter(c => !q || c.parent.includes(q) || c.subs.some(s => s.includes(q)))
        .map(c => { shown++; return row(c); }).join('');
      return rows ? `<h3 class="cat">${g.name}</h3>${rows}` : '';
    }).join('');
    count.textContent = `${shown} commands · prefix ${prefix}`;
  }

  search.addEventListener('input', () => { q = search.value.trim().toLowerCase(); render(); });
  select.addEventListener('change', () => { cat = select.value; render(); });
  render();
}
