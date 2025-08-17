import { SecurityAlert, Course, Ticket, VulnerabilityScan } from '../types';

export const mockAlerts: SecurityAlert[] = [
  {
    id: '1',
    type: 'critical',
    title: 'Malware Detected',
    description: 'Trojan.Win32.Generic detected in employee workstation',
    timestamp: '2024-01-15T10:30:00Z',
    resolved: false,
  },
  {
    id: '2',
    type: 'high',
    title: 'Suspicious Login Activity',
    description: 'Multiple failed login attempts from unknown IP',
    timestamp: '2024-01-15T09:15:00Z',
    resolved: false,
  },
  {
    id: '3',
    type: 'medium',
    title: 'Outdated Software Detected',
    description: 'Critical security updates available for Windows systems',
    timestamp: '2024-01-15T08:45:00Z',
    resolved: true,
  },
];

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Cybersecurity Fundamentals',
    description: 'Learn the basics of cybersecurity and threat identification',
    duration: 120,
    difficulty: 'beginner',
    thumbnail: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400',
    progress: 75,
    completed: false,
  },
  {
    id: '2',
    title: 'Phishing Attack Prevention',
    description: 'Identify and prevent phishing attacks in your organization',
    duration: 90,
    difficulty: 'intermediate',
    thumbnail: 'https://images.pexels.com/photos/5240553/pexels-photo-5240553.jpeg?auto=compress&cs=tinysrgb&w=400',
    progress: 100,
    completed: true,
  },
  {
    id: '3',
    title: 'Advanced Threat Detection',
    description: 'Master advanced techniques for detecting sophisticated threats',
    duration: 180,
    difficulty: 'advanced',
    thumbnail: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400',
    progress: 30,
    completed: false,
  },
];

export const mockTickets: Ticket[] = [
  {
    id: '1',
    title: 'Cannot access security dashboard',
    description: 'Getting 404 error when trying to access the main dashboard',
    status: 'open',
    priority: 'high',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    title: 'False positive in vulnerability scan',
    description: 'Scan is reporting vulnerabilities that have been patched',
    status: 'in-progress',
    priority: 'medium',
    createdAt: '2024-01-14T14:30:00Z',
    updatedAt: '2024-01-15T09:00:00Z',
    assignee: 'Support Team',
  },
];

export const mockVulnerabilityScans: VulnerabilityScan[] = [
  {
    id: '1',
    targetUrl: 'https://example.com',
    status: 'completed',
    startTime: '2024-01-15T08:00:00Z',
    endTime: '2024-01-15T08:45:00Z',
    criticalCount: 2,
    highCount: 5,
    mediumCount: 12,
    lowCount: 8,
  },
  {
    id: '2',
    targetUrl: 'https://api.example.com',
    status: 'running',
    startTime: '2024-01-15T10:00:00Z',
    criticalCount: 0,
    highCount: 0,
    mediumCount: 0,
    lowCount: 0,
  },
];

export const mockSiemLogs = [
  {
    timestamp: '2024-01-15T10:30:15Z',
    source: '192.168.1.100',
    event: 'Login Success',
    user: 'john.doe',
    severity: 'info',
  },
  {
    timestamp: '2024-01-15T10:28:42Z',
    source: '203.0.113.45',
    event: 'Failed Login Attempt',
    user: 'admin',
    severity: 'warning',
  },
  {
    timestamp: '2024-01-15T10:25:33Z',
    source: '192.168.1.50',
    event: 'Malware Detected',
    user: 'system',
    severity: 'critical',
  },
  {
    timestamp: '2024-01-15T10:22:18Z',
    source: '192.168.1.25',
    event: 'Port Scan Detected',
    user: 'firewall',
    severity: 'high',
  },
];