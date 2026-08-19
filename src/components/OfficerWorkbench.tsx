import React, { useState } from 'react';
import {
  ShieldAlert,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  MapPin,
  Phone,
  User,
  Sparkles,
  Upload,
  Send,
  Search,
  Filter,
  Eye,
  AlertCircle,
  TrendingUp,
  Award
} from 'lucide-react';
import { Complaint, Priority, Status } from '../types';

interface OfficerWorkbenchProps {
  complaints: Complaint[];
  onRefreshComplaints: () => void;
}

export const OfficerWorkbench: React.FC<OfficerWorkbenchProps> = ({
  complaints,
  onRefreshComplaints
}) => {
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);

  // Filters
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Resolution Form State inside Workbench Modal
  const [updateStatus, setUpdateStatus] = useState<Status>('IN_PROGRESS');
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [evidenceUrlInput, setEvidenceUrlInput] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateSuccessMsg, setUpdateSuccessMsg] = useState(false);

  // Filter complaints
  const filtered = complaints.filter(c => {
    if (priorityFilter !== 'ALL' && c.priority !== priorityFilter) return false;
    if (statusFilter !== 'ALL' && c.status !== statusFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        c.id.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.location.address.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // KPI Calculations
  const criticalCount = complaints.filter(c => c.priority === 'CRITICAL').length;
  const inProgressCount = complaints.filter(c => c.status === 'IN_PROGRESS').length;
  const resolvedCount = complaints.filter(c => c.status === 'RESOLVED').length;
  const slaViolationsCount = complaints.filter(c => c.isSlaViolated).length;

  const handleOpenModal = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setUpdateStatus(complaint.status);
    setResolutionNotes(complaint.resolutionNotes || '');
    setUpdateSuccessMsg(false);
  };

  const handleSaveResolution = async () => {
    if (!selectedComplaint) return;

    setIsUpdating(true);
    try {
      const res = await fetch(`/api/complaints/${selectedComplaint.id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: updateStatus,
          resolutionNotes,
          evidenceUrls: evidenceUrlInput ? [evidenceUrlInput] : undefined,
          officerName: 'Eng. Suresh Varma'
        })
      });

      if (res.ok) {
        const data = await res.json();
        setUpdateSuccessMsg(true);
        setSelectedComplaint(data.complaint);
        onRefreshComplaints();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Officer Header Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-md">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400">Assigned Complaints</span>
            <div className="text-2xl font-extrabold text-white">{complaints.length}</div>
            <p className="text-[11px] text-blue-400 font-medium">In Officer Field Queue</p>
          </div>
          <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <ShieldAlert className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-md">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400">Critical Priority Alerts</span>
            <div className="text-2xl font-extrabold text-red-400">{criticalCount}</div>
            <p className="text-[11px] text-red-400 font-medium animate-pulse">4h SLA Emergency Threshold</p>
          </div>
          <div className="p-3 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-md">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400">Active SLA Violations</span>
            <div className="text-2xl font-extrabold text-amber-400">{slaViolationsCount}</div>
            <p className="text-[11px] text-amber-400 font-medium">Requires Escalation Notes</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-md">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400">Resolved Complaints</span>
            <div className="text-2xl font-extrabold text-emerald-400">{resolvedCount}</div>
            <p className="text-[11px] text-emerald-400 font-medium">96.4% Compliance Score</p>
          </div>
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Control Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search complaint title, ID, address..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-400 font-semibold">Priority:</span>
            <select
              value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
            >
              <option value="ALL">All Priorities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-400 font-semibold">Status:</span>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="ASSIGNED">Assigned</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
            </select>
          </div>
        </div>
      </div>

      {/* Complaints Table / List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="font-bold text-sm text-white flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4 text-indigo-400" />
            <span>Officer Assigned Queue ({filtered.length})</span>
          </h2>
          <span className="text-xs text-slate-400">Click "Open Workbench" to inspect AI recommendation & execute action</span>
        </div>

        <div className="divide-y divide-slate-800/80">
          {filtered.map(c => {
            const isCritical = c.priority === 'CRITICAL';
            const isResolved = c.status === 'RESOLVED';

            return (
              <div
                key={c.id}
                className="p-5 hover:bg-slate-800/40 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-extrabold text-xs text-blue-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800">
                      {c.id}
                    </span>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        isCritical ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                      }`}
                    >
                      {c.priority}
                    </span>

                    <span className="text-[10px] font-semibold text-slate-300 bg-slate-800 px-2 py-0.5 rounded">
                      {c.category}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-white">{c.title}</h3>

                  <div className="flex items-center space-x-4 text-xs text-slate-400">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-blue-400" />
                      <span>{c.location.address}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span>{c.citizenName} ({c.citizenPhone})</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  {/* SLA Countdown pill */}
                  <div className="text-right text-xs">
                    <span className="text-slate-400 block text-[10px]">SLA Target</span>
                    <span className={`font-bold ${c.isSlaViolated ? 'text-red-400' : 'text-amber-400'}`}>
                      {new Date(c.slaDeadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <button
                    onClick={() => handleOpenModal(c)}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Open Workbench</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Officer Workbench Detail Modal Drawer */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100 relative">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-xs font-extrabold text-blue-400 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                    {selectedComplaint.id}
                  </span>
                  <span className="text-xs font-bold text-red-400 uppercase">
                    {selectedComplaint.priority} Priority
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white mt-1">{selectedComplaint.title}</h2>
              </div>

              <button
                onClick={() => setSelectedComplaint(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800"
              >
                ✕
              </button>
            </div>

            {/* AI Agent Recommendation & RAG Insights Box */}
            <div className="bg-gradient-to-r from-slate-950 via-indigo-950/40 to-slate-950 border border-indigo-500/30 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span>Decision Agent RAG Recommendation & SOP Guidance</span>
                </div>
                <div className="text-xs bg-indigo-500/20 text-indigo-300 font-extrabold px-3 py-1 rounded-full border border-indigo-500/30">
                  Confidence Score: {selectedComplaint.aiRecommendation?.confidenceScore || 94}%
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800">
                  <span className="font-bold text-slate-300 uppercase block mb-1">Recommended Action Plan:</span>
                  <p className="text-emerald-300 font-medium">
                    {selectedComplaint.aiRecommendation?.suggestedAction || 'Dispatch inspection team to assess location.'}
                  </p>
                </div>

                {/* Matched Government SOP Excerpt */}
                {selectedComplaint.aiRecommendation?.sopReferences && selectedComplaint.aiRecommendation.sopReferences.length > 0 && (
                  <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800">
                    <span className="font-bold text-slate-300 uppercase block mb-1">Matched Government SOP Citation:</span>
                    <p className="text-slate-300 italic">
                      "{selectedComplaint.aiRecommendation.sopReferences[0].excerpt}"
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Citizen Submission Dossier */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div>
                <span className="text-slate-400 font-semibold block mb-1">Citizen Statement:</span>
                <p className="text-slate-200 leading-relaxed">{selectedComplaint.description}</p>
              </div>

              <div className="space-y-2 border-l border-slate-800 pl-4">
                <div>
                  <span className="text-slate-400 block font-semibold">Location & Ward:</span>
                  <span className="text-white font-medium">{selectedComplaint.location.address} ({selectedComplaint.location.ward})</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Contact Person:</span>
                  <span className="text-white font-medium">{selectedComplaint.citizenName} • {selectedComplaint.citizenPhone}</span>
                </div>
              </div>
            </div>

            {/* Officer Action Form */}
            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Send className="w-4 h-4 text-blue-400" />
                <span>Execute Field Action & Update Status</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Complaint Status</label>
                  <select
                    value={updateStatus}
                    onChange={e => setUpdateStatus(e.target.value as Status)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="ASSIGNED">ASSIGNED (In Queue)</option>
                    <option value="IN_PROGRESS">IN_PROGRESS (Team On-Site)</option>
                    <option value="PENDING_EVIDENCE">PENDING_EVIDENCE (Awaiting Testing)</option>
                    <option value="RESOLVED">RESOLVED (Work Completed)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Photo Evidence URL (Optional)</label>
                  <input
                    type="text"
                    placeholder="https://images.unsplash.com/..."
                    value={evidenceUrlInput}
                    onChange={e => setEvidenceUrlInput(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Officer Field Notes & Work Done Summary *
                </label>
                <textarea
                  rows={3}
                  placeholder="Record work details, clamp size used, safety checks conducted..."
                  value={resolutionNotes}
                  onChange={e => setResolutionNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {updateSuccessMsg && (
                <div className="p-3 rounded-lg bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Complaint status updated and audit log saved! Citizen notified.</span>
                </div>
              )}

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
                <button
                  onClick={() => setSelectedComplaint(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Close Workbench
                </button>

                <button
                  onClick={handleSaveResolution}
                  disabled={isUpdating}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  {isUpdating ? 'Saving Update...' : 'Commit Work Log & Notify Citizen'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
