
// 1. Multiply three numbers
function multiply(num1, num2, num3) {
    return num1 * num2 * num3;
}

console.log(multiply(2, 3, 4));


// 2. Convert minutes to seconds
const convertToSeconds = function(minutes) {
    return minutes * 60;
};

console.log(convertToSeconds(5));


// 3. Convert Fahrenheit to Celsius
function fahrenheitToCelsius(temperature) {
    return (temperature - 32) * 5 / 9;
}

console.log(fahrenheitToCelsius(68));


// 4. Reverse a string
function reverseString(sentence) {
    return sentence.split("").reverse().join("");
}

console.log(reverseString("Javascript"));


// 5. Count vowels in a string
function countVowels(sentence) {
    let count = 0;
    const vowels = "aeiou";

    for (let letter of sentence.toLowerCase()) {
        if (vowels.includes(letter)) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("Javascript"));


// 6. Check if a number is prime
function isPrime(number) {
    if (number <= 1) {
        return false;
    }

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return false;
        }
    }

    return true;
}

// Test with 4 numbers
console.log(isPrime(2));
console.log(isPrime(4));
console.log(isPrime(7));
console.log(isPrime(9));
