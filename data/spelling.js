/*
  SPELLING – curriculum and word lists (edit freely).
  -------------------------------------------------
  Aligned to the US Common Core ELA standards for K–2:
    Foundational Skills  RF.K.2–3, RF.1.2–3, RF.2.3   (phonics: sounds, digraphs, blends, vowel patterns, endings, irregular words)
    Language             L.K.2d, L.1.2d, L.2.2c–d, L.2.4d (spelling simple words, patterns, contractions, compound words)
  Sight / tricky words follow the Dolch lists (pre-primer & primer for K, first grade for 1, second grade for 2).

  Every skill gets harder by level:
    level 1  pick the right spelling            level 2  fill in the missing letters (or pick from more choices)
    level 3  spell with a few letter tiles      level 4  more distractor tiles      level 5  full alphabet
  Lists are ordered roughly easy → hard; low levels use the start of each list (skills marked all: true use every word).
  Words never repeat until every word the skill can use has been asked once.

  Entry formats (one string per word, fields separated by |, "_" marks where the word goes in the sentence):
    words        'word|picture|sentence'
    sight words  'word|sentence|common misspellings'
    endings      'base+ending|sentence'   or   'base+ending=answer|sentence|rule'   (rule: double, drope, yies)
    compounds    'first+second|picture|sentence'
    contractions 'two words=contraction|sentence'
*/
NS.SPELLING_CURRICULUM = [
  { id: 'K', name: 'Kindergarten', skills: [
    { id: 'sp-k-first', name: 'First sounds', gen: 'spell', std: 'RF.K.3a', p: { list: 'cvc', kind: 'letter', pos: 'first', tip: 'Say the word slowly. Which sound comes first?' } },
    { id: 'sp-k-last', name: 'Last sounds', gen: 'spell', std: 'RF.K.2d', p: { list: 'cvc', kind: 'letter', pos: 'last', tip: 'Say the word slowly. Which sound comes at the end?' } },
    { id: 'sp-k-vowel', name: 'Middle vowels', gen: 'spell', std: 'RF.K.3b', p: { list: 'cvc', kind: 'letter', pos: 'vowel', tip: 'Short vowels: a as in apple, e as in egg, i as in itch, o as in octopus, u as in up.' } },
    { id: 'sp-k-cvc', name: 'Spell short words', gen: 'spell', std: 'L.K.2d', p: { list: 'cvc', kind: 'word', all: true, cat: 'vowel', patterns: ['a', 'e', 'i', 'o', 'u'], tip: 'Tap out each sound, c-a-t, and write one letter for each sound.' } },
    { id: 'sp-k-sight', name: 'Sight words', gen: 'spell', std: 'RF.K.3c', p: { list: 'sightK', kind: 'sight', all: true, tip: 'Sight words are tricky. Look at it, say it, cover it, write it, check it!' } }
  ]},
  { id: '1', name: 'Grade 1', skills: [
    { id: 'sp-1-digraph', name: 'sh, ch, th, wh, ck', gen: 'spell', std: 'RF.1.3a', p: { list: 'digraph', kind: 'word', cat: 'digraph', patterns: ['sh', 'ch', 'th', 'wh', 'ck'], tip: 'sh, ch, th, wh and ck are two letters that make one sound.' } },
    { id: 'sp-1-blend', name: 'Blends', gen: 'spell', std: 'RF.1.2b', p: { list: 'blend', kind: 'word', cat: 'blend', patterns: ['fr', 'fl', 'cr', 'dr', 'pl', 'sl', 'sw', 'st', 'nt', 'nd', 'lk', 'ft', 'cl', 'gr', 'br', 'tr', 'sn', 'sp', 'mp', 'gl', 'bl'], tip: 'In a blend you hear both sounds, like f-r in frog.' } },
    { id: 'sp-1-magice', name: 'Magic e', gen: 'spell', std: 'RF.1.3c', p: { list: 'magice', kind: 'word', cat: 'silente', tip: 'A silent e at the end makes the vowel say its name: cap becomes cape.' } },
    { id: 'sp-1-team', name: 'Vowel teams', gen: 'spell', std: 'RF.1.3c', p: { list: 'team1', kind: 'word', cat: 'team', patterns: ['ai', 'ay', 'ee', 'ea', 'oa'], tip: 'Two vowels together make one long sound: rain, play, tree, leaf, boat.' } },
    { id: 'sp-1-endings', name: 'Adding -s, -es, -ed, -ing', gen: 'spell', std: 'RF.1.3f', p: { list: 'end1', kind: 'suffix', tip: 'Add the ending to the end of the word. Words ending in s, x, sh or ch add -es.' } },
    { id: 'sp-1-sight', name: 'Tricky words', gen: 'spell', std: 'RF.1.3g', p: { list: 'sight1', kind: 'sight', all: true, tip: 'Tricky words don\'t follow the rules. Look at it, say it, cover it, write it, check it!' } }
  ]},
  { id: '2', name: 'Grade 2', skills: [
    { id: 'sp-2-team', name: 'More vowel teams', gen: 'spell', std: 'RF.2.3b', p: { list: 'team2', kind: 'word', cat: 'team', patterns: ['igh', 'oo', 'ou', 'ow', 'oi', 'oy', 'ew', 'ue'], tip: 'igh says i (night), oo says oo (moon), ou and ow say ow (cloud, cow), oi and oy say oy (point, toy).' } },
    { id: 'sp-2-bossyr', name: 'Bossy r: ar, or, er, ir, ur', gen: 'spell', std: 'RF.2.3', p: { list: 'rctrl', kind: 'word', cat: 'rctrl', patterns: ['ar', 'or', 'er', 'ir', 'ur'], tip: 'An r after a vowel changes its sound. er, ir and ur sound the same, so learn which one each word uses.' } },
    { id: 'sp-2-suffix', name: 'Spelling rules for endings', gen: 'spell', std: 'L.2.2d', p: { list: 'end2', kind: 'suffix', tip: 'Short vowel? Double the last letter (hop → hopping). Silent e? Drop it (bake → baking). Ends in y? Change y to i (baby → babies).' } },
    { id: 'sp-2-compound', name: 'Compound words', gen: 'spell', std: 'L.2.4d', p: { list: 'compound', kind: 'compound', tip: 'A compound word is two small words joined together: sun + flower = sunflower.' } },
    { id: 'sp-2-contract', name: 'Contractions', gen: 'spell', std: 'L.2.2c', p: { list: 'contraction', kind: 'contraction', tip: 'A contraction squeezes two words together. The apostrophe takes the place of the missing letters: do not → don\'t.' } },
    { id: 'sp-2-sight', name: 'Tricky words', gen: 'spell', std: 'RF.2.3f', p: { list: 'sight2', kind: 'sight', all: true, tip: 'Tricky words don\'t follow the rules. Look at it, say it, cover it, write it, check it!' } }
  ]}
];

