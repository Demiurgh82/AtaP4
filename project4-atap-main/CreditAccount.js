// CreditAccount.js
import Account from './Account.js';

export default class CreditAccount extends Account {
  constructor({ creditLimit = 0, interestCalculator, ...opts }) {
    super(opts);
    this.creditLimit = creditLimit;
    this.interestCalculator = interestCalculator;
  }

  async withdraw(amount) {
    if (amount <= 0) throw new Error("Amount must be positive");
    if (this.balance - amount < -this.creditLimit) throw new Error("Credit limit exceeded");
    this.balance -= amount;
    await this.save();
    if (this.notificationService) this.notificationService.notify(this.customerId, `-${amount} withdrawn (credit) from ${this.id}`);
  }

  async applyInterest() {
    // interest only on negative balance
    if (this.balance < 0) {
      const interest = this.interestCalculator.calculate(Math.abs(this.balance));
      this.balance -= interest; // increases debt
      await this.save();
      if (this.notificationService) this.notificationService.notify(this.customerId, `Credit interest ${interest} applied to ${this.id}`);
      return interest;
    }
    return 0;
  }
}
