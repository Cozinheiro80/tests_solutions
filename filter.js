const employees = [
  { id: 1, name: "Alice", team: "Tech", salary: 42000, active: true },
  { id: 2, name: "Bob", team: "HR", salary: 38000, active: false },
  { id: 3, name: "Charlie", team: "Tech", salary: 47000, active: true },
  { id: 4, name: "David", team: "Sales", salary: 35000, active: true },
  { id: 5, name: "Eva", team: "HR", salary: 40000, active: true },
];

function getActiveEmployees(employees) {
  return employees.filter((employee) => employee.active);
}

function getAverageActiveSalary(employees) {
  const activeEmployees = getActiveEmployees(employees);
  console.log("Active Employees:", activeEmployees);

  if (activeEmployees.length === 0) {
    return 0;
  }

  const totalSalary = activeEmployees.reduce((a, b) => a + b.salary, 0);

  return totalSalary / activeEmployees.length;
}

function groupEmployeesByTeam(employees) {
  return employees.reduce((groups, employee) => {
    if (!groups[employee.team]) {
      groups[employee.team] = [];
    }

    groups[employee.team].push(employee);
    return groups;
  }, {});
}

function getTeamWithHighestPayroll(employees) {
  const payrollByTeam = employees.reduce((totals, employee) => {
    totals[employee.team] = (totals[employee.team] || 0) + employee.salary;
    return totals;
  }, {});
  console.log("Payroll by Team:", payrollByTeam);

  let bestTeam = null;
  let highestPayroll = 0;

  for (const [team, payroll] of Object.entries(payrollByTeam)) {
    if (payroll > highestPayroll) {
      bestTeam = team;
      highestPayroll = payroll;
    }
  }

  return bestTeam ? { team: bestTeam, payroll: highestPayroll } : null;
}

function getActiveEmployeesSortedBySalary(employees) {
  const activeEmployees = employees.filter((employee) => employee.active);
  return activeEmployees.toSorted((a, b) => b.salary - a.salary);
}

// Exemples
// console.log(getActiveEmployees(employees));
// console.log(getAverageActiveSalary(employees));
// console.log(groupEmployeesByTeam(employees));
// console.log(getTeamWithHighestPayroll(employees));
console.log(getActiveEmployeesSortedBySalary(employees));
