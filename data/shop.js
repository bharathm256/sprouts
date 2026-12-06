/*
  SHOP – add new items here any time (keep each id unique and never reuse an old id).
    cat    perk (power-ups), avatar (things to wear), garden (garden decorations)
    slot   for avatar items: hat, glasses, outfit or extra (something to hold)
    price  in coins
  New avatar items also need a drawing in js/avatar.js (see ITEMS there).
*/
NS.SHOP_ITEMS = [
  { id: 'hint', cat: 'perk', name: 'Hint', desc: 'Shows a clue on one question.', price: 40 },
  { id: 'skip', cat: 'perk', name: 'Skip', desc: 'Swap a tricky question with no penalty.', price: 30 },
  { id: 'dbl', cat: 'perk', name: 'Double coins', desc: '2× coins on your next 5 right answers.', price: 80 },

  { id: 'party', cat: 'avatar', slot: 'hat', name: 'Party hat', desc: 'Every day is a party!', price: 60 },
  { id: 'cap', cat: 'avatar', slot: 'hat', name: 'Sports cap', desc: 'Ready for the big game.', price: 80 },
  { id: 'hat', cat: 'avatar', slot: 'hat', name: 'Explorer hat', desc: 'For brave adventures.', price: 120 },
  { id: 'crown', cat: 'avatar', slot: 'hat', name: 'Royal crown', desc: 'For learning royalty.', price: 250 },
  { id: 'round', cat: 'avatar', slot: 'glasses', name: 'Smart glasses', desc: 'Look extra clever.', price: 70 },
  { id: 'shades', cat: 'avatar', slot: 'glasses', name: 'Cool shades', desc: 'Too cool for school.', price: 90 },
  { id: 'balloon', cat: 'avatar', slot: 'extra', name: 'Balloon', desc: 'A happy red balloon.', price: 50 },
  { id: 'wand', cat: 'avatar', slot: 'extra', name: 'Magic wand', desc: 'Sparkly and magical.', price: 150 },
  { id: 'cape', cat: 'avatar', slot: 'outfit', name: 'Super cape', desc: 'Learning superhero!', price: 200 },

  { id: 'fly', cat: 'garden', name: 'Butterflies', desc: 'They flutter over your garden.', price: 100 },
  { id: 'pond', cat: 'garden', name: 'Lily pond', desc: 'A little pond for your garden.', price: 150 }
];

// Free choices for building the avatar
NS.AVATAR_BASICS = {
  skin: ['#ffe0c4', '#f2c7a5', '#d9a27a', '#a96f47', '#7a4b2c'],
  hair: ['short', 'long', 'curly', 'buns', 'none'],
  hairColor: ['#2b1a10', '#5b3a24', '#a0612b', '#e0b84a', '#c0392b'],
  shirt: ['#3fa9f5', '#ff5f3d', '#23a85f', '#8f6bff', '#ffc21a', '#ff8fb3']
};
