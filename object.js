// Encapsulation

class BankAccount {

    #balance = 0;

    deposit(amount){

        if(amount > 0){
            this.#balance +=  amount;
        }
    }

    getBalance(){
        return this.#balance;
    }
}


// Inheritance

class Animal{

    constructor(name){

        this.name = name;
    }
    speak(){
        console.log(`${this.name} makes a sound`);

    }
}

class Dog extends Animal{

    speak(){

        console.log(`${this.name} barks`)
    }
}

// Polymorphism

class Shape{

    calculateArea(){
        throw new Error("Must implement calculateArea method");
    }
}

class Circle extends Shape {

    constructor(radius){
        super();
        this.radius = radius;

    }

    calculateArea(){
        return Math.PI * this.radius * this.radius;
    }
}

class Rectangle extends Shape{

    constructor(width, height){

        super();
        this.width = width;
        this.height = height;
    }

    calculateArea(){
        return this.width * this.height;
    }
}

// Abstraction

class Car {

    startEngine(){
        this._igniteEngine();
        this._warmUpEngine();
        console.log("car started!");
    }
}



// unit testing


function add(a, b){

    return a + b;
}

function testAdd(){

    assert(add(2.3)=== 5, "add(2,3) should equal 5");
}