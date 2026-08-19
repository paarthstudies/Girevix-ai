/**
 * Girevix AI - Type Definitions
 */

export type UserRole = 'citizen' | 'officer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId?: string;
  phone?: string;
  avatar?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  description: string;
  headOfficerName: string;
  totalComplaints: number;
  avgResolutionHours: number;
  slaComplianceRate: number; // percentage e.g. 94.2
  activeOfficersCount: number;
}

export interface Officer {
  id: string;
  name: string;
  departmentId: string;
  departmentName: string;
  email: string;
  phone: string;
  activeComplaintsCount: number;
  resolvedComplaintsCount: number;
  rating: number; // 1-5 scale
  avatar: string;
}

export type Priority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type Status = 
  | 'SUBMITTED' 
  | 'UNDERSTAND_PROCESSING' 
  | 'TRIAGED' 
  | 'ASSIGNED' 
  | 'IN_PROGRESS' 
  | 'PENDING_EVIDENCE' 
  | 'RESOLVED' 
  | 'ESCALATED' 
  | 'REJECTED';

export interface ExtractedEntities {
  location?: string;
  ward?: string;
  issueType?: string;
  affectedParties?: string;
  urgencyFactors?: string[];
  mentionedDates?: string[];
}

export interface MatchedCase {
  caseId: string;
  title: string;
  similarityScore: number; // 0 to 1
  resolutionSummary: string;
  departmentName: string;
  resolutionTimeHours: number;
}

export interface SopReference {
  id: string;
  title: string;
  sopCode: string;
  excerpt: string;
  relevanceScore: number;
}

export interface AiRecommendation {
  suggestedAction: string;
  confidenceScore: number; // 0 - 100
  recommendedPriority: Priority;
  recommendedDepartmentId: string;
  recommendedDepartmentName: string;
  matchedHistoricalCases: MatchedCase[];
  sopReferences: SopReference[];
  reasoning: string;
}

export interface AgentLogEntry {
  agentId: string;
  agentName: string;
  timestamp: string;
  status: 'started' | 'completed' | 'failed';
  inputSnippet: string;
  outputSnippet: string;
  thoughtProcess?: string;
  confidence?: number;
  latencyMs?: number;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  actorName: string;
  actorRole: string;
  details: string;
}

export interface Complaint {
  id: string; // e.g. CMP-2026-8912
  title: string;
  description: string;
  category: string;
  departmentId: string;
  departmentName: string;
  location: {
    address: string;
    ward: string;
    city: string;
    lat: number;
    lng: number;
  };
  citizenId: string;
  citizenName: string;
  citizenPhone: string;
  citizenEmail: string;
  priority: Priority;
  status: Status;
  assignedOfficerId?: string;
  assignedOfficerName?: string;
  createdAt: string;
  updatedAt: string;
  slaHours: number;
  slaDeadline: string;
  isSlaViolated: boolean;
  summary?: string;
  sentiment?: 'Urgent' | 'Negative' | 'Neutral' | 'Positive';
  extractedEntities?: ExtractedEntities;
  audioUrl?: string;
  voiceTranscript?: string;
  documentOcrText?: string;
  attachmentUrls?: string[];
  evidenceUrls?: string[];
  resolutionNotes?: string;
  aiRecommendation?: AiRecommendation;
  agentPipelineLogs: AgentLogEntry[];
  auditLogs: AuditLogEntry[];
  feedback?: {
    rating: number; // 1 to 5
    comment?: string;
    submittedAt: string;
  };
}

export interface KnowledgeBaseArticle {
  id: string;
  title: string;
  sopCode: string;
  category: string;
  departmentId: string;
  departmentName: string;
  content: string;
  keywords: string[];
  lastUpdated: string;
}

export interface AnalyticsData {
  totalComplaints: number;
  pendingCount: number;
  inProgressCount: number;
  resolvedCount: number;
  criticalCount: number;
  slaViolationCount: number;
  slaComplianceRate: number;
  avgResolutionTimeHours: number;
  csatScore: number;
  monthlyTrends: Array<{ month: string; submitted: number; resolved: number; slaBreaches: number }>;
  departmentComparison: Array<{ department: string; active: number; resolved: number; avgHours: number; csat: number }>;
  priorityDistribution: Array<{ name: string; value: number; color: string }>;
  wardDistribution: Array<{ ward: string; count: number; criticalCount: number; lat: number; lng: number }>;
  recentAuditLogs: AuditLogEntry[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  complaintRef?: Partial<Complaint>;
  suggestedActions?: string[];
}
