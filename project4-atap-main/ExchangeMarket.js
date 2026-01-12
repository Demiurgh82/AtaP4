// ExchangeMarket.js
export default class ExchangeMarket {
  constructor({ stocks = [], notificationService = null }) {
    this.stocks = new Map(stocks.map(s => [s.symbol, s]));
    this.notificationService = notificationService;
  }

  listStocks() {
    return Array.from(this.stocks.values());
  }

  getStock(symbol) {
    return this.stocks.get(symbol);
  }

  updateStockPrice(symbol, newPrice) {
    const stock = this.stocks.get(symbol);
    if (!stock) throw new Error("Stock not found");
    stock.updatePrice(newPrice);
    if (this.notificationService) this.notificationService.notify('market', `Stock ${symbol} price updated to ${newPrice}`);
  }

  buyStock(portfolio, symbol, quantity) {
    const stock = this.getStock(symbol);
    if (!stock) throw new Error("No such stock");
    const cost = stock.price * quantity;
    portfolio.buy(symbol, quantity, cost);
    if (this.notificationService) this.notificationService.notify(portfolio.ownerId, `Bought ${quantity} ${symbol} for ${cost}`);
  }
}
