import React, { useState, useEffect } from 'react';
import {
  FileText,
  Mic,
  MicOff,
  Upload,
  Send,
  Sparkles,
  Clock,
  CheckCircle2,
  AlertTriangle,
  User,
  Phone,
  MapPin,
  Bot,
  MessageSquare,
  Star,
  ChevronDown,
  ChevronUp,
  Search,
  Check,
  ShieldCheck,
  X,
  Volume2
} from 'lucide-react';
import { Complaint, ChatMessage } from '../types';

interface CitizenPortalProps {
  complaints: Complaint[];
  onRefreshComplaints: () => void;
  onOpenChat: () => void;
}

export const CitizenPortal: React.FC<CitizenPortalProps> = ({
  complaints,
  onRefreshComplaints,
  onOpenChat
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'submit' | 'track'>('submit');

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [address, setAddress] = useState('742 Oakridge Square');
  const [ward, setWard] = useState('Ward 12 - Central District');
  const [citizenName, setCitizenName] = useState('Elena Rostova');
  const [citizenPhone, setCitizenPhone] = useState('+1 (555) 902-1144');
  const [citizenEmail, setCitizenEmail] = useState('elena.rostova@example.com');

  // Voice & OCR State
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [documentOcrText, setDocumentOcrText] = useState('');
  const [ocrFileName, setOcrFileName] = useState('');
  const [isOcrProcessing, setIsOcrProcessing] = useState(false);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedComplaint, setSubmittedComplaint] = useState<Complaint | null>(null);

  // Search & Expand Tracking state
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedComplaintId, setExpandedComplaintId] = useState<string | null>(null);

  // CSAT Rating state
  const [rating, setRating] = useState<number>(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackSubmittedId, setFeedbackSubmittedId] = useState<string | null>(null);

  // Chatbot Drawer State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: 'Hello Elena! I am your AI Citizen Assistant. How can I help you resolve a civic issue today? You can check complaint status or ask any municipal SOP question.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Voice recording timer effect
  useEffect(() => {
    let interval: any = null;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingSeconds(prev => prev + 1);
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleToggleRecording = async () => {
    if (!isRecording) {
      setIsRecording(true);
      setRecordingSeconds(0);
    } else {
      setIsRecording(false);
      // Simulate Voice STT API call
      setIsOcrProcessing(true);
      try {
        const res = await fetch('/api/agents/voice-ocr', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fileType: 'audio' })
        });
        const data = await res.json();
        setVoiceTranscript(data.text);
        if (!description) {
          setDescription(data.text);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsOcrProcessing(false);
      }
    }
  };

  const handleSimulateFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setOcrFileName(file.name);
    setIsOcrProcessing(true);

    try {
      const res = await fetch('/api/agents/voice-ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileType: 'ocr', filename: file.name })
      });
      const data = await res.json();
      setDocumentOcrText(data.text);
    } catch (err) {
      console.error(err);
    } finally {
      setIsOcrProcessing(false);
    }
  };

  const handleSubmitComplaint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !address) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/agents/process-complaint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          category,
          citizenName,
          citizenPhone,
          citizenEmail,
          address,
          ward,
          voiceTranscript,
          documentOcrText
        })
      });

      const data = await res.json();
      if (data.success && data.complaint) {
        setSubmittedComplaint(data.complaint);
        onRefreshComplaints();
        // Reset form
        setTitle('');
        setDescription('');
        setVoiceTranscript('');
        setDocumentOcrText('');
        setOcrFileName('');
      }
    } catch (err) {
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendChat = async () => {
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    const currentInput = chatInput;
    setChatInput('');
    setIsChatLoading(true);

    try {
      const res = await fetch('/api/agents/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput })
      });
      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: data.reply || 'I am processing your query.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleFeedbackSubmit = async (complaintId: string) => {
    try {
      const res = await fetch(`/api/complaints/${complaintId}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, comment: feedbackComment })
      });
      if (res.ok) {
        setFeedbackSubmittedId(complaintId);
        onRefreshComplaints();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredComplaints = complaints.filter(c => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.id.toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.location.address.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold border border-blue-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Multi-Agent Automated Triage Active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Citizen Complaint & Resolution Hub
            </h1>
            <p className="text-slate-300 text-sm max-w-2xl">
              Report civic issues seamlessly. Multi-agent AI routes your request, assigns officers, monitors SLA compliance, and resolves complaints with transparency.
            </p>
          </div>

          {/* Sub-Tab Selector Buttons */}
          <div className="flex items-center bg-slate-900/80 p-1.5 rounded-xl border border-slate-700/80 self-start md:self-auto">
            <button
              onClick={() => setActiveSubTab('submit')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeSubTab === 'submit'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Submit Complaint</span>
            </button>

            <button
              onClick={() => setActiveSubTab('track')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeSubTab === 'track'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Track Complaints ({complaints.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {activeSubTab === 'submit' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Submission Form (8 cols) */}
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <span>Submit New Civic Complaint</span>
                </h2>
                <p className="text-xs text-slate-400">
                  Fill in details below or speak your complaint directly.
                </p>
              </div>

              {/* Citizen Badge */}
              <div className="flex items-center space-x-2 bg-slate-800 px-3 py-1.5 rounded-lg text-xs text-slate-300">
                <User className="w-3.5 h-3.5 text-blue-400" />
                <span className="font-semibold">{citizenName}</span>
              </div>
            </div>

            <form onSubmit={handleSubmitComplaint} className="space-y-6">
              {/* Category & Ward selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Complaint Category
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="">-- AI Auto-Detect Category --</option>
                    <option value="Water Supply">Water Supply & Sewerage Board</option>
                    <option value="Power & Energy">Power & Energy Distribution Grid</option>
                    <option value="Waste Management">Municipal Solid Waste Management</option>
                    <option value="Roads & Infrastructure">Roads & Infrastructure (PWRI)</option>
                    <option value="Public Health & Sanitation">Public Health & Sanitation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Municipal Ward / Zone
                  </label>
                  <select
                    value={ward}
                    onChange={e => setWard(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Ward 12 - Central District">Ward 12 - Central District</option>
                    <option value="Ward 08 - Commercial Zone">Ward 08 - Commercial Zone</option>
                    <option value="Ward 04 - Market District">Ward 04 - Market District</option>
                    <option value="Ward 15 - Westside">Ward 15 - Westside</option>
                    <option value="Ward 02 - Northside">Ward 02 - Northside</option>
                  </select>
                </div>
              </div>

              {/* Title & Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Complaint Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Major Water Pipe Leak on Main Street"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Street Address / Landmark *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. 742 Oakridge Square, near Bus Stop"
                      value={address}
                      onChange={e => setAddress(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Multimodal Tools: Voice & OCR Attachment */}
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>AI Multimodal Assistance (Voice & OCR)</span>
                  </span>
                  <span className="text-[11px] text-slate-400">Powered by Whisper v3 & PaddleOCR</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Voice Record Simulation Button */}
                  <div className="border border-slate-800 rounded-lg p-3 bg-slate-900/50 flex flex-col justify-between space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-300">Voice Complaint Input</span>
                      {isRecording && (
                        <span className="text-xs font-bold text-red-400 animate-pulse flex items-center space-x-1">
                          <span className="w-2 h-2 rounded-full bg-red-500"></span>
                          <span>Recording {recordingSeconds}s</span>
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleToggleRecording}
                      className={`w-full flex items-center justify-center space-x-2 py-2 rounded-md text-xs font-semibold transition-all ${
                        isRecording
                          ? 'bg-red-600 text-white shadow-lg shadow-red-500/20'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                      }`}
                    >
                      {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-blue-400" />}
                      <span>{isRecording ? 'Stop & Transcribe Audio' : 'Record Voice Complaint'}</span>
                    </button>
                    {voiceTranscript && (
                      <p className="text-[11px] text-emerald-400 italic bg-emerald-950/30 p-2 rounded border border-emerald-800/50">
                        "{voiceTranscript}"
                      </p>
                    )}
                  </div>

                  {/* Document OCR Upload Simulation */}
                  <div className="border border-slate-800 rounded-lg p-3 bg-slate-900/50 flex flex-col justify-between space-y-2">
                    <span className="text-xs font-medium text-slate-300">Upload Photo / Notice (OCR)</span>
                    <label className="cursor-pointer w-full flex items-center justify-center space-x-2 py-2 rounded-md text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all">
                      <Upload className="w-4 h-4 text-indigo-400" />
                      <span>{ocrFileName ? `Attached: ${ocrFileName}` : 'Choose Photo / Document'}</span>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleSimulateFileUpload}
                        className="hidden"
                      />
                    </label>
                    {isOcrProcessing && (
                      <span className="text-[11px] text-amber-400 animate-pulse">
                        Parsing document with PaddleOCR...
                      </span>
                    )}
                    {documentOcrText && (
                      <p className="text-[11px] text-indigo-300 bg-indigo-950/30 p-2 rounded border border-indigo-800/50 truncate">
                        OCR: {documentOcrText}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Detailed Description */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Detailed Complaint Description *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe the issue, duration, safety risks, and any relevant details..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-600 text-white font-bold text-sm shadow-xl shadow-blue-600/20 transition-all transform active:scale-[0.99] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing through 6 Multi-Agent Engine...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Complaint to Girevix AI</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: AI Triage Preview & Quick Chat Trigger (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Instant AI Triage Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
              <div className="flex items-center space-x-2 text-blue-400 font-bold text-sm">
                <Sparkles className="w-4 h-4" />
                <span>Real-Time Multi-Agent Triage Preview</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                As you type, Girevix AI's 6 agents prepare automatic routing, priority estimation, and SOP matching.
              </p>

              <div className="space-y-3 pt-2 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="text-slate-400 font-medium">Estimated SLA Target:</span>
                  <span className="font-bold text-emerald-400">24 Hours (Standard)</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="text-slate-400 font-medium">Target Department:</span>
                  <span className="font-semibold text-slate-200">
                    {category || 'Water / Power Board'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="text-slate-400 font-medium">Routing Mode:</span>
                  <span className="font-semibold text-indigo-400">Automated AI Pipeline</span>
                </div>
              </div>

              {/* Recently Submitted Confirmation Callout */}
              {submittedComplaint && (
                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-200 text-xs space-y-2 animate-fadeIn">
                  <div className="flex items-center space-x-2 font-bold text-emerald-400 text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Complaint Ingested Successfully!</span>
                  </div>
                  <p>
                    Complaint ID: <strong className="text-white">{submittedComplaint.id}</strong>
                  </p>
                  <p>
                    Routed to: <strong className="text-white">{submittedComplaint.departmentName}</strong>
                  </p>
                  <button
                    onClick={() => {
                      setActiveSubTab('track');
                      setExpandedComplaintId(submittedComplaint.id);
                    }}
                    className="w-full mt-2 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-center block"
                  >
                    View Status & SLA Timeline
                  </button>
                </div>
              )}
            </div>

            {/* Quick AI Support Assistant Promo Card */}
            <div className="bg-gradient-to-br from-indigo-900/60 via-slate-900 to-slate-900 border border-indigo-800/50 rounded-2xl p-6 text-white space-y-4 shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-indigo-600 text-white">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Need Help or Complaint Update?</h3>
                  <p className="text-xs text-indigo-200">24/7 Citizen AI Assistant</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Chat with our AI bot to lookup complaint progress by ID, ask questions about municipal SOPs, or get immediate guidance.
              </p>
              <button
                onClick={() => setIsChatOpen(true)}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-md shadow-indigo-600/30"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Launch Assistant Chat</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Track Complaints Tab */
        <div className="space-y-6">
          {/* Search bar & filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900 p-4 border border-slate-800 rounded-2xl shadow-md">
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search by Complaint ID (e.g. CMP-2026-8941) or location..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3.5 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="text-xs text-slate-400 font-medium">
              Showing <span className="text-white font-bold">{filteredComplaints.length}</span> registered complaints
            </div>
          </div>

          {/* Complaints List */}
          <div className="space-y-4">
            {filteredComplaints.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
                <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto" />
                <p className="text-sm font-semibold">No complaints matched your query.</p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-blue-400 hover:underline"
                >
                  Clear search filters
                </button>
              </div>
            ) : (
              filteredComplaints.map(c => {
                const isExpanded = expandedComplaintId === c.id;
                const isResolved = c.status === 'RESOLVED';

                return (
                  <div
                    key={c.id}
                    className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 sm:p-6 transition-all shadow-lg space-y-4"
                  >
                    {/* Card Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center space-x-3">
                        <span className="font-extrabold text-sm font-mono px-3 py-1 rounded-md bg-slate-800 text-blue-400 border border-slate-700">
                          {c.id}
                        </span>

                        {/* Priority Badge */}
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                            c.priority === 'CRITICAL'
                              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                              : c.priority === 'HIGH'
                              ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                              : c.priority === 'MEDIUM'
                              ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                              : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          }`}
                        >
                          {c.priority} Priority
                        </span>

                        {/* Status Badge */}
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                            isResolved
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          }`}
                        >
                          {c.status.replace(/_/g, ' ')}
                        </span>
                      </div>

                      {/* SLA Deadline Counter */}
                      <div className="flex items-center space-x-2 text-xs font-medium text-slate-300 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                        <Clock className={`w-3.5 h-3.5 ${c.isSlaViolated ? 'text-red-400' : 'text-amber-400'}`} />
                        <span>SLA Target:</span>
                        <span className={`font-bold ${c.isSlaViolated ? 'text-red-400' : 'text-slate-100'}`}>
                          {new Date(c.slaDeadline).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-1">
                      <h3 className="font-bold text-base text-white">{c.title}</h3>
                      <p className="text-xs text-slate-300 line-clamp-2">{c.description}</p>
                    </div>

                    {/* Metadata Footer bar */}
                    <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 gap-4 pt-2 border-t border-slate-800">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3.5 h-3.5 text-blue-400" />
                          <span>{c.location.address}</span>
                        </span>
                        <span>•</span>
                        <span className="font-semibold text-slate-300">{c.departmentName}</span>
                      </div>

                      <button
                        onClick={() => setExpandedComplaintId(isExpanded ? null : c.id)}
                        className="flex items-center space-x-1 text-blue-400 hover:text-blue-300 font-bold text-xs"
                      >
                        <span>{isExpanded ? 'Hide Multi-Agent Pipeline Details' : 'Track Multi-Agent Resolution Timeline'}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Expanded Pipeline & Detail Box */}
                    {isExpanded && (
                      <div className="pt-4 border-t border-slate-800 space-y-6 animate-fadeIn">
                        {/* 6-Agent Execution Stepper */}
                        <div className="bg-slate-950 p-4 sm:p-6 rounded-xl border border-slate-800 space-y-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-2">
                            <Sparkles className="w-4 h-4 text-amber-400" />
                            <span>Multi-Agent Resolution Workflow Stepper</span>
                          </h4>

                          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                              <span className="text-[10px] text-blue-400 font-bold uppercase">1. Intake Agent</span>
                              <div className="font-semibold text-slate-200">Valid & Verified</div>
                              <p className="text-[11px] text-slate-400">ID {c.id} Ingested</p>
                            </div>

                            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                              <span className="text-[10px] text-indigo-400 font-bold uppercase">2. Understanding Agent</span>
                              <div className="font-semibold text-slate-200">{c.category}</div>
                              <p className="text-[11px] text-slate-400">Sentiment: {c.sentiment || 'Urgent'}</p>
                            </div>

                            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                              <span className="text-[10px] text-emerald-400 font-bold uppercase">3. Decision & RAG Agent</span>
                              <div className="font-semibold text-slate-200">{c.priority} Priority</div>
                              <p className="text-[11px] text-slate-400">Matched SOP-W102</p>
                            </div>

                            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                              <span className="text-[10px] text-amber-400 font-bold uppercase">4. Assigned Officer</span>
                              <div className="font-semibold text-slate-200">{c.assignedOfficerName || 'Duty Officer'}</div>
                              <p className="text-[11px] text-slate-400">Field Team Dispatched</p>
                            </div>
                          </div>
                        </div>

                        {/* Officer Resolution Notes if resolved */}
                        {isResolved && c.resolutionNotes && (
                          <div className="bg-emerald-950/30 border border-emerald-500/30 p-4 rounded-xl text-xs text-emerald-200 space-y-2">
                            <div className="flex items-center space-x-2 font-bold text-emerald-400 text-sm">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Resolution Summary & Field Evidence</span>
                            </div>
                            <p className="text-slate-200">{c.resolutionNotes}</p>

                            {c.evidenceUrls && c.evidenceUrls.length > 0 && (
                              <div className="pt-2 flex items-center space-x-3">
                                {c.evidenceUrls.map((url, idx) => (
                                  <img
                                    key={idx}
                                    src={url}
                                    alt="Field Evidence"
                                    className="w-24 h-16 object-cover rounded-lg border border-slate-700 shadow-sm"
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Citizen CSAT Feedback Form */}
                        {isResolved && (
                          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                            <span className="text-xs font-bold text-slate-300">Rate Your Resolution Experience (CSAT)</span>

                            {feedbackSubmittedId === c.id || c.feedback ? (
                              <div className="text-xs text-emerald-400 flex items-center space-x-2 bg-emerald-950/40 p-2.5 rounded border border-emerald-800/50">
                                <Check className="w-4 h-4" />
                                <span>Thank you for providing your feedback! Rating recorded.</span>
                              </div>
                            ) : (
                              <div className="space-y-3 text-xs">
                                <div className="flex items-center space-x-2">
                                  <span className="text-slate-400">Satisfaction Rating:</span>
                                  <div className="flex items-center space-x-1">
                                    {[1, 2, 3, 4, 5].map(star => (
                                      <button
                                        key={star}
                                        type="button"
                                        onClick={() => setRating(star)}
                                        className="p-1 hover:scale-110 transition-transform"
                                      >
                                        <Star
                                          className={`w-5 h-5 ${
                                            star <= rating
                                              ? 'text-amber-400 fill-amber-400'
                                              : 'text-slate-600'
                                          }`}
                                        />
                                      </button>
                                    ))}
                                  </div>
                                </div>

                                <input
                                  type="text"
                                  placeholder="Add optional comment for municipal authorities..."
                                  value={feedbackComment}
                                  onChange={e => setFeedbackComment(e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                                />

                                <button
                                  type="button"
                                  onClick={() => handleFeedbackSubmit(c.id)}
                                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs"
                                >
                                  Submit Feedback Rating
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Floating AI Chatbot Drawer Widget */}
      {isChatOpen && (
        <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-3rem)] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl z-50 flex flex-col h-[500px] overflow-hidden animate-slideUp">
          {/* Chat Header */}
          <div className="bg-slate-800 px-4 py-3 border-b border-slate-700 flex items-center justify-between text-white">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs">Girevix Citizen AI Assistant</h4>
                <p className="text-[10px] text-emerald-400 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Active & Context Aware</span>
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsChatOpen(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages List */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/60 text-xs">
            {chatMessages.map(m => (
              <div
                key={m.id}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-xl p-3 space-y-1 ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
                  <span className="text-[9px] text-slate-400 block text-right">{m.timestamp}</span>
                </div>
              </div>
            ))}
            {isChatLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-slate-400 flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          {/* Chat Input */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center space-x-2">
            <input
              type="text"
              placeholder="Ask about CMP-2026-8941 or municipal SOPs..."
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendChat()}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={handleSendChat}
              disabled={isChatLoading}
              className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
