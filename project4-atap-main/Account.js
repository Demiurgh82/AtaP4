// Account.js
export default class Account {
  constructor({ id, customerId, balance = 0, repo, notificationService }) {
    if (new.target === Account) throw new Error("Account is abstract");
    this.id = id;
    this.customerId = customerId;
    this.balance = balance;
    // injected dependencies:
    this.repo = repo; // AccountRepository (Dependency Inversion)
    this.notificationService = notificationService; // NotificationService
  }

  async save() {
    await this.repo.save(this);
  }

  async deposit(amount) {
    if (amount <= 0) throw new Error("Amount must be positive");
    this.balance += amount;
    await this.save();
    if (this.notificationService) this.notificationService.notify(this.customerId, `+${amount} deposited to ${this.id}`);
  }

  async withdraw(amount) {
    throw new Error("withdraw must be implemented by subclasses");
  }
}

