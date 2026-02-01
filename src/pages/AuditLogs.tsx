import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  RefreshCw,
  Shield,
  Key,
  Database,
  Users,
  Lock,
  Unlock,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface AuditEvent {
  id: string;
  timestamp: string;
  eventType: 'access' | 'encryption' | 'decryption' | 'key_usage' | 'auth' | 'update' | 'system';
  action: string;
  user: string;
  role: string;
  resource: string;
  ipAddress: string;
  status: 'success' | 'warning' | 'failure';
  details: string;
}

const generateMockEvents = (): AuditEvent[] => {
  const events: AuditEvent[] = [
    { id: '1', timestamp: '2024-01-15T14:32:15Z', eventType: 'access', action: 'Record Accessed', user: 'Prof. James Wilson', role: 'faculty', resource: 'STU-2024-001', ipAddress: '192.168.1.45', status: 'success', details: 'Viewed academic record for Alex Johnson' },
    { id: '2', timestamp: '2024-01-15T14:30:00Z', eventType: 'encryption', action: 'Data Encrypted', user: 'System', role: 'system', resource: 'Records Batch #4521', ipAddress: 'internal', status: 'success', details: 'Batch encryption completed for 150 records' },
    { id: '3', timestamp: '2024-01-15T14:28:45Z', eventType: 'key_usage', action: 'Key Rotation', user: 'System', role: 'system', resource: 'Session Token Key', ipAddress: 'internal', status: 'success', details: 'Automated key rotation completed' },
    { id: '4', timestamp: '2024-01-15T14:25:30Z', eventType: 'auth', action: 'Login Success', user: 'Dr. Sarah Mitchell', role: 'admin', resource: 'Auth System', ipAddress: '192.168.1.100', status: 'success', details: 'Multi-factor authentication passed' },
    { id: '5', timestamp: '2024-01-15T14:20:00Z', eventType: 'decryption', action: 'Record Decrypted', user: 'Prof. James Wilson', role: 'faculty', resource: 'STU-2024-003', ipAddress: '192.168.1.45', status: 'success', details: 'Authorized decryption for grade update' },
    { id: '6', timestamp: '2024-01-15T14:15:22Z', eventType: 'update', action: 'Marks Updated', user: 'Prof. James Wilson', role: 'faculty', resource: 'STU-2024-003', ipAddress: '192.168.1.45', status: 'success', details: 'Updated marks from 88 to 92' },
    { id: '7', timestamp: '2024-01-15T14:10:00Z', eventType: 'auth', action: 'Login Attempt', user: 'unknown@external.com', role: 'unknown', resource: 'Auth System', ipAddress: '203.45.67.89', status: 'failure', details: 'Invalid credentials - blocked' },
    { id: '8', timestamp: '2024-01-15T14:05:30Z', eventType: 'system', action: 'HSM Health Check', user: 'System', role: 'system', resource: 'HSM Cluster', ipAddress: 'internal', status: 'success', details: 'All HSM nodes operational' },
    { id: '9', timestamp: '2024-01-15T14:00:00Z', eventType: 'encryption', action: 'Encryption Verified', user: 'System', role: 'system', resource: 'All Records', ipAddress: 'internal', status: 'success', details: 'Integrity check passed for 15,847 records' },
    { id: '10', timestamp: '2024-01-15T13:55:15Z', eventType: 'key_usage', action: 'Key Access', user: 'Dr. Sarah Mitchell', role: 'admin', resource: 'Master Key', ipAddress: '192.168.1.100', status: 'success', details: 'Administrative key access for audit' },
  ];
  return events;
};

