/**
 * Girevix AI - In-Memory Database Store with Sample Civic Records
 */

import {
  Complaint,
  Department,
  Officer,
  KnowledgeBaseArticle,
  AnalyticsData,
  AuditLogEntry
} from '../types';

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: 'dept-water',
    name: 'Water Supply & Sewerage Board',
    code: 'WSSB',
    description: 'Handles municipal water supply lines, pipe leakages, water quality, and sewage systems.',
    headOfficerName: 'Eng. Rajesh Kumar',
    totalComplaints: 142,
    avgResolutionHours: 14.5,
    slaComplianceRate: 92.4,
    activeOfficersCount: 18
  },
  {
    id: 'dept-power',
    name: 'Power & Energy Distribution Grid',
    code: 'PEDG',
    description: 'Manages electric transformers, power outages, street light grids, and electrical safety.',
    headOfficerName: 'Dr. Anita Desai',
    totalComplaints: 198,
    avgResolutionHours: 6.2,
    slaComplianceRate: 96.1,
    activeOfficersCount: 24
  },
  {
    id: 'dept-waste',
    name: 'Municipal Solid Waste Management',
    code: 'MSWM',
    description: 'Responsible for refuse collection, street cleaning, illegal dumping, and sanitation.',
    headOfficerName: 'Mr. Vikram Singh',
    totalComplaints: 110,
    avgResolutionHours: 18.0,
    slaComplianceRate: 88.7,
    activeOfficersCount: 15
  },
  {
    id: 'dept-roads',
    name: 'Public Works & Roads Infrastructure',
    code: 'PWRI',
    description: 'Oversees road repairs, pothole patching, bridge maintenance, and footpath safety.',
    headOfficerName: 'Eng. Priya Sharma',
    totalComplaints: 175,
    avgResolutionHours: 32.4,
    slaComplianceRate: 84.0,
    activeOfficersCount: 22
  },
  {
    id: 'dept-health',
    name: 'Public Health & Sanitation Services',
    code: 'PHSS',
    description: 'Handles vector control, food hygiene, public restrooms, and health hazard containment.',
    headOfficerName: 'Dr. Ramesh Patel',
    totalComplaints: 88,
    avgResolutionHours: 12.0,
    slaComplianceRate: 94.8,
    activeOfficersCount: 12
  }
];

export const INITIAL_OFFICERS: Officer[] = [
  {
    id: 'off-101',
    name: 'Eng. Suresh Varma',
    departmentId: 'dept-water',
    departmentName: 'Water Supply & Sewerage Board',
    email: 'suresh.varma@girevix.gov',
    phone: '+1 (555) 234-5678',
    activeComplaintsCount: 3,
    resolvedComplaintsCount: 48,
    rating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'off-102',
    name: 'Tech. David Miller',
    departmentId: 'dept-power',
    departmentName: 'Power & Energy Distribution Grid',
    email: 'david.miller@girevix.gov',
    phone: '+1 (555) 345-6789',
    activeComplaintsCount: 2,
    resolvedComplaintsCount: 62,
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'off-103',
    name: 'Insp. Sunita Rao',
    departmentId: 'dept-waste',
    departmentName: 'Municipal Solid Waste Management',
    email: 'sunita.rao@girevix.gov',
    phone: '+1 (555) 456-7890',
    activeComplaintsCount: 4,
    resolvedComplaintsCount: 39,
    rating: 4.6,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'off-104',
    name: 'Eng. Marcus Thorne',
    departmentId: 'dept-roads',
    departmentName: 'Public Works & Roads Infrastructure',
    email: 'marcus.thorne@girevix.gov',
    phone: '+1 (555) 567-8901',
    activeComplaintsCount: 5,
    resolvedComplaintsCount: 51,
    rating: 4.5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  }
];

