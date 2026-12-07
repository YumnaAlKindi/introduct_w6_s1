// Task 3: userLabels (Easy)
// Make a text for every user: the name and the age in brackets.
//
// - Use map and a template string.
// - Log the new array.
//
// Expected result:
// ["Aisha (25)", "Omar (17)", "Sara (31)", "Ali (27)"]

const users = [
  { name: "Aisha", age: 25, city: "Muscat" },
  { name: "Omar", age: 17, city: "Sohar" },
  { name: "Sara", age: 31, city: "Muscat" },
  { name: "Ali", age: 27, city: "Salalah" },
];

const text = users.map((t) => 
  `${t.name} (${t.age})`
);

const text2 = users.map(({name, age})=> `${name} (${age})`);


console.log(text);
console.log(text2);
