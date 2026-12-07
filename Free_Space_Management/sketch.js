let m, memoryStick, freeList, outputConsole, metricsConsole;
let b;

function setup() {
  createCanvas(windowWidth, windowHeight);
  b = new Bank();
  metricsConsole = new Console(width / 2.4, 700, width - width / 2.4 - 50);

  let x = 20;
  algoLabel = createP("Algorithm ");
  algoLabel.position(x, 10);
  policyDropdown = createSelect();
  policyDropdown.position(x, 50);
  policyDropdown.option("FIRST");
  policyDropdown.option("BEST");
  policyDropdown.option("WORST");
  policyDropdown.changed(saveSettings);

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
  saveCurrentRun.changed(saveSettings);

  createMemorySpaceButton = createButton("Good to go");
  createMemorySpaceButton.position(550, 50);
  createMemorySpaceButton.mousePressed(() => {
    if (totalSize.value()) {
      moveDomElements();
      m = new Malloc(+totalSize.value(), policyDropdown.value(), coalesceCheckbox.checked());
      m.saveListOfOps = saveCurrentRun.checked();
      memoryStick = new MemoryStick(50, 300, 100);
      freeList = new FreeList(50, 500, 100);
      outputConsole = new Console(50, 700, width / 2.8);
    } else {
      alert("Please enter a size for the memory space");
    }
  });

  // -----------
  // -----------
  // -----------

  size = createInput();
  size.position(-999, -999);

  // labels
  sizeLabel = createP("Size");
  sizeLabel.position(-999, -999);

  submitProcess = createButton("Add Process");
  submitProcess.position(-999, -999);
  // Call createProcess() when the button is pressed
  submitProcess.mousePressed(() => {
    // todo: add error checking here. user could input a letter
    m.malloc(+size.value());
  });

  currentRunLabel = createP("Current Run: ");
  currentRunLabel.position(-999, -999);
  currentRunBox = createInput();
  currentRunBox.position(-999, -999);
  currentRunBox.size(500);

  clearProcesses = createButton("Clear Processes");
  clearProcesses.position(-999, -999);
  clearProcesses.mousePressed(() => {
    m = new Malloc(+totalSize.value(), policyDropdown.value(), coalesceCheckbox.checked());
    m.updateCurrentRunBox([]);

    // m.clearMemorySpace();
    reRenderSaveCurrentRunButton(false);
  });

  stepThroughWithSavedRun = createButton("Use Current Run");
  stepThroughWithSavedRun.position(-999, -999);
  stepThroughWithSavedRun.mousePressed(() => {
    m.listOfOps = parseCurrentRunBox(); // this will save what the user typed into the current run variable, assuming no errors
    m.useCurrentRun();
    reRenderSaveCurrentRunButton(false);
  });

  stepForwardButton = createButton("Step Forward");
  stepForwardButton.position(-999, -999);
  stepForwardButton.mousePressed(() => {
    m.stepForward();
  });

  jumpToEndOfRunButton = createButton("Jump to end of run");
  jumpToEndOfRunButton.position(-999, -999);
  jumpToEndOfRunButton.mousePressed(() => {
    m.jumpToEndOfRun();
  });

  // -----------
  // -----------
  // -----------

  bankLabel = createP("Saved Runs:");
  bankLabel.position(-999, -999);
  bankDropdown = createSelect();
  bankDropdown.position(-999, -999);
  bankDropdown.option("-- choose a run --");
  bankDropdown.disable("-- choose an run --");
  bankDropdown.selected("-- choose an run --");

  // call this function when the item in the bankDropdown changes
  bankDropdown.changed(() => {
    let ret = b.loadRun(bankDropdown.value());
    if (ret) {
      m = ret;
      m.useCurrentRun();
      reRenderPolicyDropDown(m.policy);
      reRenderCoalesceCheckbox(m.coalesce);
    }
  });

  bankCurrentRunButton = createButton("Bank Current Run");
  bankCurrentRunButton.position(-999, -999);
  bankCurrentRunButton.mousePressed(() => {
    if (currentRunName.value()) {
      m.name = currentRunName.value();
      b.deposit(m);
    } else {
      alert("please enter a name for your run");
    }
  });

  currentRunNameLabel = createP("Current Run Name: ");
  currentRunNameLabel.position(-999, -999);
  currentRunName = createInput();
  currentRunName.position(-999, -999);

  examples();
}