export const INITIAL_KNOWLEDGE_BASE: KnowledgeBaseArticle[] = [
  {
    id: 'kb-water-01',
    title: 'SOP-W102: Emergency Protocol for Major Pipeline Burst & Pressure Drop',
    sopCode: 'SOP-W102',
    category: 'Water Supply',
    departmentId: 'dept-water',
    departmentName: 'Water Supply & Sewerage Board',
    content: `1. Immediately isolate the upstream main valve within 45 minutes of report.
2. Dispatch emergency repair crew with 100mm/150mm clamp sleeves.
3. Issue citizen boil-water / temporary outage alert via SMS to registered residents in the affected Ward.
4. Target completion SLA: 8 hours for residential mains, 4 hours for commercial hubs.
5. Post-repair water purity test required before line pressurization.`,
    keywords: ['water leak', 'burst pipe', 'pressure drop', 'water supply', 'main line'],
    lastUpdated: '2026-06-15'
  },
  {
    id: 'kb-power-01',
    title: 'SOP-P204: Transformer Overheating & Local Grid Surge Containment',
    sopCode: 'SOP-P204',
    category: 'Power & Energy',
    departmentId: 'dept-power',
    departmentName: 'Power & Energy Distribution Grid',
    content: `1. Check feeder telemetry for load spikes exceeding 120% rating.
2. In case of localized buzzing or sparks, auto-trip feeder circuit breakers to prevent fire risk.
3. Deploy rapid response line unit with thermal imaging camera.
4. SLA Mandate: Response within 2 hours; restoration within 6 hours max.
5. Notify fire department if transformer temperature exceeds 110°C.`,
    keywords: ['power outage', 'transformer', 'sparks', 'voltage surge', 'blackout', 'electricity'],
    lastUpdated: '2026-07-01'
  },
  {
    id: 'kb-waste-01',
    title: 'SOP-M301: Uncollected Commercial & Municipal Solid Waste Escalation',
    sopCode: 'SOP-M301',
    category: 'Waste Management',
    departmentId: 'dept-waste',
    departmentName: 'Municipal Solid Waste Management',
    content: `1. Waste accumulation exceeding 24 hours in public markets triggers Level 2 Priority.
2. Dispatch heavy compactor truck and sanitation team.
3. Conduct disinfectant spray after clearing organic waste piles.
4. Standard SLA: 12 hours from intake timestamp.`,
    keywords: ['garbage', 'trash', 'waste dump', 'smell', 'overflow', 'sanitation'],
    lastUpdated: '2026-05-20'
  },
  {
    id: 'kb-roads-01',
    title: 'SOP-R402: Severe Pothole & Road Hazards Work Standard',
    sopCode: 'SOP-R402',
    category: 'Roads & Infrastructure',
    departmentId: 'dept-roads',
    departmentName: 'Public Works & Roads Infrastructure',
    content: `1. Potholes deeper than 75mm on primary arterials are classified as HIGH priority.
2. Deploy temporary safety cones/barricades within 3 hours.
3. Apply hot-mix asphalt or cold-patch resin within 24 hours.
4. Log photo evidence before and after completion in the Officer Mobile Workbench.`,
    keywords: ['pothole', 'broken road', 'asphalt', 'traffic hazard', 'manhole cover'],
    lastUpdated: '2026-06-28'
  }
];

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'CMP-2026-8941',
    title: 'Severe Water Pipeline Leakage Leaking into Main Road',
    description: 'The main water supply pipeline near Ward 12 (Oakridge Square) has been leaking continuously for three days. Water is flooding the street and creating traffic hazards.',
    category: 'Water Supply',
    departmentId: 'dept-water',
    departmentName: 'Water Supply & Sewerage Board',
    location: {
      address: '742 Oakridge Square, Ward 12',
      ward: 'Ward 12 - Central District',
      city: 'Girevix Metro',
      lat: 37.7749,
      lng: -122.4194
    },
    citizenId: 'cit-881',
    citizenName: 'Elena Rostova',
    citizenPhone: '+1 (555) 902-1144',
    citizenEmail: 'elena.rostova@example.com',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    assignedOfficerId: 'off-101',
    assignedOfficerName: 'Eng. Suresh Varma',
    createdAt: '2026-07-23T14:30:00Z',
    updatedAt: '2026-07-24T06:15:00Z',
    slaHours: 24,
    slaDeadline: '2026-07-24T14:30:00Z',
    isSlaViolated: false,
    summary: 'Water pipeline leak at Ward 12 causing road flooding.',
    sentiment: 'Urgent',
    extractedEntities: {
      location: '742 Oakridge Square',
      ward: 'Ward 12',
      issueType: 'Water Pipeline Leakage',
      affectedParties: 'Local residents and vehicular traffic',
      urgencyFactors: ['Flooding road', 'Persisted 3 days', 'Clean water loss']
    },
    voiceTranscript: "Hello, I'm calling to report that the water main in front of 742 Oakridge Square Ward 12 is leaking heavily. It looks like a major line break and it's gushing out onto the asphalt.",
    aiRecommendation: {
      suggestedAction: 'Dispatch hydraulic crew with 150mm repair sleeve and shut upstream valve V-12B.',
      confidenceScore: 94,
      recommendedPriority: 'HIGH',
      recommendedDepartmentId: 'dept-water',
      recommendedDepartmentName: 'Water Supply & Sewerage Board',
      matchedHistoricalCases: [
        {
          caseId: 'CMP-2025-4102',
          title: 'Main line rupture at Ward 12 Elm Street',
          similarityScore: 0.92,
          resolutionSummary: 'Isolated valve V-12A and installed stainless steel repair clamp.',
          departmentName: 'Water Supply & Sewerage Board',
          resolutionTimeHours: 6.5
        }
      ],
      sopReferences: [
        {
          id: 'kb-water-01',
          title: 'SOP-W102: Emergency Protocol for Major Pipeline Burst',
          sopCode: 'SOP-W102',
          excerpt: 'Isolate upstream main valve within 45 min and dispatch repair crew.',
          relevanceScore: 0.95
        }
      ],
      reasoning: 'RAG retrieval matched SOP-W102 and historical case CMP-2025-4102. High volume leakage in residential Ward 12 warrants high priority.'
    },
    agentPipelineLogs: [
      {
        agentId: 'agent-intake',
        agentName: 'Complaint Intake Agent',
        timestamp: '2026-07-23T14:30:02Z',
        status: 'completed',
        inputSnippet: 'Web submission + Audio recording file uploaded',
        outputSnippet: 'Generated Complaint ID: CMP-2026-8941. Validated citizen credentials.',
        thoughtProcess: 'Verified voice file audio clarity and extracted form parameters successfully.',
        confidence: 0.99,
        latencyMs: 120
      },
      {
        agentId: 'agent-understanding',
        agentName: 'Complaint Understanding Agent',
        timestamp: '2026-07-23T14:30:05Z',
        status: 'completed',
        inputSnippet: 'The main water supply pipeline near Ward 12...',
        outputSnippet: 'Category: Water Supply | Location: Ward 12 | Sentiment: Urgent',
        thoughtProcess: 'LLM extracted key entities: Ward 12, pipeline leakage, flooding hazard.',
        confidence: 0.96,
        latencyMs: 340
      },
      {
        agentId: 'agent-decision',
        agentName: 'Decision Agent (RAG)',
        timestamp: '2026-07-23T14:30:08Z',
        status: 'completed',
        inputSnippet: 'Query vector matched SOP-W102 (0.95 similarity score)',
        outputSnippet: 'Priority: HIGH | Assigned: Dept-Water (Eng. Suresh Varma)',
        thoughtProcess: 'XGBoost priority predictor scored 0.88 for High. Matched SOP-W102.',
        confidence: 0.94,
        latencyMs: 410
      },
      {
        agentId: 'agent-workflow',
        agentName: 'Workflow Automation Agent',
        timestamp: '2026-07-23T14:30:09Z',
        status: 'completed',
        inputSnippet: 'Calculated 24h SLA window',
        outputSnippet: 'Set deadline to 2026-07-24 14:30 UTC. Dispatched Officer alert.',
        thoughtProcess: 'Created initial audit log and sent SMS/push notification to Eng. Suresh Varma.',
        confidence: 1.0,
        latencyMs: 80
      }
    ],
    auditLogs: [
      {
        id: 'aud-1',
        timestamp: '2026-07-23T14:30:09Z',
        action: 'COMPLAINT_CREATED',
        actorName: 'System Intake Pipeline',
        actorRole: 'AI Agent',
        details: 'Complaint CMP-2026-8941 ingested and routed automatically to Water Board.'
      },
      {
        id: 'aud-2',
        timestamp: '2026-07-24T06:15:00Z',
        action: 'STATUS_UPDATE',
        actorName: 'Eng. Suresh Varma',
        actorRole: 'Officer',
        details: 'Status changed from ASSIGNED to IN_PROGRESS. Field team deployed with repair kit.'
      }
    ]
  },
  {
    id: 'CMP-2026-8942',
    title: 'Electrical Transformer Sparks & Severe Voltage Fluctuation',
    description: 'Transformer T-4 near Ward 08 Commercial Complex is making loud buzzing noises and throwing sparks. Nearby shops experiencing dangerous voltage spikes.',
    category: 'Power & Energy',
    departmentId: 'dept-power',
    departmentName: 'Power & Energy Distribution Grid',
    location: {
      address: '108 Commercial Way, Ward 08',
      ward: 'Ward 08 - Commercial Zone',
      city: 'Girevix Metro',
      lat: 37.7833,
      lng: -122.4167
    },
    citizenId: 'cit-402',
    citizenName: 'Michael Chang',
    citizenPhone: '+1 (555) 782-9900',
    citizenEmail: 'mchang@shoptech.com',
    priority: 'CRITICAL',
    status: 'ASSIGNED',
    assignedOfficerId: 'off-102',
    assignedOfficerName: 'Tech. David Miller',
    createdAt: '2026-07-24T05:00:00Z',
    updatedAt: '2026-07-24T05:02:00Z',
    slaHours: 4,
    slaDeadline: '2026-07-24T09:00:00Z',
    isSlaViolated: false,
    summary: 'Transformer T-4 sparking with fire risk in Ward 08.',
    sentiment: 'Urgent',
    extractedEntities: {
      location: '108 Commercial Way',
      ward: 'Ward 08',
      issueType: 'Transformer Fire Hazard',
      urgencyFactors: ['Sparks observed', 'Loud buzzing', 'Commercial area']
    },
    aiRecommendation: {
      suggestedAction: 'Immediate emergency shutdown of Feeder F-08 and dispatch power unit with thermal scanner.',
      confidenceScore: 98,
      recommendedPriority: 'CRITICAL',
      recommendedDepartmentId: 'dept-power',
      recommendedDepartmentName: 'Power & Energy Distribution Grid',
      matchedHistoricalCases: [],
      sopReferences: [
        {
          id: 'kb-power-01',
          title: 'SOP-P204: Transformer Overheating & Local Grid Surge',
          sopCode: 'SOP-P204',
          excerpt: 'Auto-trip feeder circuit breakers to prevent fire risk within 2 hours.',
          relevanceScore: 0.98
        }
      ],
      reasoning: 'Sparks and active electrical hazard require CRITICAL status and 4-hour SLA.'
    },
    agentPipelineLogs: [
      {
        agentId: 'agent-intake',
        agentName: 'Complaint Intake Agent',
        timestamp: '2026-07-24T05:00:01Z',
        status: 'completed',
        inputSnippet: 'Mobile App SOS submission',
        outputSnippet: 'Generated CMP-2026-8942',
        confidence: 0.99
      },
      {
        agentId: 'agent-understanding',
        agentName: 'Complaint Understanding Agent',
        timestamp: '2026-07-24T05:00:02Z',
        status: 'completed',
        inputSnippet: 'Sparks and transformer noise',
        outputSnippet: 'Category: Power & Energy | Sentiment: Critical Risk',
        confidence: 0.98
      },
      {
        agentId: 'agent-decision',
        agentName: 'Decision Agent (RAG)',
        timestamp: '2026-07-24T05:00:03Z',
        status: 'completed',
        inputSnippet: 'RAG SOP-P204 match',
        outputSnippet: 'Priority: CRITICAL | Assigned to Tech. David Miller',
        confidence: 0.98
      }
    ],
    auditLogs: [
      {
        id: 'aud-10',
        timestamp: '2026-07-24T05:00:03Z',
        action: 'COMPLAINT_CREATED',
        actorName: 'Girevix AI Core',
        actorRole: 'System',
        details: 'Routed as CRITICAL to Power Grid emergency pool.'
      }
    ]
  },
  {
    id: 'CMP-2026-8943',
    title: 'Overflowing Waste Dumpster Attracting Pests',
    description: 'The municipal dumpster behind Market Street, Ward 04 has not been cleared for 4 days. Waste is overflowing onto sidewalk causing foul odor and vector attraction.',
    category: 'Waste Management',
    departmentId: 'dept-waste',
    departmentName: 'Municipal Solid Waste Management',
    location: {
      address: '320 Market Street Lane, Ward 04',
      ward: 'Ward 04 - Market District',
      city: 'Girevix Metro',
      lat: 37.788,
      lng: -122.408
    },
    citizenId: 'cit-992',
    citizenName: 'Sarah Jenkins',
    citizenPhone: '+1 (555) 662-3311',
    citizenEmail: 'sjenkins@gmail.com',
    priority: 'MEDIUM',
    status: 'ASSIGNED',
    assignedOfficerId: 'off-103',
    assignedOfficerName: 'Insp. Sunita Rao',
    createdAt: '2026-07-22T09:00:00Z',
    updatedAt: '2026-07-22T09:05:00Z',
    slaHours: 12,
    slaDeadline: '2026-07-22T21:00:00Z',
    isSlaViolated: true,
    summary: 'Garbage dumpster overflow at Ward 04.',
    sentiment: 'Negative',
    extractedEntities: {
      location: '320 Market Street',
      ward: 'Ward 04',
      issueType: 'Uncollected Garbage'
    },
    aiRecommendation: {
      suggestedAction: 'Send 10-ton compactor truck and disinfect surrounding paving.',
      confidenceScore: 91,
      recommendedPriority: 'MEDIUM',
      recommendedDepartmentId: 'dept-waste',
      recommendedDepartmentName: 'Municipal Solid Waste Management',
      matchedHistoricalCases: [],
      sopReferences: [
        {
          id: 'kb-waste-01',
          title: 'SOP-M301: Uncollected Commercial & Municipal Solid Waste',
          sopCode: 'SOP-M301',
          excerpt: 'Dispatch heavy compactor truck and conduct disinfectant spray.',
          relevanceScore: 0.91
        }
      ],
      reasoning: 'Standard sanitation violation exceeding 24 hours.'
    },
    agentPipelineLogs: [],
    auditLogs: [
      {
        id: 'aud-20',
        timestamp: '2026-07-22T21:01:00Z',
        action: 'SLA_VIOLATION_TRIGGERED',
        actorName: 'Workflow Automation Agent',
        actorRole: 'System',
        details: 'SLA exceeded 12 hours. Auto-escalated alert sent to Department Head Mr. Vikram Singh.'
      }
    ]
  },
  {
    id: 'CMP-2026-8944',
    title: 'Deep Dangerous Pothole Near Primary School Crossing',
    description: 'Large 100mm deep pothole on Elm Avenue right outside Lincoln Primary School. Multiple cars damaged and high risk to children crossing.',
    category: 'Roads & Infrastructure',
    departmentId: 'dept-roads',
    departmentName: 'Public Works & Roads Infrastructure',
    location: {
      address: '450 Elm Avenue, Ward 15',
      ward: 'Ward 15 - Westside',
      city: 'Girevix Metro',
      lat: 37.765,
      lng: -122.44
    },
    citizenId: 'cit-112',
    citizenName: 'Robert Vance',
    citizenPhone: '+1 (555) 441-2299',
    citizenEmail: 'rvance@lincolnschool.org',
    priority: 'HIGH',
    status: 'RESOLVED',
    assignedOfficerId: 'off-104',
    assignedOfficerName: 'Eng. Marcus Thorne',
    createdAt: '2026-07-21T10:00:00Z',
    updatedAt: '2026-07-21T18:30:00Z',
    slaHours: 24,
    slaDeadline: '2026-07-22T10:00:00Z',
    isSlaViolated: false,
    summary: 'Pothole near primary school patched with hot-mix asphalt.',
    sentiment: 'Positive',
    resolutionNotes: 'Road patch unit filled 120mm deep cavity with hot polymer asphalt and compacted surface. Safety cones removed.',
    evidenceUrls: ['https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=600'],
    feedback: {
      rating: 5,
      comment: 'Extremely quick response! Thank you for protecting the school kids!',
      submittedAt: '2026-07-21T19:00:00Z'
    },
    aiRecommendation: {
      suggestedAction: 'Apply hot-mix asphalt patch within 24 hours per SOP-R402.',
      confidenceScore: 96,
      recommendedPriority: 'HIGH',
      recommendedDepartmentId: 'dept-roads',
      recommendedDepartmentName: 'Public Works & Roads Infrastructure',
      matchedHistoricalCases: [],
      sopReferences: [
        {
          id: 'kb-roads-01',
          title: 'SOP-R402: Severe Pothole & Road Hazards Work Standard',
          sopCode: 'SOP-R402',
          excerpt: 'Apply hot-mix asphalt or cold patch within 24 hours.',
          relevanceScore: 0.96
        }
      ],
      reasoning: 'Proximity to primary school raises priority from Medium to High.'
    },
    agentPipelineLogs: [],
    auditLogs: [
      {
        id: 'aud-30',
        timestamp: '2026-07-21T18:30:00Z',
        action: 'COMPLAINT_RESOLVED',
        actorName: 'Eng. Marcus Thorne',
        actorRole: 'Officer',
        details: 'Marked resolved with photo evidence attached.'
      }
    ]
  }
];

