// NotificationService.js
export default class NotificationService {
  constructor({ messenger } = {}) {
    this.messenger = messenger; // messenger is an abstraction for sending (console, email, sms) - injected
  }

  notify(customerId, message) {
    if (this.messenger && typeof this.messenger.send === 'function') {
      this.messenger.send(customerId, message);
    } else {
      // default fallback
      console.log(`[Notify] To ${customerId}: ${message}`);
    }
  }
}
