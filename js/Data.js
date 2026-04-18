// Define the base Data class to handle common properties
class Data {
    // Constructor initializes description and value
    constructor(description, value){
        // Store description in a private-like variable
        this._description = description;
        // Store numerical value in a private-like variable
        this._value = value;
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
}