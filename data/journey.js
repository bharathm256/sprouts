/*
  JOURNEY – every skill is a path of stages. Finish a stage to unlock the next one.
  ------------------------------------------------------------------------------
  Only ONE new stage per skill can be unlocked each day (replaying earlier stages is always fine).
  To release new stages later, add them to the END of this list (never reorder or remove,
  because progress is saved by position). Each stage:
    name       shown on the map
    level      question difficulty 1-5 (see the generators)
    questions  how many questions in the stage (also the size of a printed stage worksheet)
  Stars: right first try = 2 points, right on the second try = 1 point (on paper: 2 points per right answer).
    50% of the points = 1 star (stage passed, next one unlocks tomorrow), 70% = 2 stars, 90% = 3 stars.
  layout: bump this number if stages are ever reordered, and add a migration in js/journey.js.
*/
NS.JOURNEY = {
  layout: 2,
  stages: [
    { name: 'Seed', level: 1, questions: 6 },     { name: 'Sprout', level: 1, questions: 6 },
    { name: 'Root', level: 1, questions: 8 },     { name: 'Shoot', level: 1, questions: 8 },
    { name: 'Stem', level: 2, questions: 8 },     { name: 'Leaf', level: 2, questions: 8 },
    { name: 'Vine', level: 2, questions: 8 },     { name: 'Twig', level: 2, questions: 10 },
    { name: 'Bud', level: 3, questions: 8 },      { name: 'Petal', level: 3, questions: 10 },
    { name: 'Blossom', level: 3, questions: 10 }, { name: 'Bloom', level: 3, questions: 10 },
    { name: 'Bee', level: 4, questions: 10 },     { name: 'Butterfly', level: 4, questions: 10 },
    { name: 'Berry', level: 4, questions: 10 },   { name: 'Fruit', level: 4, questions: 12 },
    { name: 'Branch', level: 5, questions: 10 },  { name: 'Tree', level: 5, questions: 12 },
    { name: 'Grove', level: 5, questions: 12 },   { name: 'Forest', level: 5, questions: 12 }
  ],
  moreComing: true    // shows a "More stages coming soon" stop at the end of each path
};
