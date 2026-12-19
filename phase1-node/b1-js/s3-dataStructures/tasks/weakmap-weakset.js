// https://javascript.info/task/recipients-read

let messages = [
  {text: "Hello", from: "John"},
  {text: "How goes?", from: "John"},
  {text: "See you soon", from: "Alice"}
];

const readMessages = new WeakSet();

// One message have been read

readMessages.add(messages[0]);

for (let i = 0; i < messages.length; i++) {
  console.log(`Message n° ${i} have been read: ${readMessages.has(messages[i])} `);
}

// https://javascript.info/task/recipients-when-read

const wasRead = new WeakMap();

wasRead.set(messages[0], true);

for (let i = 0; i < messages.length; i++) {
  console.log(`Message n° ${i} have been read: ${wasRead.has(messages[i]) && wasRead.get(messages[i]) === true} `);
}
