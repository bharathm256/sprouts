/* The subjects the app offers. Keep Math first and add new subjects at the end: worksheet codes number skills in this order. */
NS.SUBJECTS = [
  { id: 'math', name: 'Math', grades: NS.CURRICULUM },
  { id: 'spelling', name: 'Spelling', grades: NS.SPELLING_CURRICULUM },
  { id: 'science', name: 'Science', grades: NS.SCIENCE_CURRICULUM }
];
NS.subjectName = id => (NS.SUBJECTS.find(x => x.id === id) || NS.SUBJECTS[0]).name;
NS.allSkills = () => NS.SUBJECTS.flatMap(sub => sub.grades.flatMap(g => g.skills.map(s => Object.assign({ g: g.id, subj: sub.id }, s))));

// answers: numbers for math, lower-case words for spelling and science
NS.norm = s => String(s == null ? '' : s).toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, '');
NS.sameAnswer = (q, given) => typeof q.a === 'string'
  ? NS.norm(given) === q.a
  : /^\d+$/.test(String(given).trim()) && +given === q.a;
