// DOM Elements
const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// Initial transactions (empty array as per MVP)
let transactions = [];

/**
 * Adds a new transaction to the array and updates the UI
 * @param {Event} e - Form submit event
 */
function addTransaction(e) {
    e.preventDefault();

    // Validation: Check if inputs are empty
    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Please add a title and amount');
        return;
    }

    const transaction = {
        id: generateID(),
        text: text.value,
        amount: +amount.value // Convert string to number
    };

    transactions.push(transaction);

    addTransactionDOM(transaction);
    updateValues();

    // Clear inputs
    text.value = '';
    amount.value = '';
}

/**
 * Generates a random ID for each transaction
 * @returns {number}
 */
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

/**
 * Adds transaction object to the DOM list
 * @param {Object} transaction 
 */
function addTransactionDOM(transaction) {
    // Get sign
    const sign = transaction.amount < 0 ? '-' : '+';

    const item = document.createElement('li');

    // Add class based on value
    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

    item.innerHTML = `
        ${transaction.text} <span>${sign}${Math.abs(transaction.amount).toFixed(2)}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    `;

    list.appendChild(item);
}

/**
 * Updates the total balance, income and expense displays
 */
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);

    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1
    ).toFixed(2);

    balance.innerText = `$${total}`;
    money_plus.innerText = `+$${income}`;
    money_minus.innerText = `-$${expense}`;
}

/**
 * Removes a transaction by ID and updates UI
 * @param {number} id 
 */
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);

    init();
}

/**
 * Initializes the app
 */
function init() {
    list.innerHTML = '';
    transactions.forEach(addTransactionDOM);
    updateValues();
}

// Event Listeners
form.addEventListener('submit', addTransaction);

// Initial call
init();
