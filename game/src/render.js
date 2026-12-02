import { CROPS, DAYS_PER_SEASON, GOAL_COINS, GOAL_HARVESTS, SEASONS, STAGE_NAMES, TOOLS } from './config.js';
import { cropById, seasonForDay } from './state.js';
import { effectiveSellPrice, forecastFor } from './garden.js';

const $ = (id) => document.getElementById(id);

function ripeCropSvg(crop) {
  const color = crop?.color ?? '#ffd166';
  const leaf = crop?.leaf ?? '#57b96a';
  const shapes = {
    radish: `<path d="M46 24 C58 24 64 34 62 46 C60 58 52 66 46 72 C40 66 32 58 30 46 C28 34 34 24 46 24Z" fill="${color}"/><path d="M46 72 C44 76 42 78 40 80" stroke="#fff1f2" stroke-width="4" stroke-linecap="round"/><path d="M46 24 C42 14 34 10 27 12 M46 24 C48 12 56 7 64 10 M46 24 C46 14 46 9 46 5" stroke="${leaf}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    melon: `<ellipse cx="46" cy="50" rx="27" ry="20" fill="${color}"/><path d="M32 34 C38 48 38 58 32 66 M46 30 C50 46 50 58 46 70 M60 34 C54 48 54 58 60 66" stroke="#1f7a3a" stroke-width="4" fill="none"/><path d="M46 30 C52 18 64 14 72 18 C66 24 58 28 50 30" fill="${leaf}"/>`,
    pepper: `<path d="M34 30 C30 48 34 66 46 72 C58 66 62 48 58 30 C52 24 40 24 34 30Z" fill="${color}"/><path d="M40 30 C38 46 40 58 44 66 M54 30 C56 46 54 58 50 66" stroke="#d95d26" stroke-width="3" fill="none"/><path d="M46 26 C46 16 52 10 60 9 C58 18 53 24 46 26Z" fill="${leaf}"/>`,
    herb: `<path d="M46 72 C44 54 44 38 46 22" stroke="#2f7a68" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="42" rx="14" ry="7" fill="${color}" transform="rotate(-30 32 42)"/><ellipse cx="60" cy="38" rx="14" ry="7" fill="${color}" transform="rotate(26 60 38)"/><ellipse cx="34" cy="58" rx="13" ry="6" fill="${leaf}" transform="rotate(-18 34 58)"/><ellipse cx="59" cy="56" rx="13" ry="6" fill="${leaf}" transform="rotate(18 59 56)"/><circle cx="46" cy="18" r="7" fill="#d9fff4"/>`,
    rice: `<path d="M34 72 C34 50 32 34 28 18 M46 72 C46 48 46 30 46 12 M58 72 C58 50 60 34 64 18" stroke="#b7791f" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="28" cy="24" rx="5" ry="9" fill="${color}" transform="rotate(-18 28 24)"/><ellipse cx="46" cy="18" rx="5" ry="10" fill="${color}"/><ellipse cx="64" cy="24" rx="5" ry="9" fill="${color}" transform="rotate(18 64 24)"/><ellipse cx="36" cy="38" rx="5" ry="8" fill="#ffe08a" transform="rotate(-12 36 38)"/><ellipse cx="56" cy="38" rx="5" ry="8" fill="#ffe08a" transform="rotate(12 56 38)"/>`,
    yam: `<ellipse cx="46" cy="54" rx="24" ry="17" fill="${color}"/><circle cx="36" cy="50" r="3" fill="#cdbcf5"/><circle cx="52" cy="58" r="3" fill="#cdbcf5"/><circle cx="58" cy="46" r="2.5" fill="#cdbcf5"/><path d="M46 38 C40 26 30 20 20 22 C26 32 36 38 46 38 M46 38 C52 24 64 18 74 22 C66 32 56 38 46 38" fill="${leaf}"/>`,
  };
  return shapes[crop?.id] ?? shapes.radish;
}

export function cropSvg(crop, stage = 4, small = false) {
  const leaf = crop?.leaf ?? '#57b96a';
  const color = crop?.color ?? '#ffd166';
  const stem = `<path d="M46 72 C45 56 45 44 46 30" stroke="#2f6f35" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const leaves = `<ellipse cx="34" cy="48" rx="14" ry="7" fill="${leaf}" transform="rotate(-28 34 48)"/><ellipse cx="58" cy="44" rx="15" ry="7" fill="${leaf}" transform="rotate(24 58 44)"/>`;
  if (stage === 0 && small) return `<svg viewBox="0 0 92 78" aria-hidden="true"><rect x="24" y="12" width="44" height="54" rx="8" fill="#fff3c4" stroke="#b7793f" stroke-width="4"/><rect x="24" y="12" width="44" height="16" rx="8" fill="${color}"/><ellipse cx="38" cy="44" rx="6" ry="4" fill="#8a5a2b"/><ellipse cx="52" cy="50" rx="6" ry="4" fill="#8a5a2b"/><ellipse cx="45" cy="58" rx="6" ry="4" fill="#a9743f"/></svg>`;
  if (stage === 0) return `<svg viewBox="0 0 92 78" aria-hidden="true"><path d="M16 62 C30 48 62 48 76 62 C62 70 30 70 16 62Z" fill="#3d2410"/><ellipse cx="34" cy="54" rx="7" ry="5" fill="${color}"/><ellipse cx="48" cy="50" rx="7" ry="5" fill="#ffe6a7"/><ellipse cx="61" cy="55" rx="7" ry="5" fill="${color}"/><path d="M28 42 C36 36 56 36 64 42" stroke="#f4d58d" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  if (stage === 1) return `<svg viewBox="0 0 92 78" aria-hidden="true">${stem}<ellipse cx="35" cy="34" rx="14" ry="6" fill="${leaf}" transform="rotate(-24 35 34)"/><ellipse cx="58" cy="31" rx="14" ry="6" fill="${leaf}" transform="rotate(22 58 31)"/><circle cx="46" cy="25" r="4" fill="${color}"/></svg>`;
  if (stage === 2) return `<svg viewBox="0 0 92 78" aria-hidden="true">${stem}${leaves}<ellipse cx="46" cy="30" rx="10" ry="6" fill="${leaf}"/><circle cx="38" cy="40" r="3" fill="${color}"/><circle cx="55" cy="38" r="3" fill="${color}"/></svg>`;
  if (stage === 3) return `<svg viewBox="0 0 92 78" aria-hidden="true">${stem}${leaves}<circle cx="46" cy="20" r="8" fill="#fff3b0"/><circle cx="35" cy="26" r="7" fill="${color}"/><circle cx="57" cy="26" r="7" fill="${color}"/><circle cx="46" cy="33" r="7" fill="${color}"/><circle cx="46" cy="26" r="4" fill="#fff"/></svg>`;
  return `<svg viewBox="0 0 92 78" aria-hidden="true">${ripeCropSvg(crop)}</svg>`;
}

export function gardenerSvg(toolId) {
  const tool = {
    water: `<g><rect x="58" y="62" width="38" height="30" rx="7" fill="#4aa3df" stroke="#245a7a" stroke-width="3"/><path d="M58 70 L40 56" stroke="#245a7a" stroke-width="6" stroke-linecap="round"/><path d="M96 68 L108 58" stroke="#245a7a" stroke-width="6" stroke-linecap="round"/><path d="M68 62 C70 52 84 52 86 62" stroke="#245a7a" stroke-width="4" fill="none"/><path d="M40 56 L34 62 M40 56 L46 60" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round"/></g>`,
    seed: `<g><path d="M64 66 L92 66 L86 94 L70 94 Z" fill="#c98b4a" stroke="#7a4a2b" stroke-width="3"/><ellipse cx="74" cy="76" rx="4" ry="3" fill="#ffe6a7"/><ellipse cx="83" cy="82" rx="4" ry="3" fill="#f4d58d"/></g>`,
    harvest: `<g><path d="M60 70 L98 70 L90 96 L68 96 Z" fill="#b7793f" stroke="#7a4a2b" stroke-width="3"/><circle cx="72" cy="66" r="8" fill="#ff6b6b"/><circle cx="86" cy="65" r="8" fill="#ffd166"/></g>`,
    compost: `<g><path d="M78 58 L78 96" stroke="#7a4a2b" stroke-width="5" stroke-linecap="round"/><path d="M68 58 L88 58 M70 58 L70 48 M78 58 L78 48 M86 58 L86 48" stroke="#5b6b73" stroke-width="4" stroke-linecap="round"/></g>`,
  }[toolId] ?? '';
  return `<svg viewBox="0 0 110 128" aria-hidden="true">
    <ellipse cx="55" cy="120" rx="34" ry="6" fill="rgba(62,43,20,0.18)"/>
    <path d="M38 118 L46 82 L64 82 L74 118" fill="#5b7c4a"/>
    <rect x="34" y="54" width="44" height="36" rx="12" fill="#f4a261"/>
    <path d="M36 64 L20 82 M76 64 L88 78" stroke="#8a5a3b" stroke-width="9" stroke-linecap="round"/>
    <circle cx="56" cy="38" r="19" fill="#f2c29b"/>
    <path d="M31 34 C40 16 72 16 82 34 L88 38 L24 38 Z" fill="#ffd166" stroke="#b7793f" stroke-width="3"/>
    <circle cx="49" cy="39" r="2.5" fill="#24311f"/><circle cx="63" cy="39" r="2.5" fill="#24311f"/>
    <path d="M49 48 C54 52 60 52 64 48" stroke="#7a4a2b" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${tool}
  </svg>`;
}