// Helper Store Class to encapsulate state and operations
class MockDatabase {
  private complaints: Complaint[] = [...INITIAL_COMPLAINTS];
  private departments: Department[] = [...INITIAL_DEPARTMENTS];
  private officers: Officer[] = [...INITIAL_OFFICERS];
  private knowledgeBase: KnowledgeBaseArticle[] = [...INITIAL_KNOWLEDGE_BASE];

  public getAllComplaints(): Complaint[] {
    return [...this.complaints];
  }

  public getComplaintById(id: string): Complaint | undefined {
    return this.complaints.find(c => c.id === id);
  }

  public addComplaint(complaint: Complaint): Complaint {
    this.complaints.unshift(complaint);
    // Update department stats
    const dept = this.departments.find(d => d.id === complaint.departmentId);
    if (dept) {
      dept.totalComplaints += 1;
    }
    return complaint;
  }

  public updateComplaintStatus(
    id: string,
    status: Complaint['status'],
    resolutionNotes?: string,
    evidenceUrls?: string[],
    actorName: string = 'System'
  ): Complaint | null {
    const complaint = this.complaints.find(c => c.id === id);
    if (!complaint) return null;

    complaint.status = status;
    complaint.updatedAt = new Date().toISOString();
    if (resolutionNotes) complaint.resolutionNotes = resolutionNotes;
    if (evidenceUrls && evidenceUrls.length > 0) {
      complaint.evidenceUrls = [...(complaint.evidenceUrls || []), ...evidenceUrls];
    }

    // Append Audit log
    complaint.auditLogs.push({
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: status === 'RESOLVED' ? 'COMPLAINT_RESOLVED' : 'STATUS_CHANGED',
      actorName,
      actorRole: 'Officer',
      details: `Status updated to ${status}. ${resolutionNotes || ''}`
    });

    return complaint;
  }

