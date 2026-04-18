// Income class that inherits from base Data class for income records
class Income extends Data {
    // Static counter to track and generate unique IDs for each income
    static incomeCounter = 0;

    // Constructor to initialize an income with description and value
    constructor(description, value){
        // Calls the parent class (Data) constructor
        super(description, value);
        // Increments the static counter and assigns a unique ID
        this._id = ++Income.incomeCounter;
    }
    // Getter method to retrieve the unique ID
    get id(){
        // Returns the assigned ID
        return this._id;
    }
}
