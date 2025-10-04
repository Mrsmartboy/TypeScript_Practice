/**
 * Day-2 Exercises
 * Recommended: run with a watch command and fix the ❌ lines one by one.
 */

// A) annotate these correctly (replace 'any' with the right basic type)
const instituteName: string = "CodegnanDestination";    // string
const enrolledStudents:number =150; // number
const cameraRequired:boolean = true; // boolean
let unsetValue:undefined = undefined; // undefined
const emptySlot:null = null; // null

console.log({instituteName, enrolledStudents, cameraRequired, unsetValue, emptySlot});


// B) make a literal type and use it
type examMode = "online" | "offline";

const currentExamMode:examMode = "online";
const mode:examMode = "offline";
// const nextMode:examMode = "hybrid"; // error

console.log({currentExamMode, mode});



// C) write a function that returns a string every time

function formatScore(name:string, score:number):string {
  return `${name} scored ${score} points.`;
}

console.log(formatScore("Alice", 90));


// D) union + narrowing: accept 'number | string' for percentages

function normalizePercent(p: number | string): number {
  if (typeof p === "string") {
    const trimmed = p.trim().replace("%", "");
    const parsed = Number(trimmed);
    if (Number.isNaN(parsed)) throw new Error("Invalid percent string");
    return parsed;
  }
  return p;
}

console.log(normalizePercent(85));
console.log(normalizePercent("90%"));

// E) null vs undefined: write a safe getter
function safeLen(s?: string | null): number {
    if (s == null) return 0;
    return s.length;
}

console.log(safeLen("Hello"));
console.log(safeLen(null));
console.log(safeLen());

// exam

type passedExam = "passed" | "failed";

const joseph: passedExam = "passed";
const mahesh: passedExam = "failed";
const raju: passedExam = "passed";
// const simran: passedExam = "not attempted"; // error
console.log({joseph, mahesh, raju});