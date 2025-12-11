/*
===========================================
PROJE 9: BANKA SİSTEMİ SİMÜLASYONU
===========================================

KAPSANAN KONULAR:
- Kompleks Objects (İç içe nesneler)
- Arrays (Diziler)
- Functions (Fonksiyonlar)
- Loops (İç içe döngüler)
- Date işlemleri
- Matematiksel hesaplamalar
- Veri güvenliği kavramları
- Transaction yönetimi

AÇIKLAMA:
Gerçekçi banka sistemi simülasyonu. Hesap yönetimi, para transferi,
kredi işlemleri, faiz hesaplama, işlem geçmişi ve güvenlik önlemleri.
*/

// Global veri yapıları
const bank = {
  name: "TechBank",
  customers: [],
  accounts: [],
  transactions: [],
  loans: [],
  cards: [],
  customerIdCounter: 1001,
  accountIdCounter: 10001,
  transactionIdCounter: 1,
  loanIdCounter: 1,
  cardIdCounter: 10000001,
  settings: {
    minBalance: 10,
    dailyTransferLimit: 50000,
    atmWithdrawLimit: 2000,
    interestRate: 0.05, // %5 yıllık
    loanInterestRate: 0.15 // %15 yıllık
  }
};

// 1. Müşteri oluşturma
function createCustomer(data) {
  // TC Kimlik No kontrolü (basit)
  if (!data.nationalId || data.nationalId.length !== 11) {
    console.log(`❌ Geçersiz TC Kimlik No!`);
    return null;
  }
  
  // Yaş kontrolü (18+)
  const birthYear = parseInt(data.birthDate.split('.')[2]);
  const age = new Date().getFullYear() - birthYear;
  if (age < 18) {
    console.log(`❌ 18 yaşından küçükler hesap açamaz!`);
    return null;
  }
  
  const customer = {
    id: bank.customerIdCounter++,
    firstName: data.firstName,
    lastName: data.lastName,
    fullName: `${data.firstName} ${data.lastName}`,
    nationalId: data.nationalId,
    birthDate: data.birthDate,
    email: data.email,
    phone: data.phone,
    address: data.address,
    registrationDate: new Date().toLocaleDateString('tr-TR'),
    accounts: [], // Account ID'leri
    totalBalance: 0,
    creditScore: 1000, // 300-1800 arası
    isActive: true
  };
  
  bank.customers.push(customer);
  console.log(`✅ Müşteri kaydı oluşturuldu: ${customer.fullName} (ID: ${customer.id})`);
  return customer;
}

// 2. Hesap açma
function openAccount(customerId, accountType, initialDeposit = 0) {
  // Müşteriyi bul
  let customer = null;
  for (let i = 0; i < bank.customers.length; i++) {
    if (bank.customers[i].id === customerId) {
      customer = bank.customers[i];
      break;
    }
  }
  
  if (!customer) {
    console.log(`❌ Müşteri bulunamadı (ID: ${customerId})`);
    return null;
  }
  
  if (!customer.isActive) {
    console.log(`❌ Müşteri hesabı aktif değil!`);
    return null;
  }
  
  // Minimum bakiye kontrolü
  if (initialDeposit < bank.settings.minBalance) {
    console.log(`❌ Minimum bakiye: ${bank.settings.minBalance}₺`);
    return null;
  }
  
  const account = {
    id: bank.accountIdCounter++,
    customerId: customerId,
    accountNumber: generateAccountNumber(),
    accountType: accountType, // "vadeli", "vadesiz", "tasarruf"
    currency: "TRY",
    balance: initialDeposit,
    availableBalance: initialDeposit,
    blockedBalance: 0,
    interestRate: accountType === "vadeli" ? bank.settings.interestRate * 1.5 : 
                  accountType === "tasarruf" ? bank.settings.interestRate * 1.2 : 
                  bank.settings.interestRate,
    openDate: new Date().toLocaleDateString('tr-TR'),
    lastActivityDate: new Date().toLocaleDateString('tr-TR'),
    maturityDate: accountType === "vadeli" ? calculateMaturityDate(12) : null,
    isActive: true,
    dailyTransferAmount: 0,
    dailyTransferDate: new Date().toLocaleDateString('tr-TR')
  };
  
  bank.accounts.push(account);
  customer.accounts.push(account.id);
  customer.totalBalance += initialDeposit;
  
  // İlk yatırım işlemi
  if (initialDeposit > 0) {
    createTransaction(account.id, null, initialDeposit, "deposit", "Hesap açılışı");
  }
  
  console.log(`✅ Hesap açıldı: ${accountType} - ${account.accountNumber}`);
  console.log(`   İlk bakiye: ${initialDeposit}₺`);
  return account;
}

