import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { 
  User, 
  Shield, 
  Bell, 
  Key, 
  Lock, 
  Globe,
  Mail,
  Smartphone,
  Eye,
  EyeOff,
  CheckCircle2,
  Save
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export default function Settings() {
  const { user } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    securityAlerts: true,
    auditDigest: false,
    twoFactorEnabled: true,
    sessionTimeout: '30',
    encryptionLevel: 'AES-256',
  });

  const handleSave = () => {
    // Simulate save
    console.log('Settings saved:', settings);
  };

  return (
    <DashboardLayout 
      title="Settings" 
      subtitle="Manage your account and security preferences"
    >
      <div className="max-w-4xl animate-fade-in">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="bg-secondary/50 p-1">
            <TabsTrigger value="profile" className="gap-2">
              <User className="w-4 h-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="w-4 h-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-6">Profile Information</h3>
              
              <div className="flex items-center gap-6 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <User className="w-10 h-10 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold">{user?.name}</h4>
                  <p className="text-muted-foreground">{user?.email}</p>
                  <span className={cn(
                    "inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium capitalize",
                    user?.role === 'admin' ? 'bg-destructive/20 text-destructive' :
                    user?.role === 'faculty' ? 'bg-primary/20 text-primary' :
                    'bg-accent/20 text-accent'
                  )}>
                    {user?.role}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input defaultValue={user?.name} className="bg-secondary/50" />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input defaultValue={user?.email} className="bg-secondary/50" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Input defaultValue={user?.department} className="bg-secondary/50" />
                </div>
                <div className="space-y-2">
                  <Label>Employee ID</Label>
                  <Input defaultValue={user?.id} className="bg-secondary/50 font-mono" disabled />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-6">Security Settings</h3>
              
              {/* Two-Factor Authentication */}
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {settings.twoFactorEnabled && (
                    <span className="flex items-center gap-1 text-xs text-accent">
                      <CheckCircle2 className="w-3 h-3" />
                      Enabled
                    </span>
                  )}
                  <Switch 
                    checked={settings.twoFactorEnabled}
                    onCheckedChange={(checked) => setSettings({ ...settings, twoFactorEnabled: checked })}
                  />
                </div>
              </div>

              {/* Password Change */}
              <div className="space-y-4">
                <h4 className="font-medium">Change Password</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Current Password</Label>
                    <div className="relative">
                      <Input 
                        type={showPassword ? 'text' : 'password'} 
                        placeholder="••••••••" 
                        className="bg-secondary/50 pr-10"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>New Password</Label>
                    <Input type="password" placeholder="••••••••" className="bg-secondary/50" />
                  </div>
                </div>
              </div>

              {/* Session Settings */}
              <div className="mt-6 pt-6 border-t border-border">
                <h4 className="font-medium mb-4">Session Settings</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm">Session Timeout</p>
                    <p className="text-xs text-muted-foreground">Automatically log out after inactivity</p>
                  </div>
                  <select 
                    value={settings.sessionTimeout}
                    onChange={(e) => setSettings({ ...settings, sessionTimeout: e.target.value })}
                    className="bg-secondary/50 border border-border rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="120">2 hours</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Encryption Info */}
            <div className="glass-card p-6 border-l-4 border-accent">
              <div className="flex items-start gap-4">
                <Lock className="w-6 h-6 text-accent shrink-0" />
                <div>
                  <h4 className="font-semibold text-accent">Encryption Status</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your data is protected with AES-256 encryption at rest and TLS 1.3 in transit.
                    Encryption keys are managed by our HSM-protected KMS infrastructure.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-6">Notification Preferences</h3>
              
              <div className="space-y-4">
                {[
                  { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive updates via email', icon: Mail },
                  { key: 'securityAlerts', label: 'Security Alerts', desc: 'Get notified about security events', icon: Shield },
                  { key: 'auditDigest', label: 'Daily Audit Digest', desc: 'Summary of audit events', icon: Globe },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.key} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                      <Switch 
                        checked={settings[item.key as keyof typeof settings] as boolean}
                        onCheckedChange={(checked) => setSettings({ ...settings, [item.key]: checked })}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Save Button */}
        <div className="flex justify-end mt-6">
          <Button onClick={handleSave} className="gap-2 bg-gradient-to-r from-primary to-primary/80">
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
