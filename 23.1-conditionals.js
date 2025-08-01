let num1 = -5;
if (num1 >= 0) {
  console.log("Positive");
} else {
  console.log("Negative");
}

let num2 = 4;
if (num2 % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}

let age = 67;
if (age < 18) {
  console.log("Minor");
} else if (age < 60) {
  console.log("Adult");
} else {
  console.log("Senior Citizen");
}

let year = 2024;
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log("Leap Year");
} else {
  console.log("Not a Leap Year");
}

let a = 25;
let b = 30;
if (a > b) {
  console.log(a);
} else {
  console.log(b);
}

let marks = 85;
if (marks >= 90) {
  console.log("A");
} else if (marks >= 75) {
  console.log("B");
} else if (marks >= 60) {
  console.log("C");
} else {
  console.log("F");
}

let n = 15;
if (n % 3 === 0 && n % 5 === 0) {
  console.log("Divisible by both 3 and 5");
} else {
  console.log("Not divisible by both");
}

let str = "";
if (str.length === 0) {
  console.log("Empty String");
} else {
  console.log("Not Empty");
}

let dayNum = 3;
switch (dayNum) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  case 6: console.log("Saturday"); break;
  case 7: console.log("Sunday"); break;
  default: console.log("Invalid Day");
}

let letter = 'e';
switch (letter) {
  case 'a':
  case 'e':
  case 'i':
  case 'o':
  case 'u':
    console.log("Vowel");
    break;
  default:
    console.log("Not a vowel");
}

let weather = "rainy";
switch (weather) {
  case "sunny":
    console.log("T-shirt");
    break;
  case "rainy":
    console.log("Raincoat");
    break;
  case "cold":
    console.log("Jacket");
    break;
  default:
    console.log("Check weather again");
}

let day = "Sunday";
switch (day) {
  case "Saturday":
  case "Sunday":
    console.log("Weekend");
    break;
  default:
    console.log("Weekday");
}

let password = "secure123";
if (password.length >= 8) {
  console.log("Strong password");
} else {
  console.log("Weak password");
}

let str1 = "Hello";
let str2 = "hello";
if (str1.toLowerCase() === str2.toLowerCase()) {
  console.log("Strings are equal");
} else {
  console.log("Strings are not equal");
}

let checkNum = 45;
if (checkNum >= 10 && checkNum <= 100) {
  console.log("In range");
} else {
  console.log("Out of range");
}
