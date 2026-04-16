const incomes = [
    new Income('Salary', 2100),
    new Income('Car sell', 3000)
];

const expenses = [
    new Expense('Rent', 900),
    new Expense('Clothing', 400)
];

let loadApp = () => {
    loadHeader();
    loadIncome();
    loadExpense();
    let form = document.getElementById('form');
    if(form) form.reset();
}

let totalIncome = () => {
    let totalInc = 0;
    for(let inc of incomes){
        totalInc += inc.value;
    }
    return totalInc;
}

let totalExpense = () => {
    let totalExp = 0;
    for(let exp of expenses){
        totalExp += exp.value;
    }
    return totalExp;
}

let loadHeader = () => {
    let budget = totalIncome() - totalExpense();
    let percentageOfExpense = totalExpense()/totalIncome();
    document.getElementById('budget').innerHTML = currencyFormat(budget);
    document.getElementById('percentage').innerHTML = percentageFormat(percentageOfExpense);
    document.getElementById('income').innerHTML = currencyFormat(totalIncome());
    document.getElementById('expense').innerHTML = currencyFormat(totalExpense());
}

const currencyFormat = (value) => {
    return value.toLocaleString('en-US', {style: 'currency', currency: 'USD', minimumFractionDigits: 2});
}

const percentageFormat = (value) => {
    return value.toLocaleString('en-US', {style: 'percent', minimumFractionDigits: 2});
}

const loadIncome = () => {
    let incomeHTML  = '';
    for(let income of incomes){
        incomeHTML += createIncomeHTML(income);
    }
    document.getElementById('income-list').innerHTML = incomeHTML;
}

const createIncomeHTML = (income) => {
    let incomeHTML = `
    <div class="element border-bottom clearfix">
        <div class="element_description float-start">${income.description}</div>
        <div class="float-end clearfix">
            <div class="element_value float-start">+ ${currencyFormat(income.value)}</div>
            <div class="element_delete float-start">
                <button class="element_delete--btn" aria-label="Delete" title="Delete">
                    <ion-icon name="close-circle-outline"
                    onclick="deleteIncome(${income.id})"></ion-icon>
                </button>
            </div>
        </div>
    </div>
    `;
    return incomeHTML;
}

const deleteIncome = (id) => {
    let incomeIndex = incomes.findIndex(income => income.id === id);
    incomes.splice(incomeIndex, 1);
    loadHeader();
    loadIncome();
}

const loadExpense = () => {
    let expenseHTML  = '';
    for(let expense of expenses){
        expenseHTML += createExpenseHTML(expense);
    }
    document.getElementById('expense-list').innerHTML = expenseHTML;
}

const createExpenseHTML = (expense) => {
    let expenseHTML = `
    <div class="element border-bottom clearfix">
        <div class="element_description float-start">${expense.description}</div>
        <div class="float-end clearfix">
            <div class="element_value float-start">- ${currencyFormat(expense.value)}</div>
            <div class="element_percentage float-start ms-3 text-center rounded-1">${percentageFormat(expense.value/totalIncome())}</div>
            <div class="element_delete float-start">
                <button class="element_delete--btn" aria-label="Delete" title="Delete">
                    <ion-icon name="close-circle-outline"
                    onclick="deleteExpense(${expense.id})"></ion-icon>
                </button>
            </div>
        </div>
    </div>
    `;
    return expenseHTML;
}

const deleteExpense = (id) => {
    let expenseIndex = expenses.findIndex(expense => expense.id === id);
    expenses.splice(expenseIndex, 1);
    loadHeader();
    loadExpense();
}

let addData = () => {
    let form = document.forms['form'];
    let type = form['type'];
    let description = form['description'];
    let value = form['value'];
    if(description.value !== '' && value.value !== ''){
        if(type.value === 'income'){
            incomes.push(new Income(description.value, +value.value));
            loadHeader();
            loadIncome();
        }else if(type.value === 'expense'){
            expenses.push(new Expense(description.value, +value.value));
            loadHeader();
            loadExpense();
        }
        description.value = '';
        value.value = '';
    }
}