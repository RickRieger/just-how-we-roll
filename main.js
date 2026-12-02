/**********
* DATA *
**********/

const sixes = [];
const doubleSixes = [];
const twelves = [];
const twenties = [];

const d6Image = document.querySelector('#d6-roll');
const doubleD6Image1 = document.querySelector('#double-d6-roll-1');
const doubleD6Image2 = document.querySelector('#double-d6-roll-2');
const d12Image = document.querySelector('#d12-roll');
const d20Image = document.querySelector('#d20-roll');
const resetButton = document.querySelector('#reset-button');

// All twelve Mean / Median / Mode boxes, for resetting them to NA
const statBoxes = document.querySelectorAll('[id$="-rolls-mean"], [id$="-rolls-median"], [id$="-rolls-mode"]');


/********************
* HELPER FUNCTIONS *
********************/

const getRandomNumber = function(max) {
  const rand = Math.random();
  const range = rand * max;
  const result = Math.ceil(range);

  return result;
}

const sortByNumber = function(arr) {
  const byNumber = function(item1, item2) {
    return item1 - item2;
  }

  return arr.slice().sort(byNumber);
}


/*******************
* YOUR CODE BELOW *
*******************/

// Show the mean, median and mode of a set of rolls in its section.
// prefix is the start of the section's ids, like 'd6' or 'double-d6'.
function showStats(prefix, rolls) {
  document.querySelector(`#${prefix}-rolls-mean`).innerText = mean(rolls);
  document.querySelector(`#${prefix}-rolls-median`).innerText = median(rolls);
  document.querySelector(`#${prefix}-rolls-mode`).innerText = mode(rolls);
}


// Change a die picture, with alt text saying what it shows (added in 2026)
function showDie(image, src, alt) {
  image.src = src;
  image.alt = alt;
}

// The dice are pictures, not buttons, so a keyboard couldn't reach or
// press them. These make each one focusable with Tab and rollable with
// Enter or Space, like a real button (added in 2026).
function makeKeyboardButton(image) {
  image.tabIndex = 0;
  image.setAttribute('role', 'button');
  image.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      image.click();
    }
  });
}


/*******************
* EVENT LISTENERS *
*******************/

d6Image.addEventListener('click', rollD6);
doubleD6Image1.addEventListener('click', rollDoubleD6);
doubleD6Image2.addEventListener('click', rollDoubleD6);
d12Image.addEventListener('click', rollD12);
d20Image.addEventListener('click', rollD20);
resetButton.addEventListener('click', reset);

[d6Image, doubleD6Image1, doubleD6Image2, d12Image, d20Image].forEach(makeKeyboardButton);


/******************
* RESET FUNCTION *
******************/

function reset() {
  // Setting length to 0 empties each array (they're const, so they
  // can't be replaced with new empty arrays)
  sixes.length = 0;
  doubleSixes.length = 0;
  twelves.length = 0;
  twenties.length = 0;

  showDie(d6Image, './images/start/d6.png', 'Six-sided die, not rolled yet');
  showDie(doubleD6Image1, './images/start/d6.png', 'First six-sided die, not rolled yet');
  showDie(doubleD6Image2, './images/start/d6.png', 'Second six-sided die, not rolled yet');
  showDie(d12Image, './images/start/d12.jpeg', '12-sided die, not rolled yet');
  showDie(d20Image, './images/start/d20.jpg', '20-sided die, not rolled yet');

  for (const box of statBoxes) {
    box.innerText = 'NA';
  }
}

// Start with everything reset, as if the button had been pressed
reset();


/****************************
* CLICK HANDLING FUNCTIONS *
****************************/

// Each roll: pick a number, show its picture (the file names are the
// numbers), remember it, and update that section's stats.

function rollD6() {
  const roll = getRandomNumber(6);
  showDie(d6Image, `./images/d6/${roll}.png`, `Six-sided die showing ${roll}`);
  sixes.push(roll);
  showStats('d6', sixes);
}

// Two dice: each shows its own face, and their total is what's tracked
function rollDoubleD6() {
  const roll1 = getRandomNumber(6);
  const roll2 = getRandomNumber(6);
  showDie(doubleD6Image1, `./images/d6/${roll1}.png`, `First six-sided die showing ${roll1}`);
  showDie(doubleD6Image2, `./images/d6/${roll2}.png`, `Second six-sided die showing ${roll2}`);
  doubleSixes.push(roll1 + roll2);
  showStats('double-d6', doubleSixes);
}

function rollD12() {
  const roll = getRandomNumber(12);
  showDie(d12Image, `./images/numbers/${roll}.png`, `12-sided die showing ${roll}`);
  twelves.push(roll);
  showStats('d12', twelves);
}

function rollD20() {
  const roll = getRandomNumber(20);
  showDie(d20Image, `./images/numbers/${roll}.png`, `20-sided die showing ${roll}`);
  twenties.push(roll);
  showStats('d20', twenties);
}


/****************
* MATH SECTION *
****************/

// The average, shown to 2 decimal places
function mean(rolls) {
  let total = 0;
  for (const roll of rolls) {
    total += roll;
  }
  return (total / rolls.length).toFixed(2);
}

// The middle value once sorted. With an even number of rolls there are
// two middle values, so it's their average.
function median(rolls) {
  const sorted = sortByNumber(rolls);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2 !== 0) {
    return sorted[middle];
  }
  return (sorted[middle - 1] + sorted[middle]) / 2;
}

// The value(s) rolled most often. Count each value in an object, then
// list every value with the highest count, so a tie shows them all.
function mode(rolls) {
  const counts = {};
  let highestCount = 0;
  for (const roll of rolls) {
    counts[roll] = (counts[roll] || 0) + 1;
    if (counts[roll] > highestCount) {
      highestCount = counts[roll];
    }
  }

  const modes = [];
  for (const value in counts) {
    if (counts[value] === highestCount) {
      modes.push(value);
    }
  }
  return modes.join(', ');
}
