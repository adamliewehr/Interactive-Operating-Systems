let dropdown;

let size;
let submitProcess, clearProcesses;
let processes = [];
let sizeLabel;

let currentMemorySpaceSize;

let m;
let totalSize, createMemorySpaceButton, selectedAlgo, coalesceCheckbox;
let saveSettingsButton;
let run = false;

let currentRunBox, currentRunLabel;
let saveCurrentRun;

let currentRun = [];
let numOfProcesses = 0;

let virtualConsole = [];

let stepThroughWithSavedRun;
let stepForwardButton, jumpToEndOfRunButton;

let currentStep = 0;

let x;

// the runs in the bank are saved by the user, and can be loaded and viewed
// the user chooses a name to each run, and saves it in the bank
// then in a dropdown, they can see the names of each saved run, and choose to load it as the current run
let bank = {
  example1: {
    memorySize: 100,
    savedRun: [
      "+10",
      "+10",
      "+10",
      "+10",
      "-1",
      "-2",
      "+7",
      "+7",
      "+7",
      "-5",
      "-4",
      "+5",
      "+5",
      "-7",
      "-8",
      "+10",
      "+10",
      "+10",
      "+10",
      "+10",
      "+10",
    ],
  },
};

let bankLabel, bankDropdown;

function setup() {
  createCanvas(windowWidth, windowHeight);

  x = 20;
  algoLabel = createP("Algorithm ");
  algoLabel.position(x, 10);
  dropdown = createSelect();
  dropdown.position(x, 50);
  dropdown.option("FIRST");
  dropdown.option("BEST");
  dropdown.option("WORST");
  // call this function when the item in the dropdown changes
  dropdown.changed(saveSettings);

  x = 120;
  totalSizeLabel = createP("Total Memory Size");
  totalSizeLabel.position(x, 10);
  totalSize = createInput();
  totalSize.position(x, 50);

  // Create a checkbox with a label and default state (false = unchecked)
  coalesceCheckbox = createCheckbox("Coalesce?", false);
  coalesceCheckbox.position(300, 50);
  coalesceCheckbox.changed(saveSettings);

  saveCurrentRun = createCheckbox("Save Current Run?", false);
  saveCurrentRun.position(400, 50);
  // saveCurrentRun.changed(saveSettings);

  createMemorySpaceButton = createButton("Good to go");
  createMemorySpaceButton.position(550, 50);
  // Call createProcess() when the button is pressed
  createMemorySpaceButton.mousePressed(() => {
    if (totalSize.value()) {
      currentMemorySpaceSize = +totalSize.value();
      setMemorySpaceSize(currentMemorySpaceSize);
      moveDomElements();
    } else {
      alert("Please enter a size for the memory space");
    }
  });

  // ---------------------
  // ---------------------
  // ---------------------
  // ---------------------

  size = createInput();
  size.position(-999, -999);

  // labels
  sizeLabel = createP("Size");
  sizeLabel.position(-999, -999);

  submitProcess = createButton("Add Process");
  submitProcess.position(-999, -999);
  // Call createProcess() when the button is pressed
  submitProcess.mousePressed(() => {
    createProcess(size.value());
  });

  currentRunLabel = createP("Current Run: ");
  currentRunLabel.position(-999, -999);
  currentRunBox = createInput();
  currentRunBox.position(-999, -999);
  currentRunBox.size(500);

  clearProcesses = createButton("Clear Processes");
  clearProcesses.position(-999, -999);
  clearProcesses.mousePressed(() => {
    resetMemorySpace();
    setMemorySpaceSize(currentMemorySpaceSize);
  });

  stepThroughWithSavedRun = createButton("Use Saved Run");
  stepThroughWithSavedRun.position(-999, -999);
  stepThroughWithSavedRun.mousePressed(() => {
    parseCurrentRunBox(); // this will save what the user typed into the current run variable, assuming no errors
    resetMemorySpace();
    setMemorySpaceSize(currentMemorySpaceSize);

    // setting the save current run to be false since we don't want to track
    // the current run if we just want to use it
    saveCurrentRun.remove();
    saveCurrentRun = createCheckbox("Save Current Run?", false);
    saveCurrentRun.position(400, 50);
  });
  stepForwardButton = createButton("Step Forward");
  stepForwardButton.position(-999, -999);
  stepForwardButton.mousePressed(() => {
    stepForward();
  });

  jumpToEndOfRunButton = createButton("Jump to end of run");
  jumpToEndOfRunButton.position(-999, -999);
  jumpToEndOfRunButton.mousePressed(() => {
    jumpToEndOfRun();
  });

  bankLabel = createP("Saved Runs:");
  bankLabel.position(-999, -999);
  bankDropdown = createSelect();
  bankDropdown.position(-999, -999);
  bankDropdown.option("-- choose a run --");
  bankDropdown.disable("-- choose an run --");
  bankDropdown.selected("-- choose an run --");
  for (const example in bank) {
    bankDropdown.option(example);
  }
  // call this function when the item in the bankDropdown changes
  bankDropdown.changed(loadRun);
}

let stickXStart = 50;
let stickHeight = 100;
let stickWidth;

let memoryStickYStart = 300;
let freeListYStart = 500;
let consoleYStart = 700;

function restartEverything() {
  startOver();
  clearCurrentRun();
}

function resetMemorySpace() {
  processes.length = 0;
  numOfProcesses = 0;
  virtualConsole.length = 0;
  currentStep = 0;
}

function setMemorySpaceSize(size) {
  m = new Malloc(size, dropdown.value(), coalesceCheckbox.checked());
  // resets the free list and size map, and sets the size the a number passed in
  // m.size = size;
  // m.freelist = [[0, size]];
  // m.sizemap = {};
}