export function renderCalendar(state) {
  const currentSeason = seasonForDay(state.day);
  $('day-label').textContent = `${SEASONS[currentSeason].name} · Day ${state.day} of 28 · ${state.weather}`;
  $('calendar-strip').innerHTML = SEASONS.map((season, seasonIndex) => {
    const dots = Array.from({ length: DAYS_PER_SEASON }, (_, dayIndex) => {
      const day = seasonIndex * DAYS_PER_SEASON + dayIndex + 1;
      const cls = day < state.day ? 'done' : day === state.day ? 'today' : '';
      return `<span class="day-dot ${cls}"></span>`;
    }).join('');
    return `<div class="season-block ${seasonIndex === currentSeason ? 'current' : ''}"><strong>${season.name}</strong><div class="day-dots">${dots}</div></div>`;
  }).join('');
}

export function renderMeters(state) {
  $('coin-meter').textContent = `Coins ${state.coins}`;
  $('water-meter').textContent = `Water ${state.water}/10`;
  $('energy-meter').textContent = `Energy ${state.energy}/12`;
  $('weather-meter').textContent = state.weather;
}

export function renderTools(state) {
  const tool = TOOLS.find((item) => item.id === state.tool) ?? TOOLS[1];
  $('gardener').innerHTML = gardenerSvg(state.tool);
  $('tool-name').textContent = tool.name;
  $('tool-hint').textContent = tool.hint;
  $('tool-bar').innerHTML = TOOLS.map((item) => `
    <button class="tool-button ${item.id === state.tool ? 'selected' : ''}" data-tool="${item.id}" type="button">
      ${item.name}<small>Key ${item.key}</small>
    </button>`).join('');
}

