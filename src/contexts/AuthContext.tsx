import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type UserRole = 'admin' | 'faculty' | 'student';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  department?: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  hasPermission: (requiredRole: UserRole | UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: Record<UserRole, User> = {
  admin: {
    id: 'admin-001',
    email: 'admin@university.edu',
    name: 'Dr. Sarah Mitchell',
    role: 'admin',
    department: 'Information Security',
  },
  faculty: {
    id: 'faculty-001',
    email: 'faculty@university.edu',
    name: 'Prof. James Wilson',
    role: 'faculty',
    department: 'Computer Science',
  },
  student: {
    id: 'student-001',
    email: 'student@university.edu',
    name: 'Alex Johnson',
    role: 'student',
    department: 'Computer Science',
  },
};

const roleHierarchy: Record<UserRole, number> = {
  admin: 3,
  faculty: 2,
  student: 1,
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = sessionStorage.getItem('erp_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (email: string, password: string, role: UserRole): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate validation
    if (password.length < 6) {
      return false;
    }

    const mockUser = mockUsers[role];
    setUser(mockUser);
    sessionStorage.setItem('erp_user', JSON.stringify(mockUser));
    
    // Log audit event
    console.log(`[AUDIT] Login successful: ${mockUser.name} (${role}) at ${new Date().toISOString()}`);
    
    return true;
  }, []);

  const logout = useCallback(() => {
    if (user) {
      console.log(`[AUDIT] Logout: ${user.name} at ${new Date().toISOString()}`);
    }
    setUser(null);
    sessionStorage.removeItem('erp_user');
  }, [user]);

  const hasPermission = useCallback((requiredRole: UserRole | UserRole[]): boolean => {
    if (!user) return false;
    
    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    const userLevel = roleHierarchy[user.role];
    
    return roles.some(role => userLevel >= roleHierarchy[role]);
  }, [user]);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      logout,
      hasPermission,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
