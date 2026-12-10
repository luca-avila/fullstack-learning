// https://javascript.info/task/array-unique-map

function unique(arr) {
  return Array.from(new Set(arr));
}

let values = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

console.log( unique(values) ); // Hare, Krishna, :-O

// https://javascript.info/task/filter-anagrams

let arr = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];

function aclean(arr) {
  
  const nonRepeated = new Map();

  for (const word of arr) {
    const sorted = word.toLowerCase().split("").sort().join("");
    nonRepeated.set(sorted, word);
  }

  return Array.from(nonRepeated.values());
}

    

console.log( aclean(arr) ); // "nap,teachers,ear" or "PAN,cheaters,era"

// https://javascript.info/task/iterable-keys

let map = new Map();

map.set("name", "John");

let keys = Array.from(map.keys());

keys.push("more");
