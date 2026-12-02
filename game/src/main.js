import { createGameState } from './state.js';
import { renderAll } from './render.js';
import { bindControls } from './input.js';
import { applyShotState } from './shots.js';

const state = createGameState();
const shotName = new URLSearchParams(window.location.search).get('shot');
applyShotState(state, shotName);

function rerender() {
  renderAll(state);
}

bindControls(state, rerender);
rerender();
