
import React, { useState, useMemo } from 'react';
import { Search, Trash2, Mail, Briefcase, X, UserPlus, MessageSquare, Send, MoreVertical, Edit3, ChevronDown, UserCog, UserCircle, ShieldCheck, UserCheck, Star } from 'lucide-react';
import { Employee, Role, Message } from '../types.ts';
import { DEPARTMENTS } from '../constants.tsx';

interface EmployeeDirectoryProps {
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
  userRole: Role;
  userEmail: string;
  addNotification: (message: string, type?: string) => void;
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}

const EmployeeDirectory: React.FC<EmployeeDirectoryProps> = ({ employees, setEmployees, userRole, userEmail, addNotification, setMessages }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [selectedDept, setSelectedDept] = useState('All Departments');
  const [showRoleModal, setShowRoleModal] = useState<Employee | null>(null);
  const [showMessageModal, setShowMessageModal] = useState<Employee | null>(null);
  const [showEvaluateModal, setShowEvaluateModal] = useState<Employee | null>(null);
  const [messageText, setMessageText] = useState('');
  const [evaluation, setEvaluation] = useState({ score: 5, feedback: '' });
  
  const currentUser = employees.find(e => e.email.toLowerCase() === userEmail.toLowerCase()) || employees[0];

  const [newEmp, setNewEmp] = useState<Partial<Employee>>({
    name: '', email: '', position: '', department: DEPARTMENTS[0], salary: 50000, status: 'active', systemRole: 'EMPLOYEE'
  });

  const filtered = useMemo(() => {
    return employees.filter(e => {
      const matchesSearch = e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            e.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            e.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = selectedDept === 'All Departments' || e.department === selectedDept;
      
      // Managers only see their own department team
      const isManager = userRole === 'MANAGER';
      const isTeamMember = !isManager || e.department === currentUser.department;

      return matchesSearch && matchesDept && isTeamMember;
    });
  }, [employees, searchTerm, selectedDept, userRole, currentUser]);

  const handleHire = (e: React.FormEvent) => {
    e.preventDefault();
    const id = Date.now().toString();
    const hire: Employee = {
      id,
      name: newEmp.name!,
      email: newEmp.email!,
      position: newEmp.position || 'Associate',
      department: newEmp.department!,
      salary: Number(newEmp.salary) || 50000,
      status: 'active',
      joinDate: new Date().toISOString().split('T')[0],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newEmp.name}`,
      systemRole: newEmp.systemRole || 'EMPLOYEE'
    };
    
    setEmployees([...employees, hire]);
    setShowAddModal(false);
    addNotification(`System Entry created for ${hire.name}. Access Role: ${hire.systemRole}`, 'success');
    setNewEmp({ name: '', email: '', position: '', department: DEPARTMENTS[0], salary: 50000, status: 'active', systemRole: 'EMPLOYEE' });
  };

  const handleFire = (id: string) => {
    const emp = employees.find(e => e.id === id);
    if (emp?.email === 'super@nexus.com') {
      addNotification("System Owner cannot be removed.", "error");
      return;
    }
    setEmployees(employees.filter(e => e.id !== id));
    addNotification(`Personnel record ${emp?.name} purged from database.`, 'info');
    setActiveMenu(null);
  };

  const updateSystemRole = (id: string, newRole: Role) => {
    setEmployees(prev => prev.map(emp => emp.id === id ? { ...emp, systemRole: newRole } : emp));
    addNotification(`Privileges for personnel updated to ${newRole}.`, 'success');
    setShowRoleModal(null);
    setActiveMenu(null);
  };

  const handleSendMessage = () => {
    if (!showMessageModal || !messageText.trim()) return;
    addNotification(`Message dispatched to ${showMessageModal.name}`, 'success');
    setMessageText('');
    setShowMessageModal(null);
  };

  const handleSubmitEvaluation = () => {
    if (!showEvaluateModal) return;
    addNotification(`Performance evaluation submitted for ${showEvaluateModal.name}`, 'success');
    setShowEvaluateModal(null);
    setEvaluation({ score: 5, feedback: '' });
  };

  const isSuper = userRole === 'SUPER_ADMIN';
  const isAdmin = userRole === 'HR_ADMIN' || isSuper;
  const isManager = userRole === 'MANAGER';

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12" onClick={() => setActiveMenu(null)}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Personnel Directory</h1>
          <p className="text-slate-500 mt-1">
            {isManager ? `Managing the ${currentUser.department} Team.` : "Central record of organizational staff."}
          </p>
        </div>
        {isAdmin && (
          <button onClick={() => setShowAddModal(true)} className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 transition-all">
            <UserPlus size={18} /> Onboard New Staff
          </button>
        )}
      </div>

      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4" onClick={e => e.stopPropagation()}>
        <div className="relative flex-1">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" placeholder="Search by name, position, or ID..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
            className="pl-14 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl w-full outline-none focus:border-indigo-400 font-semibold text-sm"
          />
        </div>
        {!isManager && (
          <div className="relative">
            <select 
              className="pl-6 pr-10 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold uppercase text-slate-600 outline-none cursor-pointer appearance-none min-w-[180px]"
              value={selectedDept}
              onChange={e => setSelectedDept(e.target.value)}
            >
              <option>All Departments</option>
              {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map(emp => (
          <div key={emp.id} className="bg-white rounded-[2.5rem] border border-slate-200 transition-all p-8 flex flex-col hover:shadow-xl group relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div className="relative">
                <img src={emp.avatar} className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100" alt={emp.name} />
                {emp.systemRole === 'SUPER_ADMIN' && (
                  <div className="absolute -top-2 -right-2 bg-indigo-600 text-white p-1.5 rounded-lg border-2 border-white shadow-lg">
                    <ShieldCheck size={12} strokeWidth={3} />
                  </div>
                )}
              </div>
              <div className="relative" onClick={e => e.stopPropagation()}>
                <button 
                  onClick={() => setActiveMenu(activeMenu === emp.id ? null : emp.id)}
                  className="p-2 text-slate-400 hover:text-slate-900 transition-all rounded-xl hover:bg-slate-50"
                >
                  <MoreVertical size={20}/>
                </button>
                {activeMenu === emp.id && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-2xl shadow-2xl z-[60] p-2 animate-in zoom-in-95 duration-200">
                    <button onClick={() => setShowMessageModal(emp)} className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl flex items-center gap-3">
                      <MessageSquare size={16}/> Message
                    </button>
                    {isManager && (
                      <button onClick={() => setShowEvaluateModal(emp)} className="w-full text-left px-4 py-3 text-sm font-bold text-indigo-600 hover:bg-indigo-50 rounded-xl flex items-center gap-3">
                        <UserCheck size={16}/> Evaluate
                      </button>
                    )}
                    {isSuper && emp.id !== 'super-01' && (
                       <button onClick={() => setShowRoleModal(emp)} className="w-full text-left px-4 py-3 text-sm font-bold text-indigo-600 hover:bg-indigo-50 rounded-xl flex items-center gap-3 border-t border-slate-50 mt-1 pt-3">
                        <UserCog size={16}/> Modify Privileges
                      </button>
                    )}
                    {isAdmin && emp.id !== 'super-01' && (
                      <button onClick={() => handleFire(emp.id)} className="w-full text-left px-4 py-3 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-xl flex items-center gap-3">
                        <Trash2 size={16}/> Purge Entry
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex-1 mb-6">
              <h3 className="text-lg font-bold text-slate-900 leading-tight mb-1">{emp.name}</h3>
              <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-widest">{emp.position}</p>
            </div>
            
            <div className="space-y-3 pt-6 border-t border-slate-50">
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                <Briefcase size={14} className="text-slate-300" />
                <span className="font-semibold">{emp.department}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-500 text-sm overflow-hidden">
                <Mail size={14} className="text-slate-300" />
                <span className="truncate font-medium">{emp.email}</span>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest w-fit ${
                  emp.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
                }`}>
                  {emp.status}
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-900 font-mono tracking-tighter opacity-40">#{emp.id}</span>
            </div>
          </div>
        ))}
      </div>

      {showMessageModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[700] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
             <div className="bg-indigo-600 p-8 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                   <MessageSquare size={24} />
                   <h2 className="text-xl font-bold uppercase tracking-tight">Direct Message</h2>
                </div>
                <button onClick={() => setShowMessageModal(null)} className="text-white hover:opacity-70"><X size={32} /></button>
             </div>
             <div className="p-8 space-y-4">
                <p className="text-slate-500 text-sm font-medium">Recipient: <span className="text-slate-900 font-bold">{showMessageModal.name}</span></p>
                <textarea 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:border-indigo-400 h-32 resize-none"
                  placeholder="Type your message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                />
                <button onClick={handleSendMessage} className="w-full py-4 bg-indigo-600 text-white font-black rounded-2xl uppercase tracking-widest text-[10px] shadow-lg hover:bg-indigo-700 transition-all">Dispatch Message</button>
             </div>
          </div>
        </div>
      )}

      {showEvaluateModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[700] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
             <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                   <Star size={24} className="text-amber-400" />
                   <h2 className="text-xl font-bold uppercase tracking-tight">Performance Evaluation</h2>
                </div>
                <button onClick={() => setShowEvaluateModal(null)} className="text-white hover:opacity-70"><X size={32} /></button>
             </div>
             <div className="p-8 space-y-6">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Performance Score (1-10)</p>
                  <div className="flex gap-2">
                    {[1,2,3,4,5,6,7,8,9,10].map(s => (
                      <button 
                        key={s} 
                        onClick={() => setEvaluation({...evaluation, score: s})}
                        className={`w-8 h-8 rounded-lg text-[10px] font-black border transition-all ${evaluation.score === s ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-indigo-200'}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Managerial Comments</label>
                  <textarea 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:border-indigo-400 h-32 resize-none"
                    placeholder="Provide specific feedback on recent performance..."
                    value={evaluation.feedback}
                    onChange={(e) => setEvaluation({...evaluation, feedback: e.target.value})}
                  />
                </div>
                <button onClick={handleSubmitEvaluation} className="w-full py-4 bg-indigo-600 text-white font-black rounded-2xl uppercase tracking-widest text-[10px] shadow-lg hover:bg-indigo-700 transition-all">Submit Evaluation</button>
             </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[500] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="bg-indigo-600 p-8 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <UserPlus size={24} />
                <h2 className="text-xl font-bold uppercase tracking-tight">Personnel Initialization</h2>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-white hover:opacity-70"><X size={32} /></button>
            </div>
            <form onSubmit={handleHire} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                    <input required className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-400 font-bold" value={newEmp.name} onChange={e => setNewEmp({...newEmp, name: e.target.value})} placeholder="Jane Doe" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global ID (Email)</label>
                    <input type="email" required className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-400 font-bold" value={newEmp.email} onChange={e => setNewEmp({...newEmp, email: e.target.value})} placeholder="jane@nexus.com" />
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Job Position</label>
                    <input required className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-400 font-bold" value={newEmp.position} onChange={e => setNewEmp({...newEmp, position: e.target.value})} placeholder="Architect" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Initial System Role</label>
                    <select 
                      disabled={!isSuper}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none cursor-pointer font-bold" 
                      value={newEmp.systemRole} 
                      onChange={e => setNewEmp({...newEmp, systemRole: e.target.value as Role})}
                    >
                      <option value="EMPLOYEE">Standard Employee</option>
                      <option value="MANAGER">Operational Manager</option>
                      <option value="HR_ADMIN">Human Resources Admin</option>
                      <option value="SYSTEM_ADMIN">IT / System Admin</option>
                    </select>
                 </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Salary Band ($)</label>
                <input type="number" required className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-indigo-400 font-bold" value={newEmp.salary} onChange={e => setNewEmp({...newEmp, salary: Number(e.target.value)})} />
              </div>
              <button type="submit" className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl uppercase tracking-[0.2em] text-[10px] shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all">Commit to Master Records</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeDirectory;