// 3. Para yatırma
function deposit(accountId, amount, description = "Para yatırma") {
  if (amount <= 0) {
    console.log(`❌ Geçersiz miktar: ${amount}₺`);
    return false;
  }
  
  let account = null;
  for (let i = 0; i < bank.accounts.length; i++) {
    if (bank.accounts[i].id === accountId) {
      account = bank.accounts[i];
      break;
    }
  }
  
  if (!account || !account.isActive) {
    console.log(`❌ Hesap bulunamadı veya aktif değil (ID: ${accountId})`);
    return false;
  }
  
  account.balance += amount;
  account.availableBalance += amount;
  account.lastActivityDate = new Date().toLocaleDateString('tr-TR');
  
  // Müşteri toplam bakiyesini güncelle
  updateCustomerTotalBalance(account.customerId);
  
  createTransaction(accountId, null, amount, "deposit", description);
  
  console.log(`✅ Para yatırıldı: ${amount}₺`);
  console.log(`   Yeni bakiye: ${account.balance.toFixed(2)}₺`);
  return true;
}

// 4. Para çekme
function withdraw(accountId, amount, description = "Para çekme") {
  if (amount <= 0) {
    console.log(`❌ Geçersiz miktar: ${amount}₺`);
    return false;
  }
  
  let account = null;
  for (let i = 0; i < bank.accounts.length; i++) {
    if (bank.accounts[i].id === accountId) {
      account = bank.accounts[i];
      break;
    }
  }
  
  if (!account || !account.isActive) {
    console.log(`❌ Hesap bulunamadı veya aktif değil (ID: ${accountId})`);
    return false;
  }
  
  // Vadeli hesap kontrolü
  if (account.accountType === "vadeli") {
    const today = new Date();
    const maturityParts = account.maturityDate.split('.');
    const maturityDate = new Date(maturityParts[2], maturityParts[1] - 1, maturityParts[0]);
    
    if (today < maturityDate) {
      console.log(`❌ Vadeli hesaptan vade dolmadan para çekilemez!`);
      console.log(`   Vade tarihi: ${account.maturityDate}`);
      return false;
    }
  }
  
  // Bakiye kontrolü
  if (account.availableBalance < amount) {
    console.log(`❌ Yetersiz bakiye! Mevcut: ${account.availableBalance.toFixed(2)}₺`);
    return false;
  }
  
  // Minimum bakiye kontrolü
  if (account.balance - amount < bank.settings.minBalance) {
    console.log(`❌ Minimum bakiye (${bank.settings.minBalance}₺) altına düşülemez!`);
    return false;
  }
  
  account.balance -= amount;
  account.availableBalance -= amount;
  account.lastActivityDate = new Date().toLocaleDateString('tr-TR');
  
  updateCustomerTotalBalance(account.customerId);
  
  createTransaction(accountId, null, amount, "withdraw", description);
  
  console.log(`✅ Para çekildi: ${amount}₺`);
  console.log(`   Kalan bakiye: ${account.balance.toFixed(2)}₺`);
  return true;
}

