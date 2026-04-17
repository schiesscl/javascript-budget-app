const incomes = [
    new Income('Salary', 2100),
    new Income('Car sell', 3000)
];

const expenses = [
    new Expense('Rent', 900),
    new Expense('Clothing', 400)
];

// Initialize app when DOM is fully loaded via jQuery
$(() => {
    loadApp();
    
    // Bind form submit event
    $('#form').on('submit', (e) => {
        e.preventDefault(); // replace HTML onsubmit="return false"
        addData();
    });
});

let loadApp = () => {
    loadHeader();
    loadIncome();
    loadExpense();
    let form = $('#form')[0];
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
    let percentageOfExpense = totalExpense() / totalIncome();
    $('#budget').html(currencyFormat(budget));
    $('#percentage').html(percentageFormat(percentageOfExpense));
    $('#income').html(currencyFormat(totalIncome()));
    $('#expense').html(currencyFormat(totalExpense()));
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
    $('#income-list').html(incomeHTML);
}

const createIncomeHTML = (income) => {
    return `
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
    $('#expense-list').html(expenseHTML);
}

const createExpenseHTML = (expense) => {
    return `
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
}

const deleteExpense = (id) => {
    let expenseIndex = expenses.findIndex(expense => expense.id === id);
    expenses.splice(expenseIndex, 1);
    loadHeader();
    loadExpense();
}

let addData = () => {
    let type = $('#type').val();
    let description = $('#description').val();
    let value = $('#value').val();
    
    if(description !== '' && value !== ''){
        if(type === 'income'){
            incomes.push(new Income(description, +value));
            loadHeader();
            loadIncome();
        }else if(type === 'expense'){
            expenses.push(new Expense(description, +value));
            loadHeader();
            loadExpense();
        }
        $('#description').val('');
        $('#value').val('');
    }
}