let a = 5;
let b = 3;

a = a ^ b; // a now becomes 6 (binary 110)
b = a ^ b; // b now becomes 5 (binary 101)
a = a ^ b;
console.log(a); // 3
console.log(b); // 5
