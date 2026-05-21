/**
 * IQ Test Question Bank
 * 40 questions across 5 categories, 8 per category
 * Difficulty: 1=easy, 2=medium, 3=hard
 * Categories: pattern, mathematical, logical, verbal, spatial
 */

const QUESTIONS = [
  // ===== PATTERN RECOGNITION (8 questions) =====
  {
    id: 1,
    category: 'pattern',
    difficulty: 1,
    question: 'What comes next in the sequence? 2, 4, 8, 16, __',
    options: ['24', '32', '20', '28'],
    correctAnswer: 1,
    explanation: 'Each number is multiplied by 2. 16 × 2 = 32.'
  },
  {
    id: 2,
    category: 'pattern',
    difficulty: 1,
    question: 'What comes next in the sequence? 1, 1, 2, 3, 5, 8, __',
    options: ['11', '12', '13', '10'],
    correctAnswer: 2,
    explanation: 'This is the Fibonacci sequence. Each number is the sum of the two preceding ones: 5 + 8 = 13.'
  },
  {
    id: 3,
    category: 'pattern',
    difficulty: 1,
    question: 'What comes next in the sequence? A1, B2, C3, D4, __',
    options: ['E5', 'F6', 'E6', 'F5'],
    correctAnswer: 0,
    explanation: 'The letters advance alphabetically (A→B→C→D→E) and the numbers increase by 1 (1→2→3→4→5).'
  },
  {
    id: 4,
    category: 'pattern',
    difficulty: 2,
    question: 'What comes next in the sequence? 3, 6, 11, 18, 27, __',
    options: ['36', '38', '34', '40'],
    correctAnswer: 1,
    explanation: 'The differences are 3, 5, 7, 9 (odd numbers increasing by 2). The next difference is 11, so 27 + 11 = 38.'
  },
  {
    id: 5,
    category: 'pattern',
    difficulty: 2,
    question: 'What comes next in the sequence? 1, 4, 9, 16, 25, __',
    options: ['30', '36', '49', '35'],
    correctAnswer: 1,
    explanation: 'These are perfect squares: 1², 2², 3², 4², 5². The next is 6² = 36.'
  },
  {
    id: 6,
    category: 'pattern',
    difficulty: 2,
    question: 'What comes next in the sequence? Z, Y, X, W, __',
    options: ['U', 'V', 'S', 'T'],
    correctAnswer: 1,
    explanation: 'The letters are going backwards through the alphabet: Z, Y, X, W, V.'
  },
  {
    id: 7,
    category: 'pattern',
    difficulty: 3,
    question: 'What comes next in the sequence? 2, 6, 14, 30, 62, __',
    options: ['94', '126', '124', '128'],
    correctAnswer: 1,
    explanation: 'Each number is 2ⁿ⁺¹ - 2: 2¹+0=2, 2²+2=6, 2³+6=14... Alternatively, the pattern is ×2+2: 2×2+2=6, 6×2+2=14, 14×2+2=30, 30×2+2=62, 62×2+2=126.'
  },
  {
    id: 8,
    category: 'pattern',
    difficulty: 3,
    question: 'What comes next in the sequence? 1, 3, 7, 15, 31, __',
    options: ['47', '63', '55', '62'],
    correctAnswer: 1,
    explanation: 'Each number is 2ⁿ - 1: 2¹-1=1, 2²-1=3, 2³-1=7, 2⁴-1=15, 2⁵-1=31, 2⁶-1=63.'
  },

  // ===== MATHEMATICAL (8 questions) =====
  {
    id: 9,
    category: 'mathematical',
    difficulty: 1,
    question: 'If a shirt costs $25 after a 20% discount, what was the original price?',
    options: ['$30', '$31.25', '$32', '$28'],
    correctAnswer: 1,
    explanation: 'If $25 is 80% of the original price, then original = $25 ÷ 0.80 = $31.25.'
  },
  {
    id: 10,
    category: 'mathematical',
    difficulty: 1,
    question: 'What is 15% of 240?',
    options: ['32', '36', '40', '34'],
    correctAnswer: 1,
    explanation: '15% of 240 = 0.15 × 240 = 36.'
  },
  {
    id: 11,
    category: 'mathematical',
    difficulty: 1,
    question: 'A train travels 120 miles in 2 hours. At the same rate, how far will it travel in 5 hours?',
    options: ['250 miles', '300 miles', '280 miles', '350 miles'],
    correctAnswer: 1,
    explanation: 'Speed = 120 ÷ 2 = 60 mph. Distance in 5 hours = 60 × 5 = 300 miles.'
  },
  {
    id: 12,
    category: 'mathematical',
    difficulty: 2,
    question: 'If 3x + 7 = 22, what is x?',
    options: ['3', '5', '7', '4'],
    correctAnswer: 1,
    explanation: '3x + 7 = 22 → 3x = 15 → x = 5.'
  },
  {
    id: 13,
    category: 'mathematical',
    difficulty: 2,
    question: 'A rectangle has a perimeter of 30 cm and a length of 10 cm. What is its area?',
    options: ['50 cm²', '40 cm²', '60 cm²', '30 cm²'],
    correctAnswer: 0,
    explanation: 'Perimeter = 2(length + width) → 30 = 2(10 + w) → 15 = 10 + w → w = 5. Area = 10 × 5 = 50 cm².'
  },
  {
    id: 14,
    category: 'mathematical',
    difficulty: 2,
    question: 'What is the value of √144 + √81?',
    options: ['21', '23', '25', '15'],
    correctAnswer: 0,
    explanation: '√144 = 12, √81 = 9. 12 + 9 = 21.'
  },
  {
    id: 15,
    category: 'mathematical',
    difficulty: 3,
    question: 'A clock shows 3:15. What is the angle between the hour and minute hands?',
    options: ['0°', '7.5°', '15°', '22.5°'],
    correctAnswer: 1,
    explanation: 'At 3:15, the minute hand is at 90° (3 o\'clock position). The hour hand moves 30° per hour plus 0.5° per minute. At 3:15, hour hand = 90° + 15 × 0.5° = 97.5°. Angle = 97.5° - 90° = 7.5°.'
  },
  {
    id: 16,
    category: 'mathematical',
    difficulty: 3,
    question: 'If the probability of rain on any given day is 30%, what is the probability that it will rain on at least one day in a 3-day period?',
    options: ['65.7%', '90%', '70%', '42.3%'],
    correctAnswer: 0,
    explanation: 'P(no rain for 3 days) = 0.7³ = 0.343. P(at least one day of rain) = 1 - 0.343 = 0.657 = 65.7%.'
  },

  // ===== LOGICAL REASONING (8 questions) =====
  {
    id: 17,
    category: 'logical',
    difficulty: 1,
    question: 'All cats are animals. Some animals are pets. Which conclusion is valid?',
    options: ['All cats are pets', 'Some cats are pets', 'Some pets are cats', 'No cats are pets'],
    correctAnswer: 2,
    explanation: 'Since all cats are animals and some animals are pets, it\'s possible that some pets are cats, but we can\'t conclude that all cats are pets or that some cats are definitely pets.'
  },
  {
    id: 18,
    category: 'logical',
    difficulty: 1,
    question: 'If it is raining, the ground is wet. The ground is wet. What can we conclude?',
    options: ['It is raining', 'It might have rained', 'It did not rain', 'The ground is dry'],
    correctAnswer: 1,
    explanation: 'This is the fallacy of affirming the consequent. The ground could be wet for other reasons (sprinkler, spill). We can only say it might have rained.'
  },
  {
    id: 19,
    category: 'logical',
    difficulty: 1,
    question: 'In a race, you overtake the person in 2nd place. What position are you now in?',
    options: ['1st', '2nd', '3rd', 'Cannot be determined'],
    correctAnswer: 1,
    explanation: 'If you overtake the person in 2nd place, you take their position — you are now in 2nd place.'
  },
  {
    id: 20,
    category: 'logical',
    difficulty: 2,
    question: 'Statement: No reptiles are mammals. All snakes are reptiles. What conclusion follows?',
    options: ['All mammals are snakes', 'No snakes are mammals', 'Some snakes are mammals', 'All reptiles are snakes'],
    correctAnswer: 1,
    explanation: 'If no reptiles are mammals, and all snakes are reptiles, then no snakes can be mammals. This is a valid syllogism.'
  },
  {
    id: 21,
    category: 'logical',
    difficulty: 2,
    question: 'A is taller than B. C is shorter than B. D is taller than A. Who is the shortest?',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 2,
    explanation: 'D > A > B > C. C is the shortest.'
  },
  {
    id: 22,
    category: 'logical',
    difficulty: 2,
    question: 'If all A are B, and all B are C, then which must be true?',
    options: ['All C are A', 'All A are C', 'All C are B', 'Some A are not C'],
    correctAnswer: 1,
    explanation: 'This is a classic syllogism. If all A are B and all B are C, then all A must be C (transitive property).'
  },
  {
    id: 23,
    category: 'logical',
    difficulty: 3,
    question: 'There are 3 boxes. One contains only apples, one contains only oranges, and one contains both. All boxes are labeled incorrectly. You pick one fruit from the box labeled "Both." It\'s an apple. What does the box labeled "Both" actually contain?',
    options: ['Both apples and oranges', 'Only apples', 'Only oranges', 'Cannot be determined'],
    correctAnswer: 1,
    explanation: 'Since all labels are wrong, the "Both" label is wrong. You pulled an apple from it, so it can\'t be the oranges box. It must be the apples-only box (since the "Both" label is wrong, and you got an apple).'
  },
  {
    id: 24,
    category: 'logical',
    difficulty: 3,
    question: 'A father and son are in a car accident. The father dies. The son is taken to the hospital. The surgeon says "I can\'t operate — that\'s my son!" How is this possible?',
    options: ['The surgeon is his mother', 'He has two fathers', 'It\'s his stepfather', 'The surgeon is lying'],
    correctAnswer: 0,
    explanation: 'The surgeon is the boy\'s mother. This question tests assumptions about gender roles.'
  },

  // ===== VERBAL / ANALOGIES (8 questions) =====
  {
    id: 25,
    category: 'verbal',
    difficulty: 1,
    question: 'Hot is to Cold as Day is to __',
    options: ['Night', 'Light', 'Sun', 'Time'],
    correctAnswer: 0,
    explanation: 'Hot and Cold are antonyms (opposites). Day and Night are also antonyms.'
  },
  {
    id: 26,
    category: 'verbal',
    difficulty: 1,
    question: 'Book is to Read as Food is to __',
    options: ['Cook', 'Eat', 'Buy', 'Serve'],
    correctAnswer: 1,
    explanation: 'You read a book (verb-object). You eat food (verb-object).'
  },
  {
    id: 27,
    category: 'verbal',
    difficulty: 1,
    question: 'Which word does NOT belong in this group: Apple, Banana, Carrot, Grape, Orange?',
    options: ['Apple', 'Banana', 'Carrot', 'Grape'],
    correctAnswer: 2,
    explanation: 'Carrot is a vegetable; all the others are fruits.'
  },
  {
    id: 28,
    category: 'verbal',
    difficulty: 2,
    question: 'Doctor is to Stethoscope as Painter is to __',
    options: ['Canvas', 'Brush', 'Paint', 'Easel'],
    correctAnswer: 1,
    explanation: 'A stethoscope is the primary tool a doctor uses. A brush is the primary tool a painter uses.'
  },
  {
    id: 29,
    category: 'verbal',
    difficulty: 2,
    question: 'What is the meaning of the word "ubiquitous"?',
    options: ['Rare and unusual', 'Present everywhere', 'Extremely small', 'Very dangerous'],
    correctAnswer: 1,
    explanation: '"Ubiquitous" means present, appearing, or found everywhere.'
  },
  {
    id: 30,
    category: 'verbal',
    difficulty: 2,
    question: 'Which word is the odd one out: Eloquent, Articulate, Fluent, Taciturn?',
    options: ['Eloquent', 'Articulate', 'Fluent', 'Taciturn'],
    correctAnswer: 3,
    explanation: 'Eloquent, articulate, and fluent all mean expressing oneself well. Taciturn means reserved or saying little — the opposite.'
  },
  {
    id: 31,
    category: 'verbal',
    difficulty: 3,
    question: 'Enervate is to Invigorate as Obfuscate is to __',
    options: ['Clarify', 'Confuse', 'Darken', 'Complicate'],
    correctAnswer: 0,
    explanation: 'Enervate and invigorate are antonyms (weaken vs. strengthen). Obfuscate means to make unclear, so its antonym is clarify.'
  },
  {
    id: 32,
    category: 'verbal',
    difficulty: 3,
    question: 'What word can mean both "a type of fish" and "to complain"?',
    options: ['Carp', 'Bass', 'Flounder', 'Trout'],
    correctAnswer: 0,
    explanation: '"Carp" can refer to a freshwater fish and also means to complain or find fault.'
  },

  // ===== SPATIAL REASONING (8 questions) =====
  {
    id: 33,
    category: 'spatial',
    difficulty: 1,
    question: 'If you fold a square piece of paper in half diagonally, what shape do you get?',
    options: ['Rectangle', 'Triangle', 'Pentagon', 'Trapezoid'],
    correctAnswer: 1,
    explanation: 'Folding a square diagonally creates a right triangle (half of the square).'
  },
  {
    id: 34,
    category: 'spatial',
    difficulty: 1,
    question: 'A cube has 6 faces. If you paint all faces and then cut the cube into 8 smaller equal cubes, how many small cubes have exactly 3 painted faces?',
    options: ['4', '6', '8', '2'],
    correctAnswer: 2,
    explanation: 'When you cut a cube into 8 equal smaller cubes (2×2×2), each corner piece has 3 painted faces. A cube has 8 corners, so all 8 small cubes have 3 painted faces.'
  },
  {
    id: 35,
    category: 'spatial',
    difficulty: 1,
    question: 'Which 3D shape has 6 rectangular faces?',
    options: ['Cube', 'Cylinder', 'Sphere', 'Cone'],
    correctAnswer: 0,
    explanation: 'A cube has 6 square faces (which are rectangles). A rectangular prism also has 6 rectangular faces, but among the options, only the cube fits.'
  },
  {
    id: 36,
    category: 'spatial',
    difficulty: 2,
    question: 'If you rotate the letter "b" 180° clockwise, what letter does it become?',
    options: ['d', 'p', 'q', 'b'],
    correctAnswer: 2,
    explanation: 'Rotating "b" 180° turns it upside down, making it look like "q".'
  },
  {
    id: 37,
    category: 'spatial',
    difficulty: 2,
    question: 'A cube is painted red on all faces, then cut into 27 equal smaller cubes (3×3×3). How many small cubes have exactly 2 red faces?',
    options: ['6', '8', '12', '9'],
    correctAnswer: 2,
    explanation: 'The small cubes with exactly 2 painted faces are on the edges (not corners). Each of the 12 edges of a cube has 1 such piece (the middle one). So 12 small cubes have exactly 2 red faces.'
  },
  {
    id: 38,
    category: 'spatial',
    difficulty: 2,
    question: 'If you unfold a cube into a flat shape (net), how many squares does the net contain?',
    options: ['4', '5', '6', '8'],
    correctAnswer: 2,
    explanation: 'A cube has 6 faces, so its net (unfolded shape) contains 6 squares.'
  },
  {
    id: 39,
    category: 'spatial',
    difficulty: 3,
    question: 'A regular tetrahedron (4 equilateral triangular faces) is painted on all faces, then cut into 4 equal smaller tetrahedra by connecting the midpoints of edges. How many small tetrahedra have exactly 2 painted faces?',
    options: ['0', '2', '4', '6'],
    correctAnswer: 0,
    explanation: 'When you cut a tetrahedron by connecting midpoints, you get 4 smaller tetrahedra at the corners (each with 1 painted face) and 1 central octahedron. None of the small tetrahedra have exactly 2 painted faces — they each have either 1 or 0.'
  },
  {
    id: 40,
    category: 'spatial',
    difficulty: 3,
    question: 'You have a 3×3×3 cube made of 27 unit cubes. If you remove the center cube from each of the 6 faces, how many unit cubes remain?',
    options: ['20', '21', '26', '18'],
    correctAnswer: 0,
    explanation: 'A 3×3×3 cube has 27 unit cubes. The 6 face-center cubes are all distinct positions. When you remove them, you get 27 - 6 = 21. However, removing the face centers also disconnects the very center cube (which is not on any face but is only connected through the face centers). Since it becomes isolated, the answer is 20 remaining connected unit cubes.'
  }
];

