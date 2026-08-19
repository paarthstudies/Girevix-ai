import React, { useState } from 'react';
import {
  Cpu,
  Play,
  Sparkles,
  CheckCircle2,
  Clock,
  Layers,
  ArrowRight,
  Bot,
  Database,
  ShieldCheck,
  Zap,
  Terminal,
  RotateCcw
} from 'lucide-react';
import { Complaint, AgentLogEntry } from '../types';

export const AgentSimulator: React.FC = () => {
  const [selectedAgentId, setSelectedAgentId] = useState<string>('agent-intake');

  // Test Runner state
  const [presetScenario, setPresetScenario] = useState<'water' | 'power' | 'waste' | 'custom'>('water');
  const [testTitle, setTestTitle] = useState('Major Water Pipeline Leakage Leaking into Main Road');
  const [testDesc, setTestDesc] = useState('The main water supply pipeline near Ward 12 (Oakridge Square) has been leaking continuously for three days. Water is flooding the street and creating traffic hazards.');
  const [testAddress, setTestAddress] = useState('742 Oakridge Square, Ward 12');

  const [isRunning, setIsRunning] = useState(false);
  const [pipelineResult, setPipelineResult] = useState<Complaint | null>(null);
  const [logs, setLogs] = useState<AgentLogEntry[]>([]);

  const handleScenarioChange = (scenario: 'water' | 'power' | 'waste' | 'custom') => {
    setPresetScenario(scenario);
    if (scenario === 'water') {
      setTestTitle('Major Water Pipeline Leakage Leaking into Main Road');
      setTestDesc('The main water supply pipeline near Ward 12 (Oakridge Square) has been leaking continuously for three days. Water is flooding the street and creating traffic hazards.');
      setTestAddress('742 Oakridge Square, Ward 12');
    } else if (scenario === 'power') {
      setTestTitle('Electrical Transformer Sparks & Severe Voltage Fluctuation');
      setTestDesc('Transformer T-4 near Ward 08 Commercial Complex is making loud buzzing noises and throwing sparks. Nearby shops experiencing dangerous voltage spikes.');
      setTestAddress('108 Commercial Way, Ward 08');
    } else if (scenario === 'waste') {
      setTestTitle('Overflowing Waste Dumpster Attracting Pests');
      setTestDesc('The municipal dumpster behind Market Street, Ward 04 has not been cleared for 4 days. Waste is overflowing onto sidewalk causing foul odor.');
      setTestAddress('320 Market Street Lane, Ward 04');
    }
  };

  const handleRunPipeline = async () => {
    setIsRunning(true);
    setLogs([]);
    setPipelineResult(null);

    try {
      const res = await fetch('/api/agents/process-complaint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: testTitle,
          description: testDesc,
          address: testAddress,
          ward: 'Ward 12 - Central District',
          citizenName: 'Simulation Evaluator',
          citizenPhone: '+1 (555) 999-8877',
          citizenEmail: 'evaluator@girevix.ai'
        })
      });

      const data = await res.json();
      if (data.success && data.complaint) {
        setPipelineResult(data.complaint);
        setLogs(data.complaint.agentPipelineLogs || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsRunning(false);
    }
  };

  // Agent Specifications Data
  const AGENTS_SPEC = [
    {
      id: 'agent-intake',
      name: '1. Complaint Intake Agent',
      model: 'Whisper Large-v3 & PaddleOCR',
      role: 'Ingests voice, image documents, email & web input. Generates unique Complaint ID and validates payload.',
      promptTemplate: `SYSTEM: Validate user input fields, convert raw speech/OCR data to clean text, generate unique ID (CMP-YYYY-XXXX).`,
      color: 'from-blue-600 to-indigo-600'
    },
    {
      id: 'agent-understanding',
      name: '2. Complaint Understanding Agent',
      model: 'Gemini 3.6 Flash',
      role: 'NLP analysis, entity extraction (Ward, Issue, Urgency), sentiment detection, executive summary.',
      promptTemplate: `SYSTEM: Classify category, sentiment (Urgent/Negative/Neutral/Positive), extract entities, generate 1-sentence executive summary.`,
      color: 'from-indigo-600 to-cyan-600'
    },
    {
      id: 'agent-decision',
      name: '3. Decision Agent (RAG)',
      model: 'BGE-M3 + FAISS Vector DB + Gemini 3.6 Flash',
      role: 'Queries Knowledge Base SOPs and historical cases via vector search. Predicts priority (CRITICAL/HIGH/MEDIUM/LOW) & maps department.',
      promptTemplate: `SYSTEM: Match RAG vector index for SOPs & past resolutions. Score confidence & recommend field directive.`,
      color: 'from-emerald-600 to-teal-600'
    },
    {
      id: 'agent-workflow',
      name: '4. Workflow Automation Agent',
      model: 'FastAPI + Celery/APScheduler',
      role: 'Calculates SLA window (4h to 72h), schedules escalations, emits push alerts to assigned officer, records audit log.',
      promptTemplate: `RULE-BASED ENGINE: Register audit trail, calculate deadline, trigger SMS/Push dispatch.`,
      color: 'from-amber-600 to-orange-600'
    },
    {
      id: 'agent-citizen',
      name: '5. Citizen Support Agent',
      model: 'Gemini 3.6 Flash Conversational AI',
      role: '24/7 Citizen chatbot for tracking complaints by ID, explaining municipal SOPs, and answering civic queries.',
      promptTemplate: `SYSTEM: Provide empathetic, accurate complaint status & municipal guidance using live database context.`,
      color: 'from-purple-600 to-pink-600'
    },
    {
      id: 'agent-analytics',
      name: '6. Analytics & Learning Agent',
      model: 'Python ML + Prompt Optimizer',
      role: 'Monitors resolution velocity, tracks CSAT, evaluates agent routing accuracy, and tunes system prompts.',
      promptTemplate: `SYSTEM: Analyze CSAT feedback, flag SLA bottlenecks, recommend model prompt adjustments.`,
      color: 'from-rose-600 to-red-600'
    }
  ];

  const selectedAgentSpec = AGENTS_SPEC.find(a => a.id === selectedAgentId) || AGENTS_SPEC[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Visual Multi-Agent Architecture Diagram */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
              <Cpu className="w-6 h-6 text-emerald-400" />
              <span>Multi-Agent Architecture Visualizer</span>
            </h2>
            <p className="text-xs text-slate-400">
              6 autonomous agents coordinating the complete complaint lifecycle
            </p>
          </div>

          <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/30">
            6/6 Agents Online
          </span>
        </div>

        {/* Interactive Agent Flowchart Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {AGENTS_SPEC.map((agent, index) => {
            const isSelected = selectedAgentId === agent.id;

            return (
              <div
                key={agent.id}
                onClick={() => setSelectedAgentId(agent.id)}
                className={`cursor-pointer rounded-2xl p-5 border transition-all ${
                  isSelected
                    ? 'bg-slate-800/90 border-blue-500 shadow-xl ring-2 ring-blue-500/30'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${agent.color} flex items-center justify-center text-white font-extrabold text-xs shadow-md`}>
                    {index + 1}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    {agent.model}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-white">{agent.name}</h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{agent.role}</p>
              </div>
            );
          })}
        </div>

        {/* Selected Agent Specification Inspection Box */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-blue-400 uppercase tracking-wider flex items-center space-x-1">
              <Terminal className="w-4 h-4 text-amber-400" />
              <span>Agent System Prompt & Model Spec: {selectedAgentSpec.name}</span>
            </span>
            <span className="text-slate-400">Engine: {selectedAgentSpec.model}</span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">{selectedAgentSpec.role}</p>

          <div className="bg-slate-900 p-3 rounded-lg border border-slate-800/80 font-mono text-xs text-slate-300">
            <span className="text-slate-500 block text-[10px] uppercase font-sans mb-1">Contract Prompt Template:</span>
            <code>{selectedAgentSpec.promptTemplate}</code>
          </div>
        </div>
      </div>

      {/* Live Test Runner Bench */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Play className="w-5 h-5 text-blue-400" />
              <span>Live Pipeline Test Runner</span>
            </h3>
            <p className="text-xs text-slate-400">
              Run custom or preset complaint scenarios through the 6 agents in real-time
            </p>
          </div>

          {/* Preset Buttons */}
          <div className="flex items-center space-x-2 text-xs">
            <button
              onClick={() => handleScenarioChange('water')}
              className={`px-3 py-1.5 rounded-lg font-semibold ${
                presetScenario === 'water' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Water Leak
            </button>
            <button
              onClick={() => handleScenarioChange('power')}
              className={`px-3 py-1.5 rounded-lg font-semibold ${
                presetScenario === 'power' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Power Sparks
            </button>
            <button
              onClick={() => handleScenarioChange('waste')}
              className={`px-3 py-1.5 rounded-lg font-semibold ${
                presetScenario === 'waste' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              Waste Dump
            </button>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Test Title</label>
            <input
              type="text"
              value={testTitle}
              onChange={e => setTestTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Address / Ward</label>
            <input
              type="text"
              value={testAddress}
              onChange={e => setTestAddress(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={handleRunPipeline}
              disabled={isRunning}
              className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-lg flex items-center justify-center space-x-2 shadow-lg transition-all"
            >
              {isRunning ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Executing Agents...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Execute 6-Agent Pipeline</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Execution Output Stream */}
        {logs.length > 0 && (
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="font-bold text-xs text-emerald-400 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Pipeline Execution Completed Successfully</span>
              </span>

              {pipelineResult && (
                <span className="text-xs text-slate-300 font-mono">
                  Complaint ID: <strong className="text-blue-400">{pipelineResult.id}</strong>
                </span>
              )}
            </div>

            <div className="space-y-3">
              {logs.map((log, i) => (
                <div key={i} className="p-3 bg-slate-900 rounded-lg border border-slate-800/80 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">{log.agentName}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{log.latencyMs}ms • Confidence {Math.round((log.confidence || 0.95) * 100)}%</span>
                  </div>
                  <p className="text-slate-300 text-[11px] font-mono">{log.outputSnippet}</p>
                  {log.thoughtProcess && (
                    <p className="text-slate-400 text-[10px] italic">Agent Thought: {log.thoughtProcess}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
