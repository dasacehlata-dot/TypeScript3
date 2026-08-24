"use strict";
function createDictionary(key, value, description) {
    let definition = {
        key,
        value,
        description
    };
    return {
        get key() {
            return definition.key;
        },
        set key(newKey) {
            definition.key = newKey;
        },
        get value() {
            return definition.value;
        },
        set value(newValue) {
            definition.value = newValue;
        },
        get description() {
            return definition.description;
        },
        set description(newDescription) {
            definition.description = newDescription;
        }
    };
}
const react = createDictionary("React", "JavaScript", "Бібліотека для створення користувацьких інтерфейсів.");
const typescript = createDictionary("TypeScript", true, "Типізована мова програмування на основі JavaScript.");
const generic = createDictionary(1, "Generic", "Механізм TypeScript для роботи з різними типами даних.");
console.log("=== ЗАВДАННЯ 2 ===");
console.log("Ключ:", react.key);
console.log("Значення:", react.value);
console.log("Опис:", react.description);
console.log("Ключ:", typescript.key);
console.log("Значення:", typescript.value);
console.log("Опис:", typescript.description);
console.log("Ключ:", generic.key);
console.log("Значення:", generic.value);
console.log("Опис:", generic.description);
react.value = "TypeScript";
console.log("Після зміни значення:");
console.log(react);
class UserData {
    constructor(...values) {
        this.values = values;
    }
    *getValues() {
        for (const value of this.values) {
            yield value;
        }
    }
    checkValues() {
        console.log("=== ЗАВДАННЯ 3 ===");
        try {
            for (const value of this.getValues()) {
                if (value.trim() !== "" && !isNaN(Number(value))) {
                    throw new Error(`Користувач ввів числове значення: ${value}`);
                }
                console.log("Значення:", value);
            }
            console.log("Перевірка завершена.");
        }
        catch (error) {
            console.error("Помилка:", error);
        }
    }
}
const user1 = new UserData("React", "TypeScript", "JavaScript", "HTML");
user1.checkValues();
const user2 = new UserData("React", "TypeScript", "123", "JavaScript");
user2.checkValues();
