// Stock.js
export default class Stock {
  constructor({ symbol, price = 0 }) {
    this.symbol = symbol;
    this.price = price;
  }

  updatePrice(newPrice) {
    this.price = newPrice;
  }
}
