"use strict";

// ---------- Task 1 ----------
const result = 5 + 5 + "5";
console.log(result);
console.log(typeof result);

// ---------- Task 2 ----------
const email = "user@example.com";
const includesAt = email.includes("@");
const emailLength = email.length;

console.log(`Email contains '@': ${includesAt}`);
console.log(`Email length: ${emailLength}`);

// ---------- Task 3 ----------
const word1 = "My";
const word2 = "name";
const word3 = "is";

let fullName = word1 + " " + word2 + " " + word3 + " ";
fullName += "Viktor";

console.log(fullName);

// ---------- Task 4 ----------
const userName = "Олександро";
const payment = 300;
alert(`Дякуємо, ${userName}! До сплати ${payment} гривень.`);
