
import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, ArrowRight, AlertCircle, Cpu } from 'lucide-react';
import { VALID_USERS } from '../constants.tsx';
import { Role } from '../types.ts';

interface LoginProps {
  onLogin: (email: string, role: Role) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    setTimeout(() => {
      const user = VALID_USERS.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (user) {
        onLogin(user.email, user.role);
      } else {
        setError('Login failed. Please check your email and password.');
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0F1A] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/10 blur-[150px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      <div className="w-full max-w-lg px-6 z-10 animate-in fade-in zoom-in duration-1000">
        <div className="text-center mb-12">
          <div className="inline-flex relative group">
            <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative p-5 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-[2rem] shadow-2xl shadow-indigo-500/40">
              <ShieldCheck className="text-white w-12 h-12" />
            </div>
          </div>
          <h1 className="text-5xl font-black text-white tracking-tighter mt-8">Nexus<span className="text-indigo-500"></span></h1>
          <div className="flex items-center justify-center gap-2 mt-3 text-slate-500">
            <div className="h-px w-8 bg-slate-800"></div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em]">Secure Portal</p>
            <div className="h-px w-8 bg-slate-800"></div>
          </div>
        </div>

        <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/10 p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
          
          {error && (
            <div className="mb-8 p-5 bg-rose-500/10 border border-rose-500/20 rounded-3xl flex items-center gap-4 text-rose-400 text-sm animate-in slide-in-from-top-4 duration-500">
              <AlertCircle size={22} className="shrink-0" />
              <span className="font-bold tracking-tight">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-2">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-400 transition-colors" size={20} />
                <input 
                  type="email" required value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/5 rounded-3xl text-white placeholder:text-slate-700 focus:bg-white/10 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/50 outline-none transition-all font-semibold"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center px-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Password</label>
              </div>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-400 transition-colors" size={20} />
                <input 
                  type="password" required value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/5 rounded-3xl text-white placeholder:text-slate-700 focus:bg-white/10 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/50 outline-none transition-all font-semibold"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full py-6 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 text-white font-bold rounded-3xl shadow-2xl shadow-indigo-600/40 transition-all flex items-center justify-center gap-4 group text-lg relative overflow-hidden">
              {loading ? (
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span className="uppercase tracking-widest text-sm">Logging in...</span>
                </div>
              ) : (
                <>
                  <span className="uppercase tracking-[0.2em] text-sm font-black">Login</span>
                  <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform duration-300" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 flex items-center justify-between text-slate-600 px-2">
            <div className="flex items-center gap-2">
              <Cpu size={14} className="opacity-50" />
              <span className="text-[9px] font-bold uppercase tracking-widest">Single Sign-On</span>
            </div>
            <span className="text-[9px] font-bold uppercase tracking-widest hover:text-indigo-400 cursor-pointer transition-colors">Support</span>
          </div>
        </div>
        
        <p className="text-center text-slate-700 text-[10px] font-bold uppercase tracking-[0.5em] mt-12 opacity-50">
          Nexus &copy; 2024. All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;