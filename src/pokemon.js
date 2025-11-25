class Pokemon {
    #health = 100;
    #level = 1;

    static allPokemon = [];

    constructor(name, type) {
        this.name = name;
        this.type = type;
        Pokemon.allPokemon.push(this);
    }

    levelUp() {
        this.#level++;
        this.#health += 10;
        console.log(`${this.name} leveled up to level ${this.#level}!`);
    }

    getLevel() {
        return this.#level;
    }

    isFainted() {
        return this.#health <= 0;
    }

    reduceHealth(amount) {
        this.#health -= amount;
    }

    getHealth() {
        return this.#health;
    }

    attack(targetPokemon) {
        targetPokemon.reduceHealth(10 * this.#level);
        console.log(`${this.name} attacked ${targetPokemon.name}!`);
    }

    static getTotalPokemon() {
        return Pokemon.allPokemon.length;
    }

    static findByName(name) {
        return Pokemon.allPokemon.find((pokemon) => pokemon.name === name);
    }
}

// TEST YOUR CODE HERE
// const charizard = new Pokemon('Charizard', 'Fire');
// const squirtle = new Pokemon('Squirtle', 'Water');
// console.log('=================================');

// // 1. Checking instance properties
// console.log(charizard); // Pokemon { name: "Charizard", type: "Fire" }
// console.log(squirtle); // Pokemon { name: "Squirtle", type: "Water" }
// console.log('=================================');

// // 2. Leveling up a Pokemon
// squirtle.levelUp(); // Squirtle leveled up to level 2!
// squirtle.levelUp(); // Squirtle leveled up to level 3!
// squirtle.levelUp(); // Squirtle leveled up to level 4!
// console.log('=================================');

// // 3. Checking the level
// console.log(squirtle.getLevel()); // 2
// // OR if you use the get syntax
// // console.log(squirtle.level); // 2
// console.log('=================================');


// // 4. Checking on health
// console.log(squirtle.getHealth());   // Should be 100
// // OR if you use the get syntax
// // console.log(squirtle.health);   // Should be 100
// console.log('=================================');


// // 5. Attacking until one faints
// while (!charizard.isFainted()) {
//     squirtle.attack(charizard);
// }
// console.log("Squirtle has fainted!");
// console.log('=================================');


// // 6. Finding a Pokemon instance
// console.log(Pokemon.findByName("Charizard")); // Pokemon { name: "Charizard", type: "Fire" }
// console.log('=================================');


// // 7. Viewing count of all Pokemon
// console.log("Total Pokemon:", Pokemon.getTotalPokemon()); // 2
// console.log('=================================');

// DO NOT REMOVE
module.exports = { Pokemon };
