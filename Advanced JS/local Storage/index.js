var a = {key1 :1, key2:2};
var b = a;
a.key1 = 3
console.log(a, b);

// In JS, you cannot see the actual memory address (e.g., 0x00...), 
// but '===' checks if they share the same reference address.
console.log("Do 'a' and 'b' share the same memory address?", a === b); // true

// Output: { key1: 3, key2: 2 } { key1: 3, key2: 2 } because 'b' references the same object as 'a'

// CLARIFICATION:
// 'b' does NOT create a new object (no new memory address for data).
// 'b' simply copies the reference (address) from 'a'. Both point to the exact same spot in memory.

/*
   VISUALIZATION:
   
   [Variable 'a']  ----->  (Holds Address #101)  -----\
                                                       \
                                                        ----->  [ { key1: 3, key2: 2 } ]
                                                       /        (Object in Heap Memory at #101)
   [Variable 'b']  ----->  (Holds Address #101)  -----/
   
   'a' and 'b' are separate variables, but they point to the same object.
*/

// ---------------------------------------------------------
// SCENARIO: Passing Global Variable to a Function
// ---------------------------------------------------------

var globalObj = { name: "Global Object" }; // 1. Declared in Global Scope

function demoFunction(param) {
    // 2. 'param' is created as a local variable.
    // It receives a COPY of the value from 'globalObj'.
    // Since 'globalObj' is an object, the "value" is the Memory Address.
    
    console.log("Inside function (initial):", param); 
    // Output: { name: "Global Object" }
    
    // PROOF it is Pass by Value:
    // If we reassign 'param' completely, 'globalObj' is NOT affected.
    param = { name: "New Object" }; 
    console.log("Inside function (reassigned):", param);
    // Output: { name: "New Object" }
}

demoFunction(globalObj); // 3. Invoking function

console.log("After function:", globalObj); 
// Output: { name: "Global Object" }

// WHY IS THIS CALLED PASS BY VALUE?
// Because 'param' is a separate variable that holds a COPY of the address.
// Reassigning 'param' changes the copy, not the original 'globalObj'.
// If it were "Pass by Reference", 'param' would be an alias, and 'globalObj' would have changed to "New Object".


var x = "AJ"

// SCENARIO: Shadowing (Protecting Global Variable)
function changeX(x){
    // By naming the parameter 'x', we create a LOCAL variable named 'x'.
    // This local 'x' "shadows" (hides) the global 'x' inside this function.
    
    console.log("Inside function (before):", x);
    // Output: AJ

    x = "Changed"; // This modifies the LOCAL 'x' only.

    console.log("Inside function (after):", x);
    // Output: Changed
}

changeX(x);

// 4. The global 'x' remains UNCHANGED because we only modified the local copy.
console.log("Global x:", x);
// Output: AJ

// here is another code

var a = {key1 :1, key2:2};
var b = a;
a.key1 = 3
console.log(a, b);
// Output: { key1: 3, key2: 2 } { key1: 3, key2: 2 }
// Explanation: 'b' holds the same reference as 'a', so modifying 'a' affects 'b'.

let animal = {moves: true};

let rabbit = {eats:true};

rabbit.__proto__ = animal; // Sets 'animal' as the parent of 'rabbit'

// Now 'rabbit' inherits properties from 'animal'
console.log("Does rabbit eat?", rabbit.eats);   // true (Own property)
console.log("Does rabbit move?", rabbit.moves); // true (Inherited from animal)

// Explanation:
// When we ask for 'rabbit.moves', JS checks 'rabbit'. It's not there.
// Then it follows the '__proto__' link to 'animal' and finds it there.

// ---------------------------------------------------------
// THE CONNECTION: Function Prototypes vs __proto__
// ---------------------------------------------------------

// 1. The Constructor Function (The Factory)
function Bird(name) {
    this.name = name;
}

// 2. The Function Prototype (The Blueprint)
Bird.prototype.fly = function() {
    console.log(this.name + " is flying!");
};

// 3. The 'new' Keyword (The Automation)
let parrot = new Bird("Polly");

// HERE IS THE SECRET LINK:
// When you ran 'new Bird', JavaScript secretly did this:
// parrot.__proto__ = Bird.prototype;

console.log(parrot.__proto__ === Bird.prototype); // true
// Proof: The object's internal parent (__proto__) IS the function's blueprint (prototype).


// what this means:

let dog = {barks: true
};  

let bird = {flies: true
};


// SYNTAX RULE: Child.__proto__ = Parent;

// 1. The object on the LEFT is the CHILD (It receives traits).
// 2. The object on the RIGHT is the PARENT (It gives traits).

dog.__proto__ = bird; 
// Result: 'dog' is the Child, 'bird' is the Parent.
// 'dog' now inherits properties from 'bird'.

