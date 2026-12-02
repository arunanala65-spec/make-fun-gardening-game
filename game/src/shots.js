function setBed(state, index, cropId, stage, growth, moisture, nutrient, pulse = '') {
  const bed = state.beds[index];
  bed.cropId = cropId;
  bed.stage = stage;
  bed.growth = growth;
  bed.moisture = moisture;
  bed.nutrient = nutrient;
  bed.health = 3;
  bed.pulse = pulse;
}

function setInventory(state, seeds, harvest) {
  for (const [cropId, count] of Object.entries(seeds)) state.seeds[cropId] = count;
  for (const [cropId, count] of Object.entries(harvest)) state.harvest[cropId] = count;
}

export function applyShotState(state, shotName) {
  if (!shotName) return;
  if (shotName === 'cover') {
    state.day = 6;
    state.coins = 86;
    state.water = 7;
    state.energy = 8;
    state.weather = 'Soft Rain';
    state.forecast = 'Sunny';
    state.tool = 'water';
    state.selectedSeed = 'radish';
    state.cursor = 5;
    state.harvestedTotal = 7;
    setInventory(state, { radish: 3, melon: 1, pepper: 2, herb: 4, rice: 2, yam: 1 }, { radish: 2, herb: 1, pepper: 1 });
    setBed(state, 0, 'radish', 4, 2, 2, 2);
    setBed(state, 1, 'herb', 3, 2, 2, 2);
    setBed(state, 2, 'melon', 2, 3, 3, 3);
    setBed(state, 3, 'rice', 1, 1, 3, 2);
    setBed(state, 4, 'pepper', 0, 0, 1, 3);
    setBed(state, 5, 'yam', 2, 2, 1, 2, 'watering');
    setBed(state, 6, 'radish', 1, 1, 2, 1);
    setBed(state, 7, 'herb', 4, 3, 1, 2);
    setBed(state, 8, 'melon', 0, 0, 2, 3);
    setBed(state, 9, 'rice', 3, 4, 3, 1);
    setBed(state, 10, 'pepper', 2, 2, 1, 2);
    setBed(state, 11, null, 0, 0, 1, 3);
    state.log = ['Spring day 6: every growth stage is on the terraces.', 'Soft rain kept the rice beds wet overnight.', 'Sell spring radishes before summer prices change.'];
    state.toast = 'Watering can in hand — bed 6 is dry and ready.';
  } else if (shotName === 'watering') {
    applyShotState(state, 'cover');
    state.day = 8;
    state.weather = 'Sunny';
    state.forecast = 'Soft Rain';
    state.water = 5;
    state.energy = 9;
    state.cursor = 5;
    setBed(state, 5, 'yam', 2, 2, 3, 2, 'watering');
    state.beds[6].health = 1;
    state.toast = 'Watered bed 6. Moisture is now 3/3 — soil state carries to tomorrow.';
    state.log = ['Watered bed 6 before the sunny afternoon.', 'Golden Rice still needs the wettest beds.', 'Moon Melon is slow, but summer pays 26 coins.'];
  } else if (shotName === 'harvest') {
    applyShotState(state, 'cover');
    state.day = 13;
    state.coins = 132;
    state.energy = 7;
    state.weather = 'Cloudy';
    state.forecast = 'Sunny';
    state.tool = 'harvest';
    state.cursor = 0;
    state.harvestedTotal = 14;
    state.floatingGain = '';
    setInventory(state, { radish: 1, melon: 0, pepper: 1, herb: 2, rice: 1, yam: 2 }, { radish: 4, herb: 2, melon: 1, rice: 0 });
    state.beds[5].pulse = '';
    setBed(state, 0, 'radish', 4, 2, 2, 1);
    setBed(state, 2, 'melon', 4, 6, 2, 2);
    setBed(state, 9, 'rice', 4, 5, 3, 1);
    state.toast = 'Harvested Sun Radish. The basket is ready to sell.';
    state.log = ['Harvested Sun Radish from bed 1.', 'Moon Melon finally ripened after six good days.', 'Season favourites sell for 50% more.'];
  } else if (shotName === 'season') {
    state.day = 18;
    state.coins = 176;
    state.water = 8;
    state.energy = 10;
    state.weather = 'Warm Wind';
    state.forecast = 'Soft Rain';
    state.tool = 'seed';
    state.selectedSeed = 'pepper';
    state.cursor = 10;
    state.harvestedTotal = 17;
    setInventory(state, { radish: 0, melon: 0, pepper: 5, herb: 2, rice: 0, yam: 4 }, { pepper: 3, yam: 2, herb: 1 });
    setBed(state, 0, 'pepper', 4, 4, 1, 2);
    setBed(state, 1, 'yam', 3, 3, 2, 3);
    setBed(state, 2, 'herb', 2, 2, 1, 2);
    setBed(state, 3, 'pepper', 1, 1, 2, 2);
    setBed(state, 4, 'yam', 0, 0, 1, 3);
    setBed(state, 5, 'pepper', 2, 2, 0, 2);
    setBed(state, 6, 'herb', 4, 3, 1, 1);
    setBed(state, 7, 'yam', 4, 4, 2, 2);
    setBed(state, 8, 'pepper', 3, 3, 2, 2);
    setBed(state, 9, null, 0, 0, 1, 3);
    setBed(state, 10, 'yam', 1, 1, 2, 3);
    setBed(state, 11, 'pepper', 0, 0, 1, 2);
    state.log = ['Autumn day 18: peppers and yams now earn the season bonus.', 'Warm wind dried two beds overnight.', 'Only ten days left to reach 250 coins.'];
    state.toast = 'Autumn choice: plant Ember Pepper now or save coins for winter herbs.';
  }
}
