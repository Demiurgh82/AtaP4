// PaymentProcessor.js
export default class PaymentProcessor {
  constructor({ repo, notificationService }) {
    this.repo = repo;
    this.notificationService = notificationService;
  }

  async transfer(fromAccount, toAccount, amount) {
    // basic transfer orchestration
    await fromAccount.withdraw(amount);
    await toAccount.deposit(amount);
    if (this.notificationService) {
      this.notificationService.notify(fromAccount.customerId, `Transferred ${amount} to ${toAccount.id}`);
      this.notificationService.notify(toAccount.customerId, `Received ${amount} from ${fromAccount.id}`);
    }
    // persist is handled by accounts themselves via save()
  }
}

