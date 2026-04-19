/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  subject: string;
  year?: number;
  tags: string[];
}

export interface PYQ {
  id: string;
  title: string;
  university: 'TU' | 'KU' | 'BPKIHS' | 'PAHS';
  year: number;
  subject: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number; // Index of correct option
  explanation: string;
}

export interface College {
  id: string;
  name: string;
  location: string;
  affiliation: string;
  seats: number;
  description: string;
  website?: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: any; // Lucide icon
}
