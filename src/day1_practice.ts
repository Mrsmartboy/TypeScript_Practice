// 1) Declare variables with explicit types
const full_name: string = "Joseph Ganjayela";
const score: number = 20;
const is_enrolled: boolean = true;
const nothing_here: null = null;
// if you want "undefined", prefer let so you can set it later
let not_defined_yet: undefined = undefined;

// 3) Arrays, tuple, and reduce (declare BEFORE using)
const list_of_strings: Array<string> = ["apple", "banana", "cherry"];
const person: [string, number, boolean] = ["Joseph", 20, true];
const list_of_integers: number[] = [10, 20, 30, 40, 50];
const total_marks = list_of_integers.reduce((acc, cur) => acc + cur, 0);

// Now it's safe to use everything
console.log(
  full_name,
  score,
  is_enrolled,
  nothing_here,
  not_defined_yet,
  list_of_integers,
  list_of_strings,
  person
);

console.log(greet(full_name));
console.log(`Total Marks: ${total_marks}`);

// 2) A typed function
function greet(name: string): string {
  return `Hello, ${name}!`;
}


// 3) Intentional error demo (uncomment to test the compiler)
// const bad: number = "oops";

// 4) Mini task: create a typed object

type Student = {
    id: number;
    name: string;
    active?: boolean;
}

const s1: Student = { id: 1, name: "Joseph", active: true };
const s2: Student = { id: 2, name: "Alice" }; 
console.log(s1, s2);

// 5) Import and use functions from other files
import { sum } from "./utils/sum";
import { multiply } from "./utils/multiply";

console.log(sum(5, 10));
console.log(multiply(5, 110));
