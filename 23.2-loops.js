for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
  
  for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
      console.log(i);
    }
  }
  
  let i = 1;
  while (i <= 20) {
    if (i % 2 !== 0) {
      console.log(i);
    }
    i++;
  }
  
  let j = 5;
  do {
    console.log(j);
    j--;
  } while (j >= 1);
  
  let sum = 0;
  for (let i = 1; i <= 50; i++) {
    sum += i;
  }
  console.log(sum);
  
  let number = 5;
  let factorial = 1;
  for (let i = 1; i <= number; i++) {
    factorial *= i;
  }
  console.log(factorial);
  
  let names = ["Arjun", "Meera", "Karan"];
  for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
  }
  
  let message = "Hello";
  let index = 0;
  while (index < message.length) {
    console.log(message[index]);
    index++;
  }
  
  for (let i = 10; i >= 1; i--) {
    console.log(i);
  }
  
  let pattern = "";
  for (let i = 1; i <= 3; i++) {
    pattern += "*";
    console.log(pattern);
  }
  
  let fruits = ["Mango", "Banana", "Apple"];
  for (let fruit of fruits) {
    console.log(fruit);
  }
  
  let person = { name: "Raj", age: 28, city: "Delhi" };
  for (let key in person) {
    console.log(key + ": " + person[key]);
  }
  
  let nums = [12, 34, 7, 99, 3];
  let max = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > max) {
      max = nums[i];
    }
  }
  console.log(max);
  
  let word = "hello";
  let reversed = "";
  for (let i = word.length - 1; i >= 0; i--) {
    reversed += word[i];
  }
  console.log(reversed);
  
  let input = "education";
  let count = 0;
  for (let char of input.toLowerCase()) {
    if ("aeiou".includes(char)) {
      count++;
    }
  }
  console.log(count);
  