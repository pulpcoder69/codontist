/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Card, Badge, Input } from './Common';
import { BOOKS } from '../data';
import { Search, Book as BookIcon, Download, Filter } from 'lucide-react';

export default function ResourceView() {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'All' | 'Textbook' | 'Notes'>('All');

  const filtered = BOOKS.filter(b => {
    const matchesQuery = b.title.toLowerCase().includes(query.toLowerCase()) || 
                         b.subject.toLowerCase().includes(query.toLowerCase());
    const matchesTab = activeTab === 'All' || b.category === activeTab;
    return matchesQuery && matchesTab;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-1">Resource Library</h2>
          <p className="text-slate-500 text-sm">Access dental textbooks and high-quality study notes.</p>
        </div>
        <div className="flex gap-2">
          {['All', 'Textbook', 'Notes'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t as any)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === t 
                ? 'bg-teal-600 text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <Input 
          icon={Search} 
          placeholder="Search by title, subject, or author..." 
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(book => (
          <Card key={book.id} className="flex flex-col h-full group">
            <div className="p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center border border-teal-100">
                  <BookIcon className="w-6 h-6 text-teal-600" />
                </div>
                <Badge variant={book.category === 'Textbook' ? 'navy' : 'teal'}>
                  {book.category}
                </Badge>
              </div>
              <h4 className="font-bold text-slate-900 mb-1 leading-tight group-hover:text-teal-600 transition-colors">
                {book.title}
              </h4>
              <p className="text-sm text-slate-500 mb-4">{book.author} • {book.subject}</p>
              <div className="flex flex-wrap gap-2">
                {book.tags.map(tag => (
                  <span key={tag} className="text-[10px] text-slate-400 font-mono tracking-tight underline underline-offset-2 decoration-teal-500/30">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-4 border-t border-slate-50 bg-slate-50/50">
              <button className="w-full flex items-center justify-center gap-2 text-teal-600 font-bold text-sm tracking-tight py-2 hover:bg-white rounded-lg transition-all">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
          <BookIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-1">No resources found</h3>
          <p className="text-slate-500 text-sm">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
