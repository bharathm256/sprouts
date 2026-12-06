/*
  CURRICULUM – which skills appear in each grade, in teaching order.
  ----------------------------------------------------------------
  id    : unique, never change it once your child has progress (progress is saved by id)
  name  : what your child sees
  gen   : which question generator makes the questions (see js/generators.js)
  std   : US Common Core standard it practises (for grown-ups)
  p     : optional settings for the generator
          add / sub : max = [biggest number at level 1, biggest number at level 5]
          story     : bank = which group of story problems to use (see data/word-problems.js)
  To add a grade later, add another { id, name, skills:[...] } block.
*/
NS.CURRICULUM = [
  { id: 'K', name: 'Kindergarten', skills: [
    { id: 'k-count',  name: 'Count the dots',     gen: 'countDots', std: 'K.CC.5' },
    { id: 'k-more',   name: 'One more, one less', gen: 'oneMore',   std: 'K.CC.4c' },
    { id: 'k-bigger', name: 'Bigger number',      gen: 'bigger',    std: 'K.CC.7' },
    { id: 'k-add',    name: 'Add within 10',      gen: 'add',       std: 'K.OA.5', p: { max: [5, 10] } },
    { id: 'k-sub',    name: 'Subtract within 10', gen: 'sub',       std: 'K.OA.5', p: { max: [5, 10] } },
    { id: 'k-make10', name: 'Make 10',            gen: 'make10',    std: 'K.OA.4' },
    { id: 'k-story',  name: 'Story problems',     gen: 'story',     std: 'K.OA.2', p: { bank: 'K' } }
  ]},
  { id: '1', name: 'Grade 1', skills: [
    { id: 'g1-add',      name: 'Add within 20',          gen: 'add',      std: '1.OA.6', p: { max: [10, 20] } },
    { id: 'g1-sub',      name: 'Subtract within 20',     gen: 'sub',      std: '1.OA.6', p: { max: [10, 20] } },
    { id: 'g1-missing',  name: 'Missing number',         gen: 'missing',  std: '1.OA.8' },
    { id: 'g1-three',    name: 'Add three numbers',      gen: 'addThree', std: '1.OA.2' },
    { id: 'g1-tensones', name: 'Tens and ones',          gen: 'tensOnes', std: '1.NBT.2' },
    { id: 'g1-tens',     name: 'Add and subtract tens',  gen: 'addTens',  std: '1.NBT.4' },
    { id: 'g1-story',    name: 'Story problems',         gen: 'story',    std: '1.OA.1', p: { bank: '1' } }
  ]},
  { id: '2', name: 'Grade 2', skills: [
    { id: 'g2-add',    name: 'Two-digit addition',    gen: 'add2d',  std: '2.NBT.5' },
    { id: 'g2-sub',    name: 'Two-digit subtraction', gen: 'sub2d',  std: '2.NBT.5' },
    { id: 'g2-skip',   name: 'Skip counting',         gen: 'skip',   std: '2.NBT.2' },
    { id: 'g2-place',  name: 'Place value',           gen: 'place',  std: '2.NBT.1' },
    { id: 'g2-arrays', name: 'Rows and columns',      gen: 'arrays', std: '2.OA.4' },
    { id: 'g2-money',  name: 'Counting coins',        gen: 'money',  std: '2.MD.8' },
    { id: 'g2-story',  name: 'Story problems',        gen: 'story',  std: '2.OA.1', p: { bank: '2' } }
  ]}
];