console.log("Can dog fly?", dog.flies); // true (Inherited from bird)

// ---------------------------------------------------------
// CONCEPT: Prototypal Inheritance (The Prototype Chain)
// ---------------------------------------------------------
// The mechanism we are using is called "Prototypal Inheritance".
// Unlike other languages with Classes, JS objects inherit directly from other objects.

// SCENARIO: Reversing the Relationship (Bird becomes Child, Dog becomes Parent)
// To swap them, we must break the existing link first to avoid a "Cycle" (Infinite Loop).

// 1. Break the old link (Dog is no longer the child)
dog.__proto__ = null;

// 2. Create the new link (Bird becomes the child of Dog)
bird.__proto__ = dog;

console.log("Can bird bark?", bird.barks); // true (Inherited from dog)
console.log("Can dog fly?", dog.flies);    // undefined (Dog is now the Parent)

// ---------------------------------------------------------
// CONCEPT: Scope (Global vs Local)
// ---------------------------------------------------------

// 1. Global Scope
// Defined OUTSIDE any function. Visible everywhere.
var globalMessage = "I am visible everywhere!";

function scopeTest() {
    // 2. Local Scope
    // Defined INSIDE a function. Visible ONLY here.
    var localSecret = "I am a secret inside this function";

    // We can access Global variables inside here (Looking out the window)
    console.log("Inside function:", globalMessage); 
    console.log("Inside function:", localSecret);
}

scopeTest();

console.log("Outside function:", globalMessage); // Works

// console.log("Outside function:", localSecret); 
// ERROR: localSecret is not defined.
// REASON: The variable was destroyed when the function finished. The outside cannot see inside.

// ---------------------------------------------------------
// CONCEPT: The 'return' Statement
// ---------------------------------------------------------

// A function is like a machine. You put data in, and 'return' sends the result out.

function buyMilk(money) {
    var price = 10;
    
    // 1. Return stops execution immediately
    if (money < price) {
        return "Not enough money"; 
    }
    
    var change = money - price;
    
    // 2. Return sends a value back to the caller
    return change; 
    
    console.log("This code is UNREACHABLE and will never run");
}

var myChange = buyMilk(20); // The function runs, returns 10, and assigns it here.
console.log("My change:", myChange); // Output: 10

// 3. What happens if you don't write 'return'?
function noReturn() { console.log("I just do work"); }
console.log("Result of noReturn:", noReturn()); // Output: undefined


// ---------------------------------------------------------
// CONCEPT: Closure (The "Backpack")
// ---------------------------------------------------------

function welcome(name) {
    // 1. Local Scope Created
    var greeting = "Welcome! " + name;
    
    // 2. Inner Function Defined
    var message = function() {
        // This function uses 'greeting' from the parent.
        // Because of this, JS creates a "Closure" (a preserved link).
        console.log(greeting);
    }
    
    // 3. Return the Inner Function
    return message; 
    // NORMALLY: Local variables like 'greeting' are destroyed here.
    // EXCEPTION: Because 'message' is returned and it needs 'greeting', 
    // JavaScript SAVES 'greeting' in a special memory space (Closure).

}

var greetFunc = welcome("Alice");
// At this point:
// 'welcome' has finished running.
// 'greetFunc' now holds the 'message' function.
// 'greetFunc' ALSO holds a hidden link to the variable 'greeting'.

greetFunc(); // Output: Welcome! Alice

// ANSWER TO YOUR QUESTION:
// How can it access the local var? 
// Because the function carried the variable out with it in its "Closure".

// ---------------------------------------------------------
// MEMORY ALLOCATION BREAKDOWN (Stack vs Heap)
// ---------------------------------------------------------

// 1. Line 241: var greetFunc = ...
//    - WHERE: Global Scope (Global Memory).
//    - WHAT: A variable is created waiting to hold an address.

// 2. Line 241: ... = welcome("Alice");
//    - WHERE: The Stack (Temporary Memory).
//    - WHAT: A new "Stack Frame" (Execution Context) is created. 
//      This is a temporary room just for this function call.

// 3. Line 225: var greeting = ...
//    - WHERE: Inside that Stack Frame (Temporary).
//    - WHAT: Space is allocated for the string "Welcome! Alice".

// 4. Line 228: var message = function() { ... }
//    - WHERE: The Heap (Long-term Memory).
//    - WHAT: Function definitions are objects, so they live in the Heap.

// 5. THE CLOSURE MOMENT (Line 235: return message;)
//    - WHERE: The Heap (Closure Scope).
//    - WHAT: The JS Engine sees that 'message' needs 'greeting'.
//      It moves 'greeting' from the dying Stack Frame into a permanent "Closure" box in the Heap.

