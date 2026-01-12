import Account from "./Account.js";

export default class DepositAccount extends Account {
    constructor({ interestCalculator, ...opts }) {
        super(opts);
        this.interestCalculator = interestCalculator;
    }

    withdraw(amount) {
        if (amount <= 0) {
            throw new Error("Amount must be positive");
        }
        if (this.balance < amount) {
            throw new Error("Insufficient funds");
        }
        this.balance -= amount;
        return amount;
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Amount must be positive");
        }
        this.balance += amount;
    }

    applyInterest() {
        const interest = this.interestCalculator.calculate(this.balance);
        this.balance += interest;
        return interest;
    }
}
