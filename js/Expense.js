// Expense class that inherits from base Data class for expense records
class Expense extends Data {
    // Static counter to track and generate unique IDs for each expense
    static expenseCounter = 0;

    // Constructor to initialize an expense with description and value
    constructor(description, value){
        // Calls the parent class (Data) constructor
        super(description, value);
        // Increments the static counter and assigns a unique ID
        this._id = ++Expense.expenseCounter;
    }
    // Getter method to retrieve the unique ID
    get id(){
        // Returns the assigned ID
        return this._id;
    }
}