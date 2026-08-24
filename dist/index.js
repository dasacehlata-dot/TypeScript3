"use strict";
function Dictionary() {
    let keyValue;
    let valueValue;
    let descriptionValue;
    return {
        get key() {
            return keyValue;
        },
        set key(value) {
            keyValue = value;
        },
        get value() {
            return valueValue;
        },
        set value(value) {
            valueValue = value;
        },
        get description() {
            return descriptionValue;
        },
        set description(value) {
            descriptionValue = value;
        }
    };
}
const term1 = Dictionary();
term1.key = "TypeScript";
term1.value = 2026;
term1.description = "Мова програмування, заснована на JavaScript.";
console.log("Ключ:", term1.key);
console.log("Значення:", term1.value);
console.log("Опис:", term1.description);
const term2 = Dictionary();
term2.key = 1;
term2.value = "Generic";
term2.description = true;
console.log("Ключ:", term2.key);
console.log("Значення:", term2.value);
console.log("Опис:", term2.description);
class UserData {
    constructor(...values) {
        this.values = values;
    }
    *generator() {
        for (const value of this.values) {
            if (!isNaN(Number(value))) {
                console.error("Помилка: введено числове значення:", value);
                return;
            }
            yield value;
        }
    }
}
const userData = new UserData("Анастасія", "TypeScript", "Програмування", "20");
const generator = userData.generator();
for (const value of generator) {
    console.log("Значення:", value);
}
