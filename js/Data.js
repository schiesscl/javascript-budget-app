// Define the base Data class to handle common properties
class Data {
    // Constructor initializes description, value, category, and creation date
    constructor(description, value, category = 'Other', date = new Date()){
        // Store description in a private-like variable
        this._description = description;
        // Store numerical value in a private-like variable
        this._value = value;
        // Store category, defaults to 'Other' if not specified
        this._category = category;
        // Accept string date from localstorage or create new one
        this._date = new Date(date);
    }
    // Getter method for description property
    get description(){
        // Returns the stored description
        return this._description;
    }
    // Setter method to update the description property
    set description(description){
        // Updates the stored description with new value
        this._description = description;
    }
    // Getter method for value property
    get value(){
        // Returns the stored numerical value
        return this._value;
    }
    // Setter method to update the value property
    set value(value){
        // Updates the stored numerical value with new value
        this._value = value;
    }
    // Getter method for category property
    get category(){
        // Returns the stored category
        return this._category;
    }
    // Setter method to update the category property
    set category(category){
        // Updates the stored category
        this._category = category;
    }
    // Getter method for the raw Date object
    get date(){
        // Returns the creation Date instance
        return this._date;
    }
    // Getter for a human-readable formatted date string (e.g., "Apr 18, 2026")
    get formattedDate(){
        // Uses toLocaleDateString with month abbreviation, day, and year
        return this._date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    }
}