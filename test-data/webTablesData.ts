export interface EmployeeUpdate {
  currentName: string;
  firstName: string;
  lastName: string;
  email: string;
  age: string;
  salary: string;
  department: string;
}

export const defaultEmployees = ['Cierra', 'Alden', 'Kierra'];

export const updatedEmployees: EmployeeUpdate[] = [
  {
    currentName: 'Cierra',
    firstName: 'Carlos',
    lastName: 'Reyes',
    email: 'carlos.reyes@example.com',
    age: '34',
    salary: '85000',
    department: 'Quality Engineering',
  },
  {
    currentName: 'Alden',
    firstName: 'Andrea',
    lastName: 'Gomez',
    email: 'andrea.gomez@example.com',
    age: '28',
    salary: '72000',
    department: 'Product Management',
  },
  {
    currentName: 'Kierra',
    firstName: 'Kevin',
    lastName: 'Lim',
    email: 'kevin.lim@example.com',
    age: '31',
    salary: '68000',
    department: 'DevOps',
  },
];