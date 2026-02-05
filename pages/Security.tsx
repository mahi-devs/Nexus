
import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShieldAlert, Database, Lock, Terminal, ShieldCheck, RefreshCcw, 
  HardDrive, Cpu, Cloud, Zap, Activity, Radio, AlertTriangle, 
  Server, LifeBuoy, Bug, Power, Play, RotateCcw, Search, ExternalLink,
  Eye, Globe, Shield, Target, Flame, Wifi, MoreHorizontal, Fingerprint, Key, BarChart3, Clock, AlertCircle, Loader2, ArrowUpCircle, Check, Settings
} from 'lucide-react';
import { Role, SystemIssue } from '../types.ts';

interface SecurityProps {
  userRole: Role;
}

const Security: React.FC<SecurityProps> = ({ userRole }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [backupProgress, setBackupProgress] = useState<number | null>(null);
  const [restoreProgress, setRestoreProgress] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'infrastructure' | 'monitor' | 'issues' | 'terminal' | 'updates'>('infrastructure');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [issues, setIssues] = useState<SystemIssue[]>([
    { id: 'ERR-402', title: 'Latency spike in US-East DB Shard', severity: 'high', status: 'investigating', reportedAt: '10 mins ago' },
    { id: 'BUG-12', title: 'SSO login loop on Safari mobile', severity: 'medium', status: 'open', reportedAt: '2 hours ago' },
    { id: 'SEC-01', title: 'Suspicious IP pattern detected', severity: 'critical', status: 'open', reportedAt: '45 mins ago' },
    { id: 'ERR-101', title: 'Memory leak in Reporting Service', severity: 'medium', status: 'resolved', reportedAt: 'Yesterday' },
  ]);

  const [logs, setLogs] = useState<string[]>([
    "Initializing secure kernel v2.4.0...",
    "Node Cluster 'Nexus-Core' health: OPTIMAL",
    "Database Shards status: 5/5 ONLINE",
    "Firewall level: MAXIMUM SECURITY",
    "Backup cycle status: COMPLETED",
    "Security Monitor: Watching active packets...",
    "Encrypted tunnel established with Primary Vault.",
    "Root Terminal: Ready for input."
  ]);

  const threatFeeds = [
    { id: 1, type: 'Brute Force Attempt', source: '192.168.1.104', target: 'Auth-Node-01', status: 'Blocked', time: '2 mins ago' },
    { id: 2, type: 'Inbound Port Scan', source: '45.122.9.1', target: 'Internal-DB', status: 'Flagged', time: '15 mins ago' },
    { id: 3, type: 'SQL Injection Pattern', source: '102.14.0.22', target: 'API-Gateway-v4', status: 'Sanitized', time: '30 mins ago' },
  ];

  const infrastructureNodes = [
    { name: "Global Auth Gateway", status: "running", uptime: "142d", cpu: "12%", ram: "4.2GB", dbConn: "120" },
    { name: "Staff Payroll Engine", status: "running", uptime: "34d", cpu: "24%", ram: "12GB", dbConn: "450" },
    { name: "Primary Payload DB", status: "running", uptime: "1,200h", cpu: "8%", ram: "64GB", dbConn: "890" },
    { name: "Nexus Intelligence AI", status: "running", uptime: "12d", cpu: "82%", ram: "128GB", dbConn: "12" }
  ];

  const systemUpdates = [
    { version: "v2.5.0-stable", date: "Scheduled: Aug 12", type: "Security Patch", status: "Pending" },
    { version: "v2.4.2-hotfix", date: "July 28, 2024", type: "Bug Fix", status: "Installed" },
    { version: "v2.4.0-stable", date: "July 15, 2024", type: "Feature Update", status: "Installed" }
  ];

  const filteredIssues = useMemo(() => {
    return issues.filter(issue => 
      issue.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      issue.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [issues, searchQuery]);

  const handleRunCheck = () => {
    setIsScanning(true);
    setLogs(prev => [...prev, "Initiating global security audit...", "Checking for malware signatures...", "Verifying SSL certificates..."]);
    setTimeout(() => {
      setIsScanning(false);
      setLogs(prev => [...prev, "Audit complete: Security level at 100%."]);
    }, 3000);
  };

  const handleBackup = () => {
    setBackupProgress(0);
    setLogs(prev => [...prev, "Starting full system backup to Cloud-Vault-01..."]);
    const interval = setInterval(() => {
      setBackupProgress(prev => {
        if (prev === null || prev >= 100) {
          clearInterval(interval);
          setLogs(prevLogs => [...prevLogs, "Data Backup SUCCESSFUL. Checkpoint stored."]);
          return null;
        }
        return prev + 20;
      });
    }, 400);
  };

  const handleRestore = () => {
    setRestoreProgress(0);
    setLogs(prev => [...prev, "Restoring system from checkpoint BKP-9921..."]);
    const interval = setInterval(() => {
      setRestoreProgress(prev => {
        if (prev === null || prev >= 100) {
          clearInterval(interval);
          setLogs(prevLogs => [...prevLogs, "System RESTORE complete. Services restarted."]);
          return null;
        }
        return prev + 10;
      });
    }, 300);
  };

  const resolveIssue = (id: string) => {
    setIssues(prev => prev.map(issue => 
      issue.id === id ? { ...issue, status: 'resolved' as const } : issue
    ));
    setLogs(prev => [...prev, `Bug ${id} fixed and verified.`]);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20 max-w-full overflow-x-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">System Cockpit</h1>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 text-white rounded-lg border border-slate-700">
              <Cpu size={12} strokeWidth={3} />
              <span className="text-[10px] font-black uppercase tracking-widest">IT Admin Core</span>
            </div>
          </div>
          <p className="text-slate-500 mt-1">Manage infrastructure, oversee security traffic, and handle technical debt.</p>
        </div>
        <div className="shrink-0">
           <button 
             onClick={handleRunCheck}
             disabled={isScanning}
             className={`flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all ${isScanning ? 'opacity-50 cursor-not-allowed' : ''}`}
           >
             {isScanning ? <Loader2 className="animate-spin" size={16} /> : <ShieldCheck size={16} />} 
             {isScanning ? 'Diagnosing Environment...' : 'Full Security Audit'}
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatusCard icon={<Server />} label="Cluster Status" value="Healthy" sub="12 Nodes Running" color="text-emerald-600 bg-emerald-50" />
        <StatusCard icon={<Database />} label="DB Shards" value="Optimized" sub="Sync Latency: 4ms" color="text-indigo-600 bg-indigo-50" />
        <StatusCard icon={<Flame />} label="Threat Level" value="Minimal" sub="Last block: 2m ago" color="text-emerald-600 bg-emerald-50" />
        <StatusCard icon={<Activity />} label="Global CPU" value="14.2%" sub="Core Load: Stable" color="text-indigo-600 bg-indigo-50" />
      </div>

      <div className="flex bg-slate-100 p-1.5 rounded-2xl w-fit overflow-x-auto max-w-full hide-scrollbar border border-slate-200">
        <TabButton active={activeTab === 'infrastructure'} onClick={() => setActiveTab('infrastructure')} label="Infrastructure & DB" icon={<Server size={14}/>} />
        <TabButton active={activeTab === 'monitor'} onClick={() => setActiveTab('monitor')} label="Security Traffic" icon={<Wifi size={14} />} />
        <TabButton active={activeTab === 'issues'} onClick={() => setActiveTab('issues')} label="Bug Tracking" icon={<Bug size={14} />} badge={filteredIssues.filter(i => i.status !== 'resolved').length} />
        <TabButton active={activeTab === 'updates'} onClick={() => setActiveTab('updates')} label="System Updates" icon={<Settings size={14} />} />
        <TabButton active={activeTab === 'terminal'} onClick={() => setActiveTab('terminal')} label="Root Shell" icon={<Terminal size={14} />} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8 min-w-0">
          
          {activeTab === 'infrastructure' && (
            <div className="space-y-8 animate-in slide-in-from-left duration-300">
              <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-10 border-b border-slate-100 bg-slate-50/30 flex justify-between items-center">
                  <h3 className="text-sm font-black text-slate-900 flex items-center gap-3 uppercase tracking-widest">
                    <Cpu size={20} className="text-indigo-600" />
                    Node Cluster Performance
                  </h3>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50">Manual Sync</button>
                  </div>
                </div>
                <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {infrastructureNodes.map((node, idx) => (
                    <div key={idx} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex flex-col gap-6 hover:border-indigo-200 transition-all group">
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-xl shadow-sm"><Power size={14} className="text-emerald-500"/></div>
                            <span className="font-bold text-slate-900 text-sm">{node.name}</span>
                         </div>
                         <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">UP: {node.uptime}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                         <div className="bg-white p-3 rounded-2xl border border-slate-100">
                            <p className="text-[8px] font-black text-slate-400 uppercase mb-1">CPU</p>
                            <p className="text-xs font-bold text-indigo-600">{node.cpu}</p>
                         </div>
                         <div className="bg-white p-3 rounded-2xl border border-slate-100">
                            <p className="text-[8px] font-black text-slate-400 uppercase mb-1">RAM</p>
                            <p className="text-xs font-bold text-indigo-600">{node.ram}</p>
                         </div>
                         <div className="bg-white p-3 rounded-2xl border border-slate-100">
                            <p className="text-[8px] font-black text-slate-400 uppercase mb-1">DB CON</p>
                            <p className="text-xs font-bold text-indigo-600">{node.dbConn}</p>
                         </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'monitor' && (
            <div className="space-y-8 animate-in slide-in-from-bottom duration-300">
              <div className="bg-slate-950 rounded-[2.5rem] p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(79,70,229,0.1),transparent)]"></div>
                <div className="relative z-10">
                   <div className="flex items-center justify-between mb-10">
                      <h3 className="text-xl font-bold text-white flex items-center gap-3 uppercase tracking-tight">
                        <Shield className="text-rose-500 animate-pulse" />
                        Firewall Traffic Interceptor
                      </h3>
                      <button className="text-[10px] font-black text-indigo-400 uppercase tracking-widest bg-indigo-400/10 px-4 py-2 rounded-xl border border-indigo-400/20">Clear History</button>
                   </div>

                   <div className="space-y-3">
                      {threatFeeds.map(feed => (
                        <div key={feed.id} className="p-5 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between hover:bg-white/10 transition-all group">
                           <div className="flex items-center gap-5 min-w-0 flex-1">
                              <div className="p-3 bg-rose-500/10 text-rose-500 rounded-xl">
                                <ShieldAlert size={20} />
                              </div>
                              <div className="min-w-0">
                                <p className="font-bold text-white text-sm">{feed.type}</p>
                                <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">Target: <span className="text-indigo-400">{feed.target}</span> • Origin: <span className="text-slate-500 font-mono">{feed.source}</span></p>
                              </div>
                           </div>
                           <div className="flex flex-col items-end gap-1">
                             <span className="text-[9px] font-black text-rose-400 uppercase tracking-widest px-3 py-1 bg-rose-400/10 rounded-lg">{feed.status}</span>
                             <span className="text-[8px] text-slate-600 font-bold">{feed.time}</span>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'issues' && (
            <div className="animate-in slide-in-from-right duration-300">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredIssues.map(issue => (
                    <div key={issue.id} className={`bg-white rounded-[2rem] border transition-all p-8 group flex flex-col justify-between ${
                      issue.status === 'resolved' ? 'border-slate-100 opacity-60' : 
                      issue.severity === 'critical' ? 'border-rose-200 shadow-xl shadow-rose-500/5' : 'border-slate-200 shadow-sm'
                    }`}>
                      <div className="space-y-6">
                        <div className="flex items-start justify-between gap-4">
                           <div className={`p-4 rounded-2xl shrink-0 ${
                             issue.severity === 'critical' ? 'bg-rose-100 text-rose-600' :
                             issue.severity === 'high' ? 'bg-orange-100 text-orange-600' :
                             'bg-indigo-100 text-indigo-600'
                           }`}>
                             <AlertCircle size={24} />
                           </div>
                           <div className="text-right">
                              <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest ${
                                issue.severity === 'critical' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-500'
                              }`}>
                                {issue.severity}
                              </span>
                              <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">{issue.id}</p>
                           </div>
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 leading-tight">{issue.title}</h4>
                      </div>

                      <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Reported: {issue.reportedAt}</p>
                        {issue.status !== 'resolved' && (
                          <button onClick={() => resolveIssue(issue.id)} className="px-5 py-2.5 bg-slate-900 text-white text-[10px] font-black uppercase rounded-xl hover:bg-emerald-600 transition-all flex items-center gap-2">
                            <Check size={14}/> Close Ticket
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'updates' && (
            <div className="animate-in slide-in-from-top duration-300 space-y-6">
              <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden p-10">
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-3 uppercase tracking-widest mb-8">
                  <RefreshCcw size={20} className="text-indigo-600" />
                  System Version Control
                </h3>
                <div className="space-y-4">
                  {systemUpdates.map((update, idx) => (
                    <div key={idx} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-between group hover:border-indigo-200 transition-all">
                      <div className="flex items-center gap-5">
                        <div className={`p-3 rounded-xl ${update.status === 'Pending' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                          {update.status === 'Pending' ? <Clock size={20} /> : <Check size={20} />}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{update.version}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">{update.type} • {update.date}</p>
                        </div>
                      </div>
                      {update.status === 'Pending' ? (
                        <button className="px-6 py-2.5 bg-indigo-600 text-white text-[10px] font-black uppercase rounded-xl hover:bg-indigo-700 transition-all">Install Now</button>
                      ) : (
                        <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-lg">Deployed</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'terminal' && (
            <div className="animate-in zoom-in-95 duration-300">
              <div className="bg-black rounded-[2.5rem] shadow-2xl border border-slate-800 overflow-hidden flex flex-col min-h-[500px]">
                <div className="bg-slate-900 px-8 py-5 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span className="ml-4 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">nexus-root@it-admin-console</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-500/50">
                     <Wifi size={12}/> Connected via SSH
                  </div>
                </div>
                
                <div className="p-10 font-mono text-sm overflow-y-auto max-h-[450px] hide-scrollbar">
                   <div className="space-y-4">
                     {logs.map((log, i) => (
                       <div key={i} className="flex gap-6 group">
                         <span className="text-slate-600 shrink-0 select-none">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                         <span className="text-indigo-400 shrink-0 font-bold uppercase select-none">SYS:</span>
                         <span className="text-emerald-400/90 break-words drop-shadow-[0_0_5px_rgba(52,211,153,0.3)]">{log}</span>
                       </div>
                     ))}
                     <div className="flex gap-4 animate-pulse items-center">
                        <span className="text-slate-600">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                        <span className="text-indigo-400 shrink-0 font-bold">$</span>
                        <div className="bg-emerald-400 w-2.5 h-5"></div>
                     </div>
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-8 min-w-0">
          <div className="bg-slate-900 rounded-[2.5rem] p-8 sm:p-10 text-white shadow-2xl relative overflow-hidden group border border-slate-800">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full translate-x-32 -translate-y-32"></div>
            <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
              <Database size={22} className="text-indigo-400 shrink-0" />
              Backup & Recovery
            </h3>
            <div className="space-y-8 relative z-10">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <span>Cycle Progress</span>
                  <span className="text-white">
                    {backupProgress !== null ? `${backupProgress}%` : restoreProgress !== null ? `${restoreProgress}%` : 'Ready'}
                  </span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${restoreProgress !== null ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                    style={{ width: `${backupProgress || restoreProgress || 0}%` }}
                  ></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={handleBackup} disabled={backupProgress !== null || restoreProgress !== null} className="py-4 bg-indigo-600 rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-lg hover:bg-indigo-500 transition-all disabled:opacity-50 flex flex-col items-center gap-2">
                  <RefreshCcw size={16} /> Data Backup
                </button>
                <button onClick={handleRestore} disabled={backupProgress !== null || restoreProgress !== null} className="py-4 bg-slate-800 rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-lg hover:bg-slate-700 transition-all disabled:opacity-50 flex flex-col items-center gap-2">
                  <RotateCcw size={16} /> Restore
                </button>
              </div>
              <p className="text-[9px] text-slate-500 font-bold uppercase leading-relaxed text-center">Backups are stored in geo-redundant clusters across 3 regions.</p>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm overflow-hidden">
             <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-3">
              <Activity size={18} className="text-indigo-600 shrink-0" />
              Technical Health
            </h3>
            <div className="space-y-4">
              <HealthItem label="API Response" value="120ms" status="healthy" />
              <HealthItem label="DB Sync" value="99.99%" status="healthy" />
              <HealthItem label="Mem Swapping" value="High" status="warning" />
              <HealthItem label="SSD Health" value="92%" status="healthy" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, label, icon, badge }: { active: boolean; onClick: () => void; label: string; icon?: React.ReactNode; badge?: number }) => (
  <button onClick={onClick} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap flex items-center gap-3 ${active ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
    {icon}
    {label}
    {badge !== undefined && badge > 0 && <span className="ml-1 w-5 h-5 flex items-center justify-center bg-rose-500 text-white text-[9px] font-black rounded-full shadow-lg">{badge}</span>}
  </button>
);

const HealthItem = ({ label, value, status }: { label: string; value: string; status: 'healthy' | 'warning' | 'critical' }) => (
  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${
        status === 'healthy' ? 'bg-emerald-500' : 
        status === 'warning' ? 'bg-amber-500' : 'bg-rose-500'
      }`}></div>
      <span className="text-[10px] font-bold text-slate-700 uppercase">{label}</span>
    </div>
    <span className="text-[10px] font-black text-indigo-600 font-mono tracking-tighter">{value}</span>
  </div>
);

const StatusCard = ({ icon, label, value, sub, color }: { icon: React.ReactNode; label: string; value: string; sub: string; color: string }) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm group hover:shadow-xl transition-all min-w-0 overflow-hidden">
    <div className={`p-4 rounded-2xl w-fit mb-6 ${color} transition-transform group-hover:scale-110 shadow-sm`}>
      {React.cloneElement(icon as React.ReactElement<any>, { size: 24 })}
    </div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 truncate">{label}</p>
    <h3 className="text-2xl font-bold text-slate-900 tracking-tight truncate">{value}</h3>
    <p className="text-[10px] text-slate-500 font-bold uppercase mt-3 opacity-60 flex items-center gap-2">
      <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
      {sub}
    </p>
  </div>
);

export default Security;
