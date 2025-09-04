let data = [];
let currentIndex = 0;
let correct = 0, wrong = 0, streak = 0;
const promptDiv = document.getElementById("prompt");
const optDiv = document.getElementById("options");
const corrSpan = document.getElementById("correct");
const wrongSpan = document.getElementById("wrong");
const streakSpan = document.getElementById("streak");

fetch('pronouns.json')
  .then(r => r.json())
  .then(j => {
    data = j;
    shuffle(data);
    nextQuestion();
  });

function shuffle(a) {
  for (let i = a.length -1; i>0; i--) {
    const j = Math.floor(Math.random()* (i+1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function nextQuestion() {
  const ex = data[currentIndex];
  promptDiv.textContent = `${ex.person} – ${ex.case}?`;
  optDiv.innerHTML = '';

  const options = [ex.correct];
  while (options.length < 3) {
    const rnd = data[Math.floor(Math.random()*data.length)].correct;
    if (!options.includes(rnd)) options.push(rnd);
  }
  shuffle(options);

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.textContent = opt;
    btn.onclick = () => check(opt === ex.correct, btn);
    optDiv.appendChild(btn);
  });
}

function check(isRight, btn) {
  btn.classList.add(isRight ? 'correct' : 'incorrect');
  if (isRight) { correct++; streak++; }
  else { wrong++; streak = 0; }
  updateStats();
  setTimeout(() => {
    btn.classList.remove('correct','incorrect');
    currentIndex = (currentIndex + 1) % data.length;
    nextQuestion();
  }, 800);
}

function updateStats() {
  corrSpan.textContent = correct;
  wrongSpan.textContent = wrong;
  streakSpan.textContent = streak;
}

function reset() {
  correct = 0;
  wrong = 0;
  streak = 0;
  currentIndex = 0;
  updateStats();
  showExercise();
}
