class Console {
  constructor(x, y, w) {
    this.x = x;
    this.y = y;
    this.height = height - 50 - this.y;
    this.width = w;
  }
  displayConsole(m) {
    colorMode(RGB);

    fill(0);
    text("Console:", this.x, this.y - 20);
    noFill();
    rect(this.x, this.y, this.width, this.height);
    for (let i = 0; i < m.virtualConsole.length; i++) {
      let y = this.y + height - 50 - this.y - i * 20;
      if (y > this.y + 20) {
        colorMode(RGB);
        if (m.virtualConsole[i].includes(".")) {
          fill(255, 0, 0);
        } else {
          fill(0);
        }
        text(m.virtualConsole[i], this.x + 5, y - 10);
      }
    }
  }
  displayMetricConsole() {}
}
