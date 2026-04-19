/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Card, Badge } from './Common';
import { MOCK_QUIZ } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw } from 'lucide-react';

export default function QuizView() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = MOCK_QUIZ[currentIdx];

  const handleSelect = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    if (idx === currentQuestion.correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx < MOCK_QUIZ.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelectedAnswer(null);
    } else {
      setIsFinished(true);
    }
  };

  const reset = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="max-w-xl mx-auto text-center py-12">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Quiz Completed!</h2>
          <p className="text-slate-500 mb-8">You scored {score} out of {MOCK_QUIZ.length}</p>
          <button
            onClick={reset}
            className="flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl mx-auto transition-colors font-semibold"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-end mb-6">
        <div>
          <Badge variant="teal">Question {currentIdx + 1} of {MOCK_QUIZ.length}</Badge>
          <h2 className="text-2xl font-bold text-slate-900 mt-2">Practice MCQ</h2>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 uppercase font-semibold">Current Score</p>
          <p className="text-xl font-bold text-teal-600 font-mono">{score}</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
        >
          <Card className="p-8 mb-6">
            <p className="text-lg font-medium text-slate-800 leading-relaxed mb-8">
              {currentQuestion.text}
            </p>
            <div className="space-y-4">
              {currentQuestion.options.map((opt, i) => {
                let state = selectedAnswer === null ? 'idle' : i === currentQuestion.correctAnswer ? 'correct' : i === selectedAnswer ? 'incorrect' : 'disabled';
                
                return (
                  <button
                    key={i}
                    disabled={selectedAnswer !== null}
                    onClick={() => handleSelect(i)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between group ${
                      state === 'idle' ? 'bg-white border-slate-100 hover:border-teal-400 hover:bg-slate-50' :
                      state === 'correct' ? 'bg-teal-50 border-teal-500 text-teal-700 font-semibold' :
                      state === 'incorrect' ? 'bg-rose-50 border-rose-500 text-rose-700' :
                      'bg-slate-100 border-transparent text-slate-400 opacity-60'
                    }`}
                  >
                    <span>{opt}</span>
                    {state === 'correct' && <CheckCircle2 className="w-5 h-5 text-teal-600" />}
                    {state === 'incorrect' && <XCircle className="w-5 h-5 text-rose-600" />}
                  </button>
                );
              })}
            </div>
          </Card>

          {selectedAnswer !== null && (
            <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              <div className="p-6 bg-slate-100 rounded-xl border border-slate-200 mb-6">
                <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-2">
                  <Badge variant="navy">Explanation</Badge>
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
              <button
                onClick={nextQuestion}
                className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl flex items-center justify-center gap-2 font-bold transition-all shadow-lg"
              >
                {currentIdx < MOCK_QUIZ.length - 1 ? 'Next Question' : 'Finish Quiz'}
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