export function renderInventory(state) {
  $('seed-inventory').innerHTML = CROPS.map((crop) => `
    <button class="seed-card ${crop.id === state.selectedSeed ? 'selected' : ''}" data-seed="${crop.id}" type="button">
      <span class="crop-icon">${cropSvg(crop, 0, true)}</span>
      <span>${crop.name}</span>
      <span class="count-pill">×${state.seeds[crop.id]}</span>
    </button>`).join('');

  const harvested = CROPS.filter((crop) => state.harvest[crop.id] > 0);
  $('harvest-inventory').innerHTML = harvested.length
    ? harvested.map((crop) => `
      <div class="harvest-row"><span class="crop-icon">${cropSvg(crop, 4, true)}</span><span>${crop.name}</span><span class="count-pill">×${state.harvest[crop.id]}</span></div>`).join('')
    : '<div class="empty-note">Basket empty — harvest a glowing ripe bed.</div>';
}

export function renderBeds(state) {
  $('bed-grid').innerHTML = state.beds.map((bed) => {
    const crop = cropById(bed.cropId);
    const growthPct = crop ? Math.min(100, Math.round((bed.growth / crop.growDays) * 100)) : 0;
    const classes = ['bed', bed.index === state.cursor ? 'cursor' : '', bed.stage === 4 && crop ? 'ripe' : '', bed.moisture === 0 ? 'dry' : bed.moisture >= 2 ? 'wet' : '', bed.pulse === 'watering' ? 'watering' : '', bed.pulse ? `pulse-${bed.pulse}` : '', crop && bed.health <= 1 ? 'wilted' : ''].join(' ');
    return `<button class="${classes}" data-bed="${bed.index}" type="button" aria-label="Bed ${bed.index + 1}">
      <span class="bed-top"><span>Bed ${bed.index + 1}</span><span>${crop ? crop.name : 'Empty'}</span></span>
      <span class="bed-crop">${crop ? cropSvg(crop, bed.stage) : '<span class="empty-bed-label">Plant here</span>'}</span>
      <span class="stage-label">${crop ? `${STAGE_NAMES[bed.stage]} · health ${bed.health}/3` : 'Rich soil waiting'}</span>
      <span class="bed-bars">
        <span class="bar-row">Water <span class="bar water"><i style="width:${bed.moisture * 33.333}%"></i></span></span>
        <span class="bar-row">Food <span class="bar food"><i style="width:${bed.nutrient * 33.333}%"></i></span></span>
        <span class="bar-row">Grow <span class="bar grow"><i style="width:${growthPct}%"></i></span></span>
      </span>
      <span class="drops"><i></i><i></i><i></i><i></i></span>
    </button>`;
  }).join('');
}

