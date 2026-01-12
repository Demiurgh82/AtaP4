export const ACCOUNT_EVENTS = {
    CREATED: 'account.created',
    DEPOSIT: 'account.deposit',
    WITHDRAW: 'account.withdraw',
    BALANCE_CHANGED: 'account.balance.changed',
    INTEREST_APPLIED: 'account.interest.applied',
    OVERDRAFT: 'account.overdraft',
    CLOSED: 'account.closed'
};

export const LOAN_EVENTS = {
    REQUESTED: 'loan.requested',
    APPROVED: 'loan.approved',
    REJECTED: 'loan.rejected',
    REPAYMENT: 'loan.repayment',
    OVERDUE: 'loan.overdue',
    PAID_OFF: 'loan.paid_off'
};

export const MARKET_EVENTS = {
    STOCK_PRICE_CHANGED: 'stock.price.changed',
    STOCK_BOUGHT: 'stock.bought',
    STOCK_SOLD: 'stock.sold',
    MARKET_OPEN: 'market.open',
    MARKET_CLOSE: 'market.close'
};

export const PORTFOLIO_EVENTS = {
    CREATED: 'portfolio.created',
    BUY: 'portfolio.buy',
    SELL: 'portfolio.sell',
    VALUE_UPDATED: 'portfolio.value.updated'
};

export const CUSTOMER_EVENTS = {
    REGISTERED: 'customer.registered',
    UPDATED: 'customer.updated',
    DELETED: 'customer.deleted'
};

export const SYSTEM_EVENTS = {
    ERROR: 'system.error',
    WARNING: 'system.warning',
    INFO: 'system.info',
    NOTIFICATION_SENT: 'notification.sent',
    AUDIT_LOG: 'audit.log',
    TRANSACTION_START: 'transaction.start',
    TRANSACTION_END: 'transaction.end'
};

export const BankingEvents = {
    ...ACCOUNT_EVENTS,
    ...LOAN_EVENTS,
    ...MARKET_EVENTS,
    ...PORTFOLIO_EVENTS,
    ...CUSTOMER_EVENTS,
    ...SYSTEM_EVENTS
};

export function createEvent(type, data, metadata = {}) {
    const eventId = `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    return {
        id: eventId,
        type,
        timestamp: new Date().toISOString(),
        source: metadata.source || 'banking-system',
        version: '1.0',
        data: {
            ...data,
            _eventId: eventId
        },
        metadata: {
            ...metadata,
            processedAt: new Date().toISOString()
        }
    };
}

export function validateEvent(event) {
    if (!event) return false;
    if (!event.type || typeof event.type !== 'string') return false;
    if (!event.timestamp) return false;
    if (!event.data || typeof event.data !== 'object') return false;
    
    const allEvents = Object.values(BankingEvents);
    if (!allEvents.includes(event.type)) {
        console.warn(`[BankingEvents] Невідомий тип події: ${event.type}`);
    }
    
    return true;
}

export class EventGenerator {
    static generateAccountEvent(type, accountId, customerId, amount = 0) {
        return createEvent(type, {
            accountId,
            customerId,
            amount,
            timestamp: new Date()
        }, {
            source: 'AccountService',
            severity: 'info'
        });
    }
    
    static generateLoanEvent(type, loanId, customerId, amount = 0) {
        return createEvent(type, {
            loanId,
            customerId,
            amount,
            timestamp: new Date()
        }, {
            source: 'LoanService',
            severity: 'info'
        });
    }
    
    static generateErrorEvent(message, error, context = {}) {
        return createEvent(SYSTEM_EVENTS.ERROR, {
            message,
            error: error.toString(),
            stack: error.stack,
            context
        }, {
            source: 'System',
            severity: 'error'
        });
    }
}

export const BankingEventsInfo = {
    name: 'BankingEvents',
    pattern: 'Observer (частина)',
    description: 'Константи та утиліти для системи подій банку',
    totalEventTypes: Object.keys(BankingEvents).length,
    categories: {
        account: Object.keys(ACCOUNT_EVENTS).length,
        loan: Object.keys(LOAN_EVENTS).length,
        market: Object.keys(MARKET_EVENTS).length,
        portfolio: Object.keys(PORTFOLIO_EVENTS).length,
        customer: Object.keys(CUSTOMER_EVENTS).length,
        system: Object.keys(SYSTEM_EVENTS).length
    }
};