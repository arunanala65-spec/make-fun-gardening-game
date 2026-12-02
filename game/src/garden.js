import { CROPS, DAY_ENERGY, GOAL_COINS, GOAL_HARVESTS, SEASONS, STAGE_NAMES, WEATHERS, YEAR_DAYS } from './config.js';
import { addLog, cropById, seasonForDay } from './state.js';

export function forecastFor(state) {
  return WEATHERS[((state.day + 1) * 2 + state.harvestedTotal) % WEATHERS.length];
}

export function effectiveSellPrice(crop, seasonId) {
  return Math.round(crop.sellPrice * (crop.season === seasonId ? 1.5 : 1));
}

export function chooseTool(state, toolId) {
  state.tool = toolId;
  state.floatingGain = '';
}

export function chooseSeed(state, cropId) {
  state.selectedSeed = cropId;
  state.tool = 'seed';
}

export function useToolOnBed(state, bedIndex) {
  if (state.finished) return;
  const bed = state.beds[bedIndex];
  state.cursor = bedIndex;
  state.floatingGain = '';
  if (state.energy <= 0) {
    addLog(state, 'Energy is empty. End the day to sleep and let crops grow.');
    return;
  }
  if (state.tool === 'seed') plantSeed(state, bed);
  else if (state.tool === 'water') waterBed(state, bed);
  else if (state.tool === 'harvest') harvestBed(state, bed);
  else if (state.tool === 'compost') compostBed(state, bed);
}

export function plantSeed(state, bed) {
  const crop = cropById(state.selectedSeed);
  if (!crop) return;
  if (bed.cropId) {
    addLog(state, `Bed ${bed.index + 1} already holds ${cropById(bed.cropId).name}.`);
    return;
  }
  if (state.seeds[crop.id] <= 0) {
    addLog(state, `No ${crop.name} seeds left. Buy more in the market.`);
    return;
  }
  state.seeds[crop.id] -= 1;
  state.energy -= 1;
  bed.cropId = crop.id;
  bed.stage = 0;
  bed.growth = 0;
  bed.health = 3;
  bed.pulse = 'planted';
  addLog(state, `Planted ${crop.name} in bed ${bed.index + 1}. It needs ${crop.growDays} good days.`);
}

export function waterBed(state, bed) {
  if (state.water <= 0) {
    addLog(state, 'The can is empty. Refill water in the market.');
    return;
  }
  if (bed.moisture >= 3) {
    addLog(state, `Bed ${bed.index + 1} is already soaked.`);
    return;
  }
  state.water -= 1;
  state.energy -= 1;
  bed.moisture = Math.min(3, bed.moisture + 2);
  bed.wateredToday = true;
  bed.pulse = 'watering';
  addLog(state, `Watered bed ${bed.index + 1}. Moisture is now ${bed.moisture}/3.`);
}

export function harvestBed(state, bed) {
  const crop = cropById(bed.cropId);
  if (!crop) {
    addLog(state, `Bed ${bed.index + 1} is empty. Plant a seed first.`);
    return;
  }
  if (bed.stage < 4) {
    addLog(state, `${crop.name} is at ${STAGE_NAMES[bed.stage]} stage. Wait for Ripe.`);
    return;
  }
  state.energy -= 1;
  state.harvest[crop.id] += 1;
  state.harvestedTotal += 1;
  state.floatingGain = `+1 ${crop.name}`;
  bed.cropId = null;
  bed.stage = 0;
  bed.growth = 0;
  bed.nutrient = Math.max(0, bed.nutrient - 1);
  bed.pulse = 'harvested';
  addLog(state, `Harvested ${crop.name}. Sell the basket when prices look good.`);
}

export function compostBed(state, bed) {
  if (bed.nutrient >= 3) {
    addLog(state, `Bed ${bed.index + 1} soil is already rich.`);
    return;
  }
  state.energy -= 1;
  bed.nutrient = Math.min(3, bed.nutrient + 1);
  bed.pulse = 'fed';
  addLog(state, `Composted bed ${bed.index + 1}. Soil food is now ${bed.nutrient}/3.`);
}

