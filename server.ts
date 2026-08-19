/**
 * Girevix AI - Full-Stack Express + Vite Entry Point
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './src/data/mockStore';
import {
  processComplaintPipeline,
  runCitizenSupportAgent
} from './src/server/agentPipeline';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'Girevix AI Core Engine' });
  });

  // 1. Process Complaint with 6-Agent Multi-Agent Engine
  app.post('/api/agents/process-complaint', async (req, res) => {
    try {
      const {
        title,
        description,
        category,
        citizenName,
        citizenPhone,
        citizenEmail,
        address,
        ward,
        lat,
        lng,
        voiceTranscript,
        documentOcrText,
        attachmentUrls
      } = req.body;

      if (!title || !description || !address) {
        res.status(400).json({ error: 'Title, description, and address are required.' });
        return;
      }

      const complaint = await processComplaintPipeline({
        title,
        description,
        category,
        citizenName: citizenName || 'Anonymous Citizen',
        citizenPhone: citizenPhone || '+1 (555) 000-0000',
        citizenEmail: citizenEmail || 'citizen@girevix.org',
        address,
        ward: ward || 'Ward 01 - General',
        lat: lat ? parseFloat(lat) : undefined,
        lng: lng ? parseFloat(lng) : undefined,
        voiceTranscript,
        documentOcrText,
        attachmentUrls
      });

      res.status(201).json({ success: true, complaint });
    } catch (err: any) {
      console.error('Error processing complaint in pipeline:', err);
      res.status(500).json({ error: err.message || 'Pipeline processing failed.' });
    }
  });

  // 2. Retrieve Complaints with filters
  app.get('/api/complaints', (req, res) => {
    try {
      let complaints = db.getAllComplaints();

      const { status, priority, departmentId, search, citizenEmail } = req.query;

      if (status && typeof status === 'string' && status !== 'ALL') {
        complaints = complaints.filter(c => c.status === status);
      }

      if (priority && typeof priority === 'string' && priority !== 'ALL') {
        complaints = complaints.filter(c => c.priority === priority);
      }

      if (departmentId && typeof departmentId === 'string' && departmentId !== 'ALL') {
        complaints = complaints.filter(c => c.departmentId === departmentId);
      }

      if (citizenEmail && typeof citizenEmail === 'string') {
        complaints = complaints.filter(c => c.citizenEmail.toLowerCase() === citizenEmail.toLowerCase());
      }

      if (search && typeof search === 'string') {
        const q = search.toLowerCase();
        complaints = complaints.filter(c =>
          c.id.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.location.address.toLowerCase().includes(q) ||
          c.location.ward.toLowerCase().includes(q)
        );
      }

      res.json({ complaints, total: complaints.length });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 3. Single Complaint Details
  app.get('/api/complaints/:id', (req, res) => {
    try {
      const complaint = db.getComplaintById(req.params.id);
      if (!complaint) {
        res.status(404).json({ error: 'Complaint not found.' });
        return;
      }
      res.json({ complaint });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 4. Update Complaint Status & Notes / Evidence
  app.put('/api/complaints/:id/status', (req, res) => {
    try {
      const { status, resolutionNotes, evidenceUrls, officerName } = req.body;
      const updated = db.updateComplaintStatus(
        req.params.id,
        status,
        resolutionNotes,
        evidenceUrls,
        officerName || 'Duty Officer'
      );

      if (!updated) {
        res.status(404).json({ error: 'Complaint not found.' });
        return;
      }

      res.json({ success: true, complaint: updated });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 5. Submit Feedback / CSAT
  app.post('/api/complaints/:id/feedback', (req, res) => {
    try {
      const { rating, comment } = req.body;
      const success = db.addCitizenFeedback(req.params.id, Number(rating), comment);
      if (!success) {
        res.status(404).json({ error: 'Complaint not found.' });
        return;
      }
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 6. Citizen Support Assistant (Chatbot Agent)
  app.post('/api/agents/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        res.status(400).json({ error: 'Message is required.' });
        return;
      }

      const reply = await runCitizenSupportAgent(message, history || []);
      res.json({ reply });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 7. Simulated Multimodal Voice Speech-to-Text & PaddleOCR agent endpoint
  app.post('/api/agents/voice-ocr', async (req, res) => {
    try {
      const { fileType, base64Data, filename } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && base64Data) {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
        });

        let mimeType = 'image/jpeg';
        if (fileType === 'audio') mimeType = 'audio/mp3';
        if (filename?.endsWith('.png')) mimeType = 'image/png';
        if (filename?.endsWith('.pdf')) mimeType = 'application/pdf';

        const prompt = fileType === 'audio'
          ? 'Transcribe this voice complaint audio accurately into clear text. Do not add conversational fluff, just output the full transcribed text.'
          : 'Extract all readable text, location names, complaint notes, dates, and official document details from this uploaded image/document using OCR.';

        const result = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: {
            parts: [
              { inlineData: { mimeType, data: base64Data } },
              { text: prompt }
            ]
          }
        });

        res.json({ text: result.text || 'Extracted content from file successfully.' });
        return;
      }

      // Fallback response for mock files
      if (fileType === 'audio') {
        res.json({
          text: 'The water pipe near Ward 12 Oakridge Square has been leaking heavily for 3 days. Water is flooding the street and creating traffic hazards.'
        });
      } else {
        res.json({
          text: 'DOCUMENT OCR REPORT: Ward 08 Commercial Complex - Electrical Transformer T-4 Overheating and sparking observed on 24 July 2026.'
        });
      }
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 8. Analytics Data Endpoint
  app.get('/api/analytics', (req, res) => {
    try {
      const analytics = db.getAnalyticsData();
      res.json({ analytics });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // 9. Department List
  app.get('/api/departments', (req, res) => {
    res.json({ departments: db.getAllDepartments(), officers: db.getAllOfficers() });
  });

  // 10. Knowledge Base SOPs
  app.get('/api/knowledge-base', (req, res) => {
    res.json({ knowledgeBase: db.getKnowledgeBase() });
  });

  app.post('/api/knowledge-base', (req, res) => {
    const { title, sopCode, category, departmentId, departmentName, content, keywords } = req.body;
    const article = db.addKnowledgeBaseArticle({
      id: `kb-${Date.now()}`,
      title,
      sopCode: sopCode || `SOP-G${Math.floor(100 + Math.random() * 900)}`,
      category: category || 'General Civic',
      departmentId: departmentId || 'dept-water',
      departmentName: departmentName || 'Water Supply & Sewerage Board',
      content,
      keywords: keywords || ['sop', 'civic'],
      lastUpdated: new Date().toISOString().split('T')[0]
    });
    res.status(201).json({ article });
  });

  // Vite Middleware Setup for Dev Mode vs Static in Production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Girevix AI Full-Stack Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
