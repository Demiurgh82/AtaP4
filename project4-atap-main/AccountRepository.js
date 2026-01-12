// AccountRepository.js
export default class AccountRepository {
  constructor() {
    this.accounts = new Map(); // in-memory store
  }

  async save(account) {
    this.accounts.set(account.id, JSON.parse(JSON.stringify({
      id: account.id,
      customerId: account.customerId,
      balance: account.balance,
      type: account.constructor.name,
      creditLimit: account.creditLimit ?? null
    })));
  }

  async getById(id) {
    const raw = this.accounts.get(id);
    if (!raw) return null;
    return { ...raw }; // shallow copy
  }

  async listByCustomer(customerId) {
    return Array.from(this.accounts.values()).filter(a => a.customerId === customerId);
  }
}
