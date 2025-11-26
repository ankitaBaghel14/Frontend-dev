class BankAccount {
  #balance = 0;
  deposit(amount) {
    this.#balance += amount;
  }
  withdraw(amount) {
    if (amount > this.#balance) throw "Insufficient balance";
    this.#balance -= amount;
  }
  getBalance() {
    return this.#balance;
  }
}
const acc = new BankAccount();
acc.deposit(5000);
console.log(acc.getBalance());
try {
  acc.withdraw(6000);
} catch (e) {
  console.log("Error:", e);
}
acc.withdraw(2000);
console.log(acc.getBalance());
