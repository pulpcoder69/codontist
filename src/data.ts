/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Book, PYQ, Question, College } from './types';

export const BOOKS: Book[] = [
  {
    id: 'b1',
    title: 'Textbook of Oral Pathology',
    author: 'Shafer',
    category: 'Textbook',
    subject: 'Oral Pathology',
    tags: ['Clinical', 'Diagnosis']
  },
  {
    id: 'b2',
    title: 'Contemporary Orthodontics',
    author: 'Proffit',
    category: 'Textbook',
    subject: 'Orthodontics',
    tags: ['Braces', 'Growth']
  },
  {
    id: 'b3',
    title: 'Pharmacology for Dental Students',
    author: 'Tara Shanbhag',
    category: 'Notes',
    subject: 'Pharmacology',
    tags: ['Drugs', 'Mechanism']
  }
];

export const PYQS: PYQ[] = [
  {
    id: 'p1',
    title: 'BDS I Year Anatomy 2023',
    university: 'TU',
    year: 2023,
    subject: 'Anatomy'
  },
  {
    id: 'p2',
    title: 'BDS II Year Pharmacology 2022',
    university: 'KU',
    year: 2022,
    subject: 'Pharmacology'
  },
  {
    id: 'p3',
    title: 'BDS Final Year Surgery 2021',
    university: 'BPKIHS',
    year: 2021,
    subject: 'Surgery'
  }
];

export const COLLEGES: College[] = [
  {
    id: 'c1',
    name: 'BP Koirala Institute of Health Sciences (BPKIHS)',
    location: 'Dharan',
    affiliation: 'Autonomous',
    seats: 60,
    description: 'Premier health institute in eastern Nepal.',
    website: 'https://bpkihs.edu'
  },
  {
    id: 'c2',
    name: 'People’s Dental College',
    location: 'Kathmandu',
    affiliation: 'TU',
    seats: 40,
    description: 'One of the oldest private dental colleges in Nepal.',
  },
  {
    id: 'c3',
    name: 'Kathmandu University School of Medical Sciences (KUSMS)',
    location: 'Dhulikhel',
    affiliation: 'KU',
    seats: 50,
    description: 'Leading medical school with advanced dental department.',
  }
];

export const MOCK_QUIZ: Question[] = [
  {
    id: 'q1',
    text: 'What is the standard root canal filling material?',
    options: ['Amalgam', 'Gutta Percha', 'Composite', 'Alginate'],
    correctAnswer: 1,
    explanation: 'Gutta-percha is the standard material used for endodontic obturation due to its biocompatibility and flow properties.'
  },
  {
    id: 'q2',
    text: 'Which nerve provides sensory innervation to the mandibular teeth?',
    options: ['Facial Nerve', 'Maxillary Nerve', 'Inferior Alveolar Nerve', 'Mental Nerve'],
    correctAnswer: 2,
    explanation: 'The Inferior Alveolar Nerve (IAN) is a branch of the mandibular nerve that enters the mandibular canal to provide sensation to the lower teeth.'
  }
];
