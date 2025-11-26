class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }
  work() {
    return this.name + " is working";
  }
}
class Manager extends Employee {
  work() {
    return this.name + " is managing team";
  }
}
const e = new Employee("Arjun", "Sales");
const m = new Manager("Neha", "Tech");
console.log(e.work());
console.log(m.work());