// 5. Havale/Transfer
function transfer(fromAccountId, toAccountId, amount, description = "Transfer") {
  if (amount <= 0) {
    console.log(`❌ Geçersiz miktar: ${amount}₺`);
    return false;
  }
  
  // Gönderen hesabı bul
  let fromAccount = null;
  for (let i = 0; i < bank.accounts.length; i++) {
    if (bank.accounts[i].id === fromAccountId) {
      fromAccount = bank.accounts[i];
      break;
    }
  }
  
  if (!fromAccount || !fromAccount.isActive) {
    console.log(`❌ Gönderen hesap bulunamadı veya aktif değil`);
    return false;
  }
  
  // Alıcı hesabı bul
  let toAccount = null;
  for (let i = 0; i < bank.accounts.length; i++) {
    if (bank.accounts[i].id === toAccountId) {
      toAccount = bank.accounts[i];
      break;
    }
  }
  
  if (!toAccount || !toAccount.isActive) {
    console.log(`❌ Alıcı hesap bulunamadı veya aktif değil`);
    return false;
  }
  
  // Günlük limit kontrolü
  const today = new Date().toLocaleDateString('tr-TR');
  if (fromAccount.dailyTransferDate !== today) {
    fromAccount.dailyTransferAmount = 0;
    fromAccount.dailyTransferDate = today;
  }
  
  if (fromAccount.dailyTransferAmount + amount > bank.settings.dailyTransferLimit) {
    const remaining = bank.settings.dailyTransferLimit - fromAccount.dailyTransferAmount;
    console.log(`❌ Günlük transfer limiti aşıldı!`);
    console.log(`   Kalan limit: ${remaining.toFixed(2)}₺`);
    return false;
  }
  
  // Bakiye kontrolü
  if (fromAccount.availableBalance < amount) {
    console.log(`❌ Yetersiz bakiye!`);
    return false;
  }
  
  // Transfer işlemi
  fromAccount.balance -= amount;
  fromAccount.availableBalance -= amount;
  fromAccount.dailyTransferAmount += amount;
  fromAccount.lastActivityDate = today;
  
  toAccount.balance += amount;
  toAccount.availableBalance += amount;
  toAccount.lastActivityDate = today;
  
  updateCustomerTotalBalance(fromAccount.customerId);
  updateCustomerTotalBalance(toAccount.customerId);
  
  // İşlem kayıtları
  createTransaction(fromAccountId, toAccountId, amount, "transfer_out", description);
  createTransaction(toAccountId, fromAccountId, amount, "transfer_in", description);
  
  console.log(`✅ Transfer tamamlandı: ${amount}₺`);
  console.log(`   ${fromAccount.accountNumber} → ${toAccount.accountNumber}`);
  return true;
}

// 6. Kredi başvurusu
function applyForLoan(customerId, amount, term, purpose) {
  // Müşteriyi bul
  let customer = null;
  for (let i = 0; i < bank.customers.length; i++) {
    if (bank.customers[i].id === customerId) {
      customer = bank.customers[i];
      break;
    }
  }
  
  if (!customer || !customer.isActive) {
    console.log(`❌ Müşteri bulunamadı veya aktif değil`);
    return null;
  }
  
  // Kredi skoru kontrolü
  if (customer.creditScore < 500) {
    console.log(`❌ Kredi skoru yetersiz: ${customer.creditScore}`);
    return null;
  }
  
  // Mevcut kredileri kontrol et
  let activeLoanCount = 0;
  let totalLoanAmount = 0;
  
  for (let i = 0; i < bank.loans.length; i++) {
    const loan = bank.loans[i];
    if (loan.customerId === customerId && loan.status === "active") {
      activeLoanCount++;
      totalLoanAmount += loan.remainingAmount;
    }
  }
  
  if (activeLoanCount >= 3) {
    console.log(`❌ Maksimum aktif kredi sayısına ulaşıldı (3)`);
    return null;
  }
  
  // Kredi limiti kontrolü (toplam bakiyenin 5 katı)
  const creditLimit = customer.totalBalance * 5;
  if (totalLoanAmount + amount > creditLimit) {
    console.log(`❌ Kredi limiti aşıldı!`);
    console.log(`   Limit: ${creditLimit.toFixed(2)}₺`);
    return null;
  }
  
  const monthlyInterestRate = bank.settings.loanInterestRate / 12;
  const monthlyPayment = calculateMonthlyPayment(amount, monthlyInterestRate, term);
  const totalAmount = monthlyPayment * term;
  const totalInterest = totalAmount - amount;
  
  const loan = {
    id: bank.loanIdCounter++,
    customerId: customerId,
    amount: amount,
    remainingAmount: amount,
    term: term, // ay
    remainingTerm: term,
    interestRate: bank.settings.loanInterestRate,
    monthlyPayment: monthlyPayment,
    totalAmount: totalAmount,
    totalInterest: totalInterest,
    purpose: purpose,
    status: "active",
    applicationDate: new Date().toLocaleDateString('tr-TR'),
    approvalDate: new Date().toLocaleDateString('tr-TR'),
    nextPaymentDate: calculateNextPaymentDate(),
    payments: []
  };
  
  bank.loans.push(loan);
  
  console.log(`✅ Kredi onaylandı!`);
  console.log(`   Kredi Tutarı: ${amount.toFixed(2)}₺`);
  console.log(`   Vade: ${term} ay`);
  console.log(`   Aylık Ödeme: ${monthlyPayment.toFixed(2)}₺`);
  console.log(`   Toplam Geri Ödeme: ${totalAmount.toFixed(2)}₺`);
  console.log(`   Toplam Faiz: ${totalInterest.toFixed(2)}₺`);
  
  return loan;
}

