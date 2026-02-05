
import { Employee, Project, Role } from './types.ts';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'super-01',
    name: 'Ada Lovelace',
    email: 'super@nexus.com',
    position: 'Chief System Architect',
    department: 'Management',
    salary: 250000,
    joinDate: '2020-01-01',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ada-Owner',
    systemRole: 'SUPER_ADMIN'
  },
  {
    id: 'it-01',
    name: 'Linus Torvalds',
    email: 'admin@nexus.com',
    position: 'Lead System Administrator',
    department: 'IT Operations',
    salary: 140000,
    joinDate: '2021-02-10',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Linus-IT',
    systemRole: 'SYSTEM_ADMIN'
  },
  {
    id: 'mgr-01',
    name: 'Steve Wozniak',
    email: 'manager@nexus.com',
    position: 'Engineering Manager',
    department: 'Engineering',
    salary: 160000,
    joinDate: '2021-03-20',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Woz-MGR',
    systemRole: 'MANAGER'
  },
  {
    id: 'hr1',
    name: 'Grace Hopper',
    email: 'hr@nexus.com',
    position: 'HR Executive',
    department: 'Human Resources',
    salary: 95000,
    joinDate: '2021-06-15',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Grace-HR',
    systemRole: 'HR_ADMIN'
  },
  {
    id: '1',
    name: 'David Miller',
    email: 'david@nexus.com',
    position: 'Financial Analyst',
    department: 'Finance',
    salary: 75000,
    joinDate: '2022-11-05',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    systemRole: 'EMPLOYEE'
  },
  {
    id: '2',
    name: 'Michael Ross',
    email: 'michael@nexus.com',
    position: 'Software Engineer',
    department: 'Engineering',
    salary: 85000,
    joinDate: '2023-03-15',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    systemRole: 'EMPLOYEE'
  },
  {
    id: '3',
    name: 'Emma Wilson',
    email: 'emma@nexus.com',
    position: 'Product Designer',
    department: 'Design',
    salary: 82000,
    joinDate: '2023-08-20',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    systemRole: 'EMPLOYEE'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Q3 Recruitment Drive',
    description: 'Scaling the engineering and design teams for the upcoming fiscal quarter.',
    status: 'in-progress',
    assignedTo: ['hr1'],
    dueDate: '2024-09-30',
    tasks: [
      { id: 't1', title: 'Review Engineering Portfolios', dueDate: '2024-07-20', completed: true, assignedTo: 'hr1', status: 'Completed' },
      { id: 't2', title: 'Schedule Technical Interviews', dueDate: '2024-07-25', completed: false, assignedTo: 'hr1', status: 'In Progress' }
    ]
  },
  {
    id: 'p2',
    name: 'Nexus Core Upgrade',
    description: 'Upgrading the internal engine to v3.0 for better throughput.',
    status: 'in-progress',
    assignedTo: ['mgr-01', '2'],
    dueDate: '2024-12-15',
    tasks: [
      { id: 't3', title: 'Dependency Audit', dueDate: '2024-08-10', completed: false, assignedTo: '2', status: 'In Progress' }
    ]
  }
];

export const DEPARTMENTS = ['Engineering', 'Design', 'Marketing', 'Sales', 'Finance', 'Human Resources', 'Management', 'IT Operations'];

export const VALID_USERS = [
  { email: 'super@nexus.com', password: 'password123', role: 'SUPER_ADMIN' as Role },
  { email: 'admin@nexus.com', password: 'password123', role: 'SYSTEM_ADMIN' as Role },
  { email: 'manager@nexus.com', password: 'password123', role: 'MANAGER' as Role },
  { email: 'hr@nexus.com', password: 'password123', role: 'HR_ADMIN' as Role },
  { email: 'michael@nexus.com', password: 'password123', role: 'EMPLOYEE' as Role },
  { email: 'emma@nexus.com', password: 'password123', role: 'EMPLOYEE' as Role },
  { email: 'david@nexus.com', password: 'password123', role: 'EMPLOYEE' as Role }
];
