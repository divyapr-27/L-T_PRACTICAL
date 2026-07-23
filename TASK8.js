let patients = [
    { name: "Asha", age: 20 },
    { name: "Rahul", age: 35 },
    { name: "Divya", age: 21 }
];

patients.push({ name: "Priya", age: 40 });

let oldest = patients[0];

for (let patient of patients) {
    if (patient.age > oldest.age) {
        oldest = patient;
    }
}

console.log(oldest);