
import React, { useState, useEffect, useMemo } from 'react';
import { 
  X, Clock, Square, Play, Check, XCircle, MoreVertical, 
  ShieldCheck, Settings, Calendar, UserPlus, Info, Zap, 
  MessageSquare, User, History, Filter, CheckCircle2, 
  Users, Plus, AlertCircle, Search, ChevronDown, Monitor,
  Activity, Timer
} from 'lucide-react';
import { Employee, Role } from '../types.ts';

interface AttendanceProps {
  employees: Employee[];
  userRole: Role;
  userEmail: string;
  attendanceLogs: any[];
  setAttendanceLogs: React.Dispatch<React.SetStateAction<any[]>>;
  leaveRequests: any[];
  setLeaveRequests: React.Dispatch<React.SetStateAction<any[]>>;
  addNotification: (message: string, type?: string) => void;
}

const Attendance: React.FC<AttendanceProps> = ({ 
  employees, userRole, userEmail, attendanceLogs, setAttendanceLogs, 
  leaveRequests, setLeaveRequests, addNotification 
}) => {
  const [activeTab, setActiveTab] = useState<'log' | 'req' | 'history'>('log');
  const [time, setTime] = useState(new Date());
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<string | null>(null);
  const [secondsActive, setSecondsActive] = useState(0);
  
  // Modals
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [showManualLogModal, setShowManualLogModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState<{id: number, status: 'approved' | 'rejected'} | null>(null);
  
  // Forms
  const [feedbackText, setFeedbackText] = useState('');
  const [leaveForm, setLeaveForm] = useState({ type: 'Sick Leave', reason: '', dates: '' });
  const [manualLog, setManualLog] = useState({ employeeId: '', checkIn: '09:00 AM', checkOut: '05:00 PM', date: new Date().toLocaleDateString() });

  const currentUser = employees.find(e => e.email.toLowerCase() === userEmail.toLowerCase()) || employees[0];
  const isManager = userRole === 'MANAGER';
  const isAdmin = userRole === 'HR_ADMIN' || userRole === 'SUPER_ADMIN';
  const isSuper = userRole === 'SUPER_ADMIN';
  const canApproveLeave = userRole === 'HR_ADMIN' || isSuper;

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let interval: any;
    if (isClockedIn) {
      interval = setInterval(() => {
        setSecondsActive(prev => prev + 1);
      }, 1000);
    } else {
      setSecondsActive(0);
    }
    return () => clearInterval(interval);
  }, [isClockedIn]);

  const formatSessionTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Self-clocking logic
  const handleClock = () => {
    const timeStr = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    if (!isClockedIn) {
      setIsClockedIn(true);
      setClockInTime(timeStr);
      addNotification('Shift Session initiated.', 'success');
    } else {
      const entry = {
        name: currentUser.name,
        employeeId: currentUser.id,
        date: time.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Present',
        checkIn: clockInTime,
        checkOut: timeStr,
        type: 'Self-Portal'
      };
      setAttendanceLogs([entry, ...attendanceLogs]);
      setIsClockedIn(false);
      setClockInTime(null);
      addNotification('Shift Session concluded and logged.', 'info');
    }
  };

  const handleManualEntrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetEmp = employees.find(emp => emp.id === manualLog.employeeId);
    if (!targetEmp) return;

    const entry = {
      name: targetEmp.name,
      employeeId: targetEmp.id,
      date: manualLog.date,
      status: 'Present',
      checkIn: manualLog.checkIn,
      checkOut: manualLog.checkOut,
      type: 'Manager-Proxy'
    };

    setAttendanceLogs([entry, ...attendanceLogs]);
    setShowManualLogModal(false);
    addNotification(`Attendance applied for ${targetEmp.name}`, 'success');
  };

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const req = {
      id: Date.now(),
      name: currentUser.name,
      employeeId: currentUser.id,
      type: leaveForm.type,
      reason: leaveForm.reason,
      date: leaveForm.dates,
      status: 'pending',
      feedback: ''
    };
    setLeaveRequests([req, ...leaveRequests]);
    setShowLeaveModal(false);
    setLeaveForm({ type: 'Sick Leave', reason: '', dates: '' });
    addNotification('Absence request submitted.', 'success');
  };

  const confirmLeaveAction = () => {
    if (!showFeedbackModal) return;
    const { id, status } = showFeedbackModal;
    setLeaveRequests(prev => prev.map(r => r.id === id ? { ...r, status, feedback: feedbackText } : r));
    addNotification(`Request ${status}.`, status === 'approved' ? 'success' : 'info');
    setShowFeedbackModal(null);
    setFeedbackText('');
  };

  const logs = useMemo(() => {
    if (isAdmin) return attendanceLogs;
    if (isManager) {
      const teamIds = employees.filter(e => e.department === currentUser.department).map(e => e.id);
      return attendanceLogs.filter(l => teamIds.includes(l.employeeId) || l.employeeId === currentUser.id);
    }
    return attendanceLogs.filter(l => l.employeeId === currentUser.id);
  }, [attendanceLogs, userRole, employees, currentUser, isManager, isAdmin]);

  const teamMembers = useMemo(() => {
    return employees.filter(e => e.department === currentUser.department && e.id !== currentUser.id);
  }, [employees, currentUser]);

  const requests = useMemo(() => {
    if (isSuper) {
      return leaveRequests.filter(req => {
        const emp = employees.find(e => e.id === req.employeeId);
        return emp?.systemRole === 'HR_ADMIN' || emp?.systemRole === 'SYSTEM_ADMIN';
      });
    }
    
    if (userRole === 'HR_ADMIN') return leaveRequests;
    
    if (isManager) {
      const teamIds = employees.filter(e => e.department === currentUser.department).map(e => e.id);
      return leaveRequests.filter(r => teamIds.includes(r.employeeId));
    }
    
    return leaveRequests.filter(r => r.employeeId === currentUser.id);
  }, [leaveRequests, userRole, employees, currentUser, isManager, isSuper]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
             <h1 className="text-4xl font-black text-slate-900 tracking-tight">Time & Attendance</h1>
             {(isManager || isAdmin) && (
               <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100 shadow-sm">
                 <ShieldCheck size={12} strokeWidth={3} />
                 <span className="text-[10px] font-black uppercase tracking-widest">
                   {isSuper ? 'Governance Oversight' : isManager ? 'Manager Oversight' : 'Admin Control'}
                 </span>
               </div>
             )}
          </div>
          <p className="text-slate-500 font-medium">Monitoring personnel activity and shift verification.</p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-3xl border border-slate-200 shadow-sm overflow-x-auto shrink-0">
          <button onClick={() => setActiveTab('log')} className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'log' ? 'bg-white text-indigo-600 shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}>
            <Monitor size={14}/> Registry
          </button>
          
          <button onClick={() => setActiveTab('req')} className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'req' ? 'bg-white text-indigo-600 shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}>
            <AlertCircle size={14}/> {isSuper ? 'Admin Requests' : 'Requests'}
          </button>

          {(isManager || userRole === 'HR_ADMIN' || isSuper) && (
             <button onClick={() => setActiveTab('history')} className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'history' ? 'bg-white text-indigo-600 shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}>
               <History size={14}/> Archives
             </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 order-2 lg:order-1">
           <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl overflow-hidden min-h-[600px]">
             {activeTab === 'log' ? (
               <div className="animate-in slide-in-from-left duration-500">
                 <div className="px-10 py-10 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                     <div className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-600/20">
                        <Users size={20} />
                     </div>
                     <h3 className="text-lg font-bold text-slate-900 tracking-tight">{isSuper ? 'Global Access Registry' : isManager ? 'Team Activity Feed' : 'My Personal Logs'}</h3>
                   </div>
                   {(isManager || isSuper) && (
                     <button 
                      onClick={() => setShowManualLogModal(true)}
                      className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-white hover:bg-indigo-600 hover:text-white px-6 py-3 rounded-2xl transition-all border border-indigo-200 flex items-center gap-2 shadow-sm"
                     >
                       <Plus size={14} strokeWidth={3} /> Proxy Log
                     </button>
                   )}
                 </div>
                 <div className="overflow-x-auto">
                   <table className="w-full text-left">
                     <thead className="bg-slate-50/50">
                       <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                         <th className="px-10 py-6">Staff Member</th>
                         <th className="px-10 py-6">Operational Date</th>
                         <th className="px-10 py-6 text-center">Active Shift</th>
                         <th className="px-10 py-6 text-right">Method</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100 text-sm font-bold">
                       {logs.length === 0 ? (
                         <tr><td colSpan={4} className="px-10 py-32 text-center text-slate-300 italic">No attendance records found for this scope.</td></tr>
                       ) : (
                         logs.map((l, i) => (
                           <tr key={i} className="hover:bg-slate-50 transition-colors group">
                             <td className="px-10 py-6">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] text-slate-400 font-black">
                                    {l.name.charAt(0)}
                                  </div>
                                  <span className="text-slate-900 group-hover:text-indigo-600 transition-colors">{l.name}</span>
                                </div>
                             </td>
                             <td className="px-10 py-6 text-slate-500">{l.date}</td>
                             <td className="px-10 py-6 font-mono text-indigo-600 text-center bg-indigo-50/30 font-black">{l.checkIn} — {l.checkOut}</td>
                             <td className="px-10 py-6 text-right">
                               <span className={`text-[9px] font-black uppercase px-3 py-1.5 rounded-xl border ${l.type?.includes('Proxy') ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                                 {l.type || 'Native App'}
                               </span>
                             </td>
                           </tr>
                         ))
                       )}
                     </tbody>
                   </table>
                 </div>
               </div>
             ) : activeTab === 'req' ? (
               <div className="animate-in slide-in-from-right duration-500">
                 <div className="px-10 py-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                   <div className="flex items-center gap-4">
                      <div className="p-3 bg-rose-600 text-white rounded-2xl shadow-lg shadow-rose-600/20">
                        <Calendar size={20} />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 tracking-tight">{isSuper ? 'High-Level Review Queue' : 'Absence Filing Queue'}</h3>
                   </div>
                   {!isSuper && (
                     <button onClick={() => setShowLeaveModal(true)} className="flex items-center gap-2 bg-indigo-600 px-8 py-4 rounded-[2rem] text-[10px] font-black text-white uppercase tracking-widest hover:bg-indigo-700 shadow-2xl shadow-indigo-600/30 transition-all hover:-translate-y-1">
                        <Plus size={16} strokeWidth={3}/> New Request
                      </button>
                   )}
                 </div>
                 <div className="overflow-x-auto">
                   <table className="w-full text-left">
                     <thead className="bg-slate-50/50">
                       <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                         <th className="px-10 py-6">Applicant</th>
                         <th className="px-10 py-6">Context & Timeline</th>
                         <th className="px-10 py-6 text-center">Current Status</th>
                         {canApproveLeave && <th className="px-10 py-6 text-right">Approval Engine</th>}
                       </tr>
                     </thead>
                       <tbody className="divide-y divide-slate-100 text-sm">
                         {requests.length === 0 ? (
                           <tr><td colSpan={canApproveLeave ? 4 : 3} className="px-10 py-32 text-center text-slate-300 italic">No pending requests identified.</td></tr>
                         ) : (
                           requests.map((r) => (
                             <tr key={r.id} className="hover:bg-slate-50 transition-colors group">
                               <td className="px-10 py-6">
                                  <p className="font-black text-slate-900">{r.name}</p>
                                  <p className="text-[9px] text-indigo-600 font-black uppercase tracking-widest mt-1 bg-indigo-50 px-2 py-0.5 rounded w-fit">{r.type}</p>
                               </td>
                               <td className="px-10 py-6">
                                  <p className="text-slate-600 font-bold">{r.date}</p>
                                  <p className="text-[11px] text-slate-400 italic mt-1 line-clamp-1 group-hover:line-clamp-none transition-all">{r.reason}</p>
                               </td>
                               <td className="px-10 py-6 text-center">
                                  <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border ${
                                    r.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                                    r.status === 'approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                                    'bg-rose-50 text-rose-600 border-rose-100'
                                  }`}>
                                    {r.status}
                                  </span>
                               </td>
                               {canApproveLeave && (
                                 <td className="px-10 py-6 text-right">
                                   {r.status === 'pending' ? (
                                     <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                                       <button onClick={() => setShowFeedbackModal({id: r.id, status: 'approved'})} className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm"><Check size={20} strokeWidth={3}/></button>
                                       <button onClick={() => setShowFeedbackModal({id: r.id, status: 'rejected'})} className="p-3 bg-rose-50 text-rose-600 rounded-2xl hover:bg-rose-600 hover:text-white transition-all shadow-sm"><XCircle size={20} strokeWidth={3}/></button>
                                     </div>
                                   ) : (
                                      <div className="text-slate-200 flex justify-end px-4"><CheckCircle2 size={24} strokeWidth={2}/></div>
                                   )}
                                 </td>
                               )}
                             </tr>
                           ))
                         )}
                       </tbody>
                   </table>
                 </div>
               </div>
             ) : (
               <div className="animate-in slide-in-from-top duration-500 p-10">
                 <div className="flex items-center justify-between mb-12">
                   <h3 className="text-lg font-bold text-slate-900 flex items-center gap-3">
                     <div className="p-3 bg-slate-900 text-white rounded-2xl">
                       <History size={20} />
                     </div>
                     Operational Archive
                   </h3>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {requests.filter(r => r.status !== 'pending').length === 0 ? (
                       <div className="col-span-full py-40 text-center text-slate-200 italic font-black text-2xl uppercase tracking-tighter opacity-30">Archive Empty</div>
                    ) : (
                      requests.filter(r => r.status !== 'pending').map(r => (
                        <div key={r.id} className="p-10 bg-slate-50 border border-slate-200 rounded-[2.5rem] flex flex-col gap-6 hover:border-indigo-300 transition-all group relative overflow-hidden">
                           <div className="absolute top-0 right-0 w-2 h-full bg-slate-200 group-hover:bg-indigo-400 transition-colors"></div>
                           <div className="flex items-center justify-between relative z-10">
                              <p className="font-black text-slate-900 text-lg">{r.name}</p>
                              <span className={`text-[9px] font-black uppercase px-3 py-1 rounded-xl border ${r.status === 'approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>{r.status}</span>
                           </div>
                           <div className="flex items-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-widest relative z-10">
                             <Calendar size={14} className="text-indigo-600" /> {r.date} • <span className="text-indigo-600">{r.type}</span>
                           </div>
                        </div>
                      ))
                    )}
                 </div>
               </div>
             )}
           </div>
        </div>

        <div className="lg:col-span-4 order-1 lg:order-2">
          <div className="bg-[#0B0E1A] rounded-[3.5rem] p-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] text-white sticky top-24 overflow-hidden group border border-slate-800">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 blur-[100px] rounded-full translate-x-40 -translate-y-40"></div>
            <div className="relative z-10 space-y-12">
              <div className="text-center">
                <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] mb-4">Self-Attendance Portal</p>
                <div className="h-px w-20 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent mx-auto"></div>
              </div>
              
              <div className="relative">
                <div className="bg-white/[0.03] backdrop-blur-2xl rounded-[3rem] py-16 flex flex-col items-center border border-white/10 shadow-[inset_0_2px_20px_rgba(255,255,255,0.02)] transition-all">
                  <p className="text-8xl font-black font-mono text-white tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                    {time.toLocaleTimeString([], { hour:'2-digit', minute:'2-digit', hour12: false })}
                  </p>
                  <p className="text-slate-400 text-[11px] font-black mt-10 uppercase tracking-[0.4em]">
                    {time.toLocaleDateString([], { weekday:'long', month:'short', day:'numeric' })}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <button 
                  onClick={handleClock} 
                  className={`w-full py-7 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.4em] transition-all shadow-2xl flex items-center justify-center gap-4 group/btn relative overflow-hidden active:scale-95 ${
                    isClockedIn 
                    ? 'bg-rose-600 text-white shadow-rose-600/30 hover:bg-rose-500' 
                    : 'bg-indigo-600 text-white shadow-indigo-600/30 hover:bg-indigo-500'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                  {isClockedIn ? <Square size={20} fill="currentColor"/> : <Play size={20} fill="currentColor" className="ml-1"/>}
                  <span className="relative z-10">{isClockedIn ? 'Conclude Session' : 'Initiate Personal Shift'}</span>
                </button>
              </div>
              
              {(isManager || isSuper) && (
                <div className="pt-10 border-t border-white/5">
                  <h4 className="text-[10px] font-black uppercase text-indigo-400 tracking-widest mb-8 flex items-center gap-2">
                    <Activity size={12} /> {isSuper ? 'Strategic Overview' : 'Tactical Team Overview'}
                  </h4>
                  <div className="space-y-6">
                    {teamMembers.slice(0, 3).length > 0 ? teamMembers.slice(0, 3).map(e => (
                      <div key={e.id} className="flex items-center justify-between group cursor-default">
                          <div className="flex items-center gap-4">
                            <div className={`w-2 h-2 rounded-full ${Math.random() > 0.4 ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`}></div>
                            <div className="flex flex-col">
                              <span className="text-[13px] font-black text-white uppercase tracking-tight">{e.name}</span>
                            </div>
                          </div>
                      </div>
                    )) : (
                      <p className="text-[10px] text-slate-500 italic text-center">No tactical data found.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Manual Entry Modal */}
      {showManualLogModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[600] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-xl rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300 border border-slate-100">
             <div className="p-12 bg-indigo-600 text-white flex justify-between items-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full"></div>
                <div className="flex items-center gap-5 relative z-10">
                   <div className="p-4 bg-white/20 rounded-3xl">
                     <UserPlus size={32} />
                   </div>
                   <h2 className="text-3xl font-black uppercase tracking-tight">Proxy Shift Log</h2>
                </div>
                <button onClick={() => setShowManualLogModal(false)} className="text-white/50 hover:text-white transition-colors relative z-10"><X size={32} /></button>
             </div>
             <form onSubmit={handleManualEntrySubmit} className="p-12 space-y-10">
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Subordinate Target</label>
                  <div className="relative">
                    <select 
                      required
                      className="w-full p-6 bg-slate-50 border border-slate-200 rounded-[2rem] text-sm font-black outline-none cursor-pointer focus:border-indigo-400 transition-all appearance-none pr-14"
                      value={manualLog.employeeId}
                      onChange={(e) => setManualLog({...manualLog, employeeId: e.target.value})}
                    >
                      <option value="">Select Personnel...</option>
                      {employees.filter(e => e.id !== currentUser.id).map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>
                    <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Initiation</label>
                    <input type="text" className="w-full p-6 bg-slate-50 border border-slate-200 rounded-[2rem] text-sm font-black outline-none focus:border-indigo-400 transition-all" value={manualLog.checkIn} onChange={e => setManualLog({...manualLog, checkIn: e.target.value})} />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Conclusion</label>
                    <input type="text" className="w-full p-6 bg-slate-50 border border-slate-200 rounded-[2rem] text-sm font-black outline-none focus:border-indigo-400 transition-all" value={manualLog.checkOut} onChange={e => setManualLog({...manualLog, checkOut: e.target.value})} />
                  </div>
                </div>
                <button type="submit" className="w-full py-7 bg-indigo-600 text-white font-black rounded-[2.5rem] uppercase tracking-[0.4em] text-[11px] shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 transition-all hover:-translate-y-1">Dispatch Shift Record</button>
             </form>
          </div>
        </div>
      )}

      {/* Approval Feedback Modal */}
      {showFeedbackModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[600] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-lg rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
             <div className={`p-12 text-white flex justify-between items-center ${showFeedbackModal.status === 'approved' ? 'bg-emerald-600' : 'bg-rose-600'}`}>
                <div className="flex items-center gap-5">
                   <div className="p-4 bg-white/20 rounded-3xl">
                    <MessageSquare size={32} />
                   </div>
                   <h2 className="text-3xl font-black uppercase tracking-tight">Review Decision</h2>
                </div>
                <button onClick={() => setShowFeedbackModal(null)} className="text-white/50 hover:text-white transition-colors"><X size={32} /></button>
             </div>
             <div className="p-12 space-y-10">
                <div className="space-y-3">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Governance Context</label>
                  <textarea 
                    className="w-full p-6 bg-slate-50 border border-slate-200 rounded-[2.5rem] text-sm font-bold outline-none focus:border-indigo-400 h-48 resize-none transition-all shadow-inner"
                    placeholder="Provide detailed feedback regarding this operational decision..."
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                  />
                </div>
                <button 
                  onClick={confirmLeaveAction}
                  className={`w-full py-7 rounded-[2.5rem] text-white font-black uppercase tracking-[0.4em] text-[11px] shadow-2xl transition-all hover:-translate-y-1 ${showFeedbackModal.status === 'approved' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/30' : 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/30'}`}
                >
                  Confirm & Commit {showFeedbackModal.status}
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Leave Request Modal */}
      {showLeaveModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[500] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-xl rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="bg-indigo-600 p-12 text-white flex justify-between items-center">
              <div className="flex items-center gap-5">
                 <div className="p-4 bg-white/20 rounded-3xl">
                  <Calendar size={32} />
                 </div>
                 <h2 className="text-3xl font-black uppercase tracking-tight">Request Filing</h2>
              </div>
              <button onClick={() => setShowLeaveModal(false)} className="text-white/50 hover:text-white transition-colors"><X size={32} /></button>
            </div>
            <form onSubmit={handleLeaveSubmit} className="p-12 space-y-10">
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Categorization</label>
                <div className="relative">
                  <select className="w-full p-6 bg-slate-50 border border-slate-200 rounded-[2rem] text-sm font-black outline-none cursor-pointer focus:border-indigo-400 appearance-none pr-14" value={leaveForm.type} onChange={e => setLeaveForm({...leaveForm, type: e.target.value})}>
                    <option>Operational Sabbatical</option>
                    <option>Medical Emergency Recovery</option>
                    <option>Strategic Professional Dev</option>
                    <option>Parental / Family Absence</option>
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Projected Dates</label>
                <input required placeholder="e.g. SEP 10 - SEP 25" className="w-full p-6 bg-slate-50 border border-slate-200 rounded-[2rem] text-sm font-black outline-none focus:border-indigo-400 transition-all" onChange={e => setLeaveForm({...leaveForm, dates: e.target.value})} />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Operational Justification</label>
                <textarea className="w-full p-6 bg-slate-50 border border-slate-200 rounded-[2.5rem] text-sm font-bold outline-none focus:border-indigo-400 h-32 resize-none transition-all shadow-inner" placeholder="Provide strategic context..." onChange={e => setLeaveForm({...leaveForm, reason: e.target.value})} />
              </div>
              <button type="submit" className="w-full py-7 bg-indigo-600 text-white font-black rounded-[2.5rem] shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 transition-all uppercase tracking-[0.4em] text-[11px] hover:-translate-y-1">Submit to Hierarchy</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;
