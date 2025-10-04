// 1) primitives
const cname:string = "Codegnan";
const learners:number =120;
const isActive:boolean = true;
const nothing:null = null;
const notset:undefined = undefined;

console.log({cname, learners, isActive, nothing, notset});


// 2) literal types (lock to specific values)
type Toggle = "on" | "off";

let featureFlag:Toggle = "on";
featureFlag = "on";
// featureFlag ="maybe"; // error



// 3) function annotations (params + return)

function add(a:number,b:number):number {
    return a+b;
}
console.log(add(2,3));


// 4) union with basic types + narrowing

function toPixels(value:number|string):string {
    if(typeof value === "number") {
        return `${value}px`;
    } else {
        return value;
    }   
}
console.log(toPixels(10));
console.log(toPixels("10em"));
// console.log(toPixels(true)); // error
// console.log(toPixels(null)); // error
// console.log(toPixels(undefined)); // error

// 5) arrays and objects
const nums:number[] = [1,2,3,4,5];
const strs:Array<string> = ["a","b","c","1","2"]; // type assertion
const arr:(string|number|boolean)[] = [1,"a",true,2,"b",false];
const matrix:number[][] = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
];  
const user: {id:number, name:string, isActive?:boolean} = {
    id:1,
    name:"John"
};
user.isActive = true; // optional property
console.log({nums, strs, arr, matrix, user});

// 6) null/undefined in practice
function greet(name?:string):string {
    if(name) {
        return `Hello, ${name.toUpperCase()}!`;
    } else {
        return "Hello!";
    }
}    

console.log(greet("Alice"));
console.log(greet("joseph"));
console.log(greet()); // works because name is optional
// console.log(greet(null)); // error
// console.log(greet(undefined)); // error
// console.log(greet(123)); // error
// console.log(greet(true)); // error
// console.log(greet({})); // error
// console.log(greet([])); // error
// console.log(greet(() => {})); // error