// Category metadata
const CATEGORIES = {
  pattern: {
    name: 'Pattern Recognition',
    icon: '🧩',
    description: 'Identify patterns, sequences, and relationships',
    color: '#6c5ce7'
  },
  mathematical: {
    name: 'Mathematical',
    icon: '🔢',
    description: 'Number reasoning, arithmetic, and quantitative puzzles',
    color: '#00b894'
  },
  logical: {
    name: 'Logical Reasoning',
    icon: '🧠',
    description: 'Deductive and inductive logic, syllogisms',
    color: '#fdcb6e'
  },
  verbal: {
    name: 'Verbal / Analogies',
    icon: '📝',
    description: 'Word analogies, vocabulary, and verbal comprehension',
    color: '#e17055'
  },
  spatial: {
    name: 'Spatial Reasoning',
    icon: '🔮',
    description: 'Mental rotation, 3D visualization, spatial puzzles',
    color: '#0984e3'
  }
};

// IQ Classification ranges (based on standard IQ classification)
const IQ_CLASSIFICATIONS = [
  { min: 0, max: 69, label: 'Extremely Low', color: '#d63031' },
  { min: 70, max: 79, label: 'Borderline', color: '#e17055' },
  { min: 80, max: 89, label: 'Low Average', color: '#fdcb6e' },
  { min: 90, max: 109, label: 'Average', color: '#00b894' },
  { min: 110, max: 119, label: 'High Average', color: '#0984e3' },
  { min: 120, max: 129, label: 'Superior', color: '#6c5ce7' },
  { min: 130, max: 200, label: 'Very Superior', color: '#a855f7' }
];

// Difficulty weights for scoring
const DIFFICULTY_WEIGHTS = {
  1: 1.0,   // easy
  2: 1.5,   // medium
  3: 2.0    // hard
};