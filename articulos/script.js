let allWords = [];
let activeWords = [];
let currentIndex = 0;
let correctCount = 0;
let wrongCount = 0;
let streak = 0;
let reviewMode = false;

const card = document.getElementById("card");
const correctSpan = document.getElementById("correct");
const wrongSpan = document.getElementById("wrong");
const streakSpan = document.getElementById("streak");
const translationDiv = document.getElementById("translation");
const modeIndicator = document.getElementById("mode-indicator");

fetch('wortliste_b1_dtj_1000.json')
  .then(res => res.json())
  .then(data => {
    allWords = data.map(w => ({ ...w, failed: false }));
    activeWords = shuffle([...allWords]);
    showWord();
  })
  .catch(err => {
    console.error("Fehler beim Laden der Wörter", err);
    card.textContent = "Fehler beim Laden der Wörter.";
  });

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function showWord() {
  if (activeWords.length === 0) {
    card.textContent = "Keine verfügbaren Wörter.";
    return;
  }
  const current = activeWords[currentIndex];
  card.textContent = current.word;
  card.className = "card";
  translationDiv.textContent = "";
}

function checkAnswer(selectedArticle) {
  if (activeWords.length === 0) return;

  const current = activeWords[currentIndex];
  let colorClass = "";

  if (current.article === "der") colorClass = "masculine";
  else if (current.article === "die") colorClass = "feminine";
  else if (current.article === "das") colorClass = "neuter";

  card.classList.add(colorClass);

  const isCorrect = selectedArticle === current.article;
  if (isCorrect) {
    correctCount++;
    streak++;
    current.failed = false;
  } else {
    wrongCount++;
    streak = 0;
    current.failed = true;
  }

  updateStats();

  setTimeout(() => {
    currentIndex = (currentIndex + 1) % activeWords.length;
    showWord();
  }, 1000);
}

function updateStats() {
  correctSpan.textContent = correctCount;
  wrongSpan.textContent = wrongCount;
  streakSpan.textContent = streak;
}

function showTranslation() {
  if (activeWords.length === 0) return;
  translationDiv.textContent = "📘 " + activeWords[currentIndex].translation;
}

function toggleReviewMode() {
  reviewMode = !reviewMode;
  currentIndex = 0;
  if (reviewMode) {
    activeWords = shuffle(allWords.filter(w => w.failed));
    modeIndicator.textContent = "🔥 Modus: Nur falsche Wörter";
  } else {
    activeWords = shuffle([...allWords]);
    modeIndicator.textContent = "";
  }
  showWord();
}

function resetQuiz() {
  correctCount = 0;
  wrongCount = 0;
  streak = 0;
  currentIndex = 0;
  updateStats();
  showWord();
}
