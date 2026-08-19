/**
 * Girevix AI - Main Application Entry Point
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CitizenPortal } from './components/CitizenPortal';
import { OfficerWorkbench } from './components/OfficerWorkbench';
import { AdminAnalytics } from './components/AdminAnalytics';
import { AgentSimulator } from './components/AgentSimulator';
import { KnowledgeBaseManager } from './components/KnowledgeBaseManager';
import { Complaint, UserRole } from './types';
import { ShieldCheck, Sparkles, Cpu, Lock } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'citizen' | 'officer' | 'admin' | 'simulator' | 'knowledge'>('citizen');
  const [userRole, setUserRole] = useState<UserRole>('citizen');
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await fetch('/api/complaints');
      const data = await res.json();
      if (data.complaints) {
        setComplaints(data.complaints);
      }
    } catch (err) {
      console.error('Failed to fetch complaints:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const activeSlaAlertsCount = complaints.filter(c => c.isSlaViolated || c.priority === 'CRITICAL').length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-blue-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        setUserRole={setUserRole}
        activeSlaAlertsCount={activeSlaAlertsCount}
      />

      {/* Primary Page Content */}
      <main className="flex-1">
        {activeTab === 'citizen' && (
          <CitizenPortal
            complaints={complaints}
            onRefreshComplaints={fetchComplaints}
            onOpenChat={() => {}}
          />
        )}

        {activeTab === 'officer' && (
          <OfficerWorkbench
            complaints={complaints}
            onRefreshComplaints={fetchComplaints}
          />
        )}

        {activeTab === 'admin' && (
          <AdminAnalytics />
        )}

        {activeTab === 'simulator' && (
          <AgentSimulator />
        )}

        {activeTab === 'knowledge' && (
          <KnowledgeBaseManager />
        )}
      </main>

      {/* Global Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-xs text-slate-400 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-white font-extrabold text-[10px]">
              G
            </div>
            <span className="font-bold text-slate-200">Girevix AI Platform</span>
            <span>—</span>
            <span>Enterprise Multi-Agent Civic Resolution Engine</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>AES-256 Encrypted & OAuth 2.0 RBAC</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1 text-indigo-400 font-medium">
              <Cpu className="w-3.5 h-3.5" />
              <span>Gemini 3.6 Flash & RAG Active</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
