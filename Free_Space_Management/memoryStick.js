class MemoryStick {
  constructor(x, y, height) {
    // width will be calculated based on the width of the canvas
    this.x = x;
    this.y = y;
    this.height = height;
    this.width = width - this.x * 2;
  }
  display(m) {
    rectMode(CORNER);
    colorMode(RGB);
    fill(0);
    textSize(12);
    text("Memory: ", this.x, this.y - 20);
    rect(this.x, this.y, this.width, this.height);
    text(0, this.x, this.y + this.height + 20);
    text(m.size, this.x + this.width, this.y + this.height + 20);
    for (const p of m.processes) {
      p.display(this, m);
    }
  }
}
