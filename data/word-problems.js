/*
  STORY PROBLEMS – edit freely, no coding needed.
  ------------------------------------------------
  interests : picked by a grown-up in the Parent corner. Each gives nouns for {thing} and a {place}.
              Keep "things" plural (stories always use 2 or more).

  templates : one story each.
    bank  : 'K', '1' or '2' – which grade's "Story problems" skill uses it
    text  : the story. Placeholders:
              {name} child's name     {friend} {friend2} friends' names     {pet} pet or toy name
              {thing} a plural noun from the child's interests     {place} a place from those interests
              {a} {b} {c} the numbers
    ans   : how to work out the answer. One of:  a+b   a-b   a+b+c   a+b-c   a-b-c   a*b
            (for a-b the app makes sure a is bigger; for a+b-c / a-b-c it keeps the answer 0 or more)
    a,b,c : [smallest, biggest] for each number. Level 1 uses up to ~60% of the range, level 5 all of it.
            Use a smallest of 2 or more when {thing} follows the number ("1 toy cars" reads badly).
    hint  : optional – shown when the child asks for a hint or gets it wrong
*/
NS.WORD = {
  interests: {
    animals:   { label: 'Animals',          things: ['toy animals', 'animal stickers', 'animal cards'],   place: 'the zoo' },
    dinosaurs: { label: 'Dinosaurs',        things: ['toy dinosaurs', 'dinosaur stickers', 'fossils'],   place: 'the dinosaur museum' },
    space:     { label: 'Space',            things: ['star stickers', 'toy rockets', 'planet cards'],    place: 'the space center' },
    sports:    { label: 'Sports',           things: ['footballs', 'sports cards', 'medals'],             place: 'the park' },
    unicorns:  { label: 'Unicorns & magic', things: ['unicorn stickers', 'magic wands', 'sparkly gems'], place: 'the fairy garden' },
    cars:      { label: 'Cars & trucks',    things: ['toy cars', 'race cars', 'truck stickers'],         place: 'the race track' },
    art:       { label: 'Art & crafts',     things: ['crayons', 'paint brushes', 'drawings'],            place: 'art class' },
    food:      { label: 'Food & baking',    things: ['cupcakes', 'cookies', 'strawberries'],             place: 'the bakery' }
  },
  templates: [
    /* ---------- Kindergarten: within 10 ---------- */
    { bank: 'K', ans: 'a+b', a: [2, 5], b: [1, 5], text: '{name} has {a} {thing}. {friend} gives {name} {b} more. How many {thing} does {name} have now?' },
    { bank: 'K', ans: 'a+b', a: [2, 5], b: [2, 5], text: 'There are {a} {thing} on the table and {b} {thing} in a box. How many {thing} are there in all?' },
    { bank: 'K', ans: 'a-b', a: [3, 10], b: [1, 5], text: '{name} had {a} {thing}. {name} gave {b} to {friend}. How many {thing} are left?' },
    { bank: 'K', ans: 'a+b', a: [2, 5], b: [1, 4], text: '{pet} hid {a} {thing} under the bed and {b} more in the garden. How many {thing} did {pet} hide?' },
    { bank: 'K', ans: 'a-b', a: [4, 10], b: [1, 4], text: '{a} birds sat on a fence. {b} flew away. How many birds are still on the fence?' },
    { bank: 'K', ans: 'a+b', a: [2, 5], b: [1, 5], text: 'At {place}, {name} saw {a} red balloons and {b} blue balloons. How many balloons did {name} see?' },

    /* ---------- Grade 1: within 20 ---------- */
    { bank: '1', ans: 'a+b', a: [4, 12], b: [2, 8], text: '{name} has {a} {thing}. {friend} has {b} {thing}. How many {thing} do they have together?' },
    { bank: '1', ans: 'a-b', a: [8, 20], b: [2, 9], text: '{name} had {a} {thing}. {name} lost {b} of them at {place}. How many {thing} does {name} have now?' },
    { bank: '1', ans: 'a-b', a: [6, 18], b: [2, 10], text: '{name} has {a} {thing}. {friend} has {b} {thing}. How many more {thing} does {name} have than {friend}?' },
    { bank: '1', ans: 'a-b', a: [8, 20], b: [2, 9], text: '{name} wants {a} {thing}. {name} has {b} so far. How many more {thing} does {name} need?' },
    { bank: '1', ans: 'a+b+c', a: [2, 6], b: [2, 6], c: [2, 6], text: '{name} found {a} {thing}, {friend} found {b} and {friend2} found {c}. How many {thing} did they find in all?', hint: 'Add two of the numbers first, then add the third.' },
    { bank: '1', ans: 'a+b', a: [5, 12], b: [2, 8], text: '{pet} ate {a} treats in the morning and {b} treats at night. How many treats did {pet} eat?' },
    { bank: '1', ans: 'a-b', a: [10, 20], b: [3, 9], text: 'There were {a} kids at {place}. {b} went home. How many kids are still there?' },

    /* ---------- Grade 2: within 100, some two-step ---------- */
    { bank: '2', ans: 'a+b', a: [15, 60], b: [10, 39], text: '{name} has {a} {thing}. For a birthday, {name} gets {b} more. How many {thing} does {name} have now?' },
    { bank: '2', ans: 'a-b', a: [30, 99], b: [10, 45], text: 'There were {a} people at {place}. {b} people left. How many people are still there?' },
    { bank: '2', ans: 'a-b', a: [25, 90], b: [10, 40], text: '{name} has {a} {thing}. {friend} has {b}. How many more {thing} does {name} have?' },
    { bank: '2', ans: 'a+b-c', a: [10, 40], b: [10, 30], c: [5, 20], text: '{name} had {a} {thing} and got {b} more. Then {name} gave {c} to {friend}. How many {thing} does {name} have now?', hint: 'Two steps: first add, then take away.' },
    { bank: '2', ans: 'a-b-c', a: [40, 99], b: [5, 25], c: [5, 25], text: 'A box had {a} {thing}. {name} took {b} and {friend} took {c}. How many {thing} are left in the box?', hint: 'Two steps: take away the first amount, then the second.' },
    { bank: '2', ans: 'a+b+c', a: [10, 30], b: [10, 30], c: [5, 20], text: '{name} read {a} pages on Monday, {b} on Tuesday and {c} on Wednesday. How many pages did {name} read?' },
    { bank: '2', ans: 'a*b', a: [2, 5], b: [2, 5], text: '{name} puts {thing} in {a} rows with {b} in each row. How many {thing} is that?', hint: 'Count by the number in each row, once for every row.' },
    { bank: '2', ans: 'a-b', a: [20, 80], b: [5, 19], text: '{pet} is {a} centimeters long. A toy is {b} centimeters long. How much longer is {pet}?' }
  ]
};
