
export type Role = 'HR_ADMIN' | 'EMPLOYEE' | 'SUPER_ADMIN' | 'MANAGER' | 'SYSTEM_ADMIN';
export type TaskStatus = 'Not Started' | 'In Progress' | 'Blocked' | 'Completed';

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
  assignedTo: string; // Employee ID
  status: TaskStatus;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  position: string; // Job title (e.g., Software Engineer)
  department: string;
  salary: number;
  joinDate: string;
  status: 'active' | 'on-leave' | 'terminated';
  avatar: string;
  systemRole: Role; // Access level within the platform
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  assignedTo: string[];
  dueDate: string;
  tasks: Task[];
}

export interface Message {
  id: number;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

// SystemIssue interface is used for tracking infrastructure health in the Security module.
export interface SystemIssue {
  id: string;
  title: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'investigating' | 'resolved';
  reportedAt: string;
}
