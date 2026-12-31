const ingredients = [
  { name: "tomato", category: "vegetable" },
  { name: "onion", category: "vegetable" },
  { name: "chicken", category: "meat" }
];

function groupBy(items, key) {
  let grouped = items.reduce((previous, current) => {
    let itemKey = current[key];

    if (itemKey in previous) {
      previous[itemKey].push(current);
      return previous;
    } else {
      previous[itemKey] = [ current ];
      return previous;
    }
  }, {})

  return grouped;
};

console.log(groupBy(ingredients, "category"));

// Object.groupBy equivalent

console.log(Object.groupBy(ingredients, item => item.category));
