// main.js
import Customer from './Customer.js';
import Account from './Account.js';
import DepositAccount from './DepositAccount.js';
import CreditAccount from './CreditAccount.js';
import Transaction from './Transaction.js';
import AccountRepository from './AccountRepository.js';
import NotificationService from './NotificationService.js';
import SimpleMessenger from './SimpleMessenger.js';
import InterestCalculator from './InterestCalculator.js';
import PaymentProcessor from './PaymentProcessor.js';
import LoanService from './LoanService.js';
import CreditScoreService from './CreditScoreService.js';
import Stock from './Stock.js';
import ExchangeMarket from './ExchangeMarket.js';
import Portfolio from './Portfolio.js';

(async function main() {
  // --- Налаштування та впровадження залежностей ---
  const repo = new AccountRepository();
  const messenger = new SimpleMessenger();
  const notificationService = new NotificationService({ messenger });
  const interestCalculator = new InterestCalculator({ rate: 0.01 }); // 1% місячних
  const creditScoreService = new CreditScoreService();

  // --- Створення клієнтів українською ---
  const olena = new Customer({ id: 'c1', name: 'Олена', email: 'olena@example.com' });
  const ivan = new Customer({ id: 'c2', name: 'Іван', email: 'ivan@example.com' });

  // --- Створення рахунків ---
  const olenaDeposit = new DepositAccount({
    id: 'a1',
    customerId: olena.id,
    balance: 1000,
    repo,
    notificationService,
    interestCalculator
  });

  const ivanCredit = new CreditAccount({
    id: 'a2',
    customerId: ivan.id,
    balance: 0,
    creditLimit: 500,
    repo,
    notificationService,
    interestCalculator
  });

  // Зберігаємо початкові дані
  await olenaDeposit.save();
  await ivanCredit.save();

  // --- Платіжний процесор ---
  const paymentProcessor = new PaymentProcessor({ repo, notificationService });

  console.log('--- Переказ 200 грн від Олени до Івана ---');
  await paymentProcessor.transfer(olenaDeposit, ivanCredit, 200);

  console.log('Баланс Олени після переказу:', olenaDeposit.balance);
  console.log('Баланс Івана після переказу:', ivanCredit.balance);

  // --- Нарахування відсотків ---
  console.log('--- Нарахування відсотків ---');
  await olenaDeposit.applyInterest();
  await ivanCredit.applyInterest();

  console.log('Баланс Олени після відсотків:', olenaDeposit.balance);
  console.log('Баланс Івана після відсотків:', ivanCredit.balance);

  // --- Оформлення кредиту ---
  const loanService = new LoanService({
    interestCalculator,
    repo,
    notificationService,
    creditScoreService
  });

  console.log('--- Запит кредиту для Олени (5000 грн) ---');
  const olenaLoan = await loanService.requestLoan({
    customerId: olena.id,
    amount: 5000,
    termMonths: 24
  });

  console.log('Кредит створено:', olenaLoan);

  // --- Біржа акцій ---
  const stocks = [
    new Stock({ symbol: 'ACME', price: 100 }),
    new Stock({ symbol: 'FOO', price: 10 })
  ];
  const market = new ExchangeMarket({ stocks, notificationService });

  // --- Портфель Олени ---
  const olenaPortfolio = new Portfolio({
    ownerId: olena.id,
    cash: 2000,
    notificationService
  });

  console.log('--- Олена купує 5 акцій ACME ---');
  market.buyStock(olenaPortfolio, 'ACME', 5);

  console.log('Вартість портфеля Олени:', olenaPortfolio.value(market));

  // Зміна ціни
  market.updateStockPrice('ACME', 120);
  console.log('Вартість портфеля після зміни ціни:', olenaPortfolio.value(market));

  // --- Перегляд стану репозиторію ---
  console.log('--- Знімок репозиторію ---');
  console.log(await repo.getById('a1'));
  console.log(await repo.getById('a2'));

  console.log('Симуляцію завершено.');
})();
