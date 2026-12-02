import { BED_COUNT, CROPS, DAY_ENERGY, START_COINS, START_WATER, WEATHERS } from './config.js';

export function makeBed(index) {
  return {
    index,
    cropId: null,
    stage: 0,
    growth: 0,
    moisture: 1,
    nutrient: 2,
    health: 3,
    wateredToday: false,
    pulse: '',
  };
}

export function emptyInventory() {
  return Object.fromEntries(CROPS.map((crop) => [crop.id, 0]));
}

export function createGameState() {
  const seeds = emptyInventory();
  seeds.radish = 4;
  seeds.herb = 3;
  seeds.pepper = 2;
  seeds.melon = 1;
  return {
    day: 1,
    coins: START_COINS,
    water: START_WATER,
    energy: DAY_ENERGY,
    weather: WEATHERS[0],
    forecast: WEATHERS[0],
    tool: 'water',
    selectedSeed: 'radish',
    cursor: 0,
    beds: Array.from({ length: BED_COUNT }, (_, index) => makeBed(index)),
    seeds,
    harvest: emptyInventory(),
    harvestedTotal: 0,
    earnedTotal: 0,
    log: ['Day 1: pick seeds, water the beds, and end the day when energy runs low.'],
    toast: 'Your gardener is holding the watering can. Click a bed to water it.',
    floatingGain: '',
    finished: false,
  };
}

export function cropById(cropId) {
  return CROPS.find((crop) => crop.id === cropId) ?? null;
}

export function seasonForDay(day) {
  return Math.min(3, Math.floor((day - 1) / 7));
}

export function addLog(state, message) {
  state.log = [message, ...state.log].slice(0, 6);
  state.toast = message;
}
