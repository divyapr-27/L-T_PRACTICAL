let patients = [
    { name: "Asha", age: 20 },
    { name: "Rahul", age: 35 },
    { name: "Divya", age: 21 },
    { name: "Priya", age: 40 }
];

patients.pop();

patients.sort((a, b) => a.age - b.age);

console.log(patients);