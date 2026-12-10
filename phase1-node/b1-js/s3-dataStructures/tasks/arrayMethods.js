// https://javascript.info/task/camelcase

function camelize(str) {
  let splitted = str.split("-");
  let first = true;
  let camelized = "";

  for (const element of splitted) {
    if (first === true) { 
      first = false;
      camelized += element;
      continue;
    }
    camelized += element[0].toUpperCase() + element.slice(1);
  }
  return camelized;
}

// https://javascript.info/array-methods

function filterRange(arr, a, b) {
  return arr.filter(n => n >= a && n <= b);
}

// https://javascript.info/task/sort-back

let arr = [5, 2, 1, -10, 8];

console.log(arr.sort((a, b) => b - a));

// https://javascript.info/task/copy-sort-array

function copySorted(arr) {
  return arr.slice().sort();
}

// https://javascript.info/task/calculator-extendable

function Calculator() {

  this.methods = {};
  this.calculate = function(str) {
    const splitted = str.split(" ");
    const a = +splitted[0];
    const b = +splitted[2];
    
    return this.methods[splitted[1]](a, b);
  };

  this.addMethod = function (op, func) {
    this.methods[op] = func;
  };
}

const calc = new Calculator();
calc.addMethod("+", (a, b) => a + b);
calc.addMethod("*", (a, b) => a * b);

console.log(calc.calculate("3 + 3"));
console.log(calc.calculate("3 * 3"));

