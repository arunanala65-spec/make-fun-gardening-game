import { buySeed, chooseSeed, chooseTool, endDay, moveCursor, refillWater, sellBasket, useToolOnBed } from './garden.js';
import { playGardenSound } from './sound.js';

const TOOL_SOUNDS = { seed: 'plant', water: 'water', harvest: 'harvest', compost: 'compost' };

export function bindControls(state, rerender) {
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-tool], [data-seed], [data-bed], [data-buy], #end-day, #sell-harvest, #buy-water, #play-again');
    if (!target) return;
    if (target.id === 'play-again') {
      window.location.reload();
      return;
    }
    if (target.dataset.tool) chooseTool(state, target.dataset.tool);
    else if (target.dataset.seed) chooseSeed(state, target.dataset.seed);
    else if (target.dataset.bed !== undefined) {
      useToolOnBed(state, Number(target.dataset.bed));
      playGardenSound(TOOL_SOUNDS[state.tool] ?? 'plant');
    } else if (target.dataset.buy) {
      buySeed(state, target.dataset.buy);
      playGardenSound('coin');
    } else if (target.id === 'end-day') {
      endDay(state);
      playGardenSound('day');
    } else if (target.id === 'sell-harvest') {
      sellBasket(state);
      playGardenSound('coin');
    } else if (target.id === 'buy-water') {
      refillWater(state);
      playGardenSound('water');
    }
    rerender();
  });

  document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === '1') chooseTool(state, 'seed');
    else if (key === '2') chooseTool(state, 'water');
    else if (key === '3') chooseTool(state, 'harvest');
    else if (key === '4') chooseTool(state, 'compost');
    else if (key === 'arrowleft' || key === 'a') moveCursor(state, -1, 0);
    else if (key === 'arrowright' || key === 'd') moveCursor(state, 1, 0);
    else if (key === 'arrowup' || key === 'w') moveCursor(state, 0, -1);
    else if (key === 'arrowdown' || key === 's') moveCursor(state, 0, 1);
    else if (key === 'enter') {
      useToolOnBed(state, state.cursor);
      playGardenSound(TOOL_SOUNDS[state.tool] ?? 'plant');
    } else if (key === ' ') {
      endDay(state);
      playGardenSound('day');
    }
    else return;
    event.preventDefault();
    rerender();
  });
}
