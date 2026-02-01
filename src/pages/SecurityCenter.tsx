import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { 
  Shield, 
  Lock, 
  Key, 
  AlertTriangle, 
  CheckCircle2, 
  Activity,
  Server,
  Globe,
  Cpu,
  HardDrive,
  Wifi,
  Eye,
  RefreshCw
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SecurityMetric {
  label: string;
  value: number;
  target: number;
  status: 'healthy' | 'warning' | 'critical';
  icon: React.ElementType;
}

interface ThreatEvent {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  timestamp: string;
  blocked: boolean;
}

const securityMetrics: SecurityMetric[] = [
  { label: 'Encryption Coverage', value: 100, target: 100, status: 'healthy', icon: Lock },
  { label: 'Key Rotation Compliance', value: 98, target: 95, status: 'healthy', icon: Key },
  { label: 'Access Control Integrity', value: 100, target: 100, status: 'healthy', icon: Shield },
  { label: 'Audit Log Completeness', value: 100, target: 99, status: 'healthy', icon: Activity },
  { label: 'HSM Availability', value: 99.99, target: 99.9, status: 'healthy', icon: Cpu },
  { label: 'TLS Coverage', value: 100, target: 100, status: 'healthy', icon: Globe },
];

const infrastructureStatus = [
  { name: 'Primary Database', status: 'healthy', latency: '2ms', region: 'US-East' },
  { name: 'HSM Cluster', status: 'healthy', latency: '<1ms', region: 'US-East' },
  { name: 'Backup Storage', status: 'healthy', latency: '5ms', region: 'US-West' },
  { name: 'CDN Edge', status: 'healthy', latency: '12ms', region: 'Global' },
];

const mockThreats: ThreatEvent[] = [
  { id: '1', type: 'Brute Force', severity: 'medium', message: 'Multiple failed login attempts from 203.45.67.89', timestamp: '14:07:32', blocked: true },
  { id: '2', type: 'SQL Injection', severity: 'high', message: 'Malicious query pattern detected and blocked', timestamp: '13:45:18', blocked: true },
  { id: '3', type: 'Rate Limit', severity: 'low', message: 'API rate limit exceeded by user session', timestamp: '13:22:05', blocked: true },
];

export default function SecurityCenter() {
  const [overallScore, setOverallScore] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [threats, setThreats] = useState(mockThreats);

  useEffect(() => {
    // Animate overall score
    const target = 98;
    const increment = target / 50;
    let current = 0;
    
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setOverallScore(target);
        clearInterval(interval);
      } else {
        setOverallScore(Math.floor(current));
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const handleSecurityScan = async () => {
    setIsScanning(true);
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsScanning(false);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-destructive bg-destructive/10 border-destructive/30';
      case 'high': return 'text-orange-400 bg-orange-400/10 border-orange-400/30';
      case 'medium': return 'text-amber-400 bg-amber-400/10 border-amber-400/30';
      case 'low': return 'text-primary bg-primary/10 border-primary/30';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  return (
    <DashboardLayout 
      title="Security Center" 
      subtitle="Enterprise security monitoring and threat detection"
    >
      <div className="space-y-6 animate-fade-in">
        {/* Security Score */}
        <div className="glass-card p-8 text-center gradient-border">
          <div className="max-w-md mx-auto">
            <div className="relative w-48 h-48 mx-auto mb-6">
              {/* Circular Progress */}
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-secondary"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${overallScore * 5.53} 553`}
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" />
                    <stop offset="100%" stopColor="hsl(var(--accent))" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold gradient-text">{overallScore}</span>
                <span className="text-sm text-muted-foreground">Security Score</span>
              </div>
            </div>
            <h2 className="text-xl font-semibold mb-2">Excellent Security Posture</h2>
            <p className="text-muted-foreground mb-6">
              All security systems are operational. Encryption and access controls are fully active.
            </p>
            <Button 
              onClick={handleSecurityScan} 
              disabled={isScanning}
              className="gap-2 bg-gradient-to-r from-primary to-accent"
            >
              <RefreshCw className={cn("w-4 h-4", isScanning && "animate-spin")} />
              {isScanning ? 'Scanning...' : 'Run Security Scan'}
            </Button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {securityMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div 
                key={metric.label}
                className="glass-card p-4 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground truncate">{metric.label}</span>
                </div>
                <div className="text-2xl font-bold text-accent mb-2">{metric.value}%</div>
                <Progress value={metric.value} className="h-1" />
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Infrastructure Status */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Infrastructure Status</h3>
              <div className="flex items-center gap-2 text-xs text-accent">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                All Systems Operational
              </div>
            </div>
            
            <div className="space-y-4">
              {infrastructureStatus.map((item, index) => (
                <div 
                  key={item.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Server className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.region}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      <span className="text-sm capitalize text-accent">{item.status}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Latency: {item.latency}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Threat Detection */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Threat Detection</h3>
              <span className="px-2 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                {threats.filter(t => t.blocked).length} Blocked Today
              </span>
            </div>
            
            <div className="space-y-3">
              {threats.map((threat) => (
                <div 
                  key={threat.id}
                  className={cn(
                    "p-3 rounded-lg border",
                    getSeverityColor(threat.severity)
                  )}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      <span className="font-medium text-sm">{threat.type}</span>
                    </div>
                    <span className="text-xs opacity-70">{threat.timestamp}</span>
                  </div>
                  <p className="text-xs opacity-80 mb-2">{threat.message}</p>
                  <div className="flex items-center gap-2">
                    {threat.blocked ? (
                      <span className="flex items-center gap-1 text-xs text-accent">
                        <Shield className="w-3 h-3" />
                        Blocked
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs text-amber-400">
                        <Eye className="w-3 h-3" />
                        Investigating
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Compliance & Standards */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-4">Compliance & Standards</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'FERPA', status: 'Compliant', icon: Shield },
              { name: 'SOC 2 Type II', status: 'Certified', icon: CheckCircle2 },
              { name: 'ISO 27001', status: 'Certified', icon: CheckCircle2 },
              { name: 'GDPR', status: 'Compliant', icon: Shield },
            ].map((standard) => {
              const Icon = standard.icon;
              return (
                <div key={standard.name} className="p-4 rounded-lg bg-secondary/30 border border-accent/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-5 h-5 text-accent" />
                    <span className="font-semibold">{standard.name}</span>
                  </div>
                  <span className="text-sm text-accent">{standard.status}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Post-Quantum Ready Notice */}
        <div className="glass-card p-6 border-l-4 border-primary">
          <div className="flex items-start gap-4">
            <Cpu className="w-6 h-6 text-primary shrink-0" />
            <div>
              <h3 className="font-semibold text-primary">Post-Quantum Cryptography Ready</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Architecture designed for future migration to post-quantum cryptographic algorithms. 
                CRYSTALS-Kyber and CRYSTALS-Dilithium integration pathways prepared for 
                NIST PQC standardization compliance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
