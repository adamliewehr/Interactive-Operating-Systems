let m, memoryStick;
let run = false;

function setup() {
  createCanvas(windowWidth, windowHeight);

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
      //   moveDomElements();
      m = new Malloc(+totalSize.value(), policyDropdown.value(), coalesceCheckbox.checked());
      memoryStick = new MemoryStick(50, 300, 100);
    } else {
      alert("Please enter a size for the memory space");
    }
  });
}

// let stickXStart = 50;
// let stickHeight = 100;
// let stickWidth;

// let memoryStickYStart = 300;
// let freeListYStart = 500;

// let consoleYStart = 700;
// let consoleXEnd;

function draw() {
  background(255);

  if (m) {
    // memory stick
    memoryStick.display(m);
  }

  //   // free list
  //   text("Free List:", stickXStart, freeListYStart - 20);
  //   colorMode(HSB);
  //   let count = 0;
  //   for (const chunk of m.freelist) {
  //     fill(count, 100, 100);
  //     count += 20;
  //     rect(stickXStart + chunk[0] * (stickWidth / m.size), freeListYStart, chunk[1] * (stickWidth / m.size), stickHeight);
  //   }

  //   colorMode(RGB);

  //   // output console
  //   consoleXWidth = stickWidth / 3 - 30;

  //   fill(0);
  //   text("Console:", stickXStart, consoleYStart - 20);
  //   noFill();
  //   rect(stickXStart, consoleYStart, consoleXWidth, height - 50 - consoleYStart);

  //   for (let i = 0; i < m.virtualConsole.length; i++) {
  //     let y = consoleYStart + height - 50 - consoleYStart - i * 20;
  //     if (y > consoleYStart + 20) {
  //       colorMode(RGB);
  //       if (m.virtualConsole[i].includes(".")) {
  //         fill(255, 0, 0);
  //       } else {
  //         fill(0);
  //       }
  //       text(m.virtualConsole[i], stickXStart + 5, y - 10);
  //     }
  //   }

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

  //   // for metrics
  //   if (virtualConsole.length != 0) {
  //     if (virtualConsole[0].includes("end")) {
  //       // display metrics here
  //       fill(0);
  //       stroke(0);
  //       textSize(15);
  //       text(
  //         `Metrics for this run: Number of failed insertions: ${metrics.numberOfBlocks} Segments at end: ${metrics.segmentsAtEnd}`,
  //         200,
  //         100,
  //       );
  //       // console.log(metrics);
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

function saveSettings(size, algo, coalesce, saveListOfOps) {
  m.size = size;
  m.policy = algo;
  m.coalesce = coalesce;
  m.saveListOfOps = saveListOfOps;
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
  bankCurrentRunButton.position(450, y - 30);

  currentRunNameLabel.position(450, y - 80);
  currentRunName.position(600, y - 65);

  currentRunLabel.position(200, y - 15);
  currentRunBox.position(300, y);

  stepThroughWithSavedRun.position(200, y + 30);
  stepForwardButton.position(320, y + 30);
  jumpToEndOfRunButton.position(420, y + 30);

  y += spacing;

  restartEverythingButton.position(20, y);
}
