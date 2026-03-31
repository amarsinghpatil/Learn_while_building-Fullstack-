// 1. CLASS: The Blueprint
class Car {
    
    // 2. CONSTRUCTOR: The Setup Function
    // This runs immediately when we say 'new Car(...)'
    constructor(brand, model, year) {
        
        // 3. THIS: The specific object instance
        // "Attach the 'brand' passed in to THIS object's 'brand' property"
        this.brand = brand;
        this.model = model;
        this.year = year;
        
        console.log(`Constructor ran! A new ${this.brand} was created.`);
    }

    // Method (Action)
    drive() {
        // We use 'this' to access the specific data of the object calling the method
        console.log(`${this.brand} ${this.model} is driving... Vroom!`);
    }
}

// Creating Instances (The actual objects)
const car1 = new Car("Toyota", "Corolla", 2022); 
// 'this' inside the class referred to car1

const car2 = new Car("Tesla", "Model 3", 2023);
// 'this' inside the class referred to car2

car1.drive(); // Output: Toyota Corolla is driving...
car2.drive(); // Output: Tesla Model 3 is driving...
