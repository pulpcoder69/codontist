/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Card, Badge, Input } from './Common';
import { PYQS } from '../data';
import { FileText, Search, ExternalLink } from 'lucide-react';

export default function ExamView() {
  const [query, setQuery] = useState('');
  const [selectedUniv, setSelectedUniv] = useState<string>('All');

  const universities = ['All', 'TU', 'KU', 'BPKIHS', 'PAHS'];

  const filtered = PYQS.filter(p => {
    const matchesUniv = selectedUniv === 'All' || p.university === selectedUniv;
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase()) || 
                         p.subject.toLowerCase().includes(query.toLowerCase());
    return matchesUniv && matchesQuery;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-1">Exam Archive</h2>
          <p className="text-slate-500 text-sm">Past year questions (PYQs) for all medical universities in Nepal.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {universities.map(u => (
            <button
              key={u}
              onClick={() => setSelectedUniv(u)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                selectedUniv === u 
                ? 'bg-slate-900 text-white border-slate-900' 
                : 'bg-white text-slate-600 border-slate-200 hover:border-teal-500'
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <Input 
          icon={Search} 
          placeholder="Search by subject, year, or university..." 
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filtered.map(paper => (
          <Card key={paper.id} className="p-4 flex items-center justify-between group hover:border-teal-400">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-teal-50 transition-colors">
                <FileText className="w-6 h-6 text-slate-400 group-hover:text-teal-600" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 group-hover:text-teal-600">{paper.title}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="navy">{paper.university}</Badge>
                  <span className="text-xs text-slate-400 font-medium">{paper.subject} • {paper.year}</span>
                </div>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-teal-600 font-bold text-sm bg-teal-50 rounded-lg hover:bg-teal-600 hover:text-white transition-all">
              View PDF
              <ExternalLink className="w-4 h-4" />
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
