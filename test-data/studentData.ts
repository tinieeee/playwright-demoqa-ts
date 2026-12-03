export interface StudentProfile {
  firstName: string;
  lastName: string;
  email: string;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  dob: string;
  subjects: string[];
  hobbies: ('Sports' | 'Reading' | 'Music')[];
  address: string;
  state: string;
  city: string;
}

// Multiple student data sets used to drive parameterized form submissions
export const studentDataSets: StudentProfile[] = [
  {
    firstName: 'Maria',
    lastName: 'Santos',
    email: 'maria.santos@example.com',
    gender: 'Female',
    mobile: '9175550101',
    dob: '12 Aug 1997',
    subjects: ['Computer Science', 'Maths'],
    hobbies: ['Reading', 'Music'],
    address: '123 Ayala Avenue, Makati City',
    state: 'NCR',
    city: 'Delhi',
  },
  {
    firstName: 'Miguel',
    lastName: 'Dela Cruz',
    email: 'miguel.dc@example.com',
    gender: 'Male',
    mobile: '9185550202',
    dob: '24 Nov 1995',
    subjects: ['Physics', 'Chemistry'],
    hobbies: ['Sports'],
    address: '456 Bonifacio High Street, Taguig',
    state: 'Uttar Pradesh',
    city: 'Lucknow',
  },
  {
    firstName: 'Sofia',
    lastName: 'Reyes',
    email: 'sofia.reyes@example.com',
    gender: 'Female',
    mobile: '9195550303',
    dob: '05 Mar 1999',
    subjects: ['English', 'Biology'],
    hobbies: ['Sports', 'Reading'],
    address: '789 Ortigas Center, Pasig City',
    state: 'Rajasthan',
    city: 'Jaipur',
  },
];