// 7. Kredi ödemesi
function payLoan(loanId, accountId, amount = null) {
  // Krediyi bul
  let loan = null;
  for (let i = 0; i < bank.loans.length; i++) {
    if (bank.loans[i].id === loanId) {
      loan = bank.loans[i];
      break;
    }
  }
  
  if (!loan || loan.status !== "active") {
    console.log(`❌ Aktif kredi bulunamadı (ID: ${loanId})`);
    return false;
  }
  
  const paymentAmount = amount || loan.monthlyPayment;
  
  // Para çek
  if (!withdraw(accountId, paymentAmount, `Kredi ödemesi #${loanId}`)) {
    return false;
  }
  
  // Kredi bilgilerini güncelle
  loan.remainingAmount -= paymentAmount;
  loan.remainingTerm--;
  
  loan.payments.push({
    date: new Date().toLocaleDateString('tr-TR'),
    amount: paymentAmount
  });
  
  if (loan.remainingAmount <= 0.01) { // Floating point hassasiyeti
    loan.status = "paid";
    loan.remainingAmount = 0;
    console.log(`🎉 Kredi tamamen ödendi!`);
  } else {
    loan.nextPaymentDate = calculateNextPaymentDate();
    console.log(`✅ Kredi ödemesi yapıldı: ${paymentAmount.toFixed(2)}₺`);
    console.log(`   Kalan borç: ${loan.remainingAmount.toFixed(2)}₺`);
    console.log(`   Kalan vade: ${loan.remainingTerm} ay`);
  }
  
  return true;
}

// 8. Hesap ekstresi
function getAccountStatement(accountId, startDate = null, endDate = null) {
  let account = null;
  for (let i = 0; i < bank.accounts.length; i++) {
    if (bank.accounts[i].id === accountId) {
      account = bank.accounts[i];
      break;
    }
  }
  
  if (!account) {
    console.log(`❌ Hesap bulunamadı (ID: ${accountId})`);
    return;
  }
  
  console.log("\n" + "=".repeat(80));
  console.log(`📄 HESAP EKSTRESİ - ${account.accountNumber}`);
  console.log("=".repeat(80));
  console.log(`Hesap Tipi: ${account.accountType}`);
  console.log(`Güncel Bakiye: ${account.balance.toFixed(2)}₺`);
  console.log(`Kullanılabilir Bakiye: ${account.availableBalance.toFixed(2)}₺`);
  
  console.log("\n📊 İşlemler:");
  console.log("-".repeat(80));
  
  const accountTransactions = [];
  for (let i = 0; i < bank.transactions.length; i++) {
    if (bank.transactions[i].accountId === accountId) {
      accountTransactions.push(bank.transactions[i]);
    }
  }
  
  if (accountTransactions.length === 0) {
    console.log("Henüz işlem yapılmamış.");
    return;
  }
  
  for (let i = accountTransactions.length - 1; i >= 0; i--) {
    const tx = accountTransactions[i];
    const sign = (tx.type === "deposit" || tx.type === "transfer_in") ? "+" : "-";
    const typeStr = getTransactionTypeString(tx.type);
    
    console.log(`[${tx.date}] ${typeStr}`);
    console.log(`  ${sign}${tx.amount.toFixed(2)}₺ - ${tx.description}`);
    console.log(`  Bakiye: ${tx.balanceAfter.toFixed(2)}₺`);
    console.log();
  }
}

// 9. Faiz hesaplama ve uygulama
function calculateAndApplyInterest(accountId) {
  let account = null;
  for (let i = 0; i < bank.accounts.length; i++) {
    if (bank.accounts[i].id === accountId) {
      account = bank.accounts[i];
      break;
    }
  }
  
  if (!account || !account.isActive) {
    console.log(`❌ Hesap bulunamadı veya aktif değil`);
    return false;
  }
  
  // Aylık faiz hesapla
  const monthlyRate = account.interestRate / 12;
  const interest = account.balance * monthlyRate;
  
  if (interest > 0) {
    account.balance += interest;
    account.availableBalance += interest;
    
    updateCustomerTotalBalance(account.customerId);
    
    createTransaction(
      accountId,
      null,
      interest,
      "interest",
      `Faiz geliri (%${(account.interestRate * 100).toFixed(2)} yıllık)`
    );
    
    console.log(`✅ Faiz uygulandı: ${interest.toFixed(2)}₺`);
    console.log(`   Yeni bakiye: ${account.balance.toFixed(2)}₺`);
    return true;
  }
  
  return false;
}

// 10. Müşteri özeti
function getCustomerSummary(customerId) {
  let customer = null;
  for (let i = 0; i < bank.customers.length; i++) {
    if (bank.customers[i].id === customerId) {
      customer = bank.customers[i];
      break;
    }
  }
  
  if (!customer) {
    console.log(`❌ Müşteri bulunamadı (ID: ${customerId})`);
    return;
  }
  
  console.log("\n" + "=".repeat(80));
  console.log(`👤 MÜŞTERİ ÖZETİ: ${customer.fullName.toUpperCase()}`);
  console.log("=".repeat(80));
  console.log(`Müşteri No: ${customer.id}`);
  console.log(`TC Kimlik No: ${customer.nationalId}`);
  console.log(`Kayıt Tarihi: ${customer.registrationDate}`);
  console.log(`Kredi Skoru: ${customer.creditScore}/1800`);
  console.log(`Toplam Bakiye: ${customer.totalBalance.toFixed(2)}₺`);
  
  console.log("\n💳 Hesaplar:");
  for (let i = 0; i < customer.accounts.length; i++) {
    const accountId = customer.accounts[i];
    for (let j = 0; j < bank.accounts.length; j++) {
      if (bank.accounts[j].id === accountId) {
        const acc = bank.accounts[j];
        console.log(`  - ${acc.accountNumber} (${acc.accountType}): ${acc.balance.toFixed(2)}₺`);
        break;
      }
    }
  }
  
  // Krediler
  const customerLoans = [];
  for (let i = 0; i < bank.loans.length; i++) {
    if (bank.loans[i].customerId === customerId && bank.loans[i].status === "active") {
      customerLoans.push(bank.loans[i]);
    }
  }
  
  if (customerLoans.length > 0) {
    console.log("\n💰 Aktif Krediler:");
    let totalDebt = 0;
    for (let i = 0; i < customerLoans.length; i++) {
      const loan = customerLoans[i];
      totalDebt += loan.remainingAmount;
      console.log(`  - Kredi #${loan.id}: ${loan.remainingAmount.toFixed(2)}₺`);
      console.log(`    Aylık: ${loan.monthlyPayment.toFixed(2)}₺ | Kalan: ${loan.remainingTerm} ay`);
    }
    console.log(`\n  Toplam Borç: ${totalDebt.toFixed(2)}₺`);
  }
}

// Yardımcı fonksiyonlar
function generateAccountNumber() {
  return `TR${Math.random().toString().slice(2, 15)}`;
}

function calculateMaturityDate(months) {
  const date = new Date();
  date.setMonth(date.getMonth() + months);
  return date.toLocaleDateString('tr-TR');
}

function calculateNextPaymentDate() {
  const date = new Date();
  date.setMonth(date.getMonth() + 1);
  return date.toLocaleDateString('tr-TR');
}

