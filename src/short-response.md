# Section 2 — Short Response

Write your responses directly in this file. Follow markdown formatting guidelines. Check the rubric.md file to see how your short responses will be graded. 

As a quick guide, check the following before submitting:
- [] Answered all parts of every question
- [] No typos or grammar mistakes (use grammarly!)
- [] Accurately uses relevant technical terminology
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Responses are concise and easy to comprehend

---

## Question 1

In your own words, explain what does _encapsulation_ refer to? Why is this concept beneficial when programming? 

Provide a code snippet to illustrate _encapsulation_.

## Response 1
**Encapsulation** refers to the building of data and methods inside an object. This concept is beneficial when programming because it allows us to **separate and protect data** from outside accessibility that would otherwise make the program less predictable.
```js
class SoccerPlayer{
  // Private data cannot be directly accessed
  #skills = 75;

  // Public methods
  dribble(){
    if(this.#skills > 90){
      return `You are insane!`;
    } else {
      return `Train more!`;
    }
  }
  
  // Only way to modify a private property is through a method
  train(amount){
    this.skills += amount;
  }
}
```

---

## Question 2

Explain what the `this` keyword is. Why is the `this` keyword useful?

In the code snippet below, what does `this` refer to?

```js
class Counter {
	constructor() {
		this.count = 0;
	}
  increment() {
    this.count++;
  }
}

const counterA = new Counter();
const counterB = new Counter();

counterA.increment();
counterA.increment();
counterA.increment();

counterB.increment();

console.log(counterA.count);
console.log(counterB.count);
```

## Response 2
The `this` keyword refers to the current instance of the **class** or **object**. The keyword is useful because it allows code to be reusable despite having new values. It will only use the currently assigned values, **not previous ones**. In the code example, the `this` keyword refers to the property `count = 0`. This means each time the class `Counter` is assigned to a new variable, each variable will have its own unique instance. 

---

## Question 3

In your own words, explain what **polymorphism** means in OOP. Provide an example in code that demonstrates polymorphism.

## Response 3
**Polymorphism** in OOP means the same method name but may also have different uses across **classes** or **objects**.
```js
class Keyboard{
  typing(){
    return `Clicky click clack!`;
  } // "Clicky click clack!"
}

class rgbKeyboard extends Keyboard{
  typing(){
    return `${super.typing()} BUT COOLER!`;
  } // "Clicky click clack! BUT COOLER"
}

class Laptop{
  typing(){
    return 'Wow there is no spring on this keyboard!';
  }
}
```
The methods have the same name, but are used to output different values. Even when a new class is made in `Laptop`, the `typing()` method is used but are is different to the previous `typing()` methods. Same same, BUT different.

---

## Question 4

You're building a game where players can raise different digital pets: Cats, Dogs, and Birds. All pets have have a `name`, `energy` level, and `happiness` level and can all `sleep`. Cats have the ability to `hunt`, dogs have the ability to `chase`, and birds have the ability to `fly`.

**Part A:** Describe in words how you would use inheritance to organize these classes.

**Part B:** Explain one advantage of using inheritance here instead of creating three completely separate classes.

## Response 4
- Inheritance here is very straightforward. Each class of `Cat`, `Dog`, and `Bird` can all inherit the same properties of `name`, `energy`, and `happiness`. They would also have the same method in `sleep()`. And what are they similar in? They are animals. So they would inherit these properties and method from a **superclass** called `Animal`. Here is an example of how the code would look: 
```js
class Animal {
  constructor(name, energy, happiness){
    this.name = name;
    this.energy = energy;
    this.happiness = happiness;
  }

  sleep(){
    return `${this.name} is sleeping...`
  }
}

// The subclasses will inherit all the properties and values from Animal, but they all have their own unique abilities
class Cat extends Animal{
  hunt(){
  }
}

class Dog extends Animal{
  chase(){
  }
}

class Bird extends Animal{
  fly(){
  }
}
```
- One advantage of using inheritance is cleaner code, though I did use 3 different classes; they were only made to have their own unique abilities. Instead of rewriting the `constructor()` and the method `sleep()`, you can simply inherit all of it with a simple `extends` keyword.