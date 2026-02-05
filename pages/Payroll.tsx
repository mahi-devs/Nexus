
import React, { useState, useMemo } from 'react';
import { Download, CreditCard, Activity, Send, Wallet, PieChart, ShieldCheck, CheckCircle2, RefreshCw, FileText, Banknote, ChevronRight, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Employee, Role } from '../types.ts';

interface PayrollProps {
  employees: Employee[];
  userRole: Role;
  userEmail: string;
  addNotification: (message: string, type?: string) => void;
}

const Payroll: React.FC<PayrollProps> = ({ employees, userRole, userEmail, addNotification }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedIds, setProcessedIds] = useState<string[]>([]);
  const currentUser = employees.find(e => e.email.toLowerCase() === userEmail.toLowerCase()) || employees[0];
  
  const isAdmin = userRole === 'HR_ADMIN' || userRole === 'SUPER_ADMIN';
  const isManager = userRole === 'MANAGER';
  const canManage = isAdmin || isManager;
  
  const payrollList = useMemo(() => {
    if (isAdmin) return employees;
    if (isManager) return employees.filter(e => e.department === currentUser.department);
    return [currentUser];
  }, [employees, isAdmin, isManager, currentUser]);

  const calculateBreakdown = (salary: number) => {
    const monthlyGross = Math.round(salary / 12);
    const tax = Math.round(monthlyGross * 0.15);
    const insurance = Math.round(monthlyGross * 0.05);
    const netPay = monthlyGross - tax - insurance;
    return { monthlyGross, tax, insurance, netPay };
  };

  const personalStats = useMemo(() => calculateBreakdown(currentUser.salary), [currentUser]);

  const handleProcessPayroll = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setProcessedIds(employees.map(e => e.id));
      setIsProcessing(false);
      addNotification('Global payroll processed. All staff accounts updated.', 'success');
    }, 2000);
  };

  const handleIndividualPay = (id: string) => {
    setProcessedIds(prev => [...prev, id]);
    addNotification('Funds dispatched to employee account.', 'success');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            {isManager ? 'Team Compensation' : canManage ? 'Operational Payroll' : 'Compensation'}
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            {isAdmin ? "Overseeing global organizational payroll cycles." : isManager ? `Managing payroll records for ${currentUser.department}.` : "Track your earnings history and manage tax filings."}
          </p>
        </div>
        {isAdmin && (
          <button 
            onClick={handleProcessPayroll}
            disabled={isProcessing}
            className="bg-indigo-600 text-white px-10 py-4 rounded-[2.5rem] font-black text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-600/30 hover:-translate-y-1"
          >
            {isProcessing ? <RefreshCw className="animate-spin" size={16} /> : <Banknote size={16} />}
            Execute Global Cycle
          </button>
        )}
      </div>

      {/* Finance cards only show for standard employees, not for Managers or Admins using this as a management tool */}
      {!canManage && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <FinanceCard label="Net Monthly Pay" value={`$${personalStats.netPay.toLocaleString()}`} icon={<Wallet className="text-emerald-500"/>} trend="+2.4%" positive />
           <FinanceCard label="Current Salary (Annual)" value={`$${currentUser.salary.toLocaleString()}`} icon={<Banknote className="text-indigo-500"/>} trend="Market-Level" />
           <FinanceCard label="Next Payout Date" value="Aug 01, 2024" icon={<Activity className="text-amber-500"/>} trend="Pending" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className={canManage ? "lg:col-span-12 space-y-8" : "lg:col-span-8 space-y-8"}>
          <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl overflow-hidden">
             <div className="p-10 border-b border-slate-100 bg-slate-50/30 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-600 text-white rounded-2xl">
                    <CreditCard size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">{canManage ? 'Personnel Payroll Ledger' : 'Personal Disbursement History'}</h3>
                </div>
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-white px-4 py-2 rounded-xl border border-indigo-100 shadow-sm">Current Cycle: July</span>
             </div>
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-slate-50/50">
                    <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                      <th className="px-10 py-6">Reference Personnel</th>
                      <th className="px-10 py-6 text-center">Gross ($)</th>
                      <th className="px-10 py-6 text-center text-indigo-600">Disbursed ($)</th>
                      <th className="px-10 py-6">Verification</th>
                      <th className="px-10 py-6 text-right">Documents</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm font-bold">
                    {payrollList.map(emp => {
                      const { monthlyGross, netPay } = calculateBreakdown(emp.salary);
                      const isPaid = processedIds.includes(emp.id) || (!isAdmin && !isManager);
                      return (
                        <tr key={emp.id} className="hover:bg-slate-50 transition-colors group">
                          <td className="px-10 py-6">
                            <p className="font-black text-slate-900">{emp.name}</p>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">{emp.position}</p>
                          </td>
                          <td className="px-10 py-6 font-mono text-center text-slate-500">{monthlyGross.toLocaleString()}</td>
                          <td className="px-10 py-6 font-mono text-center text-indigo-600 bg-indigo-50/30">{netPay.toLocaleString()}</td>
                          <td className="px-10 py-6">
                            <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border ${
                              isPaid ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                            }`}>
                              {isPaid ? 'Finalized' : 'Pending'}
                            </span>
                          </td>
                          <td className="px-10 py-6 text-right">
                             <button onClick={() => canManage && !isPaid ? handleIndividualPay(emp.id) : addNotification('Payslip PDF generating...', 'info')} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-white px-4 py-2 rounded-xl border border-indigo-100 shadow-sm hover:bg-indigo-600 hover:text-white transition-all ml-auto">
                                <Download size={14} />
                                {isPaid ? 'Slip' : 'Pay'}
                             </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
               </table>
             </div>
          </div>
        </div>

        {!canManage && (
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden group border border-slate-800">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full translate-x-32 -translate-y-32"></div>
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-10 relative z-10 flex items-center gap-2">
                <PieChart size={14} className="text-indigo-400" />
                Tax & Deductions
              </h3>
              
              <div className="space-y-10 relative z-10">
                 <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5">
                   <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Operational Net Payout</p>
                   <p className="text-5xl font-black text-white tracking-tighter drop-shadow-lg">$ {personalStats.netPay.toLocaleString()}</p>
                 </div>
                 
                 <div className="space-y-6">
                    <BreakdownRow label="Base Compensation" value={`$ ${personalStats.monthlyGross.toLocaleString()}`} />
                    <BreakdownRow label="Statutory Tax (15%)" value={`-$ ${personalStats.tax.toLocaleString()}`} negative />
                    <BreakdownRow label="Health & Coverage" value={`-$ ${personalStats.insurance.toLocaleString()}`} negative />
                    <div className="h-px bg-white/5 pt-2"></div>
                    <BreakdownRow label="Final Amount" value={`$ ${personalStats.netPay.toLocaleString()}`} highlight />
                 </div>

                 <div className="p-6 bg-indigo-600/10 rounded-[2rem] border border-indigo-600/20 flex items-center gap-4">
                   <div className="p-3 bg-indigo-600 rounded-xl">
                     <ShieldCheck className="text-white" size={20} />
                   </div>
                   <p className="text-[10px] text-slate-400 font-bold leading-relaxed uppercase tracking-tight italic">Compliance Level: High. Verified for the current fiscal period.</p>
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const FinanceCard = ({ label, value, icon, trend, positive }: { label: string; value: string; icon: React.ReactNode; trend: string; positive?: boolean }) => (
  <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl group hover:shadow-2xl transition-all relative overflow-hidden">
     <div className="flex items-center justify-between mb-8">
        <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-white transition-all">
          {icon}
        </div>
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${positive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
           {positive ? <ArrowUpRight size={12}/> : <ArrowDownRight size={12}/>}
           {trend}
        </div>
     </div>
     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
     <h4 className="text-3xl font-black text-slate-900 tracking-tight">{value}</h4>
  </div>
);

const BreakdownRow = ({ label, value, negative, highlight }: { label: string; value: string; negative?: boolean; highlight?: boolean }) => (
  <div className="flex justify-between items-center">
    <span className={`text-[10px] font-black uppercase tracking-[0.1em] ${highlight ? 'text-white' : 'text-slate-500'}`}>{label}</span>
    <span className={`text-xs font-black font-mono ${highlight ? 'text-indigo-400 text-lg' : negative ? 'text-rose-500' : 'text-slate-300'}`}>{value}</span>
  </div>
);

export default Payroll;
