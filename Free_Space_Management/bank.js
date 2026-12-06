class Bank {
  constructor() {
    this.bank = [];
  }
  deposit(m) {
    this.bank.push(m);
    bankDropdown.option(m.name);
  }
  loadRun(name) {
    let m = this.bank.filter((el) => {
      return el.name == name;
    })[0];
    if (m) {
      m.updateCurrentRunBox(m.listOfOps);
      return m;
    }
  }
}
