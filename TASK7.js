let patients = [
    { name: "Asha", age: 20 },
    { name: "Rahul", age: 15 },
    { name: "Divya", age: 25 },
    { name: "Priya", age: 16 }
];

for (let patient of patients) {
    if (patient.age < 18) {
        continue;
    }

    console.log(patient.name, patient.age);
}