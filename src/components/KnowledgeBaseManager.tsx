import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Search,
  Plus,
  Sparkles,
  Database,
  FileText,
  Tag,
  CheckCircle2
} from 'lucide-react';
import { KnowledgeBaseArticle } from '../types';

export const KnowledgeBaseManager: React.FC = () => {
  const [articles, setArticles] = useState<KnowledgeBaseArticle[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // New Article Form
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [sopCode, setSopCode] = useState('');
  const [category, setCategory] = useState('Water Supply');
  const [content, setContent] = useState('');
  const [keywords, setKeywords] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchKnowledgeBase();
  }, []);

  const fetchKnowledgeBase = async () => {
    try {
      const res = await fetch('/api/knowledge-base');
      const data = await res.json();
      setArticles(data.knowledgeBase || []);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateSop = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/knowledge-base', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          sopCode: sopCode || `SOP-G${Math.floor(100 + Math.random() * 900)}`,
          category,
          content,
          keywords: keywords ? keywords.split(',').map(k => k.trim()) : ['sop', 'civic']
        })
      });

      if (res.ok) {
        setIsAdding(false);
        setTitle('');
        setContent('');
        setSopCode('');
        setKeywords('');
        fetchKnowledgeBase();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filtered = articles.filter(a => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      a.title.toLowerCase().includes(q) ||
      a.sopCode.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-6 h-6 text-purple-400" />
            <h2 className="text-xl font-extrabold text-white">RAG Knowledge Base & Municipal SOPs</h2>
          </div>
          <p className="text-xs text-slate-400">
            Official government circulars, resolution guidelines, and work standards indexed for Decision Agent RAG retrieval.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New SOP Document</span>
        </button>
      </div>

      {/* Add SOP Form */}
      {isAdding && (
        <form onSubmit={handleCreateSop} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl animate-fadeIn">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Index New Standard Operating Procedure (SOP)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Document Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. SOP-W103: Water Pressure Regulation"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">SOP Code</label>
              <input
                type="text"
                placeholder="e.g. SOP-W103"
                value={sopCode}
                onChange={e => setSopCode(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-purple-500"
              >
                <option value="Water Supply">Water Supply</option>
                <option value="Power & Energy">Power & Energy</option>
                <option value="Waste Management">Waste Management</option>
                <option value="Roads & Infrastructure">Roads & Infrastructure</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Keywords (Comma Separated for RAG Embedding)
            </label>
            <input
              type="text"
              placeholder="water leak, burst pipe, pressure drop, main line"
              value={keywords}
              onChange={e => setKeywords(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Document Resolution Content & Directive Steps *
            </label>
            <textarea
              required
              rows={4}
              placeholder="1. Isolate main valve... 2. Deploy repair crew within 2 hours..."
              value={content}
              onChange={e => setContent(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-lg"
            >
              {isSubmitting ? 'Indexing into FAISS Vector Database...' : 'Save & Index SOP'}
            </button>
          </div>
        </form>
      )}

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        <input
          type="text"
          placeholder="Search SOP code, title, or keywords..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500 shadow-md"
        />
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(article => (
          <div
            key={article.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg hover:border-slate-700 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-extrabold text-purple-400 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                {article.sopCode}
              </span>
              <span className="text-xs font-semibold text-slate-300 bg-slate-800 px-2.5 py-0.5 rounded">
                {article.category}
              </span>
            </div>

            <h3 className="font-bold text-sm text-white">{article.title}</h3>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono">
              <p className="whitespace-pre-wrap line-clamp-4">{article.content}</p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800">
              <div className="flex items-center space-x-1">
                <Tag className="w-3 h-3 text-purple-400" />
                <span>{article.keywords.join(', ')}</span>
              </div>
              <span>Updated: {article.lastUpdated}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