function clearCurrentRun() {
  currentRun.length = 0;
  currentRunBox.value(currentRun);
}

function draw() {
  // textAlign(CENTER);
  background(255);
  fill(0);

  rectMode(CORNER);
  if (run) {
    // memory stick

    stickWidth = width - stickXStart * 2;

    colorMode(RGB);
    text("Memory: ", stickXStart, memoryStickYStart - 20);
    rect(stickXStart, memoryStickYStart, stickWidth, stickHeight);
    text(0, stickXStart, memoryStickYStart + stickHeight + 20);
    text(m.size, stickXStart + stickWidth, memoryStickYStart + stickHeight + 20);
    // free list
    text("Free List:", stickXStart, freeListYStart - 20);
    colorMode(HSB);
    let count = 0;
    for (const chunk of m.freelist) {
      fill(count, 100, 100);
      count += 20;
      rect(
        stickXStart + chunk[0] * (stickWidth / m.size),
        freeListYStart,
        chunk[1] * (stickWidth / m.size),
        stickHeight,
      );
    }

    // output console

    fill(0);
    text("Console:", stickXStart, consoleYStart - 20);
    noFill();
    rect(stickXStart, consoleYStart, stickWidth / 2, height - 50 - consoleYStart);

    for (let i = 0; i < virtualConsole.length; i++) {
      let y = consoleYStart + height - 50 - consoleYStart - i * 20;
      if (y > consoleYStart + 20) {
        colorMode(RGB);
        if (virtualConsole[i].includes(".")) {
          fill(255, 0, 0);
        } else {
          fill(0);
        }
        text(virtualConsole[i], stickXStart + 5, y - 10);
      }
    }
  }

  colorMode(RGB);

  for (const p of processes) {
    p.display();
  }
}

function moveDomElements() {
  run = true;
  let y = 80;
  let spacing = 40;
  sizeLabel.position(20, y);
  y += spacing;
  size.position(20, y);
  y += spacing;
  submitProcess.position(20, y);
  y += spacing;
  clearProcesses.position(20, y);

  bankLabel.position(200, y - 45);
  bankDropdown.position(300, y - 30);

  currentRunLabel.position(200, y - 15);
  currentRunBox.position(300, y);

  stepThroughWithSavedRun.position(200, y + 30);
  stepForwardButton.position(315, y + 30);
  jumpToEndOfRunButton.position(415, y + 30);

  // moving things away that shouldn't be changed

  // totalSize.position(-999, -999);
  // totalSizeLabel.position(-999, -999);
  // createMemorySpaceButton.position(-999, -999);
  // saveSettingsButton.position(500, 50);

  // coalesceCheckbox.position(120, 50);
  // saveCurrentRun.position(220, 50);
}

function saveSettings() {
  if (run) {
    m.coalesce = coalesceCheckbox.checked();
    m.policy = dropdown.value();
  }
}

let currentRunDone = false;

function jumpToEndOfRun() {
  while (!currentRunDone) {
    stepForward();
  }
  currentRunDone = false;
}

function stepForward() {
  if (currentStep < currentRun.length) {
    let allocate = currentRun[currentStep][0] == "+" ? true : false;
    let num = +currentRun[currentStep].slice(1);

    if (allocate) {
      createProcess(num);
    } else {
      for (let i = processes.length - 1; i >= 0; i--) {
        if (processes[i].num == num) {
          let p = processes.splice(i, 1)[0];
          freeProcess(p);
        }
      }
    }
    currentStep++;
  } else {
    virtualConsole.unshift(`${getTime()}: Reached end of saved run.`);
    currentRunDone = true;
  }
}

function mousePressed() {
  for (let i = processes.length - 1; i >= 0; i--) {
    if (processes[i].checkForRollOver(mouseX, mouseY)) {
      let p = processes.splice(i, 1)[0];
      freeProcess(p);
    }
  }
}

function freeProcess(p) {
  m.free(p.addr);
  saveCurrentRun.checked() ? currentRun.push(`-${p.num}`) : null;
  virtualConsole.unshift(`${getTime()}: Removed p${p.num} of size ${p.size} from addr ${p.addr}`);
  updateCurrentRunBox(currentRun);
}

function getTime() {
  let now = new Date();
  let time = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
  return time;
}

function updateCurrentRunBox(toSet) {
  currentRunBox.value(toSet);
}

function createProcess(sizeOfAllocation) {
  let s = parseInt(sizeOfAllocation);
  if (Number.isInteger(s)) {
    let addr = m.malloc(s);
    saveCurrentRun.checked() ? currentRun.push(`+${s}`) : null;
    if (addr != -1) {
      processes.push(new process(parseInt(s), addr, numOfProcesses));
      numOfProcesses += 1;
      virtualConsole.unshift(`${getTime()}: Added p${numOfProcesses} of size ${s} to addr ${addr}`);
    } else {
      virtualConsole.unshift(`${getTime()}: Failed to add process of size ${s}. Reason: too large`);
    }
  }
  updateCurrentRunBox(currentRun);
}

function parseCurrentRunBox() {
  let run = currentRunBox.value();
  let splitString = run.split(",");
  for (let i = 0; i < splitString.length; i++) {
    splitString[i] = splitString[i].trim();
  }
  currentRun = splitString;
}

function loadRun() {
  if (bankDropdown.value() == "-- choose a run --") {
    // nothing happens, and exit the function
    return;
    // console.log("test");
  }

  let runInfo = bank[bankDropdown.value()];
  let savedRunMemorySize = runInfo.memorySize;
  currentMemorySpaceSize = savedRunMemorySize;
  resetMemorySpace();
  setMemorySpaceSize(savedRunMemorySize);

  currentRun = runInfo.savedRun;
  updateCurrentRunBox(currentRun);
}