function draw() {
  background(255);

  if (m) {
    memoryStick.display(m);
    freeList.display(m);
    outputConsole.displayConsole(m);
    metricsConsole.displayMetricsConsole();

    // for displaying end metrics
    if (m.virtualConsole.length != 0) {
      if (m.virtualConsole[0].includes("end")) {
        // display metrics here
        fill(0);
        stroke(0);
        textSize(15);
        text(
          `Metrics for this run: Number of failed insertions: ${m.numOfBlocks} Segments at end: ${m.freelist.length}`,
          200,
          100,
        );
      }
    }
  }

  //   // metrics console
  //   let metricsConsoleXStart = stickXStart + consoleXWidth + 50;

  //   fill(0);
  //   text("Metrics Console:", metricsConsoleXStart, consoleYStart - 20);
  //   noFill();
  //   rect(metricsConsoleXStart, consoleYStart, width - metricsConsoleXStart - 50, height - 50 - consoleYStart);

  //   for (let i = 0; i < metricsHistory.length; i++) {
  //     let y = consoleYStart + height - 50 - consoleYStart - i * 20;
  //     if (y > consoleYStart + 20) {
  //       colorMode(RGB);
  //       fill(0);
  //       let c = metricsHistory[i];

  //       text(
  //         `Name: ${c.sequenceName}, Algo: ${c.algo}, Coalesce: ${c.coalesce}, Memory Size: ${c.memorySize}, Number of blocks: ${c.numberOfBlocks}, Segments at end: ${c.segmentsAtEnd}`,
  //         metricsConsoleXStart + 5,
  //         y - 10,
  //       );
  //     }
  //   }
}

function mousePressed() {
  if (m) {
    for (let i = m.processes.length - 1; i >= 0; i--) {
      if (m.processes[i].checkForRollOver(mouseX, mouseY)) {
        let p = m.processes.splice(i, 1)[0];
        m.freeProcess(p);
      }
    }
  }
}

function saveSettings() {
  if (m) {
    // m.size = totalSize.value();
    m.policy = policyDropdown.value();
    m.coalesce = coalesceCheckbox.checked();
    m.saveListOfOps = saveCurrentRun.checked();
  }
}

function moveDomElements() {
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
  bankCurrentRunButton.position(450, y - 30);

  currentRunNameLabel.position(450, y - 80);
  currentRunName.position(600, y - 65);

  currentRunLabel.position(200, y - 15);
  currentRunBox.position(300, y);

  stepThroughWithSavedRun.position(200, y + 30);
  stepForwardButton.position(320, y + 30);
  jumpToEndOfRunButton.position(420, y + 30);

  y += spacing;
}

function parseCurrentRunBox() {
  // todo: add error handeling
  let run = currentRunBox.value();
  let splitString = run.split(",");
  for (let i = 0; i < splitString.length; i++) {
    splitString[i] = splitString[i].trim();
  }
  return splitString;
}

function examples() {
  b.deposit(
    new Malloc(
      100,
      "BEST",
      true,
      [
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
      "example1",
    ),
  );
  b.deposit(
    new Malloc(
      100,
      "BEST",
      false,

      [
        "+40",
        "+30",
        "+20",
        "+10",
        "-0",
        "-1",
        "-2",
        "-3",
        "+15",
        "+15",
        "+10",
        "+10",
        "+10",
        "+10",
        "+10",
        "+10",
        "-6",
        "-4",
        "-7",
        "-5",
        "-11",
        "-10",
        "-9",
        "-8",
        "+7",
        "+7",
        "+7",
        "+7",
        "+7",
        "+7",
        "+7",
        "+7",
        "+7",
        "+7",
        "+7",
        "-12",
        "-13",
        "-14",
        "-15",
        "-18",
        "-19",
        "-16",
        "-20",
        "-21",
        "-17",
        "+5",
        "+5",
        "+5",
        "+5",
        "+5",
        "+5",
        "+5",
        "+5",
        "+5",
        "+5",
        "+5",
        "+5",
        "+5",
      ],
      "example2",
    ),
  );
  b.deposit(
    new Malloc(
      100,
      "FIRST",
      false,
      [
        "+10",
        "+10",
        "+10",
        "+10",
        "+10",
        "-0",
        "-1",
        "-2",
        "+5",
        "+5",
        "+5",
        "+5",
        "+5",
        "+5",
        "-6",
        "-7",
        "-8",
        "-3",
        "-4",
        "+20",
        "+20",
        "+3",
        "+3",
        "+3",
        "-5",
        "-14",
        "-15",
        "-13",
        "-9",
        "-10",
        "-11",
        "-12",
        "+2",
        "+2",
        "+2",
        "+2",
        "+2",
        "+2",
        "+2",
        "+10",
        "+10",
        "+10",
        "+10",
        "-16",
        "-17",
        "-18",
        "-19",
        "-20",
        "-21",
        "-22",
        "-23",
        "-24",
        "-25",
        "-26",
      ],
      "example3",
    ),
  );
}

function reRenderSaveCurrentRunButton(checked) {
  // setting the save current run to be false since we don't want to track
  // the current run if we just want to use it
  saveCurrentRun.remove();
  saveCurrentRun = createCheckbox("Save Current Run?", checked);
  saveCurrentRun.position(400, 50);
  saveCurrentRun.changed(saveSettings);
}

function reRenderPolicyDropDown(policy) {
  policyDropdown = createSelect();
  policyDropdown.position(20, 50);
  policyDropdown.option("FIRST");
  policyDropdown.option("BEST");
  policyDropdown.option("WORST");
  policyDropdown.selected(policy);
  policyDropdown.changed(saveSettings);
}

function reRenderCoalesceCheckbox(checked) {
  coalesceCheckbox = createCheckbox("Coalesce?", checked);
  coalesceCheckbox.position(300, 50);
  coalesceCheckbox.changed(saveSettings);
}
