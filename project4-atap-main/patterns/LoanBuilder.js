export default class LoanBuilder {
    constructor() {
        this.reset();
    }
    
    reset() {
        this.loanData = {
            customerId: null,
            amount: 0,
            termMonths: 12,
            interestRate: 0.01,
            purpose: 'personal',
            collateral: null,
            gracePeriodMonths: 0,
            currency: 'UAH',
            status: 'pending'
        };
        return this;
    }
    
    forCustomer(customer) {
        this.loanData.customerId = typeof customer === 'string' ? customer : customer.id;
        return this;
    }
    
    amount(amount) {
        if (amount <= 0) {
            throw new Error('[LoanBuilder] Сума кредиту повинна бути додатною');
        }
        this.loanData.amount = amount;
        return this;
    }
    
    term(months) {
        if (months < 1) {
            throw new Error('[LoanBuilder] Термін кредиту повинен бути не менше 1 місяця');
        }
        this.loanData.termMonths = months;
        return this;
    }
    
    withInterest(rate) {
        if (rate < 0) {
            throw new Error('[LoanBuilder] Процентна ставка не може бути від\'ємною');
        }
        this.loanData.interestRate = rate;
        return this;
    }
    
    forPurpose(purpose) {
        this.loanData.purpose = purpose;
        return this;
    }
    
    withCollateral(collateral) {
        this.loanData.collateral = collateral;
        return this;
    }
    
    withGracePeriod(months) {
        this.loanData.gracePeriodMonths = months;
        return this;
    }
    
    inCurrency(currency) {
        this.loanData.currency = currency;
        return this;
    }
    
    asConsumerLoan() {
        return this.forPurpose('consumer')
                   .withGracePeriod(1)
                   .term(24)
                   .withInterest(0.12);
    }
    
    asMortgage() {
        return this.forPurpose('mortgage')
                   .term(240)
                   .withInterest(0.09)
                   .withGracePeriod(6);
    }
    
    asCarLoan() {
        return this.forPurpose('car')
                   .term(60)
                   .withInterest(0.08)
                   .withGracePeriod(3);
    }
    
    build() {
        console.log('[LoanBuilder] Створюю об\'єкт кредиту...');
        
        const errors = [];
        
        if (!this.loanData.customerId) {
            errors.push('Не вказано клієнта');
        }
        if (this.loanData.amount <= 0) {
            errors.push('Сума повинна бути додатною');
        }
        if (this.loanData.termMonths < 1) {
            errors.push('Термін повинен бути не менше 1 місяця');
        }
        
        if (errors.length > 0) {
            throw new Error(`[LoanBuilder] Помилка валідації: ${errors.join(', ')}`);
        }
        
        const loanId = `loan-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
        
        const monthlyRate = this.loanData.interestRate / 12;
        const monthlyPayment = this.loanData.amount * monthlyRate * 
            Math.pow(1 + monthlyRate, this.loanData.termMonths) / 
            (Math.pow(1 + monthlyRate, this.loanData.termMonths) - 1);
        
        const result = {
            ...this.loanData,
            loanId,
            monthlyPayment: Math.round(monthlyPayment * 100) / 100,
            totalPayment: Math.round(monthlyPayment * this.loanData.termMonths * 100) / 100,
            totalInterest: Math.round((monthlyPayment * this.loanData.termMonths - this.loanData.amount) * 100) / 100,
            createdAt: new Date(),
            isBuilt: true
        };
        
        console.log(`[LoanBuilder] Кредит створено: ${result.loanId}, сума: ${result.amount}, платіж: ${result.monthlyPayment}/міс`);
        
        return result;
    }
    
    static quickLoan(customerId, amount, termMonths = 12) {
        return new LoanBuilder()
            .forCustomer(customerId)
            .amount(amount)
            .term(termMonths)
            .build();
    }
    
    static getInfo() {
        return {
            name: 'LoanBuilder',
            pattern: 'Builder',
            description: 'Покрокове створення об\'єктів кредиту',
            methods: ['forCustomer', 'amount', 'term', 'withInterest', 'build']
        };
    }
}