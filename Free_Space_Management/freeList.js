class FreeList {
  constructor(x, y, height) {
    this.x = x;
    this.y = y;
    this.height = height;
    // width will be calculated based on the width of the canvas
    this.width = width - this.x * 2;
  }
  display(m) {
    rectMode(CORNER);
    colorMode(HSB);
    fill(0);
    text("Free List:", this.x, this.y - 20);
    let count = 0;
    for (const chunk of m.freelist) {
      fill(count, 50, 100);
      count += 20;

      let x = this.x + chunk[0] * (this.width / m.size);
      let y = this.y;
      let w = chunk[1] * (this.width / m.size);
      let h = this.height;
      rect(x, y, w, h);
      fill(0);
      textAlign(CENTER, CENTER);
      text(chunk[1], x + w / 2, y + h / 2);
    }
  }
}
