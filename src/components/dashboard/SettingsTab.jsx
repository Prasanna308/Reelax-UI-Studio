import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Shield, 
  Key, 
  Eye, 
  EyeOff, 
  RotateCw, 
  Bell, 
  Sliders, 
  Save
} from 'lucide-react';
import Button from '../common/Button';
import avatar from '../../assets/avatar.svg';

export default function SettingsTab() {
  // Load settings from localStorage or defaults
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('reelax_profile');
    return saved ? JSON.parse(saved) : {
      fullName: 'Prasanna Teella',
      email: 'prasanna@nxtwave.in',
      role: 'Workspace Administrator'
    };
  });

  const [preferences, setPreferences] = useState(() => {
    const saved = localStorage.getItem('reelax_preferences');
    return saved ? JSON.parse(saved) : {
      theme: 'dark',
      syncInterval: '30s',
      environment: 'production',
      latencyThreshold: '150ms'
    };
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('reelax_notifications');
    return saved ? JSON.parse(saved) : {
      syncFailures: true,
      weeklySummary: false,
      compactionAlerts: true,
      apiKeyExpiry: true
    };
  });

  const [showSecret, setShowSecret] = useState(false);
  const [apiKey, setApiKey] = useState('reelax_sec_d92384a8b7c91e0a2f4581c3d902be71');
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [notificationBanner, setNotificationBanner] = useState(null);

  const showBanner = (message, type = 'success') => {
    setNotificationBanner({ message, type });
    setTimeout(() => {
      setNotificationBanner(null);
    }, 4000);
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handlePreferenceChange = (name, value) => {
    setPreferences(prev => ({ ...prev, [name]: value }));
  };

  const handleNotificationToggle = (name) => {
    setNotifications(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const handleRegenerateKey = () => {
    setIsRegenerating(true);
    setTimeout(() => {
      const chars = '0123456789abcdef';
      let result = 'reelax_sec_';
      for (let i = 0; i < 32; i++) {
        result += chars[Math.floor(Math.random() * 16)];
      }
      setApiKey(result);
      setIsRegenerating(false);
      showBanner('API Secret Key has been successfully regenerated.', 'success');
    }, 1200);
  };

  const handleSaveAll = (e) => {
    e.preventDefault();
    localStorage.setItem('reelax_profile', JSON.stringify(profile));
    localStorage.setItem('reelax_preferences', JSON.stringify(preferences));
    localStorage.setItem('reelax_notifications', JSON.stringify(notifications));
    showBanner('All settings saved successfully!', 'success');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto font-sans pb-10">
      
      {/* Toast Notification Banner */}
      {notificationBanner && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-figma-lg shadow-lg border animate-in slide-in-from-top duration-300 ${
          notificationBanner.type === 'success' 
            ? 'bg-emerald-50 text-emerald-800 border-emerald-100' 
            : 'bg-rose-50 text-rose-800 border-rose-100'
        }`}>
          <div className={`w-2.5 h-2.5 rounded-full ${notificationBanner.type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
          <span className="text-sm font-semibold">{notificationBanner.message}</span>
        </div>
      )}

      <form onSubmit={handleSaveAll} className="space-y-6">
        
        {/* Profile Card */}
        <div className="bg-white border border-slate-200 rounded-figma-lg p-6 shadow-sm text-left">
          <div className="border-b border-slate-100 pb-4 mb-5">
            <h3 className="text-base font-bold text-slate-900 font-heading flex items-center gap-2">
              <User className="w-5 h-5 text-brand-500" />
              Profile Details
            </h3>
            <p className="text-xs text-slate-400 mt-1">Configure your workspace identity and contact info.</p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="flex flex-col items-center gap-3">
              <img src={avatar} alt="Avatar" className="w-20 h-20 rounded-full border border-slate-200 bg-slate-50" />
              <div className="flex gap-2">
                <button type="button" className="text-xxs font-semibold px-2.5 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-figma-md transition-colors">
                  Change
                </button>
              </div>
            </div>

            <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                <input 
                  type="text" 
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleProfileChange}
                  className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-figma-md bg-slate-50 hover:bg-white focus:bg-white focus:border-brand-500 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-figma-md bg-slate-50 hover:bg-white focus:bg-white focus:border-brand-500 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5 text-left sm:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Workspace Role</label>
                <div className="flex items-center gap-2 mt-1">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-100">
                    <Shield className="w-3.5 h-3.5 mr-1" />
                    {profile.role}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* System Settings & Preferences */}
        <div className="bg-white border border-slate-200 rounded-figma-lg p-6 shadow-sm text-left">
          <div className="border-b border-slate-100 pb-4 mb-5">
            <h3 className="text-base font-bold text-slate-900 font-heading flex items-center gap-2">
              <Sliders className="w-5 h-5 text-brand-500" />
              System Preferences
            </h3>
            <p className="text-xs text-slate-400 mt-1">Manage dashboard operations and active developer targets.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Environment Target</label>
              <div className="grid grid-cols-3 gap-2">
                {['development', 'staging', 'production'].map((env) => (
                  <button
                    key={env}
                    type="button"
                    onClick={() => handlePreferenceChange('environment', env)}
                    className={`py-2 px-3 text-xs font-semibold rounded-figma-md border transition-all duration-200 capitalize ${
                      preferences.environment === env
                        ? 'border-brand-500 bg-brand-50 text-brand-600 shadow-sm shadow-brand-500/5'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {env}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Dashboard Refresh Rate</label>
              <div className="grid grid-cols-4 gap-2">
                {['5s', '15s', '30s', '60s'].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => handlePreferenceChange('syncInterval', time)}
                    className={`py-2 px-1 text-xs font-semibold rounded-figma-md border transition-all duration-200 ${
                      preferences.syncInterval === time
                        ? 'border-brand-500 bg-brand-50 text-brand-600 shadow-sm shadow-brand-500/5'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Latency Alert Threshold</label>
              <select
                value={preferences.latencyThreshold}
                onChange={(e) => handlePreferenceChange('latencyThreshold', e.target.value)}
                className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-figma-md bg-slate-50 hover:bg-white focus:bg-white focus:border-brand-500 focus:outline-none transition-colors"
              >
                <option value="100ms">100 ms (Strict SLA)</option>
                <option value="150ms">150 ms (Normal SLA)</option>
                <option value="200ms">200 ms (Relaxed SLA)</option>
                <option value="500ms">500 ms (Legacy Target)</option>
              </select>
            </div>

            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Interface Theme</label>
              <div className="grid grid-cols-3 gap-2">
                {['light', 'dark', 'system'].map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => handlePreferenceChange('theme', theme)}
                    className={`py-2 px-3 text-xs font-semibold rounded-figma-md border transition-all duration-200 capitalize flex items-center justify-center gap-1.5 ${
                      preferences.theme === theme
                        ? 'border-brand-500 bg-brand-50 text-brand-600 shadow-sm shadow-brand-500/5'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* API Credentials */}
        <div className="bg-white border border-slate-200 rounded-figma-lg p-6 shadow-sm text-left">
          <div className="border-b border-slate-100 pb-4 mb-5">
            <h3 className="text-base font-bold text-slate-900 font-heading flex items-center gap-2">
              <Key className="w-5 h-5 text-brand-500" />
              API Key Management
            </h3>
            <p className="text-xs text-slate-400 mt-1">Credentials used for programmatically syncing Reelax database feeds.</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Client Identifier</label>
              <input 
                type="text" 
                readOnly
                value="client_9824_f392_nxtwave"
                className="w-full text-sm px-3.5 py-2.5 border border-slate-200 rounded-figma-md bg-slate-50 text-slate-500 select-all focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Client Secret Key</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input 
                    type={showSecret ? "text" : "password"}
                    readOnly
                    value={apiKey}
                    className="w-full text-sm pl-3.5 pr-10 py-2.5 border border-slate-200 rounded-figma-md bg-slate-50 text-slate-700 font-mono select-all focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowSecret(!showSecret)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <Button
                  variant="outline"
                  size="md"
                  onClick={handleRegenerateKey}
                  disabled={isRegenerating}
                  icon={RotateCw}
                  className={isRegenerating ? "animate-spin" : ""}
                >
                  Regenerate
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Checkbox Grid */}
        <div className="bg-white border border-slate-200 rounded-figma-lg p-6 shadow-sm text-left">
          <div className="border-b border-slate-100 pb-4 mb-5">
            <h3 className="text-base font-bold text-slate-900 font-heading flex items-center gap-2">
              <Bell className="w-5 h-5 text-brand-500" />
              Notification Settings
            </h3>
            <p className="text-xs text-slate-400 mt-1">Configure when and where system audit alerts are delivered.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { id: 'syncFailures', label: 'Notify on Sync Failures', desc: 'Get immediate email alert if system DB sync fails.' },
              { id: 'weeklySummary', label: 'Weekly Summary Digest', desc: 'Receive automated overall latency metrics report.' },
              { id: 'compactionAlerts', label: 'Compaction Engine Alerts', desc: 'Get alerted when auto-compaction saves >10% overhead.' },
              { id: 'apiKeyExpiry', label: 'API Key Expiration warnings', desc: 'Get notices 30 days prior to API keys expiring.' }
            ].map((n) => (
              <label 
                key={n.id}
                className="flex items-start space-x-3 p-3 bg-slate-50 hover:bg-slate-100/70 border border-slate-100 hover:border-slate-200 rounded-figma-md cursor-pointer transition-all duration-200"
              >
                <input 
                  type="checkbox"
                  checked={notifications[n.id]}
                  onChange={() => handleNotificationToggle(n.id)}
                  className="mt-1 w-4 h-4 text-brand-500 border-slate-300 rounded focus:ring-brand-500/20"
                />
                <div className="text-left">
                  <p className="text-xs font-semibold text-slate-800">{n.label}</p>
                  <p className="text-xxs text-slate-400 mt-0.5">{n.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" size="md">
            Reset Changes
          </Button>
          <Button type="submit" variant="primary" size="md" icon={Save}>
            Save All Preferences
          </Button>
        </div>

      </form>
    </div>
  );
}