  public addCitizenFeedback(id: string, rating: number, comment?: string): boolean {
    const complaint = this.complaints.find(c => c.id === id);
    if (!complaint) return false;
    complaint.feedback = {
      rating,
      comment,
      submittedAt: new Date().toISOString()
    };
    return true;
  }

  public getAllDepartments(): Department[] {
    return [...this.departments];
  }

  public getAllOfficers(): Officer[] {
    return [...this.officers];
  }

  public getKnowledgeBase(): KnowledgeBaseArticle[] {
    return [...this.knowledgeBase];
  }

  public addKnowledgeBaseArticle(article: KnowledgeBaseArticle): KnowledgeBaseArticle {
    this.knowledgeBase.unshift(article);
    return article;
  }

  public getAnalyticsData(): AnalyticsData {
    const total = this.complaints.length;
    const resolved = this.complaints.filter(c => c.status === 'RESOLVED').length;
    const inProgress = this.complaints.filter(c => c.status === 'IN_PROGRESS' || c.status === 'PENDING_EVIDENCE').length;
    const pending = this.complaints.filter(c => c.status === 'SUBMITTED' || c.status === 'TRIAGED' || c.status === 'ASSIGNED').length;
    const critical = this.complaints.filter(c => c.priority === 'CRITICAL').length;
    const slaViolations = this.complaints.filter(c => c.isSlaViolated).length;

    const complianceRate = total > 0 ? Number((((total - slaViolations) / total) * 100).toFixed(1)) : 100;

    // Collect all audit logs
    const allAudit = this.complaints
      .flatMap(c => c.auditLogs)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 10);