// 6. After Line 241 finishes:
//    - The Stack Frame for 'welcome' is DESTROYED. (The local 'greeting' is gone).
//    - BUT, the 'greeting' in the Heap (Closure) remains alive, attached to 'greetFunc'.

// ---------------------------------------------------------
// DEEP DIVE: The Engine, Addresses, and The Heap
// ---------------------------------------------------------
// Q1: Is a new memory address created for 'greeting' in the Stack?
// A: YES. Every time 'welcome()' is called, a new Stack Frame is pushed.
//    Inside that frame, a specific memory slot (address) is reserved for 'greeting'.

// Q2 & Q3: Who allocates space and assigns addresses?
// A: The JavaScript Engine (e.g., V8 in Chrome).
//    - It acts as the manager. It can REUSE addresses. Once a function finishes,
//      its memory space is freed. The next function call might use the exact same address.

// Q4: Why does the function on Line 228 go to the Heap?
// A: Because Functions are OBJECTS in JavaScript.
//    - STACK: For simple data (Numbers, Booleans) and References (Pointers).
//    - HEAP:  For complex data (Objects, Functions) that need to survive longer.

// Q5 & Q6: What is Closure and is it in the Heap?
// A: Closure is the "Backpack" of data an inner function holds onto.
//    - DOES IT LIVE IN THE HEAP? YES.
//    - Why? The Stack Frame dies. To save 'greeting', the Engine moves it to the Heap.

// ---------------------------------------------------------
// TEST YOUR UNDERSTANDING: The "Double Closure" Puzzle
// ---------------------------------------------------------

function createBankVault() {
    var balance = 100; // Local variable in Stack Frame

    return function withdraw() {
        balance = balance - 10;
        console.log("Current Balance:", balance);
    };
}

var myVault = createBankVault();  // Call 1
var yourVault = createBankVault(); // Call 2

console.log("--- Transaction 1 ---");
myVault(); 

console.log("--- Transaction 2 ---");
myVault(); 

console.log("--- Transaction 3 ---");
yourVault(); 

// QUESTION 1: What are the three outputs?
// QUESTION 2: Does 'yourVault' share the same 'balance' variable as 'myVault'? 
//             (Hint: Did they share the same Stack Frame when created?)

// Return function Explanation:

function modifyItems() {
    var items = 0; // PRIVATE variable (Hidden in Closure)

    // We return an OBJECT containing multiple functions.
    // These functions act as the "Public Interface" to the private data.
    return {
        add: function(){
            console.log("Adding item to cart!");
            items++; // Modifies the SHARED private variable
        },

        getCount: function(){
            return "items in cart=" + items; // Reads the SHARED private variable
        
        }
    }
}

var cart = modifyItems(); 
// 'cart' is now an object: { add: [Function], getCount: [Function] }
// var cart = {
//     add: function(){...},
//     getCount: function(){...}
// }

// here items is closure variable, it is private and can only be accessed by the functions inside the object we returned.

console.log(cart);

// USAGE:
cart.add(); // Output: Adding item to cart!
cart.add(); // Output: Adding item to cart!

console.log(cart.getCount()); // Output: items in cart=2

// PROOF OF PRIVACY:
// console.log(cart.items); // undefined
// We cannot touch the 'items' variable directly. We MUST use the methods provided.

// ---------------------------------------------------------
// ANSWER: Where is 'items' stored EXACTLY?
// ---------------------------------------------------------
// 1. INITIAL CREATION (Stack):
//    When 'modifyItems()' runs, 'items' is initially created in the Stack Frame.

// 2. THE MOVE (Heap):
//    The JS Engine detects that the returned functions ('add', 'getCount') need 'items'.
//    To prevent 'items' from being deleted when the Stack Frame dies, the Engine 
//    moves 'items' into a "Closure Scope" object located in the HEAP.

// 3. THE RESULT:
//    'items' lives in the HEAP, safe and sound, linked exclusively to the 'cart' methods.

// ---------------------------------------------------------
// MEMORY CHEAT SHEET: Stack vs Heap
// ---------------------------------------------------------

// 1. THE STACK (The "Scratchpad")
//    - Purpose: Execution context, keeping track of where we are in the code.
//    - Content: Primitive values (numbers, booleans), local variables, pointers.
//    - Behavior: LIFO (Last In, First Out).
//    - Lifespan: Temporary. Cleared immediately when the function returns.
//    - Speed: Very Fast.

// 2. THE HEAP (The "Storage Room")
//    - Purpose: Storing complex data structures.
//    - Content: Objects, Arrays, Functions, and CLOSURES.
//    - Behavior: Unstructured memory pool.
//    - Lifespan: Long-term. Cleared only by Garbage Collection when no longer needed.
//    - Speed: Slower allocation than Stack.