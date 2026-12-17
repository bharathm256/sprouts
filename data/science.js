/*
  SCIENCE – curriculum and the animal facts behind the questions (edit freely).
  Kindergarten, topic Animals (NGSS K-LS1-1). The generator in js/science.js builds every question and wrong choice from this table.
  Each animal:  word|emoji|fields   (fields: letter:value,value;...)
    s sound   m how it moves   b baby name   h home   f food   c body covering   g group   t awake in the day or at night
  c body covering: fur, feathers and scales are asked; skin, outer (bugs), wrinkly (elephant), rough (shark), shell and spines only appear as wrong choices.
  A value ending in ? is also true but is never asked, so it never shows up as a wrong choice (a duck "flies", a chicken "flies?").
  Emoji are Unicode 10 or older so older Fire tablets can draw them.
*/
NS.SCIENCE_CURRICULUM = [
  { id: 'K', name: 'Kindergarten', skills: [
    { id: 'sci-k-animals', name: 'Animals', gen: 'sci', std: 'K-LS1-1', p: { topic: 'animals' } },
    { id: 'sci-k-living', name: 'Living things', gen: 'sci', std: 'K-LS1-1', p: { topic: 'living' } },
    { id: 'sci-k-plants', name: 'Plants', gen: 'sci', std: 'K-LS1-1', p: { topic: 'plants' } },
    { id: 'sci-k-senses', name: 'Five senses and my body', gen: 'sci', std: 'K-LS1-1', p: { topic: 'senses' } },
    { id: 'sci-k-weather', name: 'Weather, seasons and sky', gen: 'sci', std: 'K-ESS2-1', p: { topic: 'weather' } }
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
    'elephant|🐘|s:trumpet;m:walk,swim?;h:grassland;f:grass,leaves,apple,banana,carrot;c:wrinkly,fur?;g:mammal;t:day',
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
    'shark|🦈|m:swim;h:ocean;f:fish,meat;c:rough,scales?;g:fish',
    'octopus|🐙|m:swim;h:ocean;c:skin;g:sea animal',
    'crab|🦀|m:crawl,swim?;h:ocean;c:shell;g:sea animal',
    'owl|🦉|s:hoot;m:fly;h:tree;f:meat;c:feathers;g:bird;t:night',
    'eagle|🦅|m:fly;h:nest;f:fish,meat;c:feathers;g:bird;t:day',
    'bird|🐦|s:tweet;m:fly,hop?;h:nest;c:feathers;g:bird;t:day',
    'bat|🦇|m:fly;h:cave;c:fur;g:mammal;t:night',
    'bee|🐝|s:buzz;m:fly;h:hive;f:flower;c:outer,fur?;g:bug;t:day',
    'butterfly|🦋|m:fly;h:garden;f:flower;c:outer;g:bug;t:day',
    'ant|🐜|m:crawl;h:anthill;c:outer;g:bug',
    'ladybug|🐞|m:fly,crawl;h:leaf;c:outer;g:bug;t:day',
    'spider|🕷️|m:crawl;h:web;c:outer,fur?;g:eight-legged,bug?',
    'snail|🐌|m:crawl;h:shell;f:leaves;c:shell;g:shell animal,bug?',
    'caterpillar|🐛|m:crawl;h:leaf;f:leaves;c:outer,fur?;g:bug',
    'cricket|🦗|s:chirp;m:hop;h:grass;c:outer;g:bug',
    'lizard|🦎|m:crawl,run;h:rock;c:scales;g:reptile',
    'hedgehog|🦔|m:walk;h:burrow;c:spines;g:mammal;t:night',
    'squirrel|🐿️|m:hop,climb;h:tree;f:nuts;c:fur;g:mammal;t:day',
    'deer|🦌|m:run;b:fawn;h:forest;f:grass,leaves;c:fur;g:mammal;t:day'
  ],
  // food words and their pictures
  foods: { grass: '🌿', carrot: '🥕', banana: '🍌', fish: '🐟', cheese: '🧀', honey: '🍯', meat: '🍖', nuts: '🥜', leaves: '🍃', flower: '🌸', corn: '🌽', apple: '🍎' },
  // pictures that look alike never share one question
  alike: [['lion', 'tiger', 'cat'], ['mouse', 'hamster'], ['fish', 'shark', 'dolphin', 'whale'], ['ant', 'ladybug', 'bee', 'cricket'], ['bear', 'panda', 'koala'], ['grass', 'leaves'], ['snake', 'lizard', 'crocodile'], ['cow', 'sheep', 'goat']],
  // how to say things in a sentence: words with no "a" in front, words that are plural, and words shown in capitals
  noArt: ['corn', 'broccoli', 'lettuce', 'rice', 'candy', 'grass', 'wheat'],
  plural: ['nuts', 'leaves'],
  display: { tv: 'TV' },
  homes: { barn: 'in a barn', pond: 'in a pond', ocean: 'in the ocean', doghouse: 'in a doghouse', house: 'in a house', burrow: 'in a hole', cage: 'in a cage', shell: 'in a shell', grassland: 'on the grassland', tree: 'in a tree', den: 'in a den', river: 'in a river', ice: 'on the ice', forest: 'in the forest', cave: 'in a cave', nest: 'in a nest', hive: 'in a hive', garden: 'in a garden', anthill: 'in an anthill', leaf: 'on a leaf', web: 'in a web', grass: 'in the grass', rock: 'under a rock' },
  verbs: { walk: 'walks', run: 'runs', fly: 'flies', swim: 'swims', hop: 'hops', crawl: 'crawls', climb: 'climbs', slither: 'slithers' },
  covers: { fur: 'fur', feathers: 'feathers', scales: 'scales', skin: 'smooth skin', outer: 'a tough outer covering', wrinkly: 'thick, wrinkly skin', rough: 'rough skin', shell: 'a hard shell', spines: 'sharp spines' },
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
      'bird|The bird takes a big breath before it sings. What does the bird need to breathe?|air|A bird needs air to breathe.',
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
  },
  /*
    PLANTS (NGSS K-LS1-1). Built into questions by the "plants" topic in js/science.js. Emoji are Unicode 12 or older (never 🪷 🪴 🪵 🫑 🫛).
    names:    word|emoji|1 if it is a plant we show at level 1 (every line is). Level 1, "Tap the cactus."
    parts:    the four drawings for level 2, one plant with the asked part coloured in (small inline SVG, sized by font-size like an emoji)
    partInfo: what each part does, said about a wrong pick.   partQs: part|question|  (and "Tap the <part>." for each part)
    grow:     id|the four steps in order.   growEmoji: a picture for each step.
              growQs: id|question|answer|   extra questions on top of first, last, next and before
    foods:    word|emoji|what it is (fruit, vegetable, seed, root). A kind ending in ? is also true but never asked (corn is a vegetable too).
    where:    word|emoji|where it grows|a  (a = asked at level 5; the others are only wrong choices, and never grow in the asked place)
    seasons:  season|emoji|something true about it.   seasonQs: season|question
    alike:    pictures that look alike never share one question
  */
  plants: {
    names: [
      'tree|🌳|1', 'flower|🌸|1', 'grass|🌿|1', 'cactus|🌵|1', 'sunflower|🌻|1', 'tulip|🌷|1', 'pine|🌲|1', 'palm|🌴|1',
      'rose|🌹|1', 'sprout|🌱|1', 'clover|☘️|1', 'wheat|🌾|1'
    ],
    // every drawing is the same plant: a flower on top, a stem, two leaves, soil and roots. Only the asked part has colour.
    parts: (function () {
      const grey = '#b0bec5', col = { root: '#8d5524', stem: '#23a85f', leaf: '#23a85f', flower: '#ff5f3d' };
      const svg = on => {
        const c = k => (on === k ? col[k] : grey);
        return '<svg width="1em" height="1em" viewBox="0 0 100 100" role="img">'
          + `<path d="M50 62 L50 78 M50 68 L32 86 M50 68 L68 86 M50 74 L50 96" stroke="${c('root')}" stroke-width="7" stroke-linecap="round" fill="none"/>`
          + `<path d="M6 62 L94 62" stroke="${grey}" stroke-width="5" stroke-linecap="round"/>`
          + `<path d="M50 62 L50 28" stroke="${c('stem')}" stroke-width="10" stroke-linecap="round"/>`
          + `<ellipse cx="26" cy="46" rx="17" ry="9" transform="rotate(-30 26 46)" fill="${c('leaf')}"/>`
          + `<ellipse cx="74" cy="46" rx="17" ry="9" transform="rotate(30 74 46)" fill="${c('leaf')}"/>`
          + `<circle cx="50" cy="10" r="9" fill="${c('flower')}"/><circle cx="50" cy="28" r="9" fill="${c('flower')}"/>`
          + `<circle cx="40" cy="19" r="9" fill="${c('flower')}"/><circle cx="60" cy="19" r="9" fill="${c('flower')}"/>`
          + `<circle cx="50" cy="19" r="6" fill="${on === 'flower' ? '#ffc21a' : grey}"/></svg>`;
      };
      return { root: svg('root'), stem: svg('stem'), leaf: svg('leaf'), flower: svg('flower') };
    })(),
    partInfo: {
      root: 'The root drinks water from the soil and holds the plant in the ground.',
      stem: 'The stem holds the plant up and carries water up to the leaves.',
      leaf: 'The leaf makes food from sunlight and takes in air.',
      flower: 'The flower makes seeds, and its bright petals bring bees to visit.'
    },
    partQs: [
      'root|Which part drinks water from the soil?', 'root|Which part holds the plant in the ground?',
      'stem|Which part holds the plant up?', 'stem|Which part carries water up to the leaves?',
      'leaf|Which part makes food from sunlight?', 'leaf|Which part takes in air?',
      'flower|Which part makes seeds?', 'flower|Which part is bright so bees come to visit?'
    ],
    grow: ['flower|seed,sprout,plant,flower', 'tree|seed,sprout,tree,apple'],
    growEmoji: { seed: '🌰', sprout: '🌱', plant: '🌿', flower: '🌻', tree: '🌳', apple: '🍎' },
    growQs: [
      'flower|Which one is the baby plant?|sprout', 'flower|What does a flower make to grow new plants?|seed',
      'tree|Which one is the baby tree?|sprout', 'tree|What grows on an apple tree for us to eat?|apple'
    ],
    foods: [
      'apple|🍎|fruit', 'banana|🍌|fruit', 'strawberry|🍓|fruit', 'grape|🍇|fruit', 'orange|🍊|fruit', 'cherry|🍒|fruit', 'pear|🍐|fruit', 'watermelon|🍉|fruit',
      'lettuce|🥬|vegetable', 'broccoli|🥦|vegetable', 'carrot|🥕|root,vegetable', 'corn|🌽|seed,vegetable?', 'peanut|🥜|seed', 'chestnut|🌰|seed'
    ],
    foodKinds: { fruit: 'a fruit', vegetable: 'a vegetable', seed: 'a seed we eat', root: 'a root we eat' },
    where: [
      'cactus|🌵|in the hot, dry desert|a', 'palm|🌴|on a sunny beach|a', 'pine|🌲|on cold, snowy mountains|a', 'rice|🍚|in a wet, flooded field|a',
      'tulip|🌷|in a spring garden|', 'sunflower|🌻|in a sunny field|', 'rose|🌹|in a garden|', 'clover|☘️|on a lawn|'
    ],
    seasons: [
      'spring|🌸|Spring is rainy and green.', 'summer|☀️|Summer is hot and sunny.', 'fall|🍂|Fall is cool and windy.', 'winter|⛄|Winter is cold and snowy.'
    ],
    seasonQs: [
      'spring|When do the first flowers of the year bloom?', 'spring|When do seeds sprout and trees grow new leaves?', 'spring|When do rain showers help new plants pop up?',
      'summer|When is it hot, with lots of sun to help plants grow?', 'summer|When are the days long, hot and sunny?',
      'fall|When do leaves change colour and fall?', 'fall|When do farmers pick apples and pumpkins?',
      'winter|When do many trees have no leaves, and plants rest under the snow?', 'winter|When is the ground cold and covered in snow?'
    ],
    alike: [['tree', 'pine', 'palm'], ['flower', 'tulip', 'sunflower', 'rose'], ['grass', 'sprout', 'clover', 'wheat'], ['apple', 'cherry', 'strawberry'], ['peanut', 'chestnut'], ['lettuce', 'broccoli']],
    clues: {
      sciPlantName: 'Look at each picture again.', sciPartTap: 'Look at which part is coloured in.', sciPart: 'Think about what each part of a plant does.',
      sciGrow: 'Think about the order things grow, one step at a time.', sciPlantWhere: 'Think about what the place is like.', sciSeason: 'Think about the weather and what plants do then.',
      fruit: 'Fruits are sweet and grow from flowers.', vegetable: 'Vegetables are leaves, stems, roots and seeds we eat with a meal.',
      seed: 'Seeds grow inside fruits and pods, and some are good to eat.', root: 'Look for the one that grows under the soil.'
    }
  }
};

