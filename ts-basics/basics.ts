let age: number;

age = 5;
// age = 'sd';

let userName: string;
userName = 'Yash';
userName = '5';

let isOnline: boolean;
isOnline = true;

//non prrmitive types

let hobbies: string[];

hobbies = ['', ''];

type Person = {
  name: string;
  age: number;
};

let person: Person;

person = {
  name: 'Max',
  age: 28,
};

// let people: {
//   age: number;
// }[];

let people: Person[];

// type inference

let courseName = 'Learn React basics';

//union types

let response: {} | string;

//functions and types

let sum = (a: number, b: number) => {
  return a + b;
};

function printGivenValue(value: any) {
  console.log(value);
}

//generic

function addAtFirstPlace<G>(array: G[], value: G) {
  let newArray = [value, ...array];
  return newArray;
}

let numbers = [1, 2, 3];

let newArray = addAtFirstPlace(numbers, 0);

// newArray[0].split('')
