// InterestCalculator.js
export default class InterestCalculator {
  constructor({ rate = 0.01 } = {}) {
    this.rate = rate; // monthly rate, for example
  }

  calculate(amount) {
    if (amount <= 0) return 0;
    return +(amount * this.rate); // naive
  }
}