/*
  FIVE SENSES AND MY BODY (NGSS K-LS1-1). Built into questions by the "senses" topic in js/science.js. Emoji are Unicode 12 or older (never 🪥 🫁 🫀 🪶 🪨).
  Level 1, body parts.
    body:    id|emoji|a fact about it. "Tap the <id>." for each line, so the id is the word the picture shows (eyes, ear).
    bodyQs:  id|question.   "Which part do you walk with?"
  Level 2, which sense.
    senses:  id|body part|emoji|what that body part does (no full stop).   The emoji is the body part, because no emoji shows a sense.
    senseQs: body|part id|question (the choices are body parts)   or   sense|sense id|question (the choices are senses). Never mixed in one question.
  Level 3, describing words.
    feelPairs: the opposite words. feel: id|emoji|the thing as a phrase|its describing words (one from each pair at most).
               "Which one is loud?" has the loud thing right and wrong choices from the opposite word's things.
  Level 4, which two senses.
    twoQs:   id|question|the two senses used|senses that play no part|fact. Every wrong pair holds a sense that plays no part.
             A pair's id is its two sense words joined in the order of senseOrder (smelltaste); the app shows "smell and taste".
  Level 5, healthy and safe.
    safe:    id|emoji|a true line about it.  safeQs: right id|question|wrong ids (all clearly wrong for that question).
  alike: pictures that look alike never share one question.   clues: the clue half of each detective tip.
*/
NS.SCIENCE.senses = {
  body: [
    'eyes|👀|You see with your eyes.', 'ear|👂|You hear with your ear.', 'nose|👃|You smell with your nose.', 'mouth|👄|You eat and talk with your mouth.',
    'hands|🤲|You hold and clap with your hands.', 'tongue|👅|You taste with your tongue.', 'foot|🦶|You stand and walk on your foot.', 'teeth|🦷|You chew with your teeth.'
  ],
  bodyQs: [
    'eyes|Which part do you see with?', 'ear|Which part do you hear with?', 'nose|Which part do you smell with?', 'mouth|Which part do you talk with?',
    'hands|Which part do you clap with?', 'tongue|Which part do you taste with?', 'foot|Which part do you kick a ball with?', 'foot|Which part do you walk with?',
    'teeth|Which part do you chew with?', 'teeth|Which part do you brush every morning and night?'
  ],
  senseOrder: ['see', 'hear', 'smell', 'taste', 'touch'],
  senses: [
    'see|eyes|👀|Your eyes see things', 'hear|ears|👂|Your ears hear sounds', 'smell|nose|👃|Your nose smells things',
    'taste|tongue|👅|Your tongue tastes things', 'touch|hands|✋|Your hands feel things'
  ],
  senseQs: [
    'body|eyes|What do you use to see a rainbow?', 'body|eyes|What do you use to look at a picture?', 'body|ears|What do you use to hear a bell?', 'body|ears|What do you use to listen to music?',
    'body|nose|What do you use to smell a flower?', 'body|nose|What do you use to smell cookies baking?', 'body|tongue|What do you use to taste ice cream?', 'body|tongue|What do you use to taste a lemon?',
    'body|hands|What do you use to feel a soft blanket?', 'body|hands|What do you use to feel if water is hot or cold?',
    'sense|smell|Which sense tells you a flower smells nice?', 'sense|see|Which sense tells you a ball is red?', 'sense|hear|Which sense tells you a dog is barking?',
    'sense|taste|Which sense tells you a lemon is sour?', 'sense|touch|Which sense tells you a blanket is soft?', 'sense|see|Which sense do you use to look at a picture book?',
    'sense|hear|Which sense do you use to listen to a song?', 'sense|smell|Which sense tells you bread is baking in the oven?', 'sense|taste|Which sense tells you candy is sweet?',
    'sense|touch|Which sense tells you ice is cold?'
  ],
  feelPairs: [['loud', 'quiet'], ['hot', 'cold'], ['soft', 'rough'], ['sweet', 'sour']],
  feel: [
    'drum|🥁|a drum|loud', 'trumpet|🎺|a trumpet|loud', 'firetruck|🚒|a fire truck|loud', 'thunder|⛈️|thunder|loud', 'megaphone|📢|a megaphone|loud',
    'mouse|🐭|a mouse|quiet', 'snail|🐌|a snail|quiet', 'whisper|🤫|a whisper|quiet', 'book|📖|a book|quiet', 'fish|🐟|a fish|quiet',
    'fire|🔥|fire|hot', 'sun|☀️|the sun|hot', 'volcano|🌋|a volcano|hot', 'stew|🍲|a pot of stew|hot',
    'ice|🧊|ice|cold', 'icecream|🍦|ice cream|cold,sweet', 'snowman|⛄|a snowman|cold', 'snowflake|❄️|a snowflake|cold',
    'teddy|🧸|a teddy bear|soft', 'bunny|🐰|a bunny|soft', 'sock|🧦|a sock|soft', 'scarf|🧣|a scarf|soft', 'cloud|☁️|a cloud|soft',
    'brick|🧱|a brick|rough', 'coconut|🥥|a coconut|rough', 'pineapple|🍍|a pineapple|rough', 'cactus|🌵|a cactus|rough',
    'candy|🍬|candy|sweet', 'cake|🍰|cake|sweet', 'honey|🍯|honey|sweet', 'cookie|🍪|a cookie|sweet',
    'lemon|🍋|a lemon|sour', 'pickle|🥒|a pickle|sour', 'greenapple|🍏|a green apple|sour'
  ],
  twoQs: [
    'orange|You eat a juicy orange. Which two senses do you use the most?|taste,smell|hear|You taste the orange with your tongue and smell it with your nose.',
    'firetruck|A fire truck goes by with its siren on. Which two senses tell you it is coming?|see,hear|taste,smell|You see the fire truck with your eyes and hear its siren with your ears.',
    'puppy|You pet a fluffy puppy and watch its tail wag. Which two senses do you use?|see,touch|taste,smell|You see the puppy with your eyes and feel its fur with your hands.',
    'popcorn|Popcorn is popping in the pot. Which two senses tell you it is ready?|hear,smell|taste,touch|You hear the popcorn pop with your ears and smell it with your nose.',
    'kitten|A kitten purrs on your lap. Which two senses tell you it is happy?|hear,touch|taste,smell|You hear the purr with your ears and feel it with your hands.',
    'icecream|You lick a cold ice cream cone. Which two senses do you use?|taste,touch|hear|You taste the ice cream with your tongue and feel how cold it is with your hands.',
    'rose|You stop to look at a rose and sniff it. Which two senses do you use?|see,smell|hear,taste|You see the rose with your eyes and smell it with your nose.',
    'strawberry|You look at a red strawberry and take a bite. Which two senses do you use?|see,taste|hear|You see the strawberry with your eyes and taste it with your tongue.',
    'bread|You hold a warm loaf of bread and sniff it. Which two senses do you use?|smell,touch|hear|You feel the warm bread with your hands and smell it with your nose.',
    'rain|Rain taps on the roof and you look out the window. Which two senses do you use?|see,hear|taste,smell|You see the rain with your eyes and hear it with your ears.',
    'pizza|You take a bite of hot pizza. Which two senses do you use the most?|taste,smell|hear|You taste the pizza with your tongue and smell it with your nose.',
    'drum|You tap a drum and feel it shake. Which two senses do you use?|hear,touch|taste,smell|You hear the drum with your ears and feel it shake with your hands.'
  ],
  safe: [
    'soap|🧼|Soap and water wash dirt away.', 'bath|🛁|A bath gets you clean all over.', 'bed|🛌|You sleep in your bed at night to rest and grow.', 'sleep|😴|Sleep gives your body time to rest and grow.',
    'moon|🌙|The moon comes out at night, when it is time for bed.', 'apple|🍎|An apple is a healthy snack.', 'carrot|🥕|A carrot is a healthy snack.',
    'broccoli|🥦|Broccoli is a healthy snack.', 'banana|🍌|A banana is a healthy snack.', 'water|💧|Water is the best drink for your body.',
    'fire|🔥|Fire is very hot, so never touch it.', 'tea|☕|Hot tea is only for grown-ups to carry.', 'soup|🍲|Hot soup needs to cool down before you eat it.',
    'hat|👒|A hat keeps the sun off your face.',
    'ball|⚽|A ball is fun to play with.', 'teddy|🧸|A teddy bear is soft to hug.', 'book|📖|A book is fun to read.', 'shoe|👟|A shoe goes on your foot.',
    'bike|🚲|A bike is fun to ride.', 'car|🚗|A car takes you places.', 'tv|📺|A TV is for watching shows.', 'game|🎮|A game is fun to play.', 'drum|🥁|A drum is loud.',
    'sun|☀️|The sun is bright in the day.', 'rainbow|🌈|A rainbow shows up after rain.', 'flower|🌸|A flower smells nice.',
    'candy|🍭|Candy is a sweet treat for once in a while.', 'donut|🍩|A donut is a sweet treat for once in a while.', 'fries|🍟|Fries are a salty treat for once in a while.',
    'cookie|🍪|A cookie is a sweet treat for once in a while.', 'soda|🥤|Soda is full of sugar, so it is not the best drink for your body.', 'juice|🧃|Juice has lots of sugar, so it is not the best drink for your body.', 'cake|🍰|Cake is a treat for a birthday.',
    'ice|🧊|Ice is cold.', 'icecream|🍦|Ice cream is cold.',
    'gloves|🧤|Gloves keep your hands warm.', 'boots|🥾|Boots keep your feet dry.', 'scarf|🧣|A scarf keeps your neck warm.'
  ],
  safeQs: [
    'soap|What do you use with water to wash your hands?|ball,book,teddy,shoe', 'soap|Your hands are dirty from playing outside. What helps get them clean?|book,teddy,bike',
    'bath|What helps you get clean all over?|ball,bike,tv', 'bed|Where do you sleep at night?|bike,ball,car', 'sleep|What gives your body time to rest and grow?|tv,game,drum',
    'moon|Which one tells you it is time for bed?|sun,rainbow,flower',
    'apple|Which one is a healthy snack?|candy,donut,fries,cookie', 'carrot|Which one is a healthy snack to crunch on?|candy,donut,fries,cookie',
    'broccoli|Which one is a healthy food to eat with dinner?|candy,donut,fries,cookie', 'banana|Which one is a healthy snack to peel and eat?|candy,donut,fries,cookie',
    'water|What is the best drink when you are thirsty?|soda,juice,tea', 'water|What should you drink after running and playing?|soda,juice,tea',
    'fire|Which one should you never touch?|ball,teddy,flower,book', 'tea|Which hot drink is only for grown-ups to carry?|ball,teddy,ice',
    'soup|Which one needs to cool down before you eat it?|icecream,apple,carrot', 'hat|What helps keep the sun off your face?|gloves,boots,scarf'
  ],
  alike: [['mouth', 'tongue', 'teeth']],
  clues: {
    sciBody: 'Look at each picture again.', sciSense: 'Think about which part of your body does the job.', sciFeel: 'Think about how it sounds, feels or tastes.',
    sciTwoSenses: 'Think about what is happening.', sciSafe: 'Think about what keeps your body healthy and safe.'
  }
};

