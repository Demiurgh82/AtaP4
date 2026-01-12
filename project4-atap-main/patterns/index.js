export { default as AccountFactory } from './AccountFactory.js';
export { default as LoanBuilder } from './LoanBuilder.js';
export { default as EventBus } from './EventBus.js';
export { 
    BankingEvents, 
    createEvent, 
    validateEvent,
    EventGenerator,
    BankingEventsInfo 
} from './BankingEvents.js';

export function getPatternsInfo() {
    return {
        factory: AccountFactory.getInfo(),
        builder: LoanBuilder.getInfo(),
        observer: EventBus.getInfo(),
        events: BankingEventsInfo
    };
}

export function createDefaultEventBus(services = {}) {
    const eventBus = new EventBus('DefaultBankingBus');
    
    if (services.notificationService) {
        eventBus.on(BankingEvents.ACCOUNT_DEPOSIT, (event) => {
            services.notificationService.notify(
                event.data.customerId,
                `Зараховано ${event.data.amount} грн на рахунок ${event.data.accountId}`
            );
        });
        
        eventBus.on(BankingEvents.LOAN_APPROVED, (event) => {
            services.notificationService.notify(
                event.data.customerId,
                `✅ Кредит схвалено! Сума: ${event.data.amount} грн`
            );
        });
    }
    
    eventBus.onAll((eventName, event) => {
        console.log(`[EventBus.Log] ${eventName}:`, event);
    });
    
    console.log('[Patterns] Створено EventBus з базовими підписками');
    
    return eventBus;
}