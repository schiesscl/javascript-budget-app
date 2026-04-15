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