export default function AuditLogs() {
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    setEvents(generateMockEvents());
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setEvents(generateMockEvents());
    setIsRefreshing(false);
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = 
      event.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.resource.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = filterType === 'all' || event.eventType === filterType;
    
    return matchesSearch && matchesType;
  });

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'access': return Eye;
      case 'encryption': return Lock;
      case 'decryption': return Unlock;
      case 'key_usage': return Key;
      case 'auth': return Users;
      case 'update': return Database;
      case 'system': return Shield;
      default: return FileText;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'access': return 'text-primary bg-primary/10';
      case 'encryption': return 'text-accent bg-accent/10';
      case 'decryption': return 'text-amber-400 bg-amber-400/10';
      case 'key_usage': return 'text-purple-400 bg-purple-400/10';
      case 'auth': return 'text-blue-400 bg-blue-400/10';
      case 'update': return 'text-green-400 bg-green-400/10';
      case 'system': return 'text-muted-foreground bg-muted';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle2 className="w-4 h-4 text-accent" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case 'failure': return <AlertTriangle className="w-4 h-4 text-destructive" />;
      default: return null;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    };
  };

  return (
    <DashboardLayout 
      title="Audit Logs" 
      subtitle="Security event monitoring and compliance tracking"
    >
      <div className="space-y-6 animate-fade-in">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Events', value: events.length, icon: FileText, color: 'text-primary' },
            { label: 'Security Events', value: events.filter(e => ['encryption', 'decryption', 'key_usage'].includes(e.eventType)).length, icon: Shield, color: 'text-accent' },
            { label: 'Auth Events', value: events.filter(e => e.eventType === 'auth').length, icon: Users, color: 'text-blue-400' },
            { label: 'Failed Attempts', value: events.filter(e => e.status === 'failure').length, icon: AlertTriangle, color: 'text-destructive' },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="glass-card p-4">
                <div className="flex items-center gap-3">
                  <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-secondary", stat.color)}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="glass-card p-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="flex flex-1 gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-secondary/50 border-transparent"
                />
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[180px] bg-secondary/50 border-transparent">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Events</SelectItem>
                  <SelectItem value="access">Access</SelectItem>
                  <SelectItem value="encryption">Encryption</SelectItem>
                  <SelectItem value="decryption">Decryption</SelectItem>
                  <SelectItem value="key_usage">Key Usage</SelectItem>
                  <SelectItem value="auth">Authentication</SelectItem>
                  <SelectItem value="update">Updates</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="gap-2"
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                <RefreshCw className={cn("w-4 h-4", isRefreshing && "animate-spin")} />
                Refresh
              </Button>
              <Button className="gap-2 bg-gradient-to-r from-primary to-primary/80">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Event Timeline */}
        <div className="glass-card overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="font-semibold">Event Timeline</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              Real-time monitoring active
            </div>
          </div>
          
          <div className="divide-y divide-border">
            {filteredEvents.map((event, index) => {
              const Icon = getEventIcon(event.eventType);
              const { time, date } = formatTimestamp(event.timestamp);
              
              return (
                <div 
                  key={event.id}
                  className={cn(
                    "p-4 hover:bg-secondary/30 transition-colors animate-fade-in",
                    event.status === 'failure' && "bg-destructive/5"
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                      getEventColor(event.eventType)
                    )}>
                      <Icon className="w-5 h-5" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-medium">{event.action}</span>
                        {getStatusIcon(event.status)}
                        <Badge variant="outline" className="text-xs capitalize">
                          {event.eventType.replace('_', ' ')}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{event.details}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {event.user}
                        </span>
                        <span className="capitalize px-1.5 py-0.5 rounded bg-secondary">
                          {event.role}
                        </span>
                        <span className="font-mono">{event.ipAddress}</span>
                      </div>
                    </div>
                    
                    {/* Timestamp */}
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium">{time}</p>
                      <p className="text-xs text-muted-foreground">{date}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Footer */}
          <div className="p-4 border-t border-border flex items-center justify-between bg-secondary/20">
            <p className="text-sm text-muted-foreground">
              Showing {filteredEvents.length} of {events.length} events
            </p>
            <div className="flex items-center gap-2 text-sm text-accent">
              <Shield className="w-4 h-4" />
              All events are tamper-proof and cryptographically signed
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
