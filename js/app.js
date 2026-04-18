// Available categories for income records
const incomeCategories = ['Salary', 'Freelance', 'Investment', 'Gift', 'Other'];
// Available categories for expense records
const expenseCategories = ['Housing', 'Food', 'Transport', 'Entertainment', 'Clothing', 'Health', 'Other'];

// Currently active filter for each list ('All' means no filter)
let incomeFilter = 'All';
let expenseFilter = 'All';

// Arrays to store income and expense instances
let incomes = [];
let expenses = [];

// Loads data from localStorage or falls back to sample data
const setupData = () => {
    // Check if incomes exist in local storage
    if (localStorage.getItem('budget_incomes')) {
        // Parse the stored JSON
        let storedIncomes = JSON.parse(localStorage.getItem('budget_incomes'));
        // Re-instantiate them as Income instances holding onto their previous IDs and dates
        incomes = storedIncomes.map(inc => new Income(inc._description, inc._value, inc._category, inc._id, inc._date));
    } else {
        incomes = [
            // Initial salary income
            new Income('Salary', 2100, 'Salary'),
            // Initial car sale income
            new Income('Car sell', 3000, 'Other')
        ];
    }

    // Check if expenses exist in local storage
    if (localStorage.getItem('budget_expenses')) {
        // Parse the stored JSON
        let storedExpenses = JSON.parse(localStorage.getItem('budget_expenses'));
        // Re-instantiate them as Expense instances holding onto their previous IDs and dates
        expenses = storedExpenses.map(exp => new Expense(exp._description, exp._value, exp._category, exp._id, exp._date));
    } else {
        expenses = [
            // Initial rent expense
            new Expense('Rent', 900, 'Housing'),
            // Initial clothing expense
            new Expense('Clothing', 400, 'Clothing')
        ];
    }
}

// Commits current data to localStorage
const updateDataStorage = () => {
    // Stringify and save the models
    localStorage.setItem('budget_incomes', JSON.stringify(incomes));
    localStorage.setItem('budget_expenses', JSON.stringify(expenses));
}

