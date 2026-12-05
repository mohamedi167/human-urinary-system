import React, {useMemo, useState} from 'react';
import {CheckCircle2, Crosshair, HelpCircle, RotateCcw, X, XCircle} from 'lucide-react';
import {FLASHCARDS, QUIZ_QUESTIONS} from '../data/quizAndFlashcards';
import {Language} from '../types/anatomy';

interface QuizModalProps {
  lang: Language;
  pending3DTarget: string | null;
  lastTapped3DId: string | null;
  onRequestTap3D: (expectedId: string, questionId: string) => void;
  onJumpToStructure: (structureId: string) => void;
  onClose: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  lang,
  lastTapped3DId,
  onRequestTap3D,
  onJumpToStructure,
  onClose,
}) => {
  const [mode, setMode] = useState<'quiz' | 'flashcards'>('quiz');
  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => {
    const arr = [...QUIZ_QUESTIONS];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + seed * 3) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [seed]);

  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [tapResult, setTapResult] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const q = questions[qIdx];

  // Evaluate 3D tap if user just came back from 3D viewport
  React.useEffect(() => {
    if (q?.type === 'tap3d' && lastTapped3DId && tapResult === null) {
      const isRight = lastTapped3DId === q.targetStructureId;
      setTapResult(isRight ? 'correct' : 'wrong');
      if (isRight) setScore((s) => s + 1);
    }
  }, [lastTapped3DId, q, tapResult]);

  const handleAnswerMcq = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === q.correctIndex) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (qIdx + 1 >= questions.length) {
      setFinished(true);
    } else {
      setQIdx((i) => i + 1);
      setSelectedOpt(null);
      setTapResult(null);
    }
  };

  const handleRestart = () => {
    setSeed((s) => s + 1);
    setQIdx(0);
    setSelectedOpt(null);
    setTapResult(null);
    setScore(0);
    setFinished(false);
  };

  const card = FLASHCARDS[cardIdx];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-2xl max-h-[90vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-teal-500" />
            <h2 className="text-base font-bold">
              {lang === 'ar' ? 'الاختبار التفاعلي والبطاقات التعليمية' : 'Interactive Quiz & Flashcards'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
              mode === 'quiz' ? 'bg-teal-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {lang === 'ar' ? `اختبار (${questions.length} سؤال)` : `Quiz (${questions.length} Qs)`}
          </button>
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
              mode === 'flashcards' ? 'bg-teal-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
            }`}
          >
            {lang === 'ar' ? `بطاقات المصطلحات (${FLASHCARDS.length})` : `Flashcards (${FLASHCARDS.length})`}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto atlas-scroll p-4 sm:p-6">
          {mode === 'quiz' ? (
            finished ? (
              <div className="text-center py-6 space-y-4">
                <div className="text-3xl font-bold font-mono-tabular text-teal-500">
                  {score} / {questions.length}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {lang === 'ar'
                    ? 'أحسنت! تم إتمام اختبار تشريح وفسيولوجيا الجهاز البولي.'
                    : 'Quiz complete! Review any organs in 3D or retake with shuffled questions.'}
                </p>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-medium inline-flex items-center gap-2 hover:bg-teal-500"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'إعادة الاختبار' : 'Retake Quiz'}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {lang === 'ar' ? `السؤال ${qIdx + 1} من ${questions.length}` : `Question ${qIdx + 1} of ${questions.length}`}
                  </span>
                  <span className="font-mono-tabular">
                    {lang === 'ar' ? `النقاط: ${score}` : `Score: ${score}`}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-semibold leading-snug">{q.prompt[lang]}</h3>

                {q.type === 'mcq' && q.options ? (
                  <div className="space-y-2">
                    {q.options.map((opt, i) => {
                      const answered = selectedOpt !== null;
                      const isCorrect = i === q.correctIndex;
                      const isPicked = i === selectedOpt;
                      let cls =
                        'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-teal-500';
                      if (answered) {
                        if (isCorrect) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300';
                        else if (isPicked) cls = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
                      }
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleAnswerMcq(i)}
                          className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-start text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors ${cls}`}
                        >
                          <span>{opt[lang]}</span>
                          {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                          {answered && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {tapResult === null ? (
                      <button
                        type="button"
                        onClick={() => onRequestTap3D(q.targetStructureId!, q.id)}
                        className="w-full py-3 px-4 rounded-xl bg-teal-600 text-white text-xs sm:text-sm font-medium flex items-center justify-center gap-2 hover:bg-teal-500"
                      >
                        <Crosshair className="w-4 h-4" />
                        <span>
                          {lang === 'ar'
                            ? 'انقر لتحديد العضو مباشرة في المجسم 3D'
                            : 'Tap to Pick Structure in 3D Scene'}
                        </span>
                      </button>
                    ) : (
                      <div
                        className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                          tapResult === 'correct'
                            ? 'bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-300'
                            : 'bg-rose-500/15 border-rose-500 text-rose-600 dark:text-rose-300'
                        }`}
                      >
                        {tapResult === 'correct' ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <XCircle className="w-4 h-4" />
                        )}
                        <span>
                          {tapResult === 'correct'
                            ? lang === 'ar'
                              ? 'إجابة صحيحة في المجسم ثلاثي الأبعاد!'
                              : 'Correct 3D structure selected!'
                            : lang === 'ar'
                            ? 'اختيار غير صحيح — راجع الشرح أدناه.'
                            : 'Not quite — see explanation below.'}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {(selectedOpt !== null || tapResult !== null) && (
                  <div className="space-y-3 pt-2">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs leading-relaxed">
                      {q.explanation[lang]}
                    </div>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-full py-2.5 rounded-xl bg-teal-600 text-white text-xs font-medium hover:bg-teal-500"
                    >
                      {qIdx + 1 >= questions.length
                        ? lang === 'ar'
                          ? 'عرض النتيجة النهائية'
                          : 'View Final Score'
                        : lang === 'ar'
                        ? 'السؤال التالي'
                        : 'Next Question'}
                    </button>
                  </div>
                )}
              </div>
            )
          ) : (
            <div className="space-y-4">
              <div className="text-xs text-slate-500 flex justify-between">
                <span>
                  {lang === 'ar' ? `بطاقة ${cardIdx + 1} من ${FLASHCARDS.length}` : `Card ${cardIdx + 1} of ${FLASHCARDS.length}`}
                </span>
                <span>{lang === 'ar' ? 'انقر لقلب البطاقة' : 'Tap card to flip'}</span>
              </div>

              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="w-full min-h-[200px] p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex flex-col items-center justify-center text-center gap-2 transition-transform active:scale-[0.99]"
              >
                {!flipped ? (
                  <>
                    <div className="text-lg font-bold">{card.term[lang]}</div>
                    <div className="text-xs italic text-teal-600 dark:text-teal-400">{card.latin}</div>
                  </>
                ) : (
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {card.definition[lang]}
                  </p>
                )}
              </button>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setCardIdx((i) => (i - 1 + FLASHCARDS.length) % FLASHCARDS.length);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium"
                >
                  {lang === 'ar' ? 'السابق' : 'Previous'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onJumpToStructure(card.structureId);
                    onClose();
                  }}
                  className="px-4 py-2 rounded-xl border border-teal-500 text-teal-600 dark:text-teal-400 text-xs font-medium"
                >
                  {lang === 'ar' ? 'عرض في 3D' : 'Show in 3D'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setCardIdx((i) => (i + 1) % FLASHCARDS.length);
                  }}
                  className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-medium"
                >
                  {lang === 'ar' ? 'التالي' : 'Next'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
