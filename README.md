# Just How We Roll

### 🔗 Live site: **[rickrieger.github.io/just-how-we-roll](https://rickrieger.github.io/just-how-we-roll/)**

A **dice roller with running statistics**, from the **Code Immersives** bootcamp in New York City (**March 2021**). It was forked from the instructor's repo. Click a die (or Tab to it and press Enter) to roll it. Each section keeps every roll and shows the **mean, median and mode** so far. There's a six-sided die, a pair of six-sided dice (tracked by their total), a 12-sided die and a 20-sided die. The instructor's original instructions are kept unchanged under [Original assignment](#original-assignment-from-the-instructor) below.

## What it practices

This exercise pulls together everything from the earlier DOM exercises, plus arrays and some statistics.

**Building file names from data.** The die pictures are named after the numbers they show, so a template literal picks the right one, with no `if` chain or lookup table:

```js
const roll = getRandomNumber(20);                                     // 1 to 20
showDie(d20Image, `./images/numbers/${roll}.png`, `20-sided die showing ${roll}`);
```

**One helper for four sections.** Every section's ids follow the same pattern (`d6-rolls-mean`, `d12-rolls-mean`, …), so one function can fill in any section:

```js
function showStats(prefix, rolls) {
  document.querySelector(`#${prefix}-rolls-mean`).innerText = mean(rolls);
  document.querySelector(`#${prefix}-rolls-median`).innerText = median(rolls);
  document.querySelector(`#${prefix}-rolls-mode`).innerText = mode(rolls);
}
```

**The three averages:**

| | What it is | How it's computed |
| --- | --- | --- |
| **Mean** | the ordinary average | add every roll, divide by how many there are |
| **Median** | the middle roll | sort the rolls (with the instructor's `sortByNumber` helper) and take the middle one, or the average of the two middle ones when there's an even number |
| **Mode** | the most common roll | count each value in an object (`counts[roll]++`), then list every value with the highest count |

The mode is why the instructor called it "really hard": there's no built-in for it, and counting with an object, `counts[6]` for the number of sixes, is a new trick at this point.

**Emptying a `const` array.** The roll arrays are `const`, so `sixes = []` isn't allowed. `reset()` uses `sixes.length = 0` instead, which empties the same array in place.

## Run it

It's a static page, so there's nothing to install: open `index.html` in a browser. It's published with **GitHub Pages** from the `master` branch.

## Cleanup log

### 2026-12-02

My one commit, "done", worked: all four dice rolled, their pictures changed, the stats updated, and reset cleared everything. I also did the first stretch goal, the mode; I didn't try the second, rolling animation. The changes here are one wrong answer, some tidying, and making the page usable with a keyboard.

**1. A tie for the mode showed only one value**

*Why:* when several values had been rolled the same, highest number of times, `mode()` kept overwriting its answer and returned the last one, which was always the largest. After rolling a 2 and then a 5, it said the mode was **5**. Both are modes, so a tie now lists them all.

Before:

```js
for (let k in frequency) {
  if (frequency[k] == maxFreq) {
    modes = k;            // each tie replaces the one before
  }
}
```

After:

```js
for (const value in counts) {
  if (counts[value] === highestCount) {
    modes.push(value);    // keep every tie
  }
}
return modes.join(', ');  // "2, 5"
```

**2. Tidied `main.js`**

*Why:* each of the four roll functions repeated the same three `querySelector` lines to show its stats. One `showStats(prefix, rolls)` helper replaces them. I made three more changes:

- **`median` uses the `sortByNumber` helper.** The instructor left it behind for exactly this job ("Use them!"), but my median sorted with its own copy of the same code.
- **`mode` loops with `for...of`.** It had used `for...in` over an array, which walks the array's indexes as strings, not its values.
- **Clearer names, and code in the matching sections.** `rollDiceA` and `imgA` became `rollD6` and `d6Image`, and so on. Each function moved into the instructor's matching comment box (event listeners, reset, click handlers, math).

To check nothing else changed, I ran the old and new code with the same **seeded** random numbers: 300 clicks across all the dice, plus a reset. Every picture and every number matched at every step.

**3. The dice work with a keyboard, and say what they show**

*Why:* the dice are pictures with click listeners, not buttons. So a keyboard couldn't reach them, and a screen reader had nothing to describe. Each die is now:

- reachable with **Tab** and rolled with **Enter** or **Space**, like a real button
- announced as a button, with **alt text** saying what it shows, such as "12-sided die showing 8"

The instructor's CSS removed the reset button's focus outline. Keyboard users get one back through `:focus-visible`, which doesn't show for mouse clicks. I tested it with real Tab and Enter key presses.

**4. The number pictures were squashed**

*Why:* the d12 and d20 pictures are 384 × 640 (taller than wide), but CSS forced them into 100 × 100 squares, so every number looked fat. `object-fit: contain` fits the whole picture in the box at its real shape. This and the focus outline are a separate block at the end of `style.css`, labeled as 2026.

**5. A 4.9 MB picture**

*Why:* the d20 start picture was a 2403 × 2429 camera photo shown at 100 pixels, by far the biggest thing on the page. At 300 pixels wide it's **13 KB** and still sharp. I also removed the `.vscode` folder, which only held my editor's settings.

**6. Updated the live site and added this README**

*Why:* the page was already on GitHub Pages, so the live site now shows these changes. I checked at 375px wide (no sideways scroll) and on desktop.

---

## Original assignment (from the instructor)

### Just How We Roll

### Introduction

Today you'll be making an app that combines all the fun of rolling dice with all the fun of tracking the average rolls so far. These are equal funs.

[The solution is hosted here](http://just-how-we-roll-solution-2.surge.sh).


### Tools Left Behind

There's been some code left behind in this other-wise gutted app: a random number generator and an array sorter. Use them!

And feel free to use the comment boxes to organize your sections. (Or don't.)

If you want to add more comment boxes, check out [the Comment Box extension](https://marketplace.visualstudio.com/items?itemName=slysherz.comment-box). It's neat!


### Tools We'll Be Practicing With

* event listeners
* string building/interpolation
* array management and iteration
* maths


### Setting Up

**Event Listeners**

Here's where you'll query the UI elements the user interacts with and add event listener functions to those elements.

For example, if you wanted to run a function when a paragraph was clicked, you'd write:

``` javascript
const para = document.querySelector('#some-paragraph');
para.addEventListener('click', someClickHandlerThatDoesntExistYet);
```

The UI elements we'll want to add listeners for are:

1. The dice images should have click event listeners to run their respective "roll functions". Each of the four dice types should have their own separate click-handling functions! (The twin six-sided dice can share one function, until/unless you get to that stretch goal.)
2. And the reset button should have a click listener to reset all data and the whole interface.

For now, **let's just `console.log` in our callback functions**. Whether you'll make them named functions or put them inline, just print out the name of the function so you know it ran.

Let's go to our page now, clicking our dice and reset buttons, and make sure that each one runs its respective function. How will we know? Open your browser's console open! (Cmd-Shift-C on Chrome on macOS.) **And keep it open**, even after we're done logging, because the console is where your errors will show up.


**Resetting/Setting Starting Images**

Let's fill in that reset function we left blank. It will need to:

1. empty all four global roll arrays
2. change the dice buttons back to their starting images (in the `start` sub-directory of our `images` directory!)
3. change the text in our mean/media/mode text areas to `NA`

Once you've got that function declared, try smashing that reset button, assuming you wired it up right. You'll know that it works when all four arrays are empty (you can check in the browser console by typing `sixes` and `twelves` and so on to see the arrays), the dice pictures are all showing up, and the NA's are showing up under the Mean, Median, and Mode words for each of the four die sections.

Once clicking the reset button works, you should add a call to this function in the global code, so things are reset immediately when the user loads the app!


### Roll Functions

Each of your click handlers for your die roll buttons needs to:

* Calculate a random number from 1 to the maximum number for that die (a helper function has been left behind for you on that one). For now, it's a good idea to `console.log` that result.
*  Change the image of the dice roll "button" to the results, using the images in the `d6` and `numbers` directories. PLEASE NOTE the file names. They all have filenames that you can use to _dynamically_ set which image it should be based on the result of the die roll. That is, if they roll a 3, you can look for `3.png` and make that the source for their dice roll button. If they rolled a 5, you'll need `5.png`. Notice a pattern? Use it!
*  Add the result of the roll into its respective array (left behind for you in the global scope) so that we can track our results for that kind of die. Although we shouldn't do it in production, it's not a bad idea to `console.log` each result as we go.

Try getting the first die section working, then move on. How will you know it's working? You'll be able to click the die and see it roll! If you passed the right number to your randomizing helper function, you should get the highest possible and lowest possible rolls. You should also click it enough that you make sure you don't get broken images, which would probably mean you're accessing a number you shouldn't.

Once you've got that going, it's time for some maths!


### Some Maths

The DOM manipulation is harder than what you've done so far, for sure, but the hardest part of this project is calculating the mean, median and mode. We _highly_ recommend making helper functions for each of these that take in an array as input and spit out one number as output. Also, mode is really hard; consider that one a stretch goal!

Some tips:

* Run each of these function each time you've rolled a new result.
* Feel free to skip around if you're finding one too hard, but mean is easiest for most people and mode is hardest.
* For median, you're going to want to sort the numbers. This is a solved problem and relatively easy in JavaScript, but we've also included a helper function that can return a sorted version of whatever number-filled array you pass it.
* For the mode, think about storing how many times you've seen each number in an object and tracking which is the highest number as you go.

Once you've got a math function working, we can **add it to our die click handler functions**. What we want is to get the answer for our particular array, then put that answer in the appropriate mean or median or mode sections.


### Good luck!

Good luck _indeed_.


### Stretch Goals

* Get that mode working if you haven't yet. It's tough, but... use an object to store the number of times each roll has been rolled, and then you can check every roll as you loop through, updating the object as you go. Don't forget that you can use bracket notation to set the object's keys. So if your variable is `roll`, and it holds a 6, then saying obj[roll] be the same as saying obj[6], and you can then set that to a value. **If this is proving tough for you, move on to another stretch goal and return to it later!**
* Add animation. You can set an interval, I'd say 200ms, and do a random roll every time the `setInterval`'d function happens. Don't store it, but DO update the button. If you run it 10 times, that will work out nicely. The trick then is checking how many times it's run and cancelling the interval when that happens. Try global variables to hold 1) the number of times the interval function has run, and 2) the return value of setting up the interval, which, if you'll remember, is a "ticket" you can pass to `clearInterval` to cancel it. Then, the further trick is to run all your usual code at that point; doing an actual roll, calculating the mean/median/mode, etc.
