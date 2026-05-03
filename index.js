const getCountries = async () => {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags"
    );

    if (!response.ok) {
      throw new Error("Could not load countries");
    }

    return await response.json();
  } catch (error) {
    alert("Could not load the countries. Please try again later.");
    return [];
  }
};

let seconds = 0;
let interval;

const updateTimerDisplay = () => {
  const timerElement = document.getElementById("timer");
  timerElement.textContent = `Time ${String(seconds).padStart(2, "0")}s`;

  if (seconds > 5) {
    timerElement.classList.add("timer-warning");
  } else {
    timerElement.classList.remove("timer-warning");
  }
};

const setTimer = () => {
  seconds++;
  updateTimerDisplay();
};

const startSecond = () => {
  clearInterval(interval);
  interval = setInterval(setTimer, 1000);
};

const stopSecond = () => {
  clearInterval(interval);
};

let totalPoints = 0;

const pointsElement = document.getElementById("points");

const sumOfPoints = () => {
  let pointsToAdd = 5 - seconds;
  if (pointsToAdd < 1) {
    pointsToAdd = 1;
  }

  const pointsElement = document.getElementById("points");
  totalPoints = totalPoints + pointsToAdd;
  pointsElement.textContent = `You have now ${totalPoints} points`;
  console.log(totalPoints);
  return pointsToAdd;
};

const showRoundPoints = (pointsToAdd) => {
  const oldFeedback = document.querySelector(".round-points-feedback");
  if (oldFeedback) {
    oldFeedback.remove();
  }

  const feedback = document.createElement("div");
  feedback.className = "round-points-feedback";
  feedback.textContent = `+${pointsToAdd} pts`;
  pointsElement.insertAdjacentElement("afterend", feedback);

  setTimeout(() => {
    feedback.remove();
  }, 1800);
};

let record = Number(localStorage.getItem("recordValue")) || 0;
let newRecord = false;
let countriesData = [];

const checkRecord = () => {
  if (totalPoints > record) {
    record = totalPoints;
    newRecord = true;
    localStorage.setItem("recordValue", record);
  } else {
    newRecord = false;
  }
};

const launchConfetti = () => {
  const oldConfetti = document.querySelector(".confetti-container");
  if (oldConfetti) {
    oldConfetti.remove();
  }

  const confettiContainer = document.createElement("div");
  confettiContainer.className = "confetti-container";
  document.body.appendChild(confettiContainer);

  for (let i = 0; i < 90; i++) {
    const confetti = document.createElement("span");
    confetti.className = "confetti";
    confetti.style.left = `${Math.random() * 100}%`;
    const confettiColor = [
      "#22d3ee",
      "#facc15",
      "#fb7185",
      "#a3e635",
      "#f97316",
    ][Math.floor(Math.random() * 5)];
    confetti.style.backgroundColor = confettiColor;
    confetti.style.color = confettiColor;
    confetti.style.animationDelay = `${Math.random() * 0.8}s`;
    confetti.style.animationDuration = `${2 + Math.random() * 2}s`;
    confettiContainer.appendChild(confetti);
  }

  setTimeout(() => {
    confettiContainer.remove();
  }, 5000);
};

const showRecord = () => {
  const thirdSection = document.getElementById("third-section");
  const highestRecord = document.createElement("h2");
  const storageRecord = localStorage.getItem("recordValue");

  if (newRecord && currentRound === totalRounds) {
    highestRecord.className = "new-record-message";
    highestRecord.textContent = `New record! You beat it with ${record} points`;
    thirdSection.innerHTML = "";
    thirdSection.appendChild(highestRecord);
  } else if (storageRecord !== null) {
    highestRecord.textContent = `The highest record ${storageRecord}`;
    thirdSection.innerHTML = "";
    thirdSection.appendChild(highestRecord);
    console.log(storageRecord);
  } else {
    highestRecord.textContent = `There is no record yet`;
    thirdSection.innerHTML = "";
    thirdSection.appendChild(highestRecord);
  }
};

const totalRounds = 6;
let currentRound = 0;

const countRound = () => {
  const countTimes = document.getElementById("countTime");
  currentRound++;
  countTimes.classList.remove("hidden");
  countTimes.innerHTML = `Round ${currentRound} / ${totalRounds}`;
};

const pointsAmount = () => {
  const messageText = document.createElement("h2");
  const points = document.getElementById("points");

  if (currentRound === totalRounds) {
    stopSecond();
    document.getElementById("timer").classList.add("hidden");
    document.getElementById("countTime").classList.add("hidden");
    checkRecord();
    if (newRecord) {
      launchConfetti();
    }

    points.appendChild(messageText);
    messageText.textContent = `Finished the game with ${totalPoints} points`;

    const optionsButtons = document.getElementsByClassName("btn-option");
    for (let i = 0; optionsButtons.length > i; i++) {
      optionsButtons[i].setAttribute("hidden", "true");
    }

    const imageFlag = document.getElementById("flag");
    imageFlag.setAttribute("src", "./world.png");
    document.querySelector(".first-section").classList.add("game-finished");
  }
};
const updateUi = (countries) => {
  seconds = 0;
  document.getElementById("timer").classList.remove("hidden");
  updateTimerDisplay();
  document.querySelector(".first-section").classList.remove("game-finished");
  const answerCountryName = pickRandomCountry(countries); // get a one random object country flag and name that will be the answer
  console.log(answerCountryName);
  showFlagData(answerCountryName);
  showRandomCountries(countries, answerCountryName);
  countRound();
  pointsAmount();
  showRecord();
  quizStatus(countries);
  if (totalPoints === 0) {
    const pointsElement = document.getElementById("points");
    totalPoints = 0;
    pointsElement.textContent = `You have now ${totalPoints} points`;
  }
};

