// https://javascript.info/task/destruct-user

let user = {
  name: "John",
  years: 30
};

let { name, years: age, isAdmin = false } = user;

console.log(name);
console.log(age);
console.log(isAdmin);

// https://javascript.info/task/max-salary

let salaries = {
  "John": 100,
  "Pete": 300,
  "Mary": 250
};

function topSalary(salaries) {
  let topSalary = null;
  let topSalaryName = null;

  for (const [name, salary] of Object.entries(salaries)) {

    if (topSalary === null) {
      topSalary = salary;
      topSalaryName = name;
      continue;
    }

    if (salary > topSalary) {
      topSalary = salary;
      topSalaryName = name;
    }
  }

    return topSalaryName;
}

console.log(topSalary(salaries));