/*
  WEATHER, SEASONS AND SKY (NGSS K-ESS2-1, also K-ESS3-2 and K-PS3-1). Built into questions by the "weather" topic in js/science.js.
  Emoji are Unicode 12 or older (never 🪁 🪨 🪵 🛝).
  Level 1, name the weather.
    names:   id|emoji|a fact about it. "Tap the <id> one." for each line. The five emoji are also the days of the level 5 charts.
    nameQs:  id|question.   "Which weather is good for flying a kite?"
  Level 2, what to wear or bring.
    wear:    id|emoji|what it is for.   wearQs: right id|question|three wrong ids (all clearly wrong for that weather).
  Level 3, the four seasons. The choices, their pictures and facts come from NS.SCIENCE.plants.seasons (read, never copied).
    seasonOrder: the seasons in order; every season gets an "after" and a "before" question.
    seasonQs:    season|question (what happens in that season)
  Level 4, day or night, sun and shade.
    sky:     id|emoji|a true line about it.
    skyQs:   right id|question|three wrong ids.   The shade is shown with a tree.
  Level 5, storm safety and weather charts.
    storm:   id|emoji|a calm, true line.   stormQs: right id|question|three wrong ids.
    charts:  id|4 weather emoji, one for each day, left to right. One weather shows up most often.
    chartQs: chart id|count|weather (how many days)   or   chart id|day|weather (appears once: which day, counted from the left)   or   chart id|most.
    numbers: id|keycap picture for 1 to 4, the choices for count and day questions.
  alike: pictures that look alike never share one question.   clues: the clue half of each detective tip.
*/
NS.SCIENCE.weather = {
  names: [
    'sunny|☀️|Sunny weather is bright and warm.', 'rainy|🌧️|Rainy weather has raindrops falling from the clouds.', 'snowy|❄️|Snowy weather is cold, with white snowflakes falling.',
    'windy|🌬️|Windy weather blows the leaves and moves the trees.', 'cloudy|☁️|Cloudy weather has a sky full of grey clouds.'
  ],
  nameQs: [
    'windy|Which weather is good for flying a kite?', 'rainy|Which weather makes puddles?', 'snowy|Which weather lets you build a snowman?',
    'sunny|Which weather is good for a day at the beach?', 'rainy|Which weather makes the grass wet with raindrops?', 'snowy|Which weather has white flakes falling from the sky?',
    'windy|Which weather blows the leaves around the yard?', 'sunny|Which weather is bright and hot?', 'cloudy|Which weather has a sky full of clouds but no rain?',
    'sunny|Which weather makes shadows on the ground?', 'rainy|Which weather is best for splashing in puddles?', 'windy|Which weather makes your hair fly around?'
  ],
  wear: [
    'umbrella|🌂|An umbrella keeps you dry in the rain.', 'sunglasses|🕶️|Sunglasses keep the bright sun out of your eyes.', 'sunhat|👒|A sun hat keeps the hot sun off your head.',
    'gloves|🧤|Gloves keep your hands warm in the cold.', 'scarf|🧣|A scarf keeps your neck warm in the cold.', 'coat|🧥|A coat keeps your body warm when it is chilly.',
    'boots|🥾|Boots keep your feet warm and dry.', 'sandals|👡|Sandals keep your feet cool on a hot day.', 'tshirt|👕|A T-shirt is light and cool to wear on a hot day.'
  ],
  wearQs: [
    'umbrella|It is raining. What should you bring?|sunglasses,sunhat,gloves', 'umbrella|Dark clouds are dropping rain on the town. What keeps you dry?|sunglasses,sunhat,tshirt',
    'boots|There are puddles to splash in. What keeps your feet dry?|sunglasses,sunhat,scarf', 'sunglasses|It is very sunny and bright. What helps your eyes?|gloves,scarf,coat',
    'sunhat|The sun is hot on your head. What should you wear?|gloves,scarf,coat', 'tshirt|It is a hot summer day. What should you wear?|coat,gloves,scarf',
    'sandals|You are going to the hot, sunny beach. What do you wear?|coat,gloves,scarf', 'gloves|It is snowing and cold. What keeps your hands warm?|sunglasses,sunhat,sandals',
    'scarf|The air is cold. What keeps your neck warm?|sunglasses,sandals,tshirt', 'coat|It is a freezing cold day. What do you put on?|sandals,tshirt,sunhat',
    'boots|You are going out to play in the deep snow. What keeps your feet warm and dry?|sandals,sunglasses,sunhat', 'coat|It is windy and chilly. What should you wear?|sandals,tshirt,sunglasses',
    'scarf|The wind is blowing and it is cold. What keeps your neck cosy?|sunglasses,sandals,tshirt'
  ],
  seasonOrder: ['spring', 'summer', 'fall', 'winter'],
  seasonQs: [
    'fall|When do leaves fall?', 'spring|When do rain showers make everything green?', 'spring|When do baby flowers and new leaves pop out?',
    'summer|When is it hot and sunny?', 'summer|When do you swim to cool off in the hot sun?', 'fall|When is it cool and windy, and the leaves change colour?',
    'winter|When is it cold and snowy?', 'winter|When do you build a snowman?'
  ],
  sky: [
    'sun|☀️|The sun shines in the day and warms us up.', 'moon|🌙|The moon glows in the night sky.', 'star|⭐|Stars twinkle in the night sky.',
    'rainbow|🌈|A rainbow is a curve of colours in the sky after rain.', 'snowman|⛄|A snowman is made of snow, so it melts when it gets warm.',
    'ice|🧊|Ice is frozen water, so it melts when it gets warm.', 'shade|🌳|Shade under a tree is cool, because the leaves block the sun.',
    'desert|🏜️|A desert is very hot and dry in the day.', 'fire|🔥|Fire is very hot.', 'house|🏠|A house stays the same in the sun.',
    'flower|🌸|A flower grows in the sun, it does not melt.', 'ball|⚽|A ball stays the same in the sun.', 'book|📖|A book stays the same in the sun.', 'bike|🚲|A bike stays the same in the sun.'
  ],
  skyQs: [
    'moon|Which one do you see in the sky at night?|sun,rainbow,snowman', 'moon|Which one glows in the dark sky when you go to bed?|sun,rainbow,snowman',
    'sun|Which one comes up in the morning and lights the day?|moon,star,snowman', 'star|Which little light twinkles in the night sky?|sun,rainbow,snowman',
    'sun|What warms the sand at the beach?|moon,star,snowman', 'snowman|What melts in the warm sun?|flower,house,ball', 'ice|What melts into water in the hot sun?|ball,book,bike',
    'sun|What helps wet clothes dry on the line?|moon,star,snowman', 'sun|What heats up the playground slide on a summer day?|moon,star,snowman',
    'sun|What gives plants the light they need to grow?|moon,star,snowman', 'shade|Where can you cool off on a hot, sunny day?|sun,desert,fire',
    'shade|You are hot from playing in the sun. Where should you rest?|sun,desert,fire', 'shade|Where can a puppy rest to stay cool on a hot day?|sun,desert,fire'
  ],
  storm: [
    'house|🏠|A house keeps you cosy and dry while the storm passes.', 'bed|🛏️|A bed is a cosy place to stay inside while the storm passes.',
    'couch|🛋️|A couch is a cosy place to stay inside while the storm passes.', 'beach|🏖️|The beach is right next to the water, so it is not a place to be in a storm.',
    'boat|⛵|A boat is out on the water, so it is not a place to be in a storm.', 'pool|🏊|Stay out of the pool when there is lightning. Get out of the water and go inside.',
    'hill|⛰️|A hill is out in the open, so it is not a place to be in a storm.'
  ],
  stormQs: [
    'house|There is thunder and lightning outside. Where is the best place to be?|beach,boat,pool', 'house|You hear thunder. Where should you go?|beach,boat,hill',
    'house|Lightning is flashing in the sky. Where is the safest place to be?|pool,hill,beach', 'pool|Lightning is flashing. Which place should you stay away from?|house,bed,couch',
    'boat|Thunder is rumbling. Which place should you stay away from?|house,bed,couch', 'beach|Lightning is in the sky. Which place should you stay away from?|house,bed,couch',
    'house|A storm is passing by. Where should you stay with a grown-up until it is over?|beach,boat,hill', 'house|Your grown-up says it is time to come in because of lightning. Where do you go?|pool,boat,hill'
  ],
  charts: ['c1|☀️☀️🌧️☀️', 'c2|🌧️☀️🌧️🌬️', 'c3|❄️❄️☁️❄️', 'c4|🌬️☁️🌬️🌬️'],
  chartQs: [
    'c1|count|sunny', 'c1|day|rainy', 'c1|most', 'c2|count|rainy', 'c2|day|sunny', 'c2|most', 'c3|count|snowy', 'c3|day|cloudy', 'c3|most', 'c4|count|windy', 'c4|day|cloudy', 'c4|most'
  ],
  numbers: ['one|1️⃣', 'two|2️⃣', 'three|3️⃣', 'four|4️⃣'],
  alike: [['rainy', 'cloudy']],
  clues: {
    sciWeather: 'Look at each picture again and think about the sky.', sciWear: 'Think about what the weather is like.', sciSeasons: 'Think about the weather in each season.',
    sciSeasonOrder: 'Think about the order of the seasons, round and round.', sciSky: 'Think about when you see it and how it feels.',
    sciStorm: 'Think about staying inside and away from water until the storm passes.', sciChart: 'Look at each day on the chart from the left.'
  }
};
