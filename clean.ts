const data = [
  { name: "alice", age: 22 },
  { name: "bob", age: 17 },
  { name: "charlie", age: 35 },
];

function test(d: Person[]) {
  let r = [];
  for (let i = 0; i < d.length; i++) {
    if (d[i].age >= 18) {
      r.push(d[i].name.toUpperCase());
    }
  }
  return r;
}

// /** Version propre, il manque un element */
interface Person {
  name: string;
  age: number;
}

function getAdultNamesInUppercase(people: Person[]): string[] {
  return people
    .filter((person) => person.age >= 18)
    .map((person) => person.name.toUpperCase());
}

console.log(getAdultNamesInUppercase(data));
// console.log(test(data));
