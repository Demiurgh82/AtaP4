// Transaction.js
export default class Transaction {
  constructor({ id, fromAccountId = null, toAccountId = null, amount, type = 'transfer', timestamp = Date.now() }) {
    this.id = id;
    this.fromAccountId = fromAccountId;
    this.toAccountId = toAccountId;
    this.amount = amount;
    this.type = type;
    this.timestamp = timestamp;
  }
}