NS.SPELL = {
  cvc: [
    'cat|🐱|The _ says meow.', 'dog|🐶|The _ wags its tail.', 'sun|☀️|The _ is hot and bright.', 'pig|🐷|The _ rolls in the mud.',
    'bed|🛏️|I sleep in my _.', 'hat|🎩|Dad has a tall _.', 'bus|🚌|I ride the _ to school.', 'box|📦|The toys are in a _.',
    'hen|🐔|The _ laid an egg.', 'cup|☕|Drink from the _.', 'fox|🦊|The _ has a fluffy tail.', 'bug|🐛|A _ is on the leaf.',
    'map|🗺️|We look at the _ to find the way.', 'pen|🖊️|I write with a _.', 'six|6️⃣|A bug has _ legs.', 'van|🚐|We ride in a big _.',
    'net|🥅|The ball went in the _.', 'pot|🍲|Soup is hot in the _.', 'nut|🥜|The squirrel eats a _.', 'bat|🦇|A _ can fly at night.',
    'web|🕸️|The spider made a _.', 'pin|📌|Use a _ to hang the picture.', 'hot|🔥|The fire is _.', 'hug|🤗|Give me a big _.',
    'rat|🐀|The _ ran into a hole.', 'leg|🦵|I hopped on one _.', 'lip|👄|I bit my _.', 'tub|🛁|I take a bath in the _.',
    'man|👨|The _ waves hello.', 'jet|✈️|The _ flies in the sky.', 'kid|🧒|The _ likes to play.', 'top|🔝|Go to the _ of the hill.',
    'run|🏃|I can _ fast.', 'bag|👜|Put the book in the _.', 'ten|🔟|I can count to _.', 'dig|⛏️|Dogs like to _ holes.',
    'cap|🧢|I wear a red _.', 'red|🔴|A stop sign is _.', 'win|🏆|We hope our team will _.', 'dot|⚫|Put a _ on the paper.',
    'pan|🍳|Mom cooks eggs in a _.', 'can|🥫|Soup comes in a _.'
  ],
  sightK: [
    'the|I see _ big dog.|teh,thu,da', 'a|I have _ cat.|u,e,uh', 'to|We go _ the park.|tu,too,ot', 'and|Mom _ Dad are here.|an,adn,nad',
    'is|The cat _ soft.|iz,si,es', 'it|Look at _ go!|et,ti,itt', 'you|I love _.|yu,yoo,uoy', 'we|Can _ play now?|wee,ew,wi',
    'my|This is _ hat.|mi,mye,ym', 'see|I can _ the moon.|sea,se,cee', 'can|I _ jump high.|kan,cna,cann', 'go|Let\'s _ outside.|goe,og,gow',
    'me|Come with _.|mee,em,mi', 'he|_ is my brother.|hee,eh,hi', 'she|_ is my sister.|shee,sh,seh', 'look|_ at the bird!|luk,lok,lukk',
    'like|I _ ice cream.|lik,liek,lyke', 'are|We _ friends.|ar,aer,our', 'here|Come _, please.|hear,heer,hre', 'for|This gift is _ you.|four,fro,fer',
    'come|Please _ in.|cum,coem,kom', 'play|Let\'s _ a game.|plai,paly,pley', 'up|The kite went _.|uup,op,pu', 'down|Sit _ on the rug.|doun,dwon,donw',
    'in|The fish is _ the bowl.|en,ni,inn', 'at|Look _ me!|ta,et,att', 'no|_, thank you.|know,noe,on', 'yes|_, I want some.|yez,yse,yess'
  ],
  digraph: [
    'ship|🚢|The _ sails on the sea.', 'fish|🐟|A _ swims in the pond.', 'duck|🦆|The _ says quack.', 'chick|🐤|The baby _ says peep.',
    'shell|🐚|I found a _ at the beach.', 'bath|🛁|I take a _ at night.', 'sock|🧦|I lost one _.', 'dish|🍽️|Put the food on a _.',
    'shop|🏪|We buy milk at the _.', 'thumb|👍|I gave a _ up.', 'three|3️⃣|I have _ pets.', 'whale|🐋|A _ is a very big sea animal.',
    'clock|🕒|The _ says it is time for bed.', 'truck|🚚|The _ is full of boxes.', 'lunch|🍱|We eat _ at noon.', 'chair|🪑|Sit on the _.',
    'teeth|🦷|Brush your _ every day.', 'cheese|🧀|Mice like to eat _.'
  ],
  blend: [
    'frog|🐸|The _ hops on a log.', 'flag|🚩|The _ waves in the wind.', 'crab|🦀|A _ walks sideways.', 'drum|🥁|Bang the _!',
    'stop|🛑|Cars must _ at the red sign.', 'hand|✋|Raise your _.', 'milk|🥛|I drink _ with lunch.', 'gift|🎁|I got a _ for my birthday.',
    'clap|👏|_ your hands!', 'swim|🏊|I like to _ in the pool.', 'sled|🛷|We ride the _ down the hill.', 'tent|⛺|We sleep in a _ when we camp.',
    'lamp|💡|Turn on the _.', 'grin|😁|She has a big _.', 'drip|💧|Water can _ from the tap.', 'plant|🌱|Water the _ so it grows.',
    'snack|🍪|I eat a _ after school.', 'brick|🧱|I put one _ on the wall.', 'glad|😊|I am _ you came.', 'block|🧊|The ice is a cold _.'
  ],
  magice: [
    'cake|🎂|We ate _ at the party.', 'bike|🚲|I ride my _ to the park.', 'home|🏠|We go _ after school.', 'five|5️⃣|I have _ fingers on one hand.',
    'bone|🦴|The dog chews a _.', 'nose|👃|I smell with my _.', 'game|🎮|Let\'s play a _.', 'kite|🪁|My _ flies high.',
    'rose|🌹|A _ is a red flower.', 'nine|9️⃣|Seven, eight, _, ten.', 'cube|🧊|An ice _ is cold.', 'lake|🏞️|We swim in the _.',
    'dice|🎲|Roll the _!', 'snake|🐍|The _ says hiss.', 'plane|✈️|The _ flies above the clouds.', 'smile|😃|Your _ makes me happy.',
    'grape|🍇|A _ is a small purple fruit.', 'cute|🐣|The baby chick is so _.'
  ],
  team1: [
    'tree|🌳|A bird sits in the _.', 'bee|🐝|The _ makes honey.', 'rain|🌧️|Take an umbrella in the _.', 'boat|⛵|We sail in a _.',
    'feet|🦶|I have two _.', 'goat|🐐|The _ eats grass.', 'day|☀️|It is a sunny _.', 'tea|🍵|Grandma drinks hot _.',
    'sea|🌊|Fish swim in the _.', 'leaf|🍃|A _ fell from the tree.', 'soap|🧼|Wash your hands with _.', 'coat|🧥|Wear a _ when it is cold.',
    'sheep|🐑|The _ says baa.', 'train|🚆|The _ goes choo choo.', 'snail|🐌|The _ moves very slowly.', 'nail|💅|I painted my _.',
    'paint|🎨|We _ a picture.', 'road|🛣️|The car drives on the _.', 'beach|🏖️|We play in the sand at the _.', 'hay|🐴|Horses eat _.'
  ],
  end1: [
    'jump+ing|The kids are _ on the bed.', 'play+ing|We are _ tag.', 'dog+s|Two _ ran in the park.', 'kick+s|She _ the ball.',
    'look+ed|I _ out the window.', 'help+ed|Dad _ me tie my shoes.', 'bird+s|The _ sing in the morning.', 'walk+ed|We _ to school.',
    'read+ing|Mom is _ a book.', 'sing+ing|The birds are _.', 'cook+ed|Grandpa _ dinner.', 'rain+ed|It _ all day.',
    'call+ed|I _ my friend.', 'pull+ing|He is _ the wagon.', 'box+es|We packed the toys in _.', 'wish+es|I made three _.',
    'dish+es|I help wash the _.', 'fox+es|The _ live in the woods.', 'lunch+es|We packed our _.', 'bus+es|Two yellow _ came to school.'
  ],
  sight1: [
    'said|She _ hello.|sed,siad,sayd', 'was|It _ fun.|wuz,waz,wsa', 'they|_ are my friends.|thay,tehy,thei', 'have|I _ a dog.|hav,haev,hafe',
    'what|_ is your name?|wat,whut,wht', 'some|Can I have _ juice?|sum,som,soem', 'of|A cup _ milk.|uv,ov,fo', 'from|This card is _ Grandma.|frum,form,fron',
    'put|_ the toys away.|poot,pot,putt', 'want|I _ a cookie.|wont,wnat,whant', 'who|_ is at the door?|hoo,how,wo', 'there|The ball is over _.|their,ther,thare',
    'where|_ is my hat?|were,wher,whare', 'were|We _ at the park.|where,wer,wure', 'any|Do you have _ pets?|eny,enny,ani', 'many|How _ cats do you see?|meny,manny,mny',
    'could|I _ see the stars.|cud,coud,culd', 'would|_ you like a snack?|wud,woud,wuld', 'know|I _ the answer.|no,kno,nkow', 'our|This is _ house.|are,owr,uor',
    'again|Read it _!|agen,agian,ugen', 'does|_ he like apples?|dus,duz,dose', 'every|I brush my teeth _ day.|evry,evrey,ervy', 'once|_ upon a time, there was a king.|wuns,onse,wonce',
    'friend|You are my best _.|frend,freind,frenid'
  ],
  team2: [
    'moon|🌕|The _ is round tonight.', 'book|📖|I read a _ at bedtime.', 'cow|🐄|The _ says moo.', 'toy|🧸|My favorite _ is a bear.',
    'boy|👦|The _ kicks the ball.', 'owl|🦉|The _ hoots at night.', 'snow|❄️|We play in the _.', 'light|💡|Turn off the _.',
    'night|🌙|The stars shine at _.', 'spoon|🥄|Eat soup with a _.', 'cloud|☁️|A gray _ brings rain.', 'house|🏠|We live in a blue _.',
    'mouse|🐭|The _ likes cheese.', 'crown|👑|The king wears a _.', 'bowl|🥣|Cereal goes in a _.', 'new|🆕|I have a _ backpack.',
    'point|👉|_ to the picture.', 'glue|🎨|I _ the paper to the card.', 'high|🪁|The kite flies up _.', 'stew|🍲|We ate hot _ for dinner.'
  ],
  rctrl: [
    'car|🚗|We drive in the _.', 'star|⭐|A _ twinkles in the sky.', 'arm|💪|I hurt my _.', 'corn|🌽|We eat _ on the cob.',
    'fork|🍴|Eat with a _.', 'bird|🐦|The _ sings a song.', 'girl|👧|The _ jumps rope.', 'farm|🚜|Cows live on a _.',
    'shark|🦈|A _ has sharp teeth.', 'horse|🐴|I rode a _ at the farm.', 'storm|⛈️|The _ was loud.', 'shirt|👕|I have a green _.',
    'first|🥇|She came in _ place.', 'horn|📯|Toot the _!', 'yarn|🧶|The cat plays with _.', 'fern|🌿|A _ is a green plant.',
    'purse|👛|Mom\'s keys are in her _.', 'turtle|🐢|The _ is slow.', 'burger|🍔|I ate a _ for lunch.', 'her|👧|I gave _ a hug.'
  ],
  end2: [
    'hop+ing=hopping|The bunny is _ away.|double', 'bake+ing=baking|Dad is _ cookies.|drope', 'baby+es=babies|The _ are sleeping.|yies',
    'run+ing=running|We are _ in the race.|double', 'ride+ing=riding|I am _ my bike.|drope', 'puppy+es=puppies|Five _ played in the yard.|yies',
    'sit+ing=sitting|The cat is _ on the mat.|double', 'make+ing=making|We are _ a card.|drope', 'fly+es=flies|A bird _ in the sky.|yies',
    'swim+ing=swimming|I am _ in the lake.|double', 'smile+ing=smiling|The baby is _.|drope', 'cry+ed=cried|The baby _ all night.|yies',
    'stop+ed=stopped|The bus _ at the corner.|double', 'hope+ed=hoped|I _ it would snow.|drope', 'try+ed=tried|I _ my best.|yies',
    'big+er=bigger|An elephant is _ than a dog.|double', 'like+ed=liked|She _ the movie.|drope', 'story+es=stories|Grandpa tells funny _.|yies',
    'clap+ed=clapped|We _ for the band.|double', 'dance+ing=dancing|They are _ to the music.|drope', 'city+es=cities|We visited two big _.|yies',
    'shop+ing=shopping|Mom is _ for food.|double'
  ],
  compound: [
    'sun+flower|🌻|A _ is tall and yellow.', 'rain+bow|🌈|We saw a _ after the rain.', 'cup+cake|🧁|I ate a _ at the party.',
    'snow+man|⛄|We built a _.', 'pop+corn|🍿|We eat _ at the movies.', 'foot+ball|🏈|Let\'s throw the _.',
    'butter+fly|🦋|A _ has pretty wings.', 'back+pack|🎒|My books are in my _.', 'pan+cake|🥞|I eat a _ for breakfast.',
    'cow+boy|🤠|The _ rides a horse.', 'base+ball|⚾|Hit the _ with the bat.', 'birth+day|🎂|Today is my _!',
    'sun+set|🌅|The sky is orange at _.', 'bed+room|🛏️|My _ has a big window.', 'lady+bug|🐞|A _ is red with black spots.',
    'gold+fish|🐠|My _ swims in a bowl.', 'fire+works|🎆|We watched the _ light up the sky.', 'tooth+brush|🦷|I brush my teeth with a _.'
  ],
  contraction: [
    'do not=don\'t|I _ like rain.', 'can not=can\'t|I _ find my shoe.', 'it is=it\'s|_ a sunny day.', 'is not=isn\'t|The cat _ hungry.',
    'did not=didn\'t|She _ eat her peas.', 'let us=let\'s|_ go home.', 'she is=she\'s|_ my sister.', 'he is=he\'s|_ very tall.',
    'you are=you\'re|_ my best friend.', 'we will=we\'ll|_ go to the park later.', 'they are=they\'re|_ playing outside.', 'was not=wasn\'t|It _ me!',
    'we are=we\'re|_ going to the zoo.', 'have not=haven\'t|I _ seen that movie.', 'does not=doesn\'t|The dog _ bark.', 'would not=wouldn\'t|The door _ open.'
  ],
  sight2: [
    'green|Grass is _.|gren,grean,grene', 'cold|Ice is very _.|kold,coled,cowld', 'gave|She _ me a hug.|gav,gaev,gayv', 'made|I _ a card for Mom.|maid,mad,maed',
    'call|I will _ you later.|cal,caul,kall', 'pull|_ the rope hard.|pul,poll,puul', 'wash|_ your hands.|wosh,wach,whash', 'sleep|I _ in my bed.|slep,sleap,sleeep',
    'very|I am _ happy.|vary,verry,vere', 'why|_ is the sky blue?|wy,whi,whyy', 'buy|Let\'s _ some apples.|by,bye,biy', 'found|I _ my lost toy.|fownd,fond,fuond',
    'goes|The bus _ fast.|gos,gose,gowes', 'both|_ of my shoes are red.|boath,bothe,bouth', 'been|I have _ to the zoo.|bean,ben,bin', 'work|Dad goes to _.|werk,wurk,wrok',
    'right|Turn _ at the corner.|write,rite,rihgt', 'write|I can _ my name.|right,rite,writ', 'your|Is this _ hat?|you\'re,yor,yuor', 'their|The kids lost _ ball.|there,thier,ther',
    'these|_ apples are sweet.|thees,theez,theis', 'those|Look at _ birds!|thos,thoes,thoze', 'which|_ one do you want?|wich,whitch,wihch', 'upon|Once _ a time, there was a frog.|apon,upun,uppon',
    'always|I _ brush my teeth.|allways,alwas,olways', 'around|Walk _ the tree.|arond,aroud,arownd', 'before|Wash your hands _ you eat.|befor,befour,bifore', 'because|I smile _ I am happy.|becuz,becaus,beacuse'
  ]
};
