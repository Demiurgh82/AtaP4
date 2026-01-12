// Portfolio.js
export default class Portfolio {
  constructor({ ownerId, cash = 0, notificationService = null }) {
    this.ownerId = ownerId;
    this.cash = cash;
    this.holdings = {}; // symbol -> qty
    this.notificationService = notificationService;
  }

  buy(symbol, qty, cost) {
    if (cost > this.cash) throw new Error("Not enough cash");
    this.cash -= cost;
    this.holdings[symbol] = (this.holdings[symbol] || 0) + qty;
    if (this.notificationService) this.notificationService.notify(this.ownerId, `Portfolio: bought ${qty} ${symbol}`);
  }

  sell(symbol, qty, price) {
    const have = this.holdings[symbol] || 0;
    if (qty > have) throw new Error("Not enough holdings");
    this.holdings[symbol] -= qty;
    const proceeds = qty * price;
    this.cash += proceeds;
    if (this.notificationService) this.notificationService.notify(this.ownerId, `Portfolio: sold ${qty} ${symbol} for ${proceeds}`);
    return proceeds;
  }

  value(market) {
    // compute total with market prices
    let total = this.cash;
    for (const [sym, qty] of Object.entries(this.holdings)) {
      const stock = market.getStock(sym);
      total += (stock ? stock.price : 0) * qty;
    }
    return total;
  }
}