function calculateMonthlyPayment(principal, monthlyRate, term) {
  // Eşit taksitli ödeme formülü
  return (principal * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
         (Math.pow(1 + monthlyRate, term) - 1);
}

function updateCustomerTotalBalance(customerId) {
  let customer = null;
  for (let i = 0; i < bank.customers.length; i++) {
    if (bank.customers[i].id === customerId) {
      customer = bank.customers[i];
      break;
    }
  }
  
  if (!customer) return;
  
  let total = 0;
  for (let i = 0; i < customer.accounts.length; i++) {
    const accountId = customer.accounts[i];
    for (let j = 0; j < bank.accounts.length; j++) {
      if (bank.accounts[j].id === accountId) {
        total += bank.accounts[j].balance;
        break;
      }
    }
  }
  
  customer.totalBalance = total;
}

function createTransaction(accountId, relatedAccountId, amount, type, description) {
  let account = null;
  for (let i = 0; i < bank.accounts.length; i++) {
    if (bank.accounts[i].id === accountId) {
      account = bank.accounts[i];
      break;
    }
  }
  
  if (!account) return null;
  
  const transaction = {
    id: bank.transactionIdCounter++,
    accountId: accountId,
    relatedAccountId: relatedAccountId,
    amount: amount,
    type: type,
    description: description,
    date: new Date().toLocaleString('tr-TR'),
    balanceAfter: account.balance
  };
  
  bank.transactions.push(transaction);
  return transaction;
}

function getTransactionTypeString(type) {
  const types = {
    "deposit": "Para Yatırma",
    "withdraw": "Para Çekme",
    "transfer_out": "Gönderilen Transfer",
    "transfer_in": "Alınan Transfer",
    "interest": "Faiz Geliri"
  };
  return types[type] || type;
}

// ============================================
// TEST KODLARI
// ============================================

console.log("🏦 BANKA SİSTEMİ SİMÜLASYONU");
console.log("============================\n");
console.log(`Banka: ${bank.name}\n`);

// Müşteriler oluştur
const customer1 = createCustomer({
  firstName: "Ahmet",
  lastName: "Yılmaz",
  nationalId: "12345678901",
  birthDate: "15.05.1990",
  email: "ahmet@example.com",
  phone: "555-0001",
  address: "İstanbul, Türkiye"
});

const customer2 = createCustomer({
  firstName: "Ayşe",
  lastName: "Demir",
  nationalId: "98765432109",
  birthDate: "20.08.1985",
  email: "ayse@example.com",
  phone: "555-0002",
  address: "Ankara, Türkiye"
});

console.log("\n📝 Hesaplar açılıyor...\n");

// Hesaplar aç
const account1 = openAccount(customer1.id, "vadesiz", 10000);
const account2 = openAccount(customer1.id, "tasarruf", 50000);
const account3 = openAccount(customer2.id, "vadesiz", 25000);

console.log("\n💸 İşlemler yapılıyor...\n");

// Para yatır
deposit(account1.id, 5000, "Maaş");
deposit(account3.id, 10000, "Freelance geliri");

// Para çek
withdraw(account1.id, 2000, "ATM çekimi");

// Transfer yap
transfer(account1.id, account3.id, 3000, "Kira ödemesi");

// Faiz uygula
console.log("\n📊 Faiz hesaplaması...\n");
calculateAndApplyInterest(account2.id);

// Kredi başvurusu
console.log("\n💰 Kredi başvurusu...\n");
const loan1 = applyForLoan(customer1.id, 100000, 24, "Ev tadilatı");

// Kredi ödemesi yap
if (loan1) {
  console.log("\n💳 Kredi ödemesi yapılıyor...\n");
  payLoan(loan1.id, account1.id);
}

// Hesap ekstresi
getAccountStatement(account1.id);

// Müşteri özetleri
getCustomerSummary(customer1.id);
getCustomerSummary(customer2.id);

// İstatistikler
console.log("\n" + "=".repeat(80));
console.log("📊 BANKA İSTATİSTİKLERİ");
console.log("=".repeat(80));
console.log(`Toplam Müşteri: ${bank.customers.length}`);
console.log(`Toplam Hesap: ${bank.accounts.length}`);
console.log(`Toplam İşlem: ${bank.transactions.length}`);
console.log(`Aktif Kredi: ${bank.loans.filter(l => l.status === "active").length}`);

let totalDeposits = 0;
for (let i = 0; i < bank.accounts.length; i++) {
  totalDeposits += bank.accounts[i].balance;
}
console.log(`Toplam Mevduat: ${totalDeposits.toFixed(2)}₺`);

console.log("\n💡 İPUCU: Sistemi geliştirebilirsiniz:");
console.log("- Kredi kartı işlemleri");
console.log("- Otomatik ödeme talimatları");
console.log("- Yatırım fonları");
console.log("- Döviz hesapları ve kur işlemleri");
console.log("- SMS/Email bildirimleri");
console.log("- Güvenlik soruları ve 2FA");
console.log("- İşlem limitleri ve onay mekanizmaları");
