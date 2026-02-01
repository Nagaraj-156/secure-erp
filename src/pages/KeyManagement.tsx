import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { 
  Key, 
  RefreshCw, 
  Shield, 
  Lock, 
  Unlock,
  Archive,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Server,
  Database,
  ArrowRight,
  Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface KeyInfo {
  id: string;
  name: string;
  type: 'master' | 'data' | 'session';
  algorithm: string;
  status: 'active' | 'rotating' | 'scheduled' | 'revoked';
  createdAt: string;
  expiresAt: string;
  rotationInterval: number;
  usageCount: number;
  hsmProtected: boolean;
}

const mockKeys: KeyInfo[] = [
  {
    id: 'key-master-001',
    name: 'Master Encryption Key',
    type: 'master',
    algorithm: 'AES-256-GCM',
    status: 'active',
    createdAt: '2024-01-01',
    expiresAt: '2025-01-01',
    rotationInterval: 90,
    usageCount: 158472,
    hsmProtected: true,
  },
  {
    id: 'key-data-001',
    name: 'Academic Data Key',
    type: 'data',
    algorithm: 'AES-256-CBC',
    status: 'active',
    createdAt: '2024-01-15',
    expiresAt: '2024-04-15',
    rotationInterval: 30,
    usageCount: 45892,
    hsmProtected: true,
  },
  {
    id: 'key-session-001',
    name: 'Session Token Key',
    type: 'session',
    algorithm: 'RSA-2048',
    status: 'rotating',
    createdAt: '2024-01-10',
    expiresAt: '2024-02-10',
    rotationInterval: 7,
    usageCount: 12458,
    hsmProtected: false,
  },
];

const lifecycleSteps = [
  { id: 1, name: 'Generation', icon: Key, description: 'Cryptographically secure key generation' },
  { id: 2, name: 'Storage', icon: Database, description: 'HSM-protected secure storage' },
  { id: 3, name: 'Usage', icon: Activity, description: 'Encrypt/decrypt operations' },
  { id: 4, name: 'Rotation', icon: RefreshCw, description: 'Scheduled key rotation' },
  { id: 5, name: 'Revocation', icon: Trash2, description: 'Secure key destruction' },
];

export default function KeyManagement() {
  const [keys, setKeys] = useState(mockKeys);
  const [selectedKey, setSelectedKey] = useState<KeyInfo | null>(null);
  const [isRotating, setIsRotating] = useState(false);
  const [activeStep, setActiveStep] = useState(3);

  // Simulate lifecycle animation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => prev >= 5 ? 1 : prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleRotateKey = async (keyId: string) => {
    setIsRotating(true);
    // Simulate rotation
    await new Promise(resolve => setTimeout(resolve, 2000));
    setKeys(prev => prev.map(k => 
      k.id === keyId 
        ? { ...k, status: 'active' as const, createdAt: new Date().toISOString().split('T')[0] }
        : k
    ));
    setIsRotating(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-accent bg-accent/10 border-accent/20';
      case 'rotating': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'scheduled': return 'text-primary bg-primary/10 border-primary/20';
      case 'revoked': return 'text-destructive bg-destructive/10 border-destructive/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getKeyTypeColor = (type: string) => {
    switch (type) {
      case 'master': return 'from-destructive/20 to-destructive/5 border-destructive/30';
      case 'data': return 'from-primary/20 to-primary/5 border-primary/30';
      case 'session': return 'from-accent/20 to-accent/5 border-accent/30';
      default: return 'from-muted to-muted/5 border-border';
    }
  };

  const getDaysUntilExpiry = (expiresAt: string) => {
    const expiry = new Date(expiresAt);
    const today = new Date();
    const diff = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  return (
    <DashboardLayout 
      title="Key Management Service" 
      subtitle="Cloud KMS - Enterprise key lifecycle management"
    >
      <div className="space-y-6 animate-fade-in">
        {/* KMS Status Banner */}
        <div className="glass-card p-6 gradient-border">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Key className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Cloud Key Management Service</h2>
                <p className="text-muted-foreground">AWS KMS / Azure Key Vault Compatible</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
                <Shield className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-accent">HSM Protected</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <Server className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">FIPS 140-2 Level 3</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Lifecycle Flow */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-6">Key Lifecycle Flow</h3>
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary hidden lg:block" />
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {lifecycleSteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeStep === step.id;
                
                return (
                  <div 
                    key={step.id}
                    className={cn(
                      "relative flex flex-col items-center text-center p-4 rounded-xl transition-all duration-500",
                      isActive ? "bg-primary/10 scale-105" : "bg-secondary/30"
                    )}
                  >
                    <div className={cn(
                      "w-16 h-16 rounded-xl flex items-center justify-center mb-3 transition-all duration-500",
                      isActive 
                        ? "bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20" 
                        : "bg-secondary"
                    )}>
                      <Icon className={cn(
                        "w-7 h-7 transition-colors",
                        isActive ? "text-primary-foreground" : "text-muted-foreground"
                      )} />
                    </div>
                    <h4 className={cn(
                      "font-semibold mb-1 transition-colors",
                      isActive ? "text-primary" : "text-foreground"
                    )}>{step.name}</h4>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                    
                    {index < lifecycleSteps.length - 1 && (
                      <ArrowRight className="absolute -right-2 top-8 w-4 h-4 text-muted-foreground hidden lg:block" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Keys Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {keys.map((key) => {
            const daysUntilExpiry = getDaysUntilExpiry(key.expiresAt);
            const expiryPercentage = Math.max(0, Math.min(100, (daysUntilExpiry / key.rotationInterval) * 100));
            
            return (
              <div 
                key={key.id}
                className={cn(
                  "glass-card p-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 border-l-4",
                  getKeyTypeColor(key.type)
                )}
                onClick={() => setSelectedKey(key)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      key.type === 'master' ? 'bg-destructive/10' : 
                      key.type === 'data' ? 'bg-primary/10' : 'bg-accent/10'
                    )}>
                      <Key className={cn(
                        "w-5 h-5",
                        key.type === 'master' ? 'text-destructive' : 
                        key.type === 'data' ? 'text-primary' : 'text-accent'
                      )} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{key.name}</h4>
                      <p className="text-xs text-muted-foreground font-mono">{key.algorithm}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium capitalize border",
                    getStatusColor(key.status)
                  )}>
                    {key.status}
                  </span>
                </div>

                {/* Key Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Usage Count</span>
                    <span className="font-medium">{key.usageCount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">HSM Protected</span>
                    <span className={cn("font-medium", key.hsmProtected ? "text-accent" : "text-muted-foreground")}>
                      {key.hsmProtected ? 'Yes' : 'No'}
                    </span>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Rotation Timer</span>
                      <span className="font-medium">{daysUntilExpiry} days</span>
                    </div>
                    <Progress value={expiryPercentage} className="h-1.5" />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 gap-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRotateKey(key.id);
                    }}
                    disabled={isRotating}
                  >
                    <RefreshCw className={cn("w-4 h-4", isRotating && "animate-spin")} />
                    Rotate
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                    <Archive className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Security Notice */}
        <div className="glass-card p-6 border-l-4 border-accent">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-accent shrink-0" />
            <div>
              <h3 className="font-semibold text-accent">HSM Security Notice</h3>
              <p className="text-sm text-muted-foreground mt-1">
                All master and data encryption keys are protected by Hardware Security Modules (HSM) 
                certified to FIPS 140-2 Level 3. Key material never leaves the HSM boundary. 
                All key operations are logged and monitored for compliance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
