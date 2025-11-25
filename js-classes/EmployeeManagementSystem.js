class Employee {
    constructor(id, name, dept, salary) {
        this.id = id;
        this.name = name;
        this.department = dept;
        this.salary = salary;
    }

    getAnnualSalary() {
        return this.salary * 12;
    }

    applyBonus(percent) {
        this.salary += (this.salary * percent / 100);
    }
}

const employees = [
    new Employee(1, "A", "HR", 30000),
    new Employee(2, "B", "IT", 40000),
    new Employee(3, "C", "Finance", 35000),
    new Employee(4, "D", "IT", 45000),
    new Employee(5, "E", "Sales", 25000),
];

// Annual salary for each
employees.forEach(e => console.log(e.name, e.getAnnualSalary()));

// Total annual payout
const total = employees.reduce((sum, e) => sum + e.getAnnualSalary(), 0);
console.log("Total Annual Payout:", total);
