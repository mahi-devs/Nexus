
import React, { useState } from 'react';
import { Settings as SettingsIcon, Shield, Globe, Bell, Users, ChevronRight, UserCheck, Check, HardDrive, Cpu, Radio, ShieldCheck, Database, Key, Terminal, Save, AlertTriangle } from 'lucide-react';
import { Role } from '../types.ts';
import { Navigate, useLocation, useNavigate } from 'react-router';

interface SettingsProps {
  userRole: Role;
}

const Settings: React.FC<SettingsProps> = ({ userRole }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  
  const searchParams = new URLSearchParams(location.search);
  const activeView = searchParams.get('tab') === 'system' ? 'system' : 'roles';

  if (userRole !== 'SUPER_ADMIN') return <Navigate to="/" />;

  const handleTabChange = (view: 'roles' | 'system') => {
    navigate(`/settings${view === 'system' ? '?tab=system' : ''}`);
  };

  const handleGlobalSave = () => {
    setSaveStatus('saving');
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1500);
  };

  const sections = [
    { title: 'Identity & Access', icon: <Users />, desc: 'Global authentication, OAuth2, and SSO hooks.', color: 'text-indigo-600 bg-indigo-50' },
    { title: 'System Environment', icon: <Globe />, desc: 'Localization, time zones, and API endpoints.', color: 'text-emerald-600 bg-emerald-50' },
    { title: 'Privacy & Compliance', icon: <Shield />, desc: 'GDPR compliance, data retention, and 2FA.', color: 'text-rose-600 bg-rose-50' },
    { title: 'Notification Engine', icon: <Bell />, desc: 'SMTP relay and mobile push configurations.', color: 'text-amber-600 bg-amber-50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            Platform Master Control
            <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase rounded-full shadow-lg shadow-indigo-600/20">Root Access</span>
          </h1>
          <p className="text-slate-500 mt-1">Definitive configuration of global architecture, user hierarchies, and core environment parameters.</p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shadow-sm shrink-0">
          <button 
            onClick={() => handleTabChange('roles')} 
            className={`px-8 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeView === 'roles' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <UserCheck size={14} /> Permissions
          </button>
          <button 
            onClick={() => handleTabChange('system')} 
            className={`px-8 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeView === 'system' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <HardDrive size={14} /> Environment
          </button>
        </div>
      </div>

      {activeView === 'roles' ? (
        <div className="space-y-8 animate-in slide-in-from-left duration-300">
           <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group border border-slate-800">
             <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
               <div className="max-w-2xl">
                 <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-indigo-600 rounded-2xl border border-indigo-500 shadow-lg shadow-indigo-600/20">
                        <ShieldCheck size={24} />
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tight">Access Control Matrix</h3>
                 </div>
                 <p className="text-slate-300 text-lg leading-relaxed font-medium">
                   Determine capabilities for subordinate roles. Changes to this matrix propagate to the authentication middleware and API gateways immediately.
                 </p>
               </div>
               <button 
                onClick={handleGlobalSave}
                disabled={saveStatus !== 'idle'}
                className="px-10 py-5 bg-indigo-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-indigo-600/40 hover:bg-indigo-500 hover:-translate-y-1 transition-all shrink-0 flex items-center gap-3"
              >
                 {saveStatus === 'idle' ? <Save size={18} /> : saveStatus === 'saving' ? <Database className="animate-spin" size={18} /> : <Check size={18} />}
                 {saveStatus === 'idle' ? 'Propagate Changes' : saveStatus === 'saving' ? 'Committing...' : 'DB Updated'}
               </button>
             </div>
             <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full translate-x-32 -translate-y-32 group-hover:bg-indigo-500/20 transition-all duration-700"></div>
           </div>

           <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl overflow-hidden">
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-slate-50/50">
                    <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                      <th className="px-10 py-6">Operational Capability</th>
                      <th className="px-10 py-6 text-center">System Owner</th>
                      <th className="px-10 py-6 text-center">HR Admin</th>
                      <th className="px-10 py-6 text-center">Ops Manager</th>
                      <th className="px-10 py-6 text-center">Standard User</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-sm font-medium">
                    <PermissionRow title="Full Database Snapshots" roles={[true, false, false, false]} />
                    <PermissionRow title="Role & Permission Creation" roles={[true, false, false, false]} />
                    <PermissionRow title="Global Payroll Disbursement" roles={[true, true, false, false]} />
                    <PermissionRow title="Infrastructure Audit Logs" roles={[true, false, true, false]} />
                    <PermissionRow title="HR Strategic Analytics" roles={[true, true, true, false]} />
                    <PermissionRow title="Financial Ledger Access" roles={[true, true, false, false]} />
                    <PermissionRow title="Internal Secure Messaging" roles={[true, true, true, true]} />
                  </tbody>
               </table>
             </div>
           </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in slide-in-from-right duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sections.map((s, i) => (
              <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm hover:shadow-2xl hover:border-indigo-200 transition-all group cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50/50 blur-3xl rounded-full translate-x-16 -translate-y-16 group-hover:bg-indigo-50/50 transition-all"></div>
                <div className="flex items-start justify-between relative z-10">
                  <div className="flex gap-8">
                    <div className={`p-5 rounded-2xl ${s.color} transition-all group-hover:scale-110 shadow-sm`}>
                      {React.cloneElement(s.icon as React.ReactElement<any>, { size: 28 })}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{s.title}</h3>
                      <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-[240px]">{s.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>
          
          <div className={`p-10 rounded-[3rem] shadow-2xl relative overflow-hidden transition-all duration-500 ${isMaintenanceMode ? 'bg-rose-900 text-white' : 'bg-slate-900 text-white'}`}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="flex items-center gap-6">
                <div className={`p-4 rounded-2xl border transition-colors duration-500 ${isMaintenanceMode ? 'bg-white/10 border-white/20 text-rose-300' : 'bg-indigo-500/20 border-white/10 text-indigo-400'}`}>
                  {isMaintenanceMode ? <AlertTriangle size={32} /> : <Cpu size={32} />}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{isMaintenanceMode ? 'CRITICAL: MAINTENANCE ACTIVE' : 'Global System Status'}</h3>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${isMaintenanceMode ? 'bg-rose-400' : 'bg-emerald-500'} animate-pulse`}></div>
                      <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
                        {isMaintenanceMode ? 'Offline: Strategic Lockout' : 'Core Status: Optimal (Nodes 12/12)'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                 <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">Export System Config</button>
                 <button 
                  onClick={() => setIsMaintenanceMode(!isMaintenanceMode)}
                  className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-xl ${
                    isMaintenanceMode ? 'bg-white text-rose-900 hover:bg-slate-100 shadow-rose-900/40' : 'bg-rose-600 text-white hover:bg-rose-500 shadow-rose-600/20'
                  }`}
                >
                   <Radio size={14} className={isMaintenanceMode ? '' : 'animate-pulse'} /> 
                   {isMaintenanceMode ? 'Exit Maintenance' : 'Activate Maintenance'}
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const PermissionRow = ({ title, roles }: { title: string; roles: boolean[] }) => (
  <tr className="hover:bg-slate-50 transition-colors">
    <td className="px-10 py-6 font-bold text-slate-700 text-sm tracking-tight">{title}</td>
    {roles.map((r, i) => (
      <td key={i} className="px-10 py-6 text-center">
        <div className={`inline-flex items-center justify-center w-8 h-8 rounded-xl transition-all ${r ? 'bg-emerald-50 text-emerald-500 shadow-sm border border-emerald-100' : 'bg-slate-100 text-slate-300 border border-slate-50'}`}>
          {r ? <Check size={16} strokeWidth={3} /> : <div className="w-2 h-0.5 bg-slate-300 rounded-full"></div>}
        </div>
      </td>
    ))}
  </tr>
);

export default Settings;