export function renderMarket(state) {
  const season = SEASONS[seasonForDay(state.day)];
  $('goal-card').innerHTML = `
    <div class="goal-line"><span>Coins</span><span>${state.coins} / ${GOAL_COINS}</span></div>
    <div class="progress"><i style="width:${Math.min(100, (state.coins / GOAL_COINS) * 100)}%"></i></div>
    <div class="goal-line"><span>Harvests</span><span>${state.harvestedTotal} / ${GOAL_HARVESTS}</span></div>
    <div class="progress"><i style="width:${Math.min(100, (state.harvestedTotal / GOAL_HARVESTS) * 100)}%"></i></div>
    <p><strong>${season.name}:</strong> ${season.note}</p>
    <p><strong>Tomorrow:</strong> ${state.forecast ?? forecastFor(state)}</p>`;
  $('market-list').innerHTML = CROPS.map((crop) => `
    <div class="market-row">
      <span class="crop-icon">${cropSvg(crop, 4, true)}</span>
      <span>${crop.name}<small>Seed ${crop.seedCost}c · sells ${effectiveSellPrice(crop, season.id)}c${crop.season === season.id ? ' · season bonus' : ''}</small></span>
      <button class="buy-button" data-buy="${crop.id}" type="button">Buy</button>
    </div>`).join('');
}

export function renderLog(state) {
  $('garden-log').innerHTML = state.log.slice(0, 3).map((line) => `<li>${line}</li>`).join('');
  $('toast').textContent = state.toast;
  const oldGain = document.querySelector('.floating-gain');
  if (oldGain) oldGain.remove();
  if (state.floatingGain) {
    const gain = document.createElement('div');
    gain.className = 'floating-gain';
    gain.textContent = state.floatingGain;
    $('garden-beds').appendChild(gain);
  }
}

export function renderWeatherLayer(state) {
  const layer = $('weather-layer');
  if (!layer) return;
  const kind = state.weather === 'Soft Rain' ? 'rain' : state.weather === 'Warm Wind' ? 'wind' : state.weather === 'Cloudy' ? 'cloudy' : 'sunny';
  layer.className = `weather-layer weather-${kind}`;
}

export function renderYearEnd(state) {
  const overlay = $('year-end');
  if (!overlay) return;
  if (!state.finished) {
    overlay.className = 'year-end hidden';
    overlay.innerHTML = '';
    return;
  }
  const won = state.coins >= GOAL_COINS && state.harvestedTotal >= GOAL_HARVESTS;
  const score = state.coins + state.harvestedTotal * 5 + state.earnedTotal;
  overlay.className = 'year-end';
  overlay.innerHTML = `
    <div class="year-end-card">
      <h2>${won ? 'Harvest Festival!' : 'Year Complete'}</h2>
      <p>${won ? 'Your terraces fed the whole valley.' : 'The garden survived — plant season favourites earlier next year.'}</p>
      <div class="year-end-score">
        <span>Coins<br>${state.coins}</span>
        <span>Harvests<br>${state.harvestedTotal}</span>
        <span>Score<br>${score}</span>
      </div>
      <button id="play-again" class="play-again" type="button">Play Again</button>
    </div>`;
}

export function renderAll(state) {
  const app = $('app');
  app.className = `app season-${SEASONS[seasonForDay(state.day)].id}`;
  renderWeatherLayer(state);
  renderCalendar(state);
  renderMeters(state);
  renderTools(state);
  renderInventory(state);
  renderBeds(state);
  renderMarket(state);
  renderLog(state);
  renderYearEnd(state);
}
