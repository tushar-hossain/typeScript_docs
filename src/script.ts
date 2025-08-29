const country = "Bangladesh";
console.log(country);
// console.log("error fixed");

// type basics
// let palyerName = "mashrafi";

// palyerName = 34;

// console.log(palyerName);

// function multiply(a: number, b: number) {
//   return a * b;
// }

// console.log(multiply(2, 5));
// console.log(multiply("tushar", 5));

// array
// let fruits = ["apple", "orange", "pineapple"];

// fruits.push("banana");
// fruits.push(45)

// let mixed = [45, "orange", true];

// mixed.push(12);
// mixed.push("apple");
// mixed.push(false);
// mixed.push({
//   name: "tushar",
// });

// const person = {
//   name: "mashrafi",
//   age: 35,
//   isCaptain: true,
// };

// person.country = "bangladesh";

// Explicit & Union Types

// let a: string;
// a = "tushar";
// a=5

// type aliases

type Employee = {
  id: number;
  name: string;
  retire: (date: Date) => void;
};

let employee: Employee = {
  id: 1,
  name: "tushar",
  retire: (date) => {
    console.log(date);
  },
};

// console.log(employee.name);

// Union and intersections

function kgToLbs(weight: number | string): number {
  if (typeof weight === "number") {
    return weight * 2.2;
  } else {
    return parseInt(weight) * 2.2;
  }
}

// console.log(kgToLbs(10));
// console.log(kgToLbs("10"));

// Intersection
type Dragable = {
  drag: () => void;
};
type Resize = {
  size: () => void;
};

type UIwidget = Dragable & Resize;

let textBox: UIwidget = {
  drag: () => {},
  size: () => {},
};

// Literal (exact | specific value)

type Quantity = 50 | 100;
let quantity: Quantity = 100;

type Metric = "cm" | "inch";
let metric: Metric = "cm";
