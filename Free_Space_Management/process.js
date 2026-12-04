class process {
  constructor(size, addr, num) {
    this.size = size;
    this.addr = addr;

    // color
    this.red = random(100, 255);
    this.green = random(100, 255);
    this.blue = random(100, 255);

    this.num = num;

    // this.x = stickXStart + addr * (stickWidth / m.size);
    this.x;
    this.y;
    // this.y = memoryStickYStart;

    // this.width = this.size * (stickWidth / m.size);
    this.width;
    this.height;
    // this.height = stickHeight;
  }
  display(memoryStick, m) {
    this.x = memoryStick.x + this.addr * (memoryStick.width / m.size);
    this.y = memoryStick.y;
    this.width = this.size * (memoryStick.width / m.size);
    this.height = memoryStick.height;
    fill(this.red, this.green, this.blue);
    stroke(0);
    strokeWeight(1);
    // console.log(this.x, this.y, this.width, this.height);
    rect(this.x, this.y, this.width, this.height);
  }

  checkForRollOver(xPos, yPos) {
    if (xPos > this.x && xPos < this.x + this.width && yPos > this.y && yPos < this.y + this.height) {
      return true;
    }
    return false;
  }
}
