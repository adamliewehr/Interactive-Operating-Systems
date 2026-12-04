class FreeList {
  constructor(x, y, height) {
    this.x = x;
    this.y = y;
    this.height = height;
    // width will be calculated based on the width of the canvas
    this.width = width - this.x * 2;
  }
  display(m) {
    colorMode(HSB);
    fill(0);
    text("Free List:", this.x, this.y - 20);
    let count = 0;
    for (const chunk of m.freelist) {
      fill(count, 100, 100);
      count += 20;
      rect(this.x + chunk[0] * (this.width / m.size), this.y, chunk[1] * (this.width / m.size), this.height);
    }
  }
}