// Execute when the DOM is fully loaded using jQuery's ready function
$(() => {
    // Initialize data from storage or cache
    setupData();
    // Initial call to populate the app data and headers
    loadApp();
    
    // Set up a listener for the form submission
    $('#form').on('submit', (e) => {
        // Prevent default form submission behavior (page reload)
        e.preventDefault(); 
        // Call the function to handle adding new data
        addData();
    });

    // Listen for changes on the income filter dropdown
    $(document).on('change', '#income-filter', function() {
        // Update the global filter state
        incomeFilter = $(this).val();
        // Re-render the income list with the active filter
        loadIncome();
    });

    // Listen for changes on the expense filter dropdown
    $(document).on('change', '#expense-filter', function() {
        // Update the global filter state
        expenseFilter = $(this).val();
        // Re-render the expense list with the active filter
        loadExpense();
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

// Renders the entire list of income items in the UI (with optional category filter)
const loadIncome = () => {
    // Apply the active filter (or show all if 'All')
    let filtered = incomeFilter === 'All' 
        ? incomes 
        : incomes.filter(inc => inc.category === incomeFilter);
    // Build the filter dropdown HTML
    let filterHTML = createFilterHTML('income-filter', incomeCategories, incomeFilter);
    // String accumulator for generated HTML
    let incomeHTML = '';
    // Process each filtered income record
    for(let income of filtered){
        // Append generated HTML component for each income
        incomeHTML += createIncomeHTML(income);
    }
    // Update the income list container with filter + generated HTML
    $('#income-list').html(filterHTML + incomeHTML);
}

// Generates the specific HTML structure for a single income item (view mode)
const createIncomeHTML = (income) => {
    // Returns a template literal string with dynamic data
    return `
    <div class="element border-bottom clearfix" data-id="${income.id}">
        <div class="element_description float-start">
            ${income.description}
            <span class="element_category">${income.category}</span>
            <span class="element_date">${income.formattedDate}</span>
        </div>
        <div class="float-end clearfix">
            <div class="element_value float-start">+ ${currencyFormat(income.value)}</div>
            <div class="element_actions float-start">
                <button class="element_edit--btn" aria-label="Edit" title="Edit">
                    <ion-icon name="create-outline"
                    onclick="editIncome(${income.id})"></ion-icon>
                </button>
                <button class="element_delete--btn" aria-label="Delete" title="Delete">
                    <ion-icon name="close-circle-outline"
                    onclick="deleteIncome(${income.id})"></ion-icon>
                </button>
            </div>
        </div>
    </div>
    `;
}

// Generates the HTML structure for a single income item in edit mode
const createIncomeEditHTML = (income) => {
    // Returns edit form with pre-filled inputs
    return `
    <div class="element element--editing border-bottom clearfix" data-id="${income.id}">
        <div class="element-edit-form float-start">
            <input type="text" class="element_edit--desc" id="edit-desc-${income.id}" value="${income.description}" placeholder="Description">
            <input type="number" class="element_edit--val" id="edit-val-${income.id}" value="${income.value}" placeholder="Value" step="any">
        </div>
        <div class="float-end clearfix">
            <button class="element_save--btn" aria-label="Save" title="Save" onclick="saveIncome(${income.id})">
                <ion-icon name="checkmark-outline"></ion-icon>
            </button>
            <button class="element_cancel--btn" aria-label="Cancel" title="Cancel" onclick="loadIncome()">
                <ion-icon name="close-outline"></ion-icon>
            </button>
        </div>
    </div>
    `;
}

// Switches a specific income row into inline edit mode
const editIncome = (id) => {
    // Find the income object to pre-fill the edit form
    let income = incomes.find(inc => inc.id === id);
    // Replace the target element in the DOM with the edit form version
    $(`.income .element[data-id="${id}"]`).replaceWith(createIncomeEditHTML(income));
    // Auto-focus the description field for immediate typing
    $(`#edit-desc-${id}`).focus();
    // Bind keyboard shortcuts: Enter to save, Escape to cancel
    $(`#edit-desc-${id}, #edit-val-${id}`).on('keydown', (e) => {
        if(e.key === 'Enter')  saveIncome(id);
        if(e.key === 'Escape') loadIncome();
    });
}

// Saves the edited income and refreshes the list
const saveIncome = (id) => {
    // Find the matching income object in the array
    let income = incomes.find(inc => inc.id === id);
    // Read and trim the updated description
    let newDesc = $(`#edit-desc-${id}`).val().trim();
    // Read the updated numeric value
    let newVal = $(`#edit-val-${id}`).val();
    // Only save if both fields have content
    if(newDesc !== '' && newVal !== '') {
        // Update the description property via setter
        income.description = newDesc;
        // Update the value property via setter, casting to number
        income.value = +newVal;
        // Recalculate the header with the new totals
        loadHeader();
        // Re-render the income list back in view mode
        loadIncome();
        // Commit changes
        updateDataStorage();
    }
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
    // Commit changes
    updateDataStorage();
}

// Renders the entire list of expense items in the UI (with optional category filter)
const loadExpense = () => {
    // Apply the active filter (or show all if 'All')
    let filtered = expenseFilter === 'All' 
        ? expenses 
        : expenses.filter(exp => exp.category === expenseFilter);
    // Build the filter dropdown HTML
    let filterHTML = createFilterHTML('expense-filter', expenseCategories, expenseFilter);
    // String accumulator for generated HTML
    let expenseHTML = '';
    // Process each filtered expense record
    for(let expense of filtered){
        // Append generated HTML component for each expense
        expenseHTML += createExpenseHTML(expense);
    }
    // Update the expense list container with filter + generated HTML
    $('#expense-list').html(filterHTML + expenseHTML);
}

// Generates the specific HTML structure for a single expense item (view mode)
const createExpenseHTML = (expense) => {
    // Returns a template literal string with dynamic data and calculated percentage
    return `
    <div class="element border-bottom clearfix" data-id="${expense.id}">
        <div class="element_description float-start">
            ${expense.description}
            <span class="element_category">${expense.category}</span>
            <span class="element_date">${expense.formattedDate}</span>
        </div>
        <div class="float-end clearfix">
            <div class="element_value float-start">- ${currencyFormat(expense.value)}</div>
            <div class="element_percentage float-start ms-3 text-center rounded-1">${percentageFormat(expense.value/totalIncome())}</div>
            <div class="element_actions float-start">
                <button class="element_edit--btn" aria-label="Edit" title="Edit">
                    <ion-icon name="create-outline"
                    onclick="editExpense(${expense.id})"></ion-icon>
                </button>
                <button class="element_delete--btn" aria-label="Delete" title="Delete">
                    <ion-icon name="close-circle-outline"
                    onclick="deleteExpense(${expense.id})"></ion-icon>
                </button>
            </div>
        </div>
    </div>
    `;
}

// Generates the HTML structure for a single expense item in edit mode
const createExpenseEditHTML = (expense) => {
    // Returns edit form with pre-filled inputs
    return `
    <div class="element element--editing border-bottom clearfix" data-id="${expense.id}">
        <div class="element-edit-form float-start">
            <input type="text" class="element_edit--desc" id="edit-desc-${expense.id}" value="${expense.description}" placeholder="Description">
            <input type="number" class="element_edit--val" id="edit-val-${expense.id}" value="${expense.value}" placeholder="Value" step="any">
        </div>
        <div class="float-end clearfix">
            <button class="element_save--btn" aria-label="Save" title="Save" onclick="saveExpense(${expense.id})">
                <ion-icon name="checkmark-outline"></ion-icon>
            </button>
            <button class="element_cancel--btn" aria-label="Cancel" title="Cancel" onclick="loadExpense()">
                <ion-icon name="close-outline"></ion-icon>
            </button>
        </div>
    </div>
    `;
}

// Switches a specific expense row into inline edit mode
const editExpense = (id) => {
    // Find the expense object to pre-fill the edit form
    let expense = expenses.find(exp => exp.id === id);
    // Replace the target element in the DOM with the edit form version
    $(`.expense .element[data-id="${id}"]`).replaceWith(createExpenseEditHTML(expense));
    // Auto-focus the description field for immediate typing
    $(`#edit-desc-${id}`).focus();
    // Bind keyboard shortcuts: Enter to save, Escape to cancel
    $(`#edit-desc-${id}, #edit-val-${id}`).on('keydown', (e) => {
        if(e.key === 'Enter')  saveExpense(id);
        if(e.key === 'Escape') loadExpense();
    });
}

// Saves the edited expense and refreshes the list
const saveExpense = (id) => {
    // Find the matching expense object in the array
    let expense = expenses.find(exp => exp.id === id);
    // Read and trim the updated description
    let newDesc = $(`#edit-desc-${id}`).val().trim();
    // Read the updated numeric value
    let newVal = $(`#edit-val-${id}`).val();
    // Only save if both fields have content
    if(newDesc !== '' && newVal !== '') {
        // Update the description property via setter
        expense.description = newDesc;
        // Update the value property via setter, casting to number
        expense.value = +newVal;
        // Recalculate the header with the new totals
        loadHeader();
        // Re-render the expense list back in view mode
        loadExpense();
        // Commit changes
        updateDataStorage();
    }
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
    // Commit changes
    updateDataStorage();
}

// Main logic triggered to add a new income or expense from the form
let addData = () => {
    // Get the selected type (income or expense) from the dropdown
    let type = $('#type').val();
    // Get the text description from the input field and remove extra whitespace
    let description = $('#description').val().trim();
    // Get the numerical value from the input field
    let value = $('#value').val();
    // Get the selected category from the dropdown
    let category = $('#category').val();
    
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
            // Instantiate and add new Income to the array with category
            incomes.push(new Income(description, +value, category));
            // Trigger header refresh
            loadHeader();
            // Trigger list refresh
            loadIncome();
        // Path for adding an expense item
        }else if(type === 'expense'){
            // Instantiate and add new Expense to the array with category
            expenses.push(new Expense(description, +value, category));
            // Trigger header refresh
            loadHeader();
            // Trigger list refresh
            loadExpense();
        }
        // Clear description input after successful addition
        $('#description').val('');
        // Clear value input after successful addition
        $('#value').val('');
        // Commit changes
        updateDataStorage();
    } else {
        // Display the validation error message smoothly
        $('#error-msg').slideDown();
    }
}

// Generates a category filter dropdown for a list section
const createFilterHTML = (id, categories, activeFilter) => {
    // Build option tags, marking the active one as selected
    let options = `<option value="All" ${activeFilter === 'All' ? 'selected' : ''}>All</option>`;
    for(let cat of categories){
        options += `<option value="${cat}" ${activeFilter === cat ? 'selected' : ''}>${cat}</option>`;
    }
    // Return the complete select element
    return `
    <div class="filter-container mb-2">
        <select class="filter-select" id="${id}" aria-label="Filter by category">
            ${options}
        </select>
    </div>
    `;
}

// Updates the category dropdown options when the type selector changes
const updateCategoryOptions = () => {
    // Read the currently selected type
    let type = $('#type').val();
    // Choose the matching category list
    let categories = type === 'income' ? incomeCategories : expenseCategories;
    // Build all option tags
    let options = '';
    for(let cat of categories){
        options += `<option value="${cat}">${cat}</option>`;
    }
    // Replace the dropdown contents
    $('#category').html(options);
}