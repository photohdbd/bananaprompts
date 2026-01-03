
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User as UserIcon, Mail, Lock, ArrowRight, Key } from 'lucide-react';
import { User } from '../types';
import toast from 'react-hot-toast';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [mode, setMode] = React.useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [username, setUsername] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === 'forgot') {
      if (password !== confirmPassword) {
        return toast.error('Passwords do not match');
      }
      toast.success('Password reset successful! Logging in...');
      setMode('login');
      return;
    }

    // Check for hardcoded Admin credentials
    if (email === 'admin@gmail.com' && password === 'admin123') {
      const adminUser: User = {
        id: 'admin-1',
        username: 'System Admin',
        email: email,
        credits: 999,
        favorites: [],
        isAdmin: true,
        submissionCount: 0
      };
      onLogin(adminUser);
      toast.success('Admin Dashboard Access Granted');
      navigate('/admin');
      return;
    }

    // Normal User simulation - 50 Credits upon registration/login
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      username: username || email.split('@')[0],
      email: email,
      credits: 50,
      favorites: [],
      isAdmin: false,
      submissionCount: 0
    };
    onLogin(user);
    toast.success(`Welcome, ${user.username}!`);
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto py-20 px-4">
      <div className="clean-card p-10 rounded-[3rem] shadow-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/10 shadow-box">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-yellow-400 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-yellow-400/20">
            {mode === 'forgot' ? <Key className="w-8 h-8 text-black" /> : <UserIcon className="w-8 h-8 text-black" />}
          </div>
          <h1 className="text-3xl font-black tracking-tighter">
            {mode === 'login' ? 'Sign In' : mode === 'signup' ? 'Sign Up' : 'Reset Logic'}
          </h1>
          <p className="text-gray-500 text-[10px] font-black mt-3 uppercase tracking-widest opacity-60">
            {mode === 'login' ? 'Welcome back to the gallery' : mode === 'signup' ? 'Join our creator network' : 'Enter your email to reset security'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
             <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Username</label>
              <div className="relative group">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-yellow-400" />
                <input 
                  type="text" 
                  required
                  placeholder="Creative name"
                  className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 p-4 pl-12 rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400 font-bold text-sm"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                />
              </div>
            </div>
          )}
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Email Identifier</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-yellow-400" />
              <input 
                type="email" 
                required
                placeholder="email@example.com"
                className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 p-4 pl-12 rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400 font-bold text-sm"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest">
              {mode === 'forgot' ? 'New Password' : 'Password'}
            </label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-yellow-400" />
              <input 
                type="password" 
                required
                placeholder="********"
                className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 p-4 pl-12 rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400 font-bold text-sm"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>

          {mode === 'forgot' && (
             <div className="space-y-1">
              <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Confirm New Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-yellow-400" />
                <input 
                  type="password" 
                  required
                  placeholder="********"
                  className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 p-4 pl-12 rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400 font-bold text-sm"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>
          )}

          {mode === 'login' && (
            <div className="text-right">
              <button 
                type="button"
                onClick={() => setMode('forgot')}
                className="text-[9px] font-black text-gray-400 hover:text-yellow-500 uppercase tracking-widest"
              >
                Forgot Logic?
              </button>
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-black dark:bg-white text-white dark:text-black font-black py-5 rounded-2xl flex items-center justify-center space-x-3 shadow-xl hover:scale-105 transition-all uppercase text-[10px] tracking-widest"
          >
            <span>{mode === 'login' ? 'Secure Access' : mode === 'signup' ? 'Create Identity' : 'Update Security'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 text-center pt-6 border-t border-gray-100 dark:border-white/5">
           <button 
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            className="text-[9px] font-black text-gray-400 hover:text-black dark:hover:text-white uppercase tracking-widest"
           >
             {mode === 'login' ? "New Creator? Sign Up" : "Back to Login"}
           </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
