/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Card, Badge, Input } from './Common';
import { COLLEGES } from '../data';
import { Search, MapPin, Users, Globe } from 'lucide-react';

export default function CollegeView() {
  const [query, setQuery] = useState('');

  const filtered = COLLEGES.filter(c => 
    c.name.toLowerCase().includes(query.toLowerCase()) || 
    c.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-1">College Directory</h2>
        <p className="text-slate-500 text-sm">Find dental colleges across Nepal, their affiliation, and seats.</p>
      </div>

      <div className="mb-8">
        <Input 
          icon={Search} 
          placeholder="Search by name or location (e.g., Kathmandu, Dharan)..." 
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(college => (
          <Card key={college.id} className="p-6 h-full flex flex-col border-l-4 border-teal-500">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-1">{college.name}</h4>
                <div className="flex items-center gap-3 text-slate-500 text-sm mb-4">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    {college.location}
                  </span>
                  <Badge variant="navy">{college.affiliation} Affiliated</Badge>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-slate-600 flex-1 mb-6 leading-relaxed">
              {college.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-slate-700">
                <Users className="w-4 h-4 text-teal-600" />
                <span className="text-sm font-bold">{college.seats} Seats</span>
              </div>
              {college.website && (
                <a 
                  href={college.website} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-1.5 text-teal-600 text-sm font-semibold hover:underline"
                >
                  <Globe className="w-4 h-4" />
                  Visit Website
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
