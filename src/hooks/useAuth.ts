import { useState, useEffect, createContext, useContext } from 'react';
import type { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasRole: (role: UserRole) => boolean;
  hasAnyRole: (roles: UserRole[]) => boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

// Mock user data for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@cmsl.com',
    firstName: 'John',
    lastName: 'Administrator',
    role: 'administrator',
    jobTitle: 'System Administrator',
    department: 'IT',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    email: 'pm@cmsl.com',
    firstName: 'Sarah',
    lastName: 'Johnson',
    role: 'project_manager',
    jobTitle: 'Senior Project Manager',
    department: 'Operations',
    certifications: ['PMP', 'NEBOSH'],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    email: 'safety@cmsl.com',
    firstName: 'Michael',
    lastName: 'Roberts',
    role: 'safety_officer',
    jobTitle: 'HSE Officer',
    department: 'Safety',
    certifications: ['NEBOSH', 'IOSH'],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    email: 'qa@cmsl.com',
    firstName: 'Emily',
    lastName: 'Davis',
    role: 'qa_qc_engineer',
    jobTitle: 'QA/QC Engineer',
    department: 'Quality',
    certifications: ['ISO 9001 Lead Auditor'],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '5',
    email: 'tech@cmsl.com',
    firstName: 'David',
    lastName: 'Wilson',
    role: 'personnel',
    jobTitle: 'Field Technician',
    department: 'Operations',
    certifications: ['CompEx', 'H2S'],
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '6',
    email: 'client@petromax.com',
    firstName: 'Lisa',
    lastName: 'Thompson',
    role: 'client',
    jobTitle: 'Operations Manager',
    department: 'Operations',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z'
  }
];

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simple mock authentication
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser && password === 'password') {
      setUser(foundUser);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const hasRole = (role: UserRole): boolean => {
    return user?.role === role;
  };

  const hasAnyRole = (roles: UserRole[]): boolean => {
    return user ? roles.includes(user.role) : false;
  };

  return {
    user,
    loading,
    login,
    logout,
    hasRole,
    hasAnyRole
  };
}