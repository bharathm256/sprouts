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
    { id: 'sci-k-animals', name: 'Animals', gen: 'sci', std: 'K-LS1-1', p: { topic: 'animals' } }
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
  }
};
