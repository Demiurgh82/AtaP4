// CreditScoreService.js
export default class CreditScoreService {
  constructor({ externalApi = null } = {}) {
    this.externalApi = externalApi; // could be a real provider; here optional
  }

  async getScore(customerId) {
    // naive implementation; could call externalApi if provided
    if (this.externalApi) {
      return await this.externalApi.fetchScore(customerId);
    }
    // random but deterministic pseudo-score for demo:
    const hash = customerId.split('').reduce((s,c)=>s+c.charCodeAt(0),0);
    return 550 + (hash % 200); // 550..749
  }
}