export function buySeed(state, cropId) {
  const crop = cropById(cropId);
  if (!crop) return;
  if (state.coins < crop.seedCost) {
    addLog(state, `Not enough coins for ${crop.name} seed.`);
    return;
  }
  state.coins -= crop.seedCost;
  state.seeds[crop.id] += 1;
  state.selectedSeed = crop.id;
  state.tool = 'seed';
  addLog(state, `Bought one ${crop.name} seed for ${crop.seedCost} coins.`);
}

export function refillWater(state) {
  if (state.coins < 3) {
    addLog(state, 'Not enough coins to refill the watering can.');
    return;
  }
  state.coins -= 3;
  state.water = 10;
  addLog(state, 'Watering can refilled to 10.');
}

export function sellBasket(state) {
  let gained = 0;
  let sold = 0;
  const season = SEASONS[seasonForDay(state.day)].id;
  for (const crop of CROPS) {
    const count = state.harvest[crop.id];
    if (count <= 0) continue;
    gained += count * effectiveSellPrice(crop, season);
    sold += count;
    state.harvest[crop.id] = 0;
  }
  if (sold === 0) {
    addLog(state, 'The harvest basket is empty.');
    return;
  }
  state.coins += gained;
  state.earnedTotal += gained;
  state.floatingGain = `+${gained} coins`;
  addLog(state, `Sold ${sold} crops for ${gained} coins. Season favourites pay 50% more.`);
}

export function endDay(state) {
  if (state.finished) return;
  const season = SEASONS[seasonForDay(state.day)];
  let grew = 0;
  let thirsty = 0;
  for (const bed of state.beds) {
    bed.pulse = '';
    if (!bed.cropId) {
      bed.moisture = Math.max(0, bed.moisture - (state.weather === 'Sunny' ? 1 : 0));
      continue;
    }
    const crop = cropById(bed.cropId);
    const canGrow = bed.moisture >= crop.waterNeed && bed.nutrient > 0 && bed.stage < 4;
    if (canGrow) {
      bed.growth += 1;
      grew += 1;
      const nextStage = Math.min(4, Math.floor((bed.growth / crop.growDays) * 4));
      if (nextStage > bed.stage) {
        bed.stage = nextStage;
        bed.nutrient = Math.max(0, bed.nutrient - crop.nutrientUse);
      }
      bed.health = Math.min(3, bed.health + 1);
    } else if (bed.stage < 4) {
      thirsty += 1;
      bed.health = Math.max(0, bed.health - 1);
    }
    bed.moisture = Math.max(0, bed.moisture - crop.waterNeed);
    bed.wateredToday = false;
  }

  if (state.day >= YEAR_DAYS) {
    state.finished = true;
    const won = state.coins >= GOAL_COINS && state.harvestedTotal >= GOAL_HARVESTS;
    addLog(state, won ? 'Year complete: goal reached. Your terraces fed the whole valley.' : 'Year complete: the garden survived, but the coin or harvest goal was missed.');
    return;
  }

  state.day += 1;
  state.energy = DAY_ENERGY;
  state.weather = WEATHERS[(state.day * 2 + state.harvestedTotal) % WEATHERS.length];
  state.forecast = forecastFor(state);
  if (state.weather === 'Soft Rain') {
    for (const bed of state.beds) bed.moisture = Math.min(3, bed.moisture + 1);
  }
  const nextSeason = SEASONS[seasonForDay(state.day)];
  addLog(state, `Day ${state.day} begins in ${nextSeason.name}. ${grew} crops grew, ${thirsty} stayed thirsty. Weather: ${state.weather}.`);
}

export function moveCursor(state, dx, dy) {
  const col = state.cursor % 4;
  const row = Math.floor(state.cursor / 4);
  const nextCol = Math.max(0, Math.min(3, col + dx));
  const nextRow = Math.max(0, Math.min(2, row + dy));
  state.cursor = nextRow * 4 + nextCol;
}
