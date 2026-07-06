 const emojis = ["😀", "🐶", "🍕", "🌈", "🎈", "⚽", "🚗", "🎵"];
  let gameEmojis = [...emojis, ...emojis];
  let firstCard = null;
  let secondCard = null;
  let lockBoard = false;
  let score = 0;
  let timer = 0;
  let timerInterval;

  const gameBoard = document.getElementById("gameBoard");
  const scoreDisplay = document.getElementById("score");
  const timerDisplay = document.getElementById("timer");

  function shuffle(array) {
    array.sort(() => Math.random() - 0.5);
  }

  function startTimer() {
    clearInterval(timerInterval);
    timer = 0;
    timerDisplay.textContent = timer;
    timerInterval = setInterval(() => {
      timer++;
      timerDisplay.textContent = timer;
    }, 1000);
  }

  function createBoard() {
    gameBoard.innerHTML = "";
    shuffle(gameEmojis);
    gameEmojis.forEach((emoji) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <div class="front"></div>
        <div class="back">${emoji}</div>
      `;
      card.addEventListener("click", flipCard);
      gameBoard.appendChild(card);
    });
    startTimer();
  }

  function flipCard() {
    if (lockBoard || this === firstCard) return;
    this.classList.add("flip");

    if (!firstCard) {
      firstCard = this;
      return;
    }

    secondCard = this;
    checkMatch();
  }

  function checkMatch() {
    const isMatch =
      firstCard.querySelector(".back").textContent ===
      secondCard.querySelector(".back").textContent;

    if (isMatch) {
      disableCards();
      score++;
      scoreDisplay.textContent = score;
      if (score === emojis.length) winGame();
    } else {
      unflipCards();
    }
  }

  function disableCards() {
    firstCard.removeEventListener("click", flipCard);
    secondCard.removeEventListener("click", flipCard);
    resetBoard();
  }

  function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flip");
      secondCard.classList.remove("flip");
      resetBoard();
    }, 1000);
  }

  function resetBoard() {
    [firstCard, secondCard, lockBoard] = [null, null, false];
  }

  function winGame() {
    clearInterval(timerInterval);
    launchConfetti();
    setTimeout(() => alert(`🎉 You won in ${timer}s! 🎉`), 500);
  }

  function restartGame() {
    clearInterval(timerInterval);
    score = 0;
    scoreDisplay.textContent = score;
    resetBoard();
    createBoard();
  }

  createBoard();

  // 🎊 CONFETTI EFFECT 🎊
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let confetti = [];

  function launchConfetti() {
    confetti = Array.from({ length: 150 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 0.5 + 1,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`,
    }));
    animateConfetti();
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach((c) => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = c.color;
      ctx.fill();
      c.y += c.d * 3;
      if (c.y > canvas.height) c.y = -10;
    });
    if (confetti.length > 0) requestAnimationFrame(animateConfetti);
  }

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