    return {
      totalComplaints: total + 620, // baseline plus active
      pendingCount: pending,
      inProgressCount: inProgress,
      resolvedCount: resolved + 590,
      criticalCount: critical,
      slaViolationCount: slaViolations + 12,
      slaComplianceRate: complianceRate,
      avgResolutionTimeHours: 14.2,
      csatScore: 4.7,
      monthlyTrends: [
        { month: 'Jan', submitted: 110, resolved: 105, slaBreaches: 4 },
        { month: 'Feb', submitted: 135, resolved: 130, slaBreaches: 3 },
        { month: 'Mar', submitted: 160, resolved: 152, slaBreaches: 5 },
        { month: 'Apr', submitted: 140, resolved: 138, slaBreaches: 2 },
        { month: 'May', submitted: 185, resolved: 178, slaBreaches: 6 },
        { month: 'Jun', submitted: 210, resolved: 202, slaBreaches: 4 },
        { month: 'Jul', submitted: 245, resolved: 230, slaBreaches: 7 }
      ],
      departmentComparison: this.departments.map(d => ({
        department: d.code,
        active: this.complaints.filter(c => c.departmentId === d.id && c.status !== 'RESOLVED').length,
        resolved: d.totalComplaints,
        avgHours: d.avgResolutionHours,
        csat: Number((4.2 + Math.random() * 0.7).toFixed(1))
      })),
      priorityDistribution: [
        { name: 'Critical', value: critical + 15, color: '#ef4444' },
        { name: 'High', value: 38, color: '#f97316' },
        { name: 'Medium', value: 85, color: '#eab308' },
        { name: 'Low', value: 42, color: '#10b981' }
      ],
      wardDistribution: [
        { ward: 'Ward 12 - Central', count: 42, criticalCount: 3, lat: 37.7749, lng: -122.4194 },
        { ward: 'Ward 08 - Commercial', count: 58, criticalCount: 7, lat: 37.7833, lng: -122.4167 },
        { ward: 'Ward 04 - Market', count: 31, criticalCount: 2, lat: 37.788, lng: -122.408 },
        { ward: 'Ward 15 - Westside', count: 24, criticalCount: 1, lat: 37.765, lng: -122.44 },
        { ward: 'Ward 02 - Northside', count: 19, criticalCount: 0, lat: 37.8, lng: -122.42 }
      ],
      recentAuditLogs: allAudit
    };
  }
}

export const db = new MockDatabase();
