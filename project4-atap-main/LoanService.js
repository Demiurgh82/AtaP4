// LoanService.js
export default class LoanService {
  constructor({ interestCalculator, repo, notificationService, creditScoreService }) {
    this.interestCalculator = interestCalculator;
    this.repo = repo;
    this.notificationService = notificationService;
    this.creditScoreService = creditScoreService;
    this.loans = new Map(); // in-memory loans
  }

  async requestLoan({ customerId, amount, termMonths }) {
    const score = this.creditScoreService ? await this.creditScoreService.getScore(customerId) : 600;
    if (score < 500) throw new Error("Loan denied due to low credit score");
    const loanId = `loan-${Date.now()}-${Math.floor(Math.random()*1000)}`;
    const monthlyRate = this.interestCalculator.rate;
    const loan = { loanId, customerId, amount, termMonths, monthlyRate, outstanding: amount };
    this.loans.set(loanId, loan);
    if (this.notificationService) this.notificationService.notify(customerId, `Loan approved: ${amount}`);
    return loan;
  }

  async makeRepayment(loanId, amount) {
    const loan = this.loans.get(loanId);
    if (!loan) throw new Error("Loan not found");
    loan.outstanding -= amount;
    if (loan.outstanding < 0) loan.outstanding = 0;
    if (this.notificationService) this.notificationService.notify(loan.customerId, `Repayment ${amount} received for ${loanId}`);
    return loan;
  }
}
