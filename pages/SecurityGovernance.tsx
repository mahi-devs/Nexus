
import React, { useState } from 'react';
import { Shield, Database, Lock, History, AlertCircle, CheckCircle2, RefreshCw, HardDrive, Download, Trash2, ArrowRight, Eye, UserCheck } from 'lucide-react';
import { Role } from '../types.ts';

interface SecurityGovernanceProps {
  userRole: Role;
  addNotification: (message: string, type?: string) => void;
}

const SecurityGovernance: React.FC<SecurityGovernanceProps> = ({ userRole, addNotification }) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [snapshots, setSnapshots] = useState([
    { id: 'SNAP-2024-07-28', date: 'Jul 28, 2024', size: '2.4 GB', type: 'Full System', status: 'Verfied' },
    { id: 'SNAP-2024-07-27', date: 'Jul 27, 2024', size: '2.3 GB', type: 'Database Only', status: 'Verfied' },
    { id: 'SNAP-2024-07-26', date: 'Jul 26, 2024', size: '2.4 GB', type: 'Full System', status: 'Archive' },
  ]);

  const handleManualBackup = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      addNotification('Instant snapshot created and propagated to offsite storage.', 'success');
    }, 2000);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Security Governance</h1>
          <p className="text-slate-500 mt-1 font-medium">Strategic oversight of organizational data redundancy and threat protection.</p>
        </div>
        <button 
          onClick={handleManualBackup}
          disabled={isSyncing}
          className="bg-slate-900 text-white px-10 py-4 rounded-[2.5rem] font-black text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-black transition-all shadow-2xl shadow-slate-900/30 hover:-translate-y-1"
        >
          {isSyncing ? <RefreshCw className="animate-spin" size={16} /> : <HardDrive size={16} />}
          Force Redundancy Sync
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         <Metric icon={<Shield className="text-emerald-500"/>} label="Trust Score" value="99.9%" desc="Integrity verified" />
         <Metric icon={<Database className="text-indigo-500"/>} label="Snapshots" value="12 Active" desc="Last: 4h ago" />
         <Metric icon={<Lock className="text-amber-500"/>} label="2FA Adoption" value="100%" desc="Mandatory enabled" />
         <Metric icon={<UserCheck className="text-indigo-500"/>} label="Access Audit" value="Healthy" desc="No anomalies" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl overflow-hidden">
             <div className="p-10 border-b border-slate-100 bg-slate-50/30 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-900 text-white rounded-2xl">
                    <History size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">Data Snapshot Ledger</h3>
                </div>
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-white px-4 py-2 rounded-xl border border-indigo-100">Frequency: Hourly</span>
             </div>
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-slate-50/50">
                    <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                      <th className="px-10 py-6">Snapshot Identity</th>
                      <th className="px-10 py-6 text-center">Payload Size</th>
                      <th className="px-10 py-6 text-center">Protocol</th>
                      <th className="px-10 py-6 text-right">Operational Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm font-bold">
                    {snapshots.map(snap => (
                      <tr key={snap.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-10 py-6">
                           <p className="font-black text-slate-900">{snap.id}</p>
                           <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">{snap.date}</p>
                        </td>
                        <td className="px-10 py-6 font-mono text-center text-slate-500">{snap.size}</td>
                        <td className="px-10 py-6 text-center">
                           <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border ${
                             snap.status === 'Verfied' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-100'
                           }`}>
                             {snap.status}
                           </span>
                        </td>
                        <td className="px-10 py-6 text-right">
                          <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                             <button onClick={() => addNotification('Restoration sequence initiated.', 'info')} className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"><RefreshCw size={16} /></button>
                             <button onClick={() => addNotification('Payload download starting...', 'info')} className="p-2.5 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-900 hover:text-white transition-all shadow-sm"><Download size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
             </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-10">
           <div className="bg-rose-900 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden border border-rose-800">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 blur-[60px] rounded-full translate-x-24 -translate-y-24"></div>
              <h3 className="text-[10px] font-black text-rose-300 uppercase tracking-[0.4em] mb-10 flex items-center gap-2">
                <AlertCircle size={14} /> Critical Oversight
              </h3>
              <div className="space-y-8 relative z-10">
                 <p className="text-lg font-bold leading-tight">Master Emergency Isolation</p>
                 <p className="text-xs text-rose-200/60 leading-relaxed font-medium">Immediately sever all external API connections and force a global session reset. Use only during confirmed data breaches.</p>
                 <button className="w-full py-6 bg-white text-rose-900 rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl hover:bg-rose-100 transition-all active:scale-95">Initiate Lockdown</button>
              </div>
           </div>

           <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl overflow-hidden space-y-8">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-2 flex items-center gap-3">
                <Eye size={14} className="text-indigo-600" /> Recent Audit Entries
              </h3>
              <div className="space-y-6">
                 <AuditLog user="Ada Lovelace" action="Global Config Update" time="2h ago" />
                 <AuditLog user="System" action="Automated Snapshot BKP-001" time="4h ago" />
                 <AuditLog user="Linus Torvalds" action="SSO Cert Rotation" time="Yesterday" />
              </div>
              <button className="w-full py-4 border border-slate-100 rounded-[2rem] text-[9px] font-black uppercase tracking-widest text-slate-400 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                 View Full Audit Trail <ArrowRight size={14} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

const Metric = ({ icon, label, value, desc }: any) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-lg group hover:border-indigo-200 transition-all">
    <div className="p-4 bg-slate-50 rounded-2xl w-fit mb-6 group-hover:bg-indigo-50 transition-all">
      {icon}
    </div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <h4 className="text-2xl font-black text-slate-900 tracking-tight">{value}</h4>
    <p className="text-[10px] text-slate-400 font-bold uppercase mt-3 italic">{desc}</p>
  </div>
);

const AuditLog = ({ user, action, time }: any) => (
  <div className="flex items-start justify-between">
    <div className="space-y-1">
       <p className="text-xs font-black text-slate-900">{action}</p>
       <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{user}</p>
    </div>
    <span className="text-[10px] font-black text-indigo-400">{time}</span>
  </div>
);

export default SecurityGovernance;
