// SimpleMessenger.js
export default class SimpleMessenger {
  send(customerId, message) {
    // simple console messenger — could be swapped for email/SMS
    console.log(`[SimpleMessenger] ${customerId} <- ${message}`);
  }
}
