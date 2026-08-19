import React from 'react';
import {
  ShieldAlert,
  UserCheck,
  BarChart3,
  Cpu,
  BookOpen,
  Bell,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  activeTab: 'citizen' | 'officer' | 'admin' | 'simulator' | 'knowledge';
  setActiveTab: (tab: 'citizen' | 'officer' | 'admin' | 'simulator' | 'knowledge') => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  activeSlaAlertsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  setUserRole,
  activeSlaAlertsCount
}) => {
  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 text-slate-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('citizen')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-300">
                  Girevix AI
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase tracking-widest">
                  v2.5 Enterprise
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                Multi-Agent Complaint Resolution Engine
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <button
              onClick={() => setActiveTab('citizen')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'citizen'
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Citizen Portal</span>
            </button>

            <button
              onClick={() => setActiveTab('officer')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'officer'
                  ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Officer Workbench</span>
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'admin'
                  ? 'bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Admin Analytics</span>
            </button>

            <button
              onClick={() => setActiveTab('simulator')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'simulator'
                  ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Agent Simulator</span>
            </button>

            <button
              onClick={() => setActiveTab('knowledge')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'knowledge'
                  ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>RAG SOP Index</span>
            </button>
          </nav>

          {/* Right Area: SLA Alerts + Role Switcher */}
          <div className="flex items-center space-x-3">
            {/* SLA Alert Counter */}
            <div className="relative cursor-pointer" onClick={() => setActiveTab('officer')}>
              <div className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
              </div>
              {activeSlaAlertsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white animate-pulse">
                  {activeSlaAlertsCount}
                </span>
              )}
            </div>

            {/* Persona Switcher Selector */}
            <div className="flex items-center bg-slate-800/80 p-1 rounded-lg border border-slate-700">
              <span className="text-xs text-slate-400 px-2 font-medium hidden lg:inline">Role:</span>
              <select
                value={userRole}
                onChange={(e) => {
                  const role = e.target.value as UserRole;
                  setUserRole(role);
                  if (role === 'citizen') setActiveTab('citizen');
                  if (role === 'officer') setActiveTab('officer');
                  if (role === 'admin') setActiveTab('admin');
                }}
                className="bg-slate-900 text-xs text-slate-200 font-semibold py-1 px-2.5 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 border border-slate-700 cursor-pointer"
              >
                <option value="citizen">Elena Rostova (Citizen)</option>
                <option value="officer">Eng. Suresh Varma (Officer)</option>
                <option value="admin">System Administrator</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="md:hidden flex items-center justify-between py-2 border-t border-slate-800 overflow-x-auto gap-2 text-xs">
          <button
            onClick={() => setActiveTab('citizen')}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap font-medium ${
              activeTab === 'citizen' ? 'bg-blue-600 text-white' : 'text-slate-400'
            }`}
          >
            Citizen
          </button>
          <button
            onClick={() => setActiveTab('officer')}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap font-medium ${
              activeTab === 'officer' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            Officer
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap font-medium ${
              activeTab === 'admin' ? 'bg-cyan-600 text-white' : 'text-slate-400'
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setActiveTab('simulator')}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap font-medium ${
              activeTab === 'simulator' ? 'bg-emerald-600 text-white' : 'text-slate-400'
            }`}
          >
            Agents
          </button>
          <button
            onClick={() => setActiveTab('knowledge')}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap font-medium ${
              activeTab === 'knowledge' ? 'bg-purple-600 text-white' : 'text-slate-400'
            }`}
          >
            SOPs
          </button>
        </div>
      </div>
    </header>
  );
};