const restartGame = () => {
  stopSecond();
  seconds = 0;
  totalPoints = 0;
  newRecord = false;
  currentRound = 0;
  answersDiv.innerHTML = "";
  pointsElement.innerHTML = "";
  document.getElementById("timer").classList.add("hidden");
  document.querySelector(".first-section").classList.remove("game-finished");
  gameContainer.classList.add("hidden");
  introScreen.classList.remove("hidden");
  startButton.textContent = "Start Game";
  startButton.disabled = false;
};

const endGame = (countries) => {
  const countryOptions = document.getElementById("countryOptions");
  const restartButton = document.createElement("button");
  restartButton.textContent = "Restart The Game";
  restartButton.id = "restart-btn";
  countryOptions.appendChild(restartButton);
  countryOptions.setAttribute("disabled", "true");

  stopSecond();
  seconds = 0;

  restartButton.addEventListener("click", function (e) {
    restartGame();
  });
};
const continuePlaying = (countries) => {
  const countryOptions = document.getElementById("countryOptions");
  const nextflagButton = document.createElement("button");
  nextflagButton.type = "button";
  nextflagButton.innerHTML = "Next";
  nextflagButton.className = "symbol";
  nextflagButton.title = "Next flag";
  countryOptions.appendChild(nextflagButton);

  nextflagButton.addEventListener("click", function (e) {
    console.log(seconds);
    answersDiv.innerHTML = "";
    updateUi(countries, e.target);
    if (currentRound < totalRounds) {
      startSecond();
    }
  });
};

const quizStatus = (countries) => {
  if (currentRound === totalRounds) {
    endGame(countries);
  } else {
    continuePlaying(countries);
  }
};

const showFlagData = (data) => {
  const nameFlag = data.flags.png;
  console.log(nameFlag);
  const imageFlag = document.getElementById("flag");
  console.log(imageFlag);
  imageFlag.setAttribute("src", nameFlag);
};

const showRandomCountries = (countries, answerCountryName) => {
  const country1 = pickRandomCountry(countries);
  console.log(country1);
  const country2 = pickRandomCountry(countries);
  const country3 = pickRandomCountry(countries);
  const country4 = pickRandomCountry(countries);
  const countriesOptions = [
    country1,
    country2,
    country3,
    country4,
    answerCountryName,
  ];

  let shuffleCountries = (arrayCountries) => {
    return arrayCountries.sort(() => Math.random() - 0.5);
  };
  shuffleCountries(countriesOptions);

  countriesOptions.forEach((answerOptions) => {
    showCountryOptionsButton(answerOptions, answerCountryName);
  });
};

const pickRandomCountry = (countryList) => {
  return countryList[Math.floor(Math.random() * countryList.length)];
};

const showCountryOptionsButton = (country, answerCountryName) => {
  const correctAnswer = answerCountryName.name.common;
  console.log(correctAnswer);
  const flagCountryNameOptions = country.name.common;
  console.log(flagCountryNameOptions);

  const countriesOption = document.getElementById("countryOptions");
  const countryOptionButton = document.createElement("button");
  countryOptionButton.className = "btn-option";
  countryOptionButton.classList.add("btn-option");

  countryOptionButton.innerHTML = flagCountryNameOptions;
  countryOptionButton.setAttribute("name", flagCountryNameOptions);
  countriesOption.appendChild(countryOptionButton);
  console.log(countriesOption);

  countryOptionButton.addEventListener("click", function (e) {
    const optionsButtons = document.getElementsByClassName("btn-option");
    stopSecond();

    if (e.target.name === correctAnswer) {
      countryOptionButton.classList.add("correct-answer");
      const pointsToAdd = sumOfPoints();
      showRoundPoints(pointsToAdd);

      for (let i = 0; optionsButtons.length > i; i++) {
        optionsButtons[i].setAttribute("disabled", "true");
      }
    } else {
      const wrongFlag = document.createElement("div");
      countriesOption.appendChild(wrongFlag);
      wrongFlag.id = "wrong-answer";
      wrongFlag.innerHTML = "Wrong answer, please press the next button";
      countryOptionButton.classList.add("wrong-answer-button");

      for (let i = 0; optionsButtons.length > i; i++) {
        optionsButtons[i].setAttribute("disabled", "true");
      }
    }
  });
};

const answersDiv = document.getElementById("countryOptions");
const introScreen = document.getElementById("intro-screen");
const gameContainer = document.getElementById("game-container");
const startButton = document.getElementById("start-btn");
const restartScoreButton = document.getElementById("restart-score-btn");

const startGame = async () => {
  startButton.textContent = "Loading...";
  startButton.disabled = true;

  const countries = await getCountries();
  if (countries.length === 0) {
    startButton.textContent = "Start Game";
    startButton.disabled = false;
    return;
  }

  introScreen.classList.add("hidden");
  gameContainer.classList.remove("hidden");
  countriesData = countries;
  startSecond();
  updateUi(countries);
};

startButton.addEventListener("click", startGame);
restartScoreButton.addEventListener("click", restartGame);
