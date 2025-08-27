class Person {
    constructor(name) {
        this.name = name;
        this.account = new Account(this);
    }
}

class Account {
    constructor(owner) {
        this.owner = owner;
        this.balance = 0;
        this.id = Account.generateId();
    }

    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            return true;
        }
        return false;
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            return true;
        }
        return false;
    }

    transfer(amount, targetAccount) {
        if (this.withdraw(amount)) {
            targetAccount.deposit(amount);
            return true;
        }
        return false;
    }

    static generateId() {
        return 'ACCT' + Math.floor(Math.random() * 100000);
    }
}

const people = [];

function createPerson() {
    const name = document.getElementById("personName").value.trim();
    if (!name) {
        alert("Enter a valid name.");
        return;
    }

    const person = new Person(name);
    people.push(person);
    updateUI();
    document.getElementById("personName").value = "";
}

function updateUI() {
    const accountsList = document.getElementById("accountsList");
    const depositSelect = document.getElementById("depositAccount");
    const withdrawSelect = document.getElementById("withdrawAccount");
    const transferFrom = document.getElementById("transferFrom");
    const transferTo = document.getElementById("transferTo");

    accountsList.innerHTML = '';
    [depositSelect, withdrawSelect, transferFrom, transferTo].forEach(sel => sel.innerHTML = '');

    people.forEach(person => {
        const acc = person.account;
        const optionHTML = `<option value="${acc.id}">${person.name} (${acc.id})</option>`;

        depositSelect.innerHTML += optionHTML;
        withdrawSelect.innerHTML += optionHTML;
        transferFrom.innerHTML += optionHTML;
        transferTo.innerHTML += optionHTML;

        accountsList.innerHTML += `
      <div class="account-box">
        <p><strong>Name:</strong> ${person.name}</p>
        <p><strong>Account ID:</strong> ${acc.id}</p>
        <p><strong>Balance:</strong> $${acc.balance.toFixed(2)}</p>
      </div>
    `;
    });
}

function findAccountById(id) {
    for (const person of people) {
        if (person.account.id === id) {
            return person.account;
        }
    }
    return null;
}

function deposit() {
    const id = document.getElementById("depositAccount").value;
    const amount = parseFloat(document.getElementById("depositAmount").value);
    const acc = findAccountById(id);
    if (acc && acc.deposit(amount)) {
        updateUI();
        document.getElementById("depositAmount").value = "";
    } else {
        alert("Invalid deposit.");
    }
}

function withdraw() {
    const id = document.getElementById("withdrawAccount").value;
    const amount = parseFloat(document.getElementById("withdrawAmount").value);
    const acc = findAccountById(id);
    if (acc && acc.withdraw(amount)) {
        updateUI();
        document.getElementById("withdrawAmount").value = "";
    } else {
        alert("Invalid withdrawal.");
    }
}

function transfer() {
    const fromId = document.getElementById("transferFrom").value;
    const toId = document.getElementById("transferTo").value;
    const amount = parseFloat(document.getElementById("transferAmount").value);

    if (fromId === toId) {
        alert("Cannot transfer to the same account.");
        return;
    }

    const fromAcc = findAccountById(fromId);
    const toAcc = findAccountById(toId);

    if (fromAcc && toAcc && fromAcc.transfer(amount, toAcc)) {
        updateUI();
        document.getElementById("transferAmount").value = "";
    } else {
        alert("Transfer failed.");
    }
}
