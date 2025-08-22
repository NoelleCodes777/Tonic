class BankAccount{

    #balance = 0;

    deposit(amount){

        if (amount > 0){

            this.#balance =+ amount;
        }
    }

    getBalance(){
        return this.#balance;
    }
}

class Animal{

    constructor(name){

        this.name = name;
    }

    speak(){
        console.log(`${this.name} makes a sound`)
    }
}

class Dog extends Animal{

    speak(){

        console.log(`${this.name} barks`)
    }
}


class Shape{

    calculateArea(){
        throw new Error("must implement")
    }
}

class Circle extends Shape{

    constructor(radius){

        super();
        this.radius = radius;
    }
    calculateArea(){
        return Math.PI * this.radius * this.radius;
    }

}

class Car{

    startEngine(){

        this._igniteEngine();
        this._warmUpEngine();
        console.log("car started")
    }
}