// PIYUL — small interactions shared across the chapters
document.addEventListener("DOMContentLoaded", () => {
  // Soft drifting petals on the garden chapter
  const petalField = document.querySelector(".petal-field");

  if (petalField) {
    const makePetal = () => {
      const p = document.createElement("span");
      p.className = "petal";
      p.textContent = ["✿", "❀", "♥", "✧"][Math.floor(Math.random() * 4)];
      p.style.left = Math.random() * 100 + "vw";
      p.style.fontSize = (10 + Math.random() * 13) + "px";
      p.style.animationDuration = (7 + Math.random() * 7) + "s";
      p.style.setProperty("--drift", (Math.random() * 180 - 90) + "px");
      petalField.appendChild(p);
      setTimeout(() => p.remove(), 15000);
    };

    for (let i = 0; i < 12; i++) {
      setTimeout(makePetal, i * 260);
    }
    setInterval(makePetal, 650);
  }

  // Quiz: playful, no-pressure answers and feedback
  const questions = [
    {
      q: "Do you know someone thinks you're pretty wonderful?",
      yes: "Correct answer. And that someone is very lucky to know you. ♡",
      no: "Then let this be your reminder: you are wonderful, Piyul. ♡"
    },
    {
      q: "Should your birthday come with flowers, cake and a little extra magic?",
      yes: "Absolutely. A whole garden and an extra slice for you. 🌹",
      no: "I respectfully vote yes on your behalf. You deserve a little magic. ✨"
    },
    {
      q: "One last question: are you ready for your birthday surprise?",
      yes: "Then take a deep breath. Your little surprise is waiting. 💗",
      no: "That's okay. No rush — the surprise will wait right here for you. 💗"
    }
  ];

  let current = 0;
  const qText = document.getElementById("questionText");
  const answers = document.getElementById("answers");
  const result = document.getElementById("quizResult");
  const next = document.getElementById("nextQuestion");
  const step = document.getElementById("quizStep");
  const num = document.getElementById("questionNum");
  const fill = document.getElementById("progressFill");

  if (qText && answers && result && next && step && num && fill) {
    const render = () => {
      qText.textContent = questions[current].q;
      step.textContent = `0${current + 1} / 03`;
      num.textContent = `0${current + 1}`;
      fill.style.width = ((current + 1) / 3 * 100) + "%";
      result.textContent = "";
      next.hidden = true;
      answers.hidden = false;
    };

    answers.addEventListener("click", (e) => {
      const button = e.target.closest("button[data-answer]");
      if (!button) return;

      result.textContent = questions[current][button.dataset.answer];
      answers.hidden = true;
      next.hidden = false;
      next.textContent = current === 2 ? "Open your letter →" : "Next question →";
    });

    next.addEventListener("click", () => {
      if (current < 2) {
        current++;
        render();
      } else {
        location.href = "letter.html";
      }
    });

    render();
  }

  // Birthday cake: light each candle in sequence, then show confetti + message
  const lightBtn = document.getElementById("lightCandles");

  if (lightBtn) {
    const candles = [...document.querySelectorAll("#cakeScene .candle")];
    const reveal = document.getElementById("birthdayReveal");
    const instruction = document.getElementById("cakeInstruction");
    const confetti = document.querySelector("#birthdayReveal .confetti");
    let started = false;

    lightBtn.addEventListener("click", () => {
      if (started) return;
      started = true;
      lightBtn.disabled = true;
      lightBtn.textContent = "A wish is on its way…";

      if (instruction) {
        instruction.textContent = "One little light for every beautiful wish. ✨";
      }

      candles.forEach((candle, index) => {
        setTimeout(() => candle.classList.add("lit"), index * 550);
      });

      setTimeout(() => {
        if (reveal) reveal.hidden = false;

        if (instruction) {
          instruction.textContent = "Make your wish, Piyul. Happy Birthday! ♡";
        }

        lightBtn.textContent = "Your birthday is glowing ♡";

        if (confetti) {
          for (let i = 0; i < 90; i++) {
            const bit = document.createElement("i");
            bit.style.left = Math.random() * 100 + "vw";
            bit.style.animationDelay = (Math.random() * 1.8) + "s";
            bit.style.animationDuration = (2.8 + Math.random() * 2) + "s";
            bit.style.transform = `rotate(${Math.random() * 180}deg)`;
            confetti.appendChild(bit);
          }
        }
      }, 2200);
    });
  }
});
