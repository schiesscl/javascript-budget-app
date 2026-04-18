// Expense class that inherits from base Data class for expense records
class Expense extends Data {
    // Static counter to track and generate unique IDs for each expense
    static expenseCounter = 0;

    // Constructor to initialize an expense with description, value, optional category, id, and date
    constructor(description, value, category = 'Other', id = null, date = new Date()){
        // Calls the parent class (Data) constructor with category and date
        super(description, value, category, date);
        // If an ID is provided (e.g. from localStorage), load it and update counter
        if (id !== null) {
            this._id = id;
            if (id > Expense.expenseCounter) {
                Expense.expenseCounter = id;
            }
        } else {
            // Otherwise generate a new unique ID
            this._id = ++Expense.expenseCounter;
        }
    }
    // Getter method to retrieve the unique ID
    get id(){
        // Returns the assigned ID
        return this._id;
    }
}