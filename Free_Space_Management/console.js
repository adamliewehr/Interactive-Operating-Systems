class Console {
  constructor(x, y, w) {
    this.x = x;
    this.y = y;
    this.height = height - 50 - this.y;
    this.width = w;
    this.console = [];
  }
  setConsole(contents) {
    // contents is type array []

    this.console = contents;
  }

  addToConsole(item) {
    this.console.unshift(item);
  }

  displayConsole(m) {
    this.setConsole(m.virtualConsole);
    colorMode(RGB);
    textAlign(LEFT, BOTTOM);

    fill(0);
    text("Console:", this.x, this.y - 20);
    noFill();
    rect(this.x, this.y, this.width, this.height);
    for (let i = 0; i < this.console.length; i++) {
      let y = this.y + height - 50 - this.y - i * 20;
      if (y > this.y + 20) {
        colorMode(RGB);
        if (this.console[i].includes(".")) {
          fill(255, 0, 0);
        } else {
          fill(0);
        }
        text(this.console[i], this.x + 5, y - 10);
      }
    }
  }
  displayMetricsConsole() {
    colorMode(RGB);
    fill(0);
    textAlign(LEFT, BOTTOM);

    text("Metrics Console:", this.x, this.y - 20);
    noFill();
    stroke(0);
    rect(this.x, this.y, this.width, this.height);
    for (let i = 0; i < this.console.length; i++) {
      let y = this.y + height - 50 - this.y - i * 20;
      if (y > this.y + 20) {
        // if (this.console[i].includes(".")) {
        //   fill(255, 0, 0);
        // } else {
        //   fill(0);
        // }
        let o = this.console[i];
        text(o, this.x + 5, y - 10);
      }
    }
  }
}
