let sentences = [];
let correct = 0;
let wrong = 0;
let streak = 0;

const sentenceEl = document.getElementById("sentence");
const optionsEl = document.getElementById("options");
const correctEl = document.getElementById("correct-count");
const wrongEl = document.getElementById("wrong-count");
const streakEl = document.getElementById("streak-count");
const resetBtn = document.getElementById("reset");

// === Cargar el JSON ===
fetch("uniones.json")
  .then(res => {
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    return res.json();
  })
  .then(data => {
    sentences = data;
    loadSentence();
  })
  .catch(err => {
    console.error("❌ Error al cargar las uniones:", err);
    sentenceEl.textContent = "⚠️ Fehler beim Laden der Daten.";
  });

// === Mostrar una frase aleatoria ===
function loadSentence() {
  if (sentences.length === 0) {
    sentenceEl.textContent = "Keine Daten gefunden.";
    return;
  }

  const item = sentences[Math.floor(Math.random() * sentences.length)];
  sentenceEl.textContent = item.text.replace("___", "______");

  optionsEl.innerHTML = "";
  item.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.classList.add("option-btn");
    btn.addEventListener("click", () => checkAnswer(opt, item.answer));
    optionsEl.appendChild(btn);
  });
}

// === Comprobar respuesta ===
function checkAnswer(selected, correctAns) {
  if (selected === correctAns) {
    correct++;
    streak++;
    document.body.style.backgroundColor = "#b8ffb8"; // verde suave
  } else {
    wrong++;
    streak = 0;
    document.body.style.backgroundColor = "#ffb3b3"; // rojo suave
  }

  updateStats();

  setTimeout(() => {
    document.body.style.backgroundColor = "white";
    loadSentence();
  }, 800);
}

// === Actualizar contadores ===
function updateStats() {
  correctEl.textContent = correct;
  wrongEl.textContent = wrong;
  streakEl.textContent = streak;
}

// === Reiniciar ===
resetBtn.addEventListener("click", () => {
  correct = 0;
  wrong = 0;
  streak = 0;
  updateStats();
});

// Cargar mensaje inicial si tarda el JSON
sentenceEl.textContent = "⏳ Lade Daten...";
