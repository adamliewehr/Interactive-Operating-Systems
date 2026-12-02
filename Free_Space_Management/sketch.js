let dropdown;

let size;
let submitProcess, clearProcesses;
let processes = [];
let sizeLabel;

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
let stepForwardButton;

let currentStep = 0;

let x;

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
  createMemorySpaceButton.mousePressed(createMemorySpace);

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
  submitProcess.mousePressed(createProcess);

  currentRunLabel = createP("Current Run: ");
  currentRunLabel.position(-999, -999);
  currentRunBox = createInput();
  currentRunBox.position(-999, -999);
  currentRunBox.size(500);

  clearProcesses = createButton("Start Over");
  clearProcesses.position(-999, -999);
  clearProcesses.mousePressed(() => {
    startOver(true);
  });

  stepThroughWithSavedRun = createButton("Use Saved Run");
  stepThroughWithSavedRun.position(-999, -999);
  stepThroughWithSavedRun.mousePressed(() => {
    startOver(false);
    parseCurrentRunBox(); // this will save what the user typed into the current run variable, assuming no errors
    saveCurrentRun.remove();
    saveCurrentRun = createCheckbox("Save Current Run?", false);
    saveCurrentRun.position(220, 50);
    // console.log(saveCurrentRun.checked());

    // saveCurrentRun.checked = false;
  });
  stepForwardButton = createButton("Step Forward");
  stepForwardButton.position(-999, -999);
  stepForwardButton.mousePressed(() => {
    stepForward();
  });
}

let stickXStart = 50;
let stickHeight = 100;
let stickWidth;

let memoryStickYStart = 300;
let freeListYStart = 500;
let consoleYStart = 700;

function startOver(all) {
  processes.length = 0; // setting a list's length equal to 0 clears the list
  m.freelist = [];
  m.freelist.push([0, +totalSize.value()]);
  m.sizemap = {};
  numOfProcesses = 0;
  virtualConsole.length = 0;
  currentStep = 0;
  if (all) {
    currentRun.length = 0;
    currentRunBox.value(currentRun);
  }
}

// // for testing
// function draw() {
//   m = new Malloc(100, "BEST", false);
//   runSimulation();
//   noLoop();
// }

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
        if (virtualConsole[i].includes("Failed")) {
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

function runSimulation() {
  console.log(m.malloc(5));
  m.dump();
  console.log(m.malloc(10));
  m.dump();
  m.free(0);
  m.dump();
  m.free(5);
  m.dump();
  console.log(m.malloc(20));
  m.dump();
}

function createMemorySpace() {
  m = new Malloc(+totalSize.value(), dropdown.value(), coalesceCheckbox.checked());
  run = true;
  // console.log(m);
  let y = 80;
  let spacing = 40;
  sizeLabel.position(20, y);
  y += spacing;
  size.position(20, y);
  y += spacing;
  submitProcess.position(20, y);
  y += spacing;
  clearProcesses.position(20, y);

  currentRunLabel.position(200, y - 15);
  currentRunBox.position(300, y);
  stepThroughWithSavedRun.position(200, y + 30);
  stepForwardButton.position(350, y + 30);

  // moving things away that shouldn't be changed

  totalSize.position(-999, -999);
  totalSizeLabel.position(-999, -999);
  createMemorySpaceButton.position(-999, -999);
  // saveSettingsButton.position(500, 50);

  coalesceCheckbox.position(120, 50);
  saveCurrentRun.position(220, 50);
}

function saveSettings() {
  if (run) {
    m.coalesce = coalesceCheckbox.checked();
    m.policy = dropdown.value();
  }
}

function stepForward() {
  console.log(currentRun);
  // need to figure out a way to allocate and free memory with just one function.
  // need to abrtract that functionality away so it can be used in multiple places
  // what do i need to do both of these actions?
  // aka what are the arguments?
  // for free, we pass in the process
  // console.log(currentRun[currentStep]);

  if (currentStep >= currentRun.length) {
    // loop back around to avoid error, for now
    // TODO: do something here that allows you to pick another algo?
    currentStep = 0;
  }

  let allocate = currentRun[currentStep][0] == "+" ? true : false;
  let num = +currentRun[currentStep].slice(1);

  console.log(num);

  if (allocate) {
    // console.log("malloc");

    let addr = m.malloc(num);
    // console.log(addr);
    logMove(undefined, addr, num);
  } else {
    // console.log("free");
    for (let i = processes.length - 1; i >= 0; i--) {
      if (processes[i].num == num) {
        m.free(processes[i].addr);
        let p = processes.splice(i, 1)[0];
        // console.log(p);
        logMove(p, undefined);
      }
    }
  }

  currentStep++;
}

function mousePressed() {
  for (let i = processes.length - 1; i >= 0; i--) {
    if (processes[i].checkForRollOver(mouseX, mouseY)) {
      m.free(processes[i].addr);
      let p = processes.splice(i, 1)[0];
      // console.log(p);
      logMove(p, undefined);
    }
  }
}

function logMove(p, addr, sizeOfMalloc = -1) {
  let now = new Date();

  let time = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
  if (p) {
    saveCurrentRun.checked() ? currentRun.push(`-${p.num}`) : null;
    virtualConsole.unshift(`${time}: Removed p${p.num} of size ${p.size} from addr ${p.addr}`);
  } else {
    saveCurrentRun.checked() ? currentRun.push(`+${sizeOfMalloc}`) : null;
    if (addr != -1) {
      processes.push(new process(parseInt(sizeOfMalloc), addr, numOfProcesses));
      numOfProcesses += 1;
      virtualConsole.unshift(`${time}: Added p${numOfProcesses} of size ${sizeOfMalloc} to addr ${addr}`);
    } else {
      virtualConsole.unshift(`${time}: Failed to add process of size ${sizeOfMalloc}. Reason: too large`);
    }
  }
  // console.log(currentRun);
  currentRunBox.value(currentRun);
}

function createProcess() {
  if (Number.isInteger(parseInt(size.value()))) {
    let addr = m.malloc(parseInt(size.value()));
    logMove(undefined, addr, size.value()); // we want this to be logged regarless of if its actually added or not
  }
}

function parseCurrentRunBox() {
  let run = currentRunBox.value();
  let splitString = run.split(",");
  for (let i = 0; i < splitString.length; i++) {
    splitString[i] = splitString[i].trim();
  }
  currentRun = splitString;
}
