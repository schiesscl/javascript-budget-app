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
    document.getElementById('budget').innerHTML = budget;
    document.getElementById('percentage').innerHTML = percentageOfExpense;
    document.getElementById('income').innerHTML = totalIncome();
    document.getElementById('expense').innerHTML = totalExpense();
}