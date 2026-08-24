// ===============================
// ЗАВДАННЯ 2
// Generic function — словник термінів
// ===============================

function Dictionary<K, V, D>() {
    let keyValue: K;
    let valueValue: V;
    let descriptionValue: D;

    return {
        get key(): K {
            return keyValue;
        },

        set key(value: K) {
            keyValue = value;
        },

        get value(): V {
            return valueValue;
        },

        set value(value: V) {
            valueValue = value;
        },

        get description(): D {
            return descriptionValue;
        },

        set description(value: D) {
            descriptionValue = value;
        }
    };
}


// Створюємо словник
const term1 = Dictionary<string, number, string>();

term1.key = "TypeScript";
term1.value = 2026;
term1.description = "Мова програмування, заснована на JavaScript.";

console.log("Ключ:", term1.key);
console.log("Значення:", term1.value);
console.log("Опис:", term1.description);


// Інший тип даних
const term2 = Dictionary<number, string, boolean>();

term2.key = 1;
term2.value = "Generic";
term2.description = true;

console.log("Ключ:", term2.key);
console.log("Значення:", term2.value);
console.log("Опис:", term2.description);


// ===============================
// ЗАВДАННЯ 3
// Генератор
// ===============================

class UserData {
    private values: string[];

    constructor(...values: string[]) {
        this.values = values;
    }

    *generator(): Generator<string> {
        for (const value of this.values) {
            if (!isNaN(Number(value))) {
                console.error("Помилка: введено числове значення:", value);
                return;
            }

            yield value;
        }
    }
}


// Створюємо екземпляр класу
const userData = new UserData(
    "Анастасія",
    "TypeScript",
    "Програмування",
    "20"
);


// Перевіряємо значення
const generator = userData.generator();

for (const value of generator) {
    console.log("Значення:", value);
}