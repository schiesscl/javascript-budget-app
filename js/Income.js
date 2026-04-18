// Income class that inherits from base Data class for income records
class Income extends Data {
    // Static counter to track and generate unique IDs for each income
    static incomeCounter = 0;

    // Constructor to initialize an income with description, value, optional category, id, and date
    constructor(description, value, category = 'Other', id = null, date = new Date()){
        // Calls the parent class (Data) constructor with category and date
        super(description, value, category, date);
        // If an ID is provided (e.g. from localStorage), load it and update counter
        if (id !== null) {
            this._id = id;
            if (id > Income.incomeCounter) {
                Income.incomeCounter = id;
            }
        } else {
            // Otherwise generate a new unique ID
            this._id = ++Income.incomeCounter;
        }
    }
    // Getter method to retrieve the unique ID
    get id(){
        // Returns the assigned ID
        return this._id;
    }
}
