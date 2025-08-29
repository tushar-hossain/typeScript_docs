# 📘 TypeScript

## Link https://www.typescriptlang.org/

# 1. Type Annotation

👉 Why?
Type annotations make your code safer by explicitly telling the compiler what type a variable should hold. This prevents bugs.

## Array & Tuple

Used to define collections with strict types.

```
let numbers: number[] = [1, 2, 3]; // only numbers
let person: [string, number] = ["Alice", 25]; // fixed type order
```

## Any

Use when you don’t know the type (not recommended).

```
let data: any = "Hello";
data = 42; // allowed, but risky
```

## Void

Used for functions that don’t return anything.

```
function logMessage(): void {
console.log("Just logging...");
}
```

## Null & Undefined

Explicitly represent absence of value.

```
let n: null = null;
let u: undefined = undefined;
```

## Type Inference

TS automatically detects types. Saves effort.

```
let name = "Bob"; // inferred as string
```

# 2. Functions

👉 Why?
Type annotations in functions help ensure correct parameters and return values.

## Function Type

```
let add: (a: number, b: number) => number;
add = (x, y) => x + y;
```

## Optional & Default Parameters

```
function greet(name: string, age?: number) {
console.log(`Hello ${name}, Age: ${age ?? "N/A"}`);
}

function multiply(a: number, b: number = 2) {
return a \* b;
}
```

## Return Type

```
function getName(): string {
return "Alice"; // ensures string return
}
```

## Arrow Function

```
const square = (n: number): number => n \* n;
```

## Never Return

Used when function never completes (errors, infinite loop).

```
function throwError(message: string): never {
throw new Error(message);
}
```

# 3. Object Types & Type Aliases

👉 Why?
Objects need structure; type aliases allow reusability.

```
type Person = { name: string; age: number; };
let user: Person = { name: "Bob", age: 30 };
```

## Complex Object

```
type Employee = {
id: number;
details: Person;
};
```

## Optional Properties

```
type Car = { brand: string; model?: string };
let c1: Car = { brand: "Tesla" };
```

# 4. Interface vs Type Aliases

👉 Why?
Both describe shapes of objects, but:

### . Interface → best for extending and class contracts.

### . Type → best for unions & advanced types.

```
interface IUser { name: string; }
type TUser = { name: string; };

interface Admin extends IUser { role: string; }
```

# 5. Advanced Types

👉 Why?
Helps in building flexible, reusable type systems.

## Union (either/or)

```
type ID = string | number;
```

## Intersection (combine)

```
type Person = { name: string };
type Employee = { id: number };
type Staff = Person & Employee;
```

## Literal Types (strict values only)

```
type Direction = "up" | "down";
let move: Direction = "up";
```

## Type Narrowing

```
function printId(id: string | number) {
if (typeof id === "string") console.log(id.toUpperCase());
}
```

## Type Guards

```
function isString(x: unknown): x is string {
return typeof x === "string";
}
```

# 6. Classes & Inheritance

👉 Why?
OOP in TypeScript allows better structure and reusability.

## Class with modifiers

```
class Person {
public name: string;
private age: number;
protected email: string;

constructor(name: string, age: number, email: string) {
this.name = name;
this.age = age;
this.email = email;
}
}
```

## Inheritance

```
class Animal { constructor(public name: string) {} }
class Dog extends Animal {
bark() { console.log("Woof!"); }
}
```

## Implements

```
interface Drivable { drive(): void; }
class Car implements Drivable {
drive() { console.log("Driving..."); }
}
```

# 7. Generics

👉 Why?
Make code reusable for multiple data types.

## Generic Function

```
function identity<T>(value: T): T {
return value;
}
let num = identity<number>(42);
```

## Constraint

````
function getLength<T extends { length: number }>(item: T): number {
return item.length;
}
```

## Real World
````

function fetchData<T>(url: string): Promise<T> {
return fetch(url).then(res => res.json());
}

```

# 8. Enums

👉 Why?
Represent fixed sets of constants.

## Numeric Enum

```

enum Direction { Up, Down, Left, Right }
let d = Direction.Up;

```

## String Enum

```

enum Status { Success = "SUCCESS", Fail = "FAIL" }

Const Enum (faster, inline)

const enum Colors { Red, Green }
let c: Colors = Colors.Red;

```

# 9. Modules & Namespaces

👉 Why?
Organize code, avoid conflicts, and reuse modules.

## Export / Import

```

// math.ts
export function add(a: number, b: number) { return a + b; }
// app.ts
import { add } from "./math";

```

## Namespace (older style)

```

namespace Utils {
export function log(msg: string) {
console.log(msg);
}
}
Utils.log("Hello");

```

```
