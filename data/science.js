/*
  SCIENCE – curriculum and the animal facts behind the questions (edit freely).
  Kindergarten, topic Animals (NGSS K-LS1-1). The generator in js/science.js builds every question and wrong choice from this table.
  Each animal:  word|emoji|fields   (fields: letter:value,value;...)
    s sound   m how it moves   b baby name   h home   f food   c body covering   g group   t awake in the day or at night
  A value ending in ? is also true but is never asked, so it never shows up as a wrong choice (a duck "flies", a chicken "flies?").
  Emoji are Unicode 10 or older so older Fire tablets can draw them.
*/
NS.SCIENCE_CURRICULUM = [
  { id: 'K', name: 'Kindergarten', skills: [
    { id: 'sci-k-animals', name: 'Animals', gen: 'sci', std: 'K-LS1-1', p: { topic: 'animals' } },
    { id: 'sci-k-living', name: 'Living things', gen: 'sci', std: 'K-LS1-1', p: { topic: 'living' } }
  ] }
];

NS.SCIENCE = {
  animals: [
    'cow|🐄|s:moo;m:walk;b:calf;h:barn;f:grass;c:fur;g:mammal;t:day',
    'pig|🐖|s:oink;m:walk;b:piglet;h:barn;f:corn,apple;c:skin,fur?;g:mammal;t:day',
    'sheep|🐑|s:baa;m:walk;b:lamb;h:barn;f:grass;c:fur;g:mammal;t:day',
    'chicken|🐔|s:cluck,tweet?;m:walk,fly?;b:chick;h:barn;f:corn;c:feathers;g:bird;t:day',
    'horse|🐴|s:neigh;m:run,swim?;b:foal;h:barn;f:grass,carrot,apple;c:fur;g:mammal;t:day',
    'goat|🐐|s:baa?;m:walk,climb?;h:barn;f:grass;c:fur;g:mammal',
    'duck|🦆|s:quack;m:swim,fly,walk;b:duckling;h:pond;c:feathers;g:bird;t:day',
    'dog|🐶|s:woof;m:run,swim?;b:puppy;h:doghouse;f:meat;c:fur;g:mammal;t:day',
    'cat|🐱|s:meow;m:walk,swim?;b:kitten;h:house;f:fish,meat;c:fur;g:mammal',
    'rabbit|🐰|m:hop;b:bunny;h:burrow;f:carrot,grass,leaves,apple;c:fur;g:mammal',
    'hamster|🐹|s:squeak?;m:run;h:cage;f:nuts,corn,carrot,apple;c:fur;g:mammal;t:night',
    'fish|🐟|m:swim;h:ocean,pond;c:scales;g:fish',
    'turtle|🐢|m:crawl,swim;h:shell,pond;c:shell;g:reptile',
    'mouse|🐭|s:squeak;m:run,hop?;h:burrow;f:cheese,nuts,corn;c:fur;g:mammal;t:night',
    'lion|🦁|s:roar;m:run;h:grassland;f:meat;c:fur;g:mammal',
    'elephant|🐘|s:trumpet;m:walk,swim?;h:grassland;f:grass,leaves,apple,banana,carrot;c:skin,fur?;g:mammal;t:day',
    'monkey|🐒|m:climb,swim?;h:tree;f:banana,apple,nuts;c:fur;g:mammal;t:day',
    'giraffe|🦒|m:walk;h:grassland;f:leaves;c:fur;g:mammal;t:day',
    'zebra|🦓|m:run;h:grassland;f:grass;c:fur;g:mammal;t:day',
    'bear|🐻|s:growl,roar?;m:walk,swim?;h:den;f:fish,honey,nuts,meat;c:fur;g:mammal',
    'tiger|🐯|s:roar?;m:run,swim?;h:den;f:meat;c:fur;g:mammal',
    'crocodile|🐊|m:swim,crawl;h:river;f:meat;c:scales;g:reptile',
    'snake|🐍|s:hiss;m:slither,crawl?,swim?;h:burrow;f:meat;c:scales;g:reptile',
    'frog|🐸|s:ribbit;m:hop,swim;b:tadpole;h:pond;c:skin;g:amphibian',
    'penguin|🐧|m:swim,walk;h:ice;f:fish;c:feathers;g:bird;t:day',
    'koala|🐨|m:climb;h:tree;f:leaves;c:fur;g:mammal',
    'panda|🐼|m:walk;h:forest;f:leaves;c:fur;g:mammal',
    'whale|🐳|m:swim;h:ocean;c:skin;g:mammal',
    'dolphin|🐬|m:swim;h:ocean;f:fish;c:skin;g:mammal',
    'shark|🦈|m:swim;h:ocean;f:fish,meat;c:skin,scales?;g:fish',
    'octopus|🐙|m:swim;h:ocean;c:skin;g:sea animal',
    'crab|🦀|m:crawl,swim?;h:ocean;c:shell;g:sea animal',
    'owl|🦉|s:hoot;m:fly;h:tree;f:meat;c:feathers;g:bird;t:night',
    'eagle|🦅|m:fly;h:nest;f:fish,meat;c:feathers;g:bird;t:day',
    'bird|🐦|s:tweet;m:fly,hop?;h:nest;c:feathers;g:bird;t:day',
    'bat|🦇|m:fly;h:cave;c:fur;g:mammal;t:night',
    'bee|🐝|s:buzz;m:fly;h:hive;f:flower;c:skin,fur?;g:bug;t:day',
    'butterfly|🦋|m:fly;h:garden;f:flower;c:skin;g:bug;t:day',
    'ant|🐜|m:crawl;h:anthill;c:skin;g:bug',
    'ladybug|🐞|m:fly,crawl;h:leaf;c:skin;g:bug;t:day',
    'spider|🕷️|m:crawl;h:web;c:skin,fur?;g:eight-legged,bug?',
    'snail|🐌|m:crawl;h:shell;f:leaves;c:shell;g:shell animal,bug?',
    'caterpillar|🐛|m:crawl;h:leaf;f:leaves;c:skin,fur?;g:bug',
    'cricket|🦗|s:chirp;m:hop;h:grass;c:skin;g:bug',
    'lizard|🦎|m:crawl,run;h:rock;c:scales;g:reptile',
    'hedgehog|🦔|m:walk;h:burrow;c:spines;g:mammal;t:night',
    'squirrel|🐿️|m:hop,climb;h:tree;f:nuts;c:fur;g:mammal;t:day',
    'deer|🦌|m:run;b:fawn;h:forest;f:grass,leaves;c:fur;g:mammal;t:day'
  ],
  // food words and their pictures
  foods: { grass: '🌿', carrot: '🥕', banana: '🍌', fish: '🐟', cheese: '🧀', honey: '🍯', meat: '🍖', nuts: '🥜', leaves: '🍃', flower: '🌸', corn: '🌽', apple: '🍎' },
  // pictures that look alike never share one question
  alike: [['lion', 'tiger', 'cat'], ['mouse', 'hamster'], ['fish', 'shark', 'dolphin', 'whale'], ['ant', 'ladybug', 'bee', 'cricket'], ['bear', 'panda', 'koala'], ['grass', 'leaves'], ['snake', 'lizard', 'crocodile'], ['cow', 'sheep', 'goat']],
  // how to say things in a sentence
  homes: { barn: 'in a barn', pond: 'in a pond', ocean: 'in the ocean', doghouse: 'in a doghouse', house: 'in a house', burrow: 'in a hole', cage: 'in a cage', shell: 'in a shell', grassland: 'on the grassland', tree: 'in a tree', den: 'in a den', river: 'in a river', ice: 'on the ice', forest: 'in the forest', cave: 'in a cave', nest: 'in a nest', hive: 'in a hive', garden: 'in a garden', anthill: 'in an anthill', leaf: 'on a leaf', web: 'in a web', grass: 'in the grass', rock: 'under a rock' },
  verbs: { walk: 'walks', run: 'runs', fly: 'flies', swim: 'swims', hop: 'hops', crawl: 'crawls', climb: 'climbs', slither: 'slithers' },
  covers: { fur: 'fur', feathers: 'feathers', scales: 'scales', skin: 'smooth skin', shell: 'a hard shell', spines: 'sharp spines' },
  groups: { bird: 'a bird', fish: 'a fish', bug: 'a bug', mammal: 'a mammal', reptile: 'a reptile', amphibian: 'an amphibian', 'sea animal': 'a sea animal', 'eight-legged': 'an animal with eight legs', 'shell animal': 'an animal with a shell' },
  // short clues toward the right answer, by what is asked
  clues: {
    sciName: 'Look at each picture again.', sciSound: 'Say the sound out loud and think of who makes it.',
    sciBaby: 'Baby animals grow up to look like their parents.', sciHome: 'Think about where that animal stays safe.',
    sciFood: 'Think about what you would see that animal chewing.',
    fly: 'Look for wings.', swim: 'Look for an animal that lives in water.', hop: 'Look for strong back legs.', crawl: 'Look for an animal that moves low to the ground.',
    fur: 'Fur is soft and hairy.', feathers: 'Feathers help birds fly and stay warm.', scales: 'Scales are small, hard plates.',
    bird: 'Birds have feathers and wings.', fish: 'Fish live in water and have fins.', bug: 'Bugs are small and have six legs.', mammal: 'Mammals have hair, and babies drink their mother\'s milk.',
    night: 'Look for an animal with big eyes that is up in the dark.', day: 'Look for an animal that is up when the sun is shining.'
  },
  /*
    LIVING THINGS and what they need (NGSS K-LS1-1, a little K-ESS3-1). Built into questions by the "living" topic in js/science.js.
    things:  word|emoji|1 alive or 0 not alive|e easy (level 1) or t tricky (level 2)|what to say about it ("A dog is alive. It <this>.")
    stuff:   word|emoji|what it is. Things no animal or plant needs; they are the wrong choices on the "what does it need" questions.
    needs:   the pictures for what living things need. Soil has no clear old emoji, so it is taught in the facts and never shown as a choice.
    animals, plants, healthy: who is asked about at levels 3, 4 and 5 (each must be in things).
    missing: level 5 animal scenarios,  who|question|what it needs|fact
    Emoji are Unicode 10 or older (🧸 is 11) so older Fire tablets can draw them. Never use 🪨 🪑 🪴 🪱 (Unicode 13).
  */
  living: {
    things: [
      'dog|🐶|1|e|eats, drinks, breathes and grows', 'cat|🐱|1|e|eats, drinks, breathes and grows', 'bird|🐦|1|e|eats, breathes and grows',
      'fish|🐟|1|e|eats, swims and grows', 'cow|🐄|1|e|eats, drinks, breathes and grows', 'horse|🐴|1|e|eats, drinks, breathes and grows',
      'rabbit|🐰|1|e|eats, breathes and grows', 'duck|🦆|1|e|eats, swims and grows', 'pig|🐖|1|e|eats, drinks, breathes and grows',
      'frog|🐸|1|e|eats, breathes and grows', 'bee|🐝|1|e|eats, breathes and grows', 'butterfly|🦋|1|e|eats, breathes and grows',
      'tree|🌳|1|e|drinks water, uses sunlight and grows', 'flower|🌸|1|e|drinks water, uses sunlight and grows', 'tulip|🌷|1|e|drinks water, uses sunlight and grows',
      'ball|⚽|0|e|bounces, but it never eats, breathes or grows', 'spoon|🥄|0|e|is a tool, and it never eats, breathes or grows',
      'pencil|✏️|0|e|is a tool, and it never eats, breathes or grows', 'book|📖|0|e|is made of paper, and it never eats, breathes or grows',
      'shoe|👟|0|e|is worn on a foot, and it never eats, breathes or grows', 'hat|🎩|0|e|is worn on a head, and it never eats, breathes or grows',
      'key|🔑|0|e|opens a lock, and it never eats, breathes or grows', 'bell|🔔|0|e|rings, but it never eats, breathes or grows',
      'drum|🥁|0|e|makes a beat, but it never eats, breathes or grows', 'clock|⏰|0|e|ticks, but it never eats, breathes or grows',
      'bed|🛏️|0|e|is for sleeping on, and it never eats, breathes or grows', 'balloon|🎈|0|e|floats, but it never eats, breathes or grows',
      'umbrella|☂️|0|e|keeps rain off, and it never eats, breathes or grows',
      'sprout|🌱|1|t|is a baby plant. It drinks water, uses sunlight and grows', 'mushroom|🍄|1|t|pops up from the ground and grows',
      'cactus|🌵|1|t|stores water, uses sunlight and grows', 'sunflower|🌻|1|t|drinks water, uses sunlight and grows',
      'pine|🌲|1|t|drinks water, uses sunlight and grows tall', 'palm|🌴|1|t|drinks water, uses sunlight and grows tall',
      'rose|🌹|1|t|drinks water, uses sunlight and grows', 'ant|🐜|1|t|eats, breathes and grows', 'snail|🐌|1|t|eats, breathes and grows',
      'turtle|🐢|1|t|eats, breathes and grows', 'ladybug|🐞|1|t|eats, breathes and grows',
      'teddy|🧸|0|t|looks cuddly, but it never eats, breathes or grows', 'fire|🔥|0|t|gives off heat and light, but it never eats, drinks or grows up',
      'sun|☀️|0|t|gives light and heat, but it never eats, breathes or grows', 'robot|🤖|0|t|can move and talk, but it never eats, breathes or grows',
      'car|🚗|0|t|moves, but it never eats, breathes or grows', 'snowman|⛄|0|t|looks like a person, but it never eats, breathes or grows',
      'cloud|☁️|0|t|floats in the sky, but it never eats, breathes or grows', 'moon|🌙|0|t|shines at night, but it never eats, breathes or grows',
      'rainbow|🌈|0|t|shows up in the sky, but it never eats, breathes or grows', 'plane|✈️|0|t|flies, but it never eats, breathes or grows'
    ],
    // "the sun", not "a sun"
    the: ['sun', 'moon'],
    stuff: [
      'toy|🧸|is fun to play with', 'tv|📺|is fun to watch', 'crayon|🖍️|is for drawing', 'candy|🍬|is a sweet treat', 'shoe|👟|goes on a foot',
      'ball|⚽|is for bouncing and throwing', 'hat|🎩|goes on a head', 'phone|📱|is for calling people', 'book|📖|is for reading',
      'drum|🥁|is for making a beat', 'bell|🔔|is for ringing', 'key|🔑|opens a lock', 'balloon|🎈|is for parties'
    ],
    needs: { food: '🍽️', water: '💧', air: '💨', shelter: '🏠', sunlight: '☀️' },
    animals: ['dog', 'cat', 'bird', 'rabbit', 'horse', 'cow', 'duck', 'pig'],
    plants: ['sprout', 'flower', 'tree', 'sunflower', 'tulip', 'pine', 'palm'],
    // healthy plants shown next to the wilted one at level 5
    healthy: ['sprout', 'flower', 'tree', 'sunflower', 'tulip', 'pine', 'palm', 'cactus'],
    // pictures that look alike never share one question
    alike: [['tree', 'pine', 'palm'], ['flower', 'tulip', 'sunflower', 'rose'], ['ball', 'balloon'], ['bee', 'ladybug'], ['sun', 'fire']],
    missing: [
      'fish|This fish bowl has no water. What does the fish need?|water|A fish needs water to swim and breathe.',
      'dog|The dog has nothing to eat. What does the dog need?|food|A dog needs food to get energy and grow.',
      'rabbit|It is raining and the rabbit has nowhere to hide. What does the rabbit need?|shelter|A rabbit needs shelter to stay safe and dry.',
      'cat|The cat is very thirsty. What does the cat need?|water|A cat needs water to drink.',
      'bird|The bird is stuck in a tight, closed box. What does the bird need?|air|A bird needs air to breathe.',
      'horse|The horse has nothing to eat in the field. What does the horse need?|food|A horse needs food to get energy and grow.',
      'cow|The cow is very thirsty. What does the cow need?|water|A cow needs water to drink.',
      'duck|A cold wind is blowing and the duck has nowhere warm to go. What does the duck need?|shelter|A duck needs shelter to stay safe and warm.'
    ],
    // what we say about an animal or plant that needs something
    animalNeed: { food: 'food to get energy and grow', water: 'water to drink', air: 'air to breathe', shelter: 'shelter to stay safe and warm' },
    plantFact: { water: 'needs water. Its roots drink it from the soil.', sunlight: 'needs sunlight to make its food.', air: 'needs air. Its leaves take it in.' },
    // level 5, a plant that is missing something
    plantMissing: { water: 'with no water dries out and droops.', sunlight: 'with no sunlight cannot make its food, so it droops.' },
    clues: {
      sciAlive: 'Living things eat or drink, breathe and grow.', sciNotAlive: 'Look for something that never eats, breathes or grows.',
      sciAnimalNeed: 'Look for what an animal needs every day.', sciPlantNeed: 'Look for what a plant needs every day.',
      sciMissing: 'Look for the plant that looks droopy and dry.'
    }
  }
};
