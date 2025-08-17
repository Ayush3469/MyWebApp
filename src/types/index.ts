export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'client';
  company?: string;
  avatar?: string;
  isVerified: boolean;
  mfaEnabled: boolean;
  subscription?: Subscription;
}

export interface Subscription {
  id: string;
  plan: 'starter' | 'professional' | 'enterprise';
  status: 'active' | 'inactive' | 'cancelled';
  renewalDate: string;
  features: string[];
}

export interface SecurityAlert {
  id: string;
  type: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  timestamp: string;
  resolved: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  thumbnail: string;
  progress: number;
  completed: boolean;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  createdAt: string;
  updatedAt: string;
  assignee?: string;
}

export interface VulnerabilityScan {
  id: string;
  targetUrl: string;
  status: 'running' | 'completed' | 'failed';
  startTime: string;
  endTime?: string;
  criticalCount: number;
  highCount: number;
  mediumCount: number;
  lowCount: number;
}