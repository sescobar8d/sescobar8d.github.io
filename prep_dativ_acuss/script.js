let exercises = [];
let currentIndex = 0;
let correctCount = 0;
let wrongCount = 0;
let streak = 0;

const card = document.getElementById("prep-card");
const correctSpan = document.getElementById("correct");
const wrongSpan = document.getElementById("wrong");
const streakSpan = document.getElementById("streak");
const exampleDiv = document.getElementById("example");

fetch('prepositions.json')
  .then(res => res.json())
  .then(data => {
    exercises = data;
    shuffle(exercises);
    showExercise();
  })
  .catch(err => {
    console.error("Error loading exercises:", err);
    card.textContent = "Fehler beim Laden der Übungen.";
  });

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showExercise() {
  if (exercises.length === 0) {
    card.textContent = "Keine Übungen verfügbar.";
    return;
  }
  const ex = exercises[currentIndex];
  card.textContent = ex.sentence;
  card.className = 'card';
  exampleDiv.textContent = "";
}

function checkCase(selected) {
  const ex = exercises[currentIndex];
  const isCorrect = selected === ex.case;

  card.classList.add(isCorrect ? "correct" : "incorrect");

  if (isCorrect) {
    correctCount++;
    streak++;
  } else {
    wrongCount++;
    streak = 0;
  }
  updateStats();

  setTimeout(() => {
    currentIndex = (currentIndex + 1) % exercises.length;
    showExercise();
  }, 1000);
}

function updateStats() {
  correctSpan.textContent = correctCount;
  wrongSpan.textContent = wrongCount;
  streakSpan.textContent = streak;
}

function showExample() {
  const ex = exercises[currentIndex];
  exampleDiv.textContent = ex.example[ex.case];
}

function reset() {
  correctCount = 0;
  wrongCount = 0;
  streak = 0;
  currentIndex = 0;
  updateStats();
  showExercise();
}
