
import React, { useState } from 'react';
import { Globe, Save, RefreshCw, Cpu, Database, Cloud, Shield, Lock, Bell, Zap, Image, Type } from 'lucide-react';
import { Role } from '../types.ts';

interface SystemConfigProps {
  userRole: Role;
  addNotification: (message: string, type?: string) => void;
}

const SystemConfig: React.FC<SystemConfigProps> = ({ userRole, addNotification }) => {
  const [isSaving, setIsSaving] = useState(false);
  const [config, setConfig] = useState({
    platformName: 'Nexus Enterprise',
    maintenanceMode: false,
    publicRegistration: false,
    emailNotifications: true,
    cloudSyncInterval: '15 mins',
    defaultTheme: 'Corporate Blue',
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      addNotification('Global System Configuration propagated successfully.', 'success');
    }, 1500);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">System Configuration</h1>
          <p className="text-slate-500 mt-1 font-medium">Define global platform architecture and corporate branding parameters.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="bg-indigo-600 text-white px-10 py-4 rounded-[2.5rem] font-black text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-600/30 hover:-translate-y-1"
        >
          {isSaving ? <RefreshCw className="animate-spin" size={16} /> : <Save size={16} />}
          Commit Global Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl overflow-hidden p-10">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-10 flex items-center gap-3">
              <Zap size={14} className="text-indigo-600" /> Platform Core
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <ConfigInput label="Platform Display Name" value={config.platformName} icon={<Type size={18}/>} onChange={v => setConfig({...config, platformName: v})} />
              <ConfigSelect label="Cloud Sync Frequency" value={config.cloudSyncInterval} options={['5 mins', '15 mins', '1 hour', 'Daily']} icon={<Cloud size={18}/>} onChange={v => setConfig({...config, cloudSyncInterval: v})} />
              <ConfigToggle label="Maintenance Mode" active={config.maintenanceMode} icon={<Lock size={18}/>} onToggle={() => setConfig({...config, maintenanceMode: !config.maintenanceMode})} desc="Restrict access to all non-governance roles." />
              <ConfigToggle label="Public Registration" active={config.publicRegistration} icon={<Globe size={18}/>} onToggle={() => setConfig({...config, publicRegistration: !config.publicRegistration})} desc="Allow new personnel to register externally." />
            </div>
          </div>

          <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl overflow-hidden p-10">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-10 flex items-center gap-3">
              <Image size={14} className="text-indigo-600" /> Branding & Aesthetics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               <ConfigSelect label="Interface Theme" value={config.defaultTheme} options={['Corporate Blue', 'Dark Obsidian', 'Neon Grid', 'Minimalist White']} icon={<Image size={18}/>} onChange={v => setConfig({...config, defaultTheme: v})} />
               <div className="space-y-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Corporate Logo Overlay</p>
                  <div className="border-2 border-dashed border-slate-200 rounded-[2rem] p-8 flex flex-col items-center justify-center bg-slate-50 text-slate-400 hover:border-indigo-300 transition-all cursor-pointer">
                    <Image size={32} strokeWidth={1} className="mb-2" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Update Asset</span>
                  </div>
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-10">
           <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group border border-slate-800">
             <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full translate-x-32 -translate-y-32"></div>
             <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-10 relative z-10">Deployment Overview</h3>
             <div className="space-y-8 relative z-10">
                <StatusItem label="Environment" value="Production - Stable" />
                <StatusItem label="API Version" value="v4.2.0-LTS" />
                <StatusItem label="Engine Runtime" value="Nexus-Go Cluster" />
                <div className="pt-6 border-t border-white/5">
                   <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest flex items-center gap-2">
                     <Cpu size={12} /> Resource Allocation: Optimal
                   </p>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const ConfigInput = ({ label, value, icon, onChange }: any) => (
  <div className="space-y-4">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">{label}</label>
    <div className="relative group">
      <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">{icon}</div>
      <input 
        value={value} 
        onChange={e => onChange(e.target.value)}
        className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] text-sm font-black outline-none focus:border-indigo-400 focus:bg-white transition-all" 
      />
    </div>
  </div>
);

const ConfigSelect = ({ label, value, options, icon, onChange }: any) => (
  <div className="space-y-4">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">{label}</label>
    <div className="relative group">
      <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">{icon}</div>
      <select 
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full pl-16 pr-12 py-5 bg-slate-50 border border-slate-200 rounded-[2rem] text-sm font-black outline-none focus:border-indigo-400 focus:bg-white transition-all appearance-none cursor-pointer"
      >
        {options.map((o: string) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  </div>
);

const ConfigToggle = ({ label, active, icon, onToggle, desc }: any) => (
  <div className="flex gap-6 p-6 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:border-indigo-200 transition-all group cursor-pointer" onClick={onToggle}>
    <div className={`p-4 rounded-2xl shrink-0 transition-all ${active ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-400 shadow-sm'}`}>
      {icon}
    </div>
    <div>
      <h4 className="text-sm font-black text-slate-900 tracking-tight">{label}</h4>
      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 leading-relaxed">{desc}</p>
      <div className={`mt-4 w-12 h-6 rounded-full relative transition-all ${active ? 'bg-indigo-600' : 'bg-slate-200'}`}>
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${active ? 'right-1' : 'left-1'}`}></div>
      </div>
    </div>
  </div>
);

const StatusItem = ({ label, value }: any) => (
  <div className="flex justify-between items-center">
    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
    <span className="text-xs font-black text-white">{value}</span>
  </div>
);

export default SystemConfig;
