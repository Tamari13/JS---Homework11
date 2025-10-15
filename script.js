class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    describe() {
        return `${this.name} is ${this.age} years old`;
    }
}

class Employee extends Person {
    constructor(name, age, position) {
        super(name, age); // calls the constructor of Person
        this.position = position;
    }
 describe() {
        return `${this.name} is ${this.age} years old and works as ${this.position}`;
    }
}

class Department {
    constructor(name) {
        this.name = name;
        this.employees = []; // empty array for employee list
    }
     addEmployee(employee) {
        this.employees.push(employee);
    }

    listEmployees() {
        console.log(`Department: ${this.name}`);
        this.employees.forEach(emp => {
            console.log(emp.describe());
        });
    }
}

const emp1 = new Employee("Tamar", 26, "Accountant");
const emp2 = new Employee("Petre", 21, "Math Teacher");
const emp3 = new Employee("Tina", 24, "History Teacher");

const departament = new Department("Family");

departament.addEmployee(emp1);
departament.addEmployee(emp2);
departament.addEmployee(emp3);

departament.listEmployees();
