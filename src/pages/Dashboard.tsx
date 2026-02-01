import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Shield, 
  Key, 
  Users, 
  Lock, 
  AlertTriangle, 
  CheckCircle2, 
  Activity,
  Database,
  FileText,
  TrendingUp,
  Clock,
  Server
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SecurityStat {
  label: string;
  value: string;
  status: 'active' | 'warning' | 'error';
  icon: React.ElementType;
  description: string;
}

const securityStats: SecurityStat[] = [
  {
    label: 'Data Encryption',
    value: 'AES-256',
    status: 'active',
    icon: Lock,
    description: 'All records encrypted at rest',
  },
  {
    label: 'Key Management',
    value: 'KMS Active',
    status: 'active',
    icon: Key,
    description: 'Cloud HSM protected keys',
  },
  {
    label: 'Access Control',
    value: 'RBAC Enabled',
    status: 'active',
    icon: Users,
    description: 'Role-based permissions active',
  },
  {
    label: 'Audit System',
    value: 'Monitoring',
    status: 'active',
    icon: Activity,
    description: 'Real-time event logging',
  },
];

const recentEvents = [
  { id: 1, action: 'Record Access', user: 'Prof. Rajesh Kumar', time: '2 min ago', type: 'access' },
  { id: 2, action: 'Key Rotation', user: 'System', time: '15 min ago', type: 'security' },
  { id: 3, action: 'Login Success', user: 'Dr. Priya Sharma', time: '32 min ago', type: 'auth' },
  { id: 4, action: 'Record Update', user: 'Prof. Rajesh Kumar', time: '1 hour ago', type: 'update' },
  { id: 5, action: 'Encryption Check', user: 'System', time: '2 hours ago', type: 'security' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [liveStats, setLiveStats] = useState({
    totalRecords: 15847,
    encryptedRecords: 15847,
    activeUsers: 342,
    securityScore: 98,
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        ...prev,
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 3) - 1,
        securityScore: Math.min(100, Math.max(95, prev.securityScore + (Math.random() > 0.5 ? 1 : -1))),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-accent bg-accent/10 border-accent/20';
      case 'warning': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'error': return 'text-destructive bg-destructive/10 border-destructive/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'access': return Database;
      case 'security': return Shield;
      case 'auth': return Users;
      case 'update': return FileText;
      default: return Activity;
    }
  };

  return (
    <DashboardLayout 
      title="Security Dashboard" 
      subtitle={`Welcome back, ${user?.name}`}
    >
      <div className="space-y-6 animate-fade-in">
        {/* Security Status Banner */}
        <div className="glass-card p-6 gradient-border">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-accent/50 flex items-center justify-center pulse-glow">
                <Shield className="w-7 h-7 text-accent-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">System Security Status</h2>
                <p className="text-muted-foreground">All security protocols are active and functioning normally</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span className="font-medium text-accent">All Systems Operational</span>
            </div>
          </div>
        </div>

        {/* Security Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {securityStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={stat.label} 
                className="stat-card animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    getStatusColor(stat.status)
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className={cn(
                    "flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border",
                    getStatusColor(stat.status)
                  )}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    Active
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xs text-muted-foreground mt-2">{stat.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats and Activity Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Live Metrics */}
          <div className="lg:col-span-2 glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">System Metrics</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Live
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">{liveStats.totalRecords.toLocaleString()}</div>
                <p className="text-sm text-muted-foreground">Total Records</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-1">100%</div>
                <p className="text-sm text-muted-foreground">Encrypted</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">{liveStats.activeUsers}</div>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-1">{liveStats.securityScore}%</div>
                <p className="text-sm text-muted-foreground">Security Score</p>
              </div>
            </div>

            {/* Security Score Bar */}
            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Security Score</span>
                <span className="text-sm text-accent font-medium">{liveStats.securityScore}%</span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all duration-500"
                  style={{ width: `${liveStats.securityScore}%` }}
                />
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Activity</h3>
              <Clock className="w-4 h-4 text-muted-foreground" />
            </div>
            
            <div className="space-y-3">
              {recentEvents.map((event) => {
                const EventIcon = getEventIcon(event.type);
                return (
                  <div 
                    key={event.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <EventIcon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{event.action}</p>
                      <p className="text-xs text-muted-foreground">{event.user}</p>
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">{event.time}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Role-specific Info */}
        {user?.role === 'admin' && (
          <div className="glass-card p-6 border-l-4 border-destructive">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-destructive shrink-0" />
              <div>
                <h3 className="font-semibold text-destructive">Administrator Notice</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  You have full system access. All actions are logged and monitored. 
                  Key rotation scheduled for next maintenance window.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
