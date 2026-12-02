export const YEAR_DAYS = 28;
export const DAYS_PER_SEASON = 7;
export const BED_COUNT = 12;
export const START_COINS = 40;
export const START_WATER = 10;
export const DAY_ENERGY = 12;
export const GOAL_COINS = 250;
export const GOAL_HARVESTS = 20;

export const SEASONS = [
  { id: 'spring', name: 'Spring', icon: 'Sprout', note: 'Fast roots love the mild rain.' },
  { id: 'summer', name: 'Summer', icon: 'Sun', note: 'Melons and rice drink deeply.' },
  { id: 'autumn', name: 'Autumn', icon: 'Leaf', note: 'Peppers and yams turn sweet.' },
  { id: 'winter', name: 'Winter', icon: 'Snow', note: 'Frost herbs stay bright in cold soil.' },
];

export const CROPS = [
  {
    id: 'radish', name: 'Sun Radish', seedCost: 3, sellPrice: 9, growDays: 2,
    waterNeed: 1, nutrientUse: 1, season: 'spring', color: '#ff6b6b', leaf: '#57b96a',
    blurb: 'Fast spring cash',
  },
  {
    id: 'melon', name: 'Moon Melon', seedCost: 8, sellPrice: 26, growDays: 6,
    waterNeed: 2, nutrientUse: 1, season: 'summer', color: '#7bd88f', leaf: '#2f9e44',
    blurb: 'Slow, thirsty, rich',
  },
  {
    id: 'pepper', name: 'Ember Pepper', seedCost: 5, sellPrice: 16, growDays: 4,
    waterNeed: 1, nutrientUse: 1, season: 'autumn', color: '#ff8c42', leaf: '#3f9d4e',
    blurb: 'Autumn heat',
  },
  {
    id: 'herb', name: 'Frost Herb', seedCost: 4, sellPrice: 13, growDays: 3,
    waterNeed: 1, nutrientUse: 0, season: 'winter', color: '#8ce8d5', leaf: '#4aa88f',
    blurb: 'Cold-proof leaves',
  },
  {
    id: 'rice', name: 'Golden Rice', seedCost: 6, sellPrice: 21, growDays: 5,
    waterNeed: 3, nutrientUse: 1, season: 'summer', color: '#ffd166', leaf: '#77b255',
    blurb: 'Needs wet beds',
  },
  {
    id: 'yam', name: 'Violet Yam', seedCost: 5, sellPrice: 18, growDays: 4,
    waterNeed: 1, nutrientUse: 2, season: 'autumn', color: '#9b7ede', leaf: '#5aa469',
    blurb: 'Hungry roots',
  },
];

export const TOOLS = [
  { id: 'seed', name: 'Seed Pouch', key: '1', hint: 'Choose a seed card, then click an empty bed.' },
  { id: 'water', name: 'Watering Can', key: '2', hint: 'Click a dry bed to water it.' },
  { id: 'harvest', name: 'Harvest Basket', key: '3', hint: 'Click a glowing ripe bed to harvest.' },
  { id: 'compost', name: 'Compost Fork', key: '4', hint: 'Click a bed to feed the soil.' },
];

export const STAGE_NAMES = ['Seed', 'Sprout', 'Young', 'Bloom', 'Ripe'];
export const WEATHERS = ['Sunny', 'Soft Rain', 'Cloudy', 'Warm Wind'];
