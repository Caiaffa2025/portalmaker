import React, { useState } from 'react';
import { QUIZ_QUESTIONS, BADGES_DATA } from '../data/quizData';
import { BadgeItem } from '../types';
import { 
  HelpCircle, 
  Award, 
  CheckCircle2, 
  XCircle, 
  Flame, 
  RotateCcw, 
  Sparkles,
  Wifi,
  Zap,
  ArrowRight
} from 'lucide-react';

interface QuizHubProps {
  score: number;
  setScore: React.Dispatch<React.SetStateAction<number>>;
  unlockedBadges: string[];
  setUnlockedBadges: React.Dispatch<React.SetStateAction<string[]>>;
}

export const QuizHub: React.FC<QuizHubProps> = ({
  score,
  setScore,
  unlockedBadges,
  setUnlockedBadges,
}) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentQuestionIdx];

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOptionIdx(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOptionIdx === null) return;
    setIsAnswerSubmitted(true);

    const isCorrect = selectedOptionIdx === currentQ.correctIndex;
    if (isCorrect) {
      const newScore = score + 50;
      const newCorrect = correctAnswersCount + 1;
      setScore(newScore);
      setCorrectAnswersCount(newCorrect);

      // Check badges unlocks
      const newBadges = [...unlockedBadges];
      if (newCorrect >= 2 && !newBadges.includes('badge-solda')) {
        newBadges.push('badge-solda');
      }
      if (currentQ.category === 'iot' && !newBadges.includes('badge-esp')) {
        newBadges.push('badge-esp');
      }
      if (newCorrect === QUIZ_QUESTIONS.length && !newBadges.includes('badge-mestre-silicio')) {
        newBadges.push('badge-mestre-silicio');
      }
      setUnlockedBadges(newBadges);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setSelectedOptionIdx(null);
      setIsAnswerSubmitted(false);
    } else {
      setIsQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOptionIdx(null);
    setIsAnswerSubmitted(false);
    setCorrectAnswersCount(0);
    setIsQuizCompleted(false);
  };

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame': return <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-[#f27d26]" />;
      case 'Wifi': return <Wifi className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />;
      case 'Award': return <Award className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />;
      default: return <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />;
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn w-full max-w-full overflow-hidden min-w-0">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1a1a1a] via-[#121212] to-[#0a0a0a] border border-[#333333] p-5 sm:p-8 shadow-2xl">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151515] border border-[#f27d26]/40 text-[#f27d26] text-[10px] font-bold uppercase tracking-widest mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            Desafios & Badges Maker
          </div>
          <h1 className="text-2xl sm:text-4xl font-light text-white tracking-tight">
            Teste seu Conhecimento em <span className="font-bold italic text-[#f27d26]">Eletrônica & Firmware</span>
          </h1>
          <p className="mt-3 text-[#999999] text-xs sm:text-base leading-relaxed">
            Responda questões práticas sobre arquitetura de microcontroladores, tensões lógicas, Lei de Ohm e algoritmos não-bloqueantes para desbloquear conquistas de bancada.
          </p>
        </div>
      </div>

      {/* Badges Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 min-w-0 max-w-full">
        {BADGES_DATA.map((badge) => {
          const isUnlocked = unlockedBadges.includes(badge.id);
          return (
            <div
              key={badge.id}
              className={`p-4 rounded-2xl border transition-all flex items-center gap-3.5 ${
                isUnlocked
                  ? 'bg-[#151515] border-[#f27d26]/60 shadow-lg shadow-[#f27d26]/10'
                  : 'bg-[#0a0a0a] border-[#222222] opacity-60'
              }`}
            >
              <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 ${
                isUnlocked ? 'bg-[#f27d26]/20 border border-[#f27d26]/40' : 'bg-[#111111] border border-[#222222]'
              }`}>
                {getBadgeIcon(badge.icon)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-white">{badge.name}</h4>
                  {isUnlocked && (
                    <span className="text-[9px] bg-emerald-950/40 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.5 rounded font-bold">
                      DESBLOQUEADO
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#888888] mt-0.5 leading-tight">{badge.description}</p>
                <div className="text-[10px] text-[#f27d26]/90 mt-1 font-mono">{badge.requirement}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Quiz Area */}
      <div className="max-w-3xl mx-auto rounded-2xl bg-[#0a0a0a] border border-[#222222] p-5 sm:p-8 shadow-2xl">
        {!isQuizCompleted ? (
          <div>
            {/* Header progress */}
            <div className="flex items-center justify-between pb-4 border-b border-[#222222] mb-6 flex-wrap gap-2">
              <span className="text-xs font-bold text-[#888888]">
                Questão <strong className="text-white">{currentQuestionIdx + 1}</strong> de <strong className="text-white">{QUIZ_QUESTIONS.length}</strong>
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#f27d26] font-bold bg-[#151515] px-2.5 py-1 rounded-lg border border-[#f27d26]/30">
                  {score} XP Acumulados
                </span>
              </div>
            </div>

            {/* Question title */}
            <h3 className="text-base sm:text-lg font-bold text-white mb-4 leading-snug">
              {currentQ.question}
            </h3>

            {/* Code Snippet if present */}
            {currentQ.codeSnippet && (
              <div className="mb-5 p-3.5 rounded-xl bg-[#050505] border border-[#222222] font-mono text-xs text-[#e0e0e0] overflow-x-auto">
                <pre><code>{currentQ.codeSnippet}</code></pre>
              </div>
            )}

            {/* Options */}
            <div className="space-y-3 mb-6">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOptionIdx === idx;
                const isCorrect = isAnswerSubmitted && idx === currentQ.correctIndex;
                const isWrong = isAnswerSubmitted && isSelected && idx !== currentQ.correctIndex;

                let borderStyle = 'border-[#222222] bg-[#0d0d0d] text-[#cccccc] hover:border-[#333333]';
                if (isSelected && !isAnswerSubmitted) {
                  borderStyle = 'border-[#f27d26] bg-[#151515] text-white shadow-md shadow-[#f27d26]/10';
                } else if (isCorrect) {
                  borderStyle = 'border-emerald-500 bg-emerald-950/30 text-emerald-200';
                } else if (isWrong) {
                  borderStyle = 'border-rose-500 bg-rose-950/30 text-rose-200';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    disabled={isAnswerSubmitted}
                    className={`w-full p-3.5 sm:p-4 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-3 ${borderStyle}`}
                  >
                    <span>{opt}</span>
                    {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                    {isWrong && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation box after answer */}
            {isAnswerSubmitted && (
              <div className="p-4 rounded-xl bg-[#111111] border border-[#222222] text-xs text-[#cccccc] mb-6 animate-fadeIn leading-relaxed">
                <strong className="text-[#f27d26] block mb-1">Explicação do Mestre Maker:</strong>
                {currentQ.explanation}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end gap-3">
              {!isAnswerSubmitted ? (
                <button
                  type="button"
                  onClick={handleSubmitAnswer}
                  disabled={selectedOptionIdx === null}
                  className="w-full sm:w-auto bg-[#f27d26] hover:bg-[#ff8c3a] text-black font-extrabold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all"
                >
                  Confirmar Resposta
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>{currentQuestionIdx + 1 < QUIZ_QUESTIONS.length ? 'Próxima Questão' : 'Ver Resultado Final'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Quiz Results */
          <div className="text-center py-8 space-y-5 animate-fadeIn">
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-2xl bg-[#f27d26]/20 border border-[#f27d26]/40 flex items-center justify-center">
              <Award className="w-8 h-8 sm:w-10 sm:h-10 text-[#f27d26]" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Desafio Maker Concluído!</h2>
            <p className="text-[#888888] text-sm max-w-md mx-auto">
              Você acertou <strong className="text-white">{correctAnswersCount}</strong> de <strong className="text-white">{QUIZ_QUESTIONS.length}</strong> questões ({((correctAnswersCount / QUIZ_QUESTIONS.length) * 100).toFixed(0)}%).
            </p>

            <div className="p-4 bg-[#050505] rounded-xl border border-[#222222] inline-block text-[#f27d26] font-bold text-sm sm:text-base">
              Pontuação Total: {score} Maker XP
            </div>

            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={handleRestartQuiz}
                className="flex items-center gap-2 bg-[#151515] hover:bg-[#202020] text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-[#333333] transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Refazer o Quiz</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
