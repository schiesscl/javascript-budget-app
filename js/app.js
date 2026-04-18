// Array to store income instances with sample data
const incomes = [
    // Initial salary income
    new Income('Salary', 2100),
    // Initial car sale income
    new Income('Car sell', 3000)
];

// Array to store expense instances with sample data
const expenses = [
    // Initial rent expense
    new Expense('Rent', 900),
    // Initial clothing expense
    new Expense('Clothing', 400)
];

// Execute when the DOM is fully loaded using jQuery's ready function
$(() => {
    // Initial call to populate the app data and headers
    loadApp();
    
    // Set up a listener for the form submission
    $('#form').on('submit', (e) => {
        // Prevent default form submission behavior (page reload)
        e.preventDefault(); 
        // Call the function to handle adding new data
        addData();
    });
});

// Primary function to refresh all application components
let loadApp = () => {
    // Calculate and display header totals
    loadHeader();
    // Render the income list items
    loadIncome();
    // Render the expense list items
    loadExpense();
    // Get the HTML form element for direct manipulation
    let form = $('#form')[0];
    // Clear all form inputs if the form exists
    if(form) form.reset();
}

// Function to calculate the sum of all income values
let totalIncome = () => {
    // Accumulator variable
    let totalInc = 0;
    // Iterate through each income object in the array
    for(let inc of incomes){
        // Add current value to the total
        totalInc += inc.value;
    }
    // Return the calculated total income
    return totalInc;
}

// Function to calculate the sum of all expense values
let totalExpense = () => {
    // Accumulator variable
    let totalExp = 0;
    // Iterate through each expense object in the array
    for(let exp of expenses){
        // Add current value to the total
        totalExp += exp.value;
    }
    // Return the calculated total expense
    return totalExp;
}

// Updates the top header with the results of budget calculations
let loadHeader = () => {
    // Calculate global budget (Incomes - Expenses)
    let budget = totalIncome() - totalExpense();
    // Calculate total expense percentage relative to income
    let percentageOfExpense = totalExpense() / totalIncome();
    // Inject formatted budget into the HTML
    $('#budget').html(currencyFormat(budget));
    // Inject formatted percentage into the HTML
    $('#percentage').html(percentageFormat(percentageOfExpense));
    // Inject formatted total income into the HTML
    $('#income').html(currencyFormat(totalIncome()));
    // Inject formatted total expense into the HTML
    $('#expense').html(currencyFormat(totalExpense()));
}

// Formats a number into a US Dollar currency string
const currencyFormat = (value) => {
    // Returns formatted string like "$1,234.56"
    return value.toLocaleString('en-US', {style: 'currency', currency: 'USD', minimumFractionDigits: 2});
}

// Formats a decimal number into a percentage string
const percentageFormat = (value) => {
    // Returns formatted string like "25.00%"
    return value.toLocaleString('en-US', {style: 'percent', minimumFractionDigits: 2});
}

// Renders the entire list of income items in the UI
const loadIncome = () => {
    // String accumulator for generated HTML
    let incomeHTML  = '';
    // Process each income record
    for(let income of incomes){
        // Append generated HTML component for each income
        incomeHTML += createIncomeHTML(income);
    }
    // Update the income list container with the generated HTML
    $('#income-list').html(incomeHTML);
}

// Generates the specific HTML structure for a single income item
const createIncomeHTML = (income) => {
    // Returns a template literal string with dynamic data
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

// Deletes an income record based on its unique ID
const deleteIncome = (id) => {
    // Find the index of the object matching the ID
    let incomeIndex = incomes.findIndex(income => income.id === id);
    // Remove the item from the data array
    incomes.splice(incomeIndex, 1);
    // Update header totals
    loadHeader();
    // Re-render the income list
    loadIncome();
}

// Renders the entire list of expense items in the UI
const loadExpense = () => {
    // String accumulator for generated HTML
    let expenseHTML  = '';
    // Process each expense record
    for(let expense of expenses){
        // Append generated HTML component for each expense
        expenseHTML += createExpenseHTML(expense);
    }
    // Update the expense list container with the generated HTML
    $('#expense-list').html(expenseHTML);
}

// Generates the specific HTML structure for a single expense item
const createExpenseHTML = (expense) => {
    // Returns a template literal string with dynamic data and calculated percentage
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

// Deletes an expense record based on its unique ID
const deleteExpense = (id) => {
    // Find the index of the object matching the ID
    let expenseIndex = expenses.findIndex(expense => expense.id === id);
    // Remove the item from the data array
    expenses.splice(expenseIndex, 1);
    // Update header totals
    loadHeader();
    // Re-render the expense list
    loadExpense();
}

// Main logic triggered to add a new income or expense from the form
let addData = () => {
    // Get the selected type (income or expense) from the dropdown
    let type = $('#type').val();
    // Get the text description from the input field and remove extra whitespace
    let description = $('#description').val().trim();
    // Get the numerical value from the input field
    let value = $('#value').val();
    
    // Status flag for custom validation
    let isValid = true;

    // Validation for description field
    if(description === '') {
        // Add reddish border if empty
        $('#description').addClass('border border-danger');
        isValid = false;
    } else {
        // Remove reddish border if populated
        $('#description').removeClass('border border-danger');
    }

    // Validation for value field
    if(value === '') {
        // Add reddish border if empty
        $('#value').addClass('border border-danger');
        isValid = false;
    } else {
        // Remove reddish border if populated
        $('#value').removeClass('border border-danger');
    }
    
    // Check if the overall form is valid
    if(isValid){
        // Hide the validation error message smoothly
        $('#error-msg').slideUp();
        
        // Path for adding an income item
        if(type === 'income'){
            // Instantiate and add new Income to the array
            incomes.push(new Income(description, +value));
            // Trigger header refresh
            loadHeader();
            // Trigger list refresh
            loadIncome();
        // Path for adding an expense item
        }else if(type === 'expense'){
            // Instantiate and add new Expense to the array
            expenses.push(new Expense(description, +value));
            // Trigger header refresh
            loadHeader();
            // Trigger list refresh
            loadExpense();
        }
        // Clear description input after successful addition
        $('#description').val('');
        // Clear value input after successful addition
        $('#value').val('');
    } else {
        // Display the validation error message smoothly
        $('#error-msg').slideDown();
    }
}