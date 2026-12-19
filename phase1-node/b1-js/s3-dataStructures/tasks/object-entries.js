// https://javascript.info/task/sum-salaries

let salaries = {
  "John": 100,
  "Pete": 300,
  "Mary": 250
};

function sumSalaries(salaries) {
  return Object.values(salaries).reduce((a, salarie) => {
    return a + salarie;
  }, 0);
}

console.log(sumSalaries(salaries));

// https://javascript.info/task/count-properties

let user = {
  name: 'John',
  age: 30
};

function count(obj) {
  return Object.entries(obj).length;
}

console.log(count(user));
