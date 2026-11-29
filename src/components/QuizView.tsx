import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Settings,
  Info,
  CheckCircle2,
  Compass,
  Globe2,
  XCircle,
  RotateCcw,
  Trophy,
  X,
} from 'lucide-react';
import {
  AtlasPreferences,
  Continent,
  CountryRecord,
  QuizMode,
  QuizStats,
} from '../types/atlas';
import {
  COUNTRIES_DATA,
  formatArea,
  formatPopulation,
} from '../data/atlasData';
import { CONTINENT_AR, UI_STRINGS } from '../data/i18n';
import {
  QuizFlagIcon,
  QuizCapitalIcon,
  QuizAreaIcon,
  QuizPopulationIcon,
  QuizCallingCodeIcon,
} from './AtlasIcons';

interface QuizViewProps {
  preferences: AtlasPreferences;
  quizStats: QuizStats;
  onRecordResult: (mode: QuizMode, pct: number, bestStreak: number) => void;
  onBack: () => void;
}

interface QuizQuestion {
  mode: QuizMode;
  target: CountryRecord;
  compareTarget?: CountryRecord;
  options: CountryRecord[];
  correctIndex: number;
}

type QuizRegion = 'World' | 'Islands' | Continent;

const SOVEREIGN_POOL = COUNTRIES_DATA.filter((c) => !c.isTerritory);
const ISLANDS_POOL = COUNTRIES_DATA.filter((c) => c.isTerritory);

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateQuestions(
  mode: QuizMode,
  count: number,
  region: QuizRegion
): QuizQuestion[] {
  const pool =
    region === 'Islands'
      ? ISLANDS_POOL
      : region === 'World'
        ? SOVEREIGN_POOL
        : SOVEREIGN_POOL.filter((c) => c.continent === region);

  const effectivePool =
    pool.length >= 4 ? pool : region === 'Islands' ? ISLANDS_POOL : SOVEREIGN_POOL;
  const selectedTargets = shuffle(effectivePool).slice(0, Math.min(count, effectivePool.length));

  return selectedTargets.map((target) => {
    if (mode === 'area' || mode === 'population') {
      const others = effectivePool.filter((c) => c.iso2 !== target.iso2);
      const opponent = others[Math.floor(Math.random() * others.length)];
      const pair = shuffle([target, opponent]);
      const valA = mode === 'area' ? pair[0].areaKm2 : pair[0].population;
      const valB = mode === 'area' ? pair[1].areaKm2 : pair[1].population;
      const correctIndex = valA >= valB ? 0 : 1;
      return {
        mode,
        target: pair[0],
        compareTarget: pair[1],
        options: pair,
        correctIndex,
      };
    }

    let distractors: CountryRecord[] = [];
    if (mode === 'calling_codes') {
      const usedCodes = new Set([target.callingCode]);
      for (const candidate of shuffle(effectivePool)) {
        if (!usedCodes.has(candidate.callingCode)) {
          usedCodes.add(candidate.callingCode);
          distractors.push(candidate);
          if (distractors.length === 3) break;
        }
      }
      if (distractors.length < 3) {
        const fallbackPool = region === 'Islands' ? ISLANDS_POOL : SOVEREIGN_POOL;
        for (const candidate of shuffle(fallbackPool)) {
          if (!usedCodes.has(candidate.callingCode)) {
            usedCodes.add(candidate.callingCode);
            distractors.push(candidate);
            if (distractors.length === 3) break;
          }
        }
      }
    } else if (mode === 'country_to_capital') {
      const usedCaps = new Set([target.capital.toLowerCase()]);
      for (const candidate of shuffle(effectivePool)) {
        if (!usedCaps.has(candidate.capital.toLowerCase())) {
          usedCaps.add(candidate.capital.toLowerCase());
          distractors.push(candidate);
          if (distractors.length === 3) break;
        }
      }
    } else {
      distractors = shuffle(effectivePool.filter((c) => c.iso2 !== target.iso2)).slice(0, 3);
    }

    const options = shuffle([target, ...distractors]);
    const correctIndex = options.findIndex((o) => o.iso2 === target.iso2);
    return {
      mode,
      target,
      options,
      correctIndex,
    };
  });
}

export const QuizView: React.FC<QuizViewProps> = ({
  preferences,
  quizStats,
  onRecordResult,
  onBack,
}) => {
  const [activeMode, setActiveMode] = useState<QuizMode | null>(null);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [region, setRegion] = useState<QuizRegion>('World');
  const [showConfig, setShowConfig] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestSessionStreak, setBestSessionStreak] = useState(0);
  const [finished, setFinished] = useState(false);
  const [missed, setMissed] = useState<{ question: QuizQuestion; chosenIdx: number }[]>([]);

  const lang = preferences.searchLanguage;
  const uiLang = preferences.uiLanguage;
  const t = UI_STRINGS[uiLang];
  const isRtl = uiLang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const QUIZ_MODES: {
    id: QuizMode;
    label: string;
    renderIcon: () => React.ReactNode;
  }[] = [
    { id: 'country_to_flag', label: t.quiz.modes.country_to_flag, renderIcon: () => <QuizFlagIcon className="w-9 h-9" /> },
    { id: 'flag_to_country', label: t.quiz.modes.flag_to_country, renderIcon: () => <QuizFlagIcon className="w-9 h-9" /> },
    { id: 'country_to_capital', label: t.quiz.modes.country_to_capital, renderIcon: () => <QuizCapitalIcon className="w-9 h-9" /> },
    { id: 'area', label: t.quiz.modes.area, renderIcon: () => <QuizAreaIcon className="w-9 h-9" /> },
    { id: 'population', label: t.quiz.modes.population, renderIcon: () => <QuizPopulationIcon className="w-9 h-9" /> },
    { id: 'calling_codes', label: t.quiz.modes.calling_codes, renderIcon: () => <QuizCallingCodeIcon className="w-9 h-9" /> },
  ];

  const startQuiz = (mode: QuizMode) => {
    const generated = generateQuestions(mode, questionCount, region);
    setActiveMode(mode);
    setQuestions(generated);
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setStreak(0);
    setBestSessionStreak(0);
    setFinished(false);
    setMissed([]);
  };

  const handleAnswer = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const q = questions[currentIdx];
    const isCorrect = optionIdx === q.correctIndex;
    if (isCorrect) {
      const nextStreak = streak + 1;
      setScore((s) => s + 1);
      setStreak(nextStreak);
      setBestSessionStreak((b) => Math.max(b, nextStreak));
    } else {
      setStreak(0);
      setMissed((m) => [...m, { question: q, chosenIdx: optionIdx }]);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      const pct = Math.round((score / questions.length) * 100);
      if (activeMode) {
        onRecordResult(activeMode, pct, bestSessionStreak);
      }
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const handleBackPress = () => {
    if (activeMode) {
      setActiveMode(null);
      setFinished(false);
      return;
    }
    onBack();
  };

  const currentQuestion = activeMode && !finished ? questions[currentIdx] : null;
  const activeModeLabel = QUIZ_MODES.find((m) => m.id === activeMode)?.label || t.quiz.title;
  const isIslandsMode = region === 'Islands';
  const regionDisplay =
    region === 'Islands'
      ? t.quiz.islands
      : region === 'World'
        ? t.quiz.world
        : uiLang === 'ar'
          ? CONTINENT_AR[region]
          : region;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="flex flex-col h-full relative"
      style={{ backgroundColor: 'var(--ui-bg)', color: 'var(--ui-text)' }}
    >
      <header
        className="h-14 px-2 border-b flex items-center justify-between shrink-0"
        style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
      >
        <div className="flex items-center gap-1 min-w-0">
          <button
            type="button"
            onClick={handleBackPress}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
            aria-label="Back"
          >
            <BackIcon className="w-5 h-5" />
          </button>
          <h1 className="text-base sm:text-lg font-semibold tracking-tight truncate px-1">
            {activeMode ? activeModeLabel : t.quiz.title}
          </h1>
        </div>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setShowConfig(true)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
            title={t.quiz.settingsTitle}
            aria-label={t.quiz.settingsTitle}
          >
            <Settings className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setShowInfo(true)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
            title={t.quiz.statsTitle}
            aria-label={t.quiz.statsTitle}
          >
            <Info className="w-5 h-5" />
          </button>
        </div>
      </header>

      {!activeMode && (
        <div className="flex-1 overflow-y-auto">
          {/* Dedicated Countries vs Islands Section Switcher */}
          <div
            className="p-3 border-b space-y-2.5"
            style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
          >
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  if (region === 'Islands') setRegion('World');
                }}
                className="p-3 rounded-xl border text-start transition-colors flex items-center gap-2.5"
                style={{
                  backgroundColor: !isIslandsMode ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                  borderColor: !isIslandsMode ? 'var(--ui-accent)' : 'var(--ui-border)',
                  color: !isIslandsMode ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                }}
              >
                <Globe2 className="w-5 h-5 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">{t.quiz.countriesSection}</div>
                  <div className="text-[11px] opacity-80 font-mono tabular-nums">
                    {SOVEREIGN_POOL.length}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRegion('Islands')}
                className="p-3 rounded-xl border text-start transition-colors flex items-center gap-2.5"
                style={{
                  backgroundColor: isIslandsMode ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                  borderColor: isIslandsMode ? 'var(--ui-accent)' : 'var(--ui-border)',
                  color: isIslandsMode ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                }}
              >
                <Compass className="w-5 h-5 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">{t.quiz.islandsSection}</div>
                  <div className="text-[11px] opacity-80 font-mono tabular-nums">
                    {ISLANDS_POOL.length}
                  </div>
                </div>
              </button>
            </div>

            {!isIslandsMode && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {(['World', 'Asia', 'Europe', 'Africa', 'North America', 'South America', 'Oceania'] as QuizRegion[]).map(
                  (reg) => {
                    const active = region === reg;
                    return (
                      <button
                        key={reg}
                        type="button"
                        onClick={() => setRegion(reg)}
                        className="px-2.5 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                          borderColor: active ? 'var(--ui-accent)' : 'var(--ui-border)',
                          color: active ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                        }}
                      >
                        {reg === 'World'
                          ? t.quiz.world
                          : uiLang === 'ar'
                            ? CONTINENT_AR[reg as Continent]
                            : reg}
                      </button>
                    );
                  }
                )}
              </div>
            )}
          </div>

          <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
            {QUIZ_MODES.map((item) => {
              const stat = quizStats.bestScores[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => startQuiz(item.id)}
                  className="w-full min-h-[68px] px-4 py-3 flex items-center justify-between gap-4 text-start transition-colors"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="shrink-0 flex items-center justify-center w-11 h-11">
                      {item.renderIcon()}
                    </div>
                    <span className="text-base font-medium truncate">{item.label}</span>
                  </div>
                  {stat && stat.gamesPlayed > 0 && (
                    <span className="text-xs font-mono tabular-nums shrink-0" style={{ color: 'var(--ui-muted)' }}>
                      {t.quiz.best} {stat.bestPct}%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {activeMode && currentQuestion && !finished && (
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col max-w-2xl w-full mx-auto">
          <div
            className="flex items-center justify-between text-xs mb-2"
            style={{ color: 'var(--ui-muted)' }}
          >
            <span className="font-mono tabular-nums">
              {t.quiz.question} {currentIdx + 1} / {questions.length}
            </span>
            <div className="flex items-center gap-3 font-mono tabular-nums">
              <span>{t.quiz.score}: {score}</span>
              <span>·</span>
              <span>{t.quiz.streak}: {streak}</span>
            </div>
          </div>

          <div
            className="w-full h-1.5 rounded-full overflow-hidden mb-6"
            style={{ backgroundColor: 'var(--ui-surface-2)' }}
          >
            <div
              className="h-full transition-all duration-200"
              style={{
                width: `${((currentIdx + 1) / questions.length) * 100}%`,
                backgroundColor: 'var(--ui-accent)',
              }}
            />
          </div>

          <div className="mb-6">
            {currentQuestion.mode === 'country_to_flag' && (
              <div>
                <p className="text-sm" style={{ color: 'var(--ui-muted)' }}>
                  {t.quiz.promptCountryToFlag}
                </p>
                <h2 className="text-2xl font-bold mt-1">
                  {currentQuestion.target.names[lang] || currentQuestion.target.name}
                </h2>
              </div>
            )}

            {currentQuestion.mode === 'flag_to_country' && (
              <div className="space-y-3">
                <p className="text-sm" style={{ color: 'var(--ui-muted)' }}>
                  {isIslandsMode ? t.quiz.promptFlagToIsland : t.quiz.promptFlagToCountry}
                </p>
                <div
                  className="py-4 px-6 border rounded-xl inline-flex items-center justify-center"
                  style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
                >
                  <span className={`fi fi-${currentQuestion.target.iso2} text-7xl rounded-sm shadow-md`} />
                </div>
              </div>
            )}

            {currentQuestion.mode === 'country_to_capital' && (
              <div className="flex items-center gap-4">
                <span className={`fi fi-${currentQuestion.target.iso2} text-4xl rounded-xs shrink-0`} />
                <div>
                  <p className="text-sm" style={{ color: 'var(--ui-muted)' }}>
                    {t.quiz.promptCapital}
                  </p>
                  <h2 className="text-2xl font-bold mt-0.5">
                    {currentQuestion.target.names[lang] || currentQuestion.target.name}؟
                  </h2>
                </div>
              </div>
            )}

            {currentQuestion.mode === 'area' && (
              <div>
                <p className="text-sm" style={{ color: 'var(--ui-muted)' }}>
                  {t.quiz.comparison}
                </p>
                <h2 className="text-xl font-bold mt-1">{t.quiz.promptArea}</h2>
              </div>
            )}

            {currentQuestion.mode === 'population' && (
              <div>
                <p className="text-sm" style={{ color: 'var(--ui-muted)' }}>
                  {t.quiz.comparison}
                </p>
                <h2 className="text-xl font-bold mt-1">{t.quiz.promptPopulation}</h2>
              </div>
            )}

            {currentQuestion.mode === 'calling_codes' && (
              <div className="flex items-center gap-4">
                <span className={`fi fi-${currentQuestion.target.iso2} text-4xl rounded-xs shrink-0`} />
                <div>
                  <p className="text-sm" style={{ color: 'var(--ui-muted)' }}>
                    {t.quiz.dialingPrefix}
                  </p>
                  <h2 className="text-xl font-bold mt-0.5">
                    {t.quiz.promptCallingCode}{' '}
                    {currentQuestion.target.names[lang] || currentQuestion.target.name}؟
                  </h2>
                </div>
              </div>
            )}
          </div>

          <div
            className={
              currentQuestion.mode === 'country_to_flag'
                ? 'grid grid-cols-2 gap-3'
                : 'flex flex-col gap-2.5'
            }
          >
            {currentQuestion.options.map((opt, idx) => {
              const isRevealed = selectedOption !== null;
              const isCorrect = idx === currentQuestion.correctIndex;
              const isChosen = idx === selectedOption;

              let borderColor = 'var(--ui-border)';
              let backgroundColor = 'var(--ui-surface)';
              if (isRevealed) {
                if (isCorrect) {
                  borderColor = '#22c55e';
                  backgroundColor = 'rgba(34,197,94,0.14)';
                } else if (isChosen) {
                  borderColor = '#ef4444';
                  backgroundColor = 'rgba(239,68,68,0.14)';
                }
              }

              return (
                <button
                  key={`${opt.iso2}-${idx}`}
                  type="button"
                  disabled={isRevealed}
                  onClick={() => handleAnswer(idx)}
                  className="min-h-[56px] p-3.5 rounded-xl border text-start transition-colors flex items-center justify-between gap-3"
                  style={{
                    borderColor,
                    backgroundColor,
                    opacity: isRevealed && !isCorrect && !isChosen ? 0.6 : 1,
                  }}
                >
                  {currentQuestion.mode === 'country_to_flag' && (
                    <div className="w-full flex flex-col items-center justify-center py-2 gap-2">
                      <span className={`fi fi-${opt.iso2} text-5xl rounded-xs`} />
                      {isRevealed && (
                        <span className="text-xs text-center">{opt.names[lang]}</span>
                      )}
                    </div>
                  )}

                  {currentQuestion.mode === 'flag_to_country' && (
                    <span className="text-sm font-medium">{opt.names[lang] || opt.name}</span>
                  )}

                  {currentQuestion.mode === 'country_to_capital' && (
                    <span className="text-sm font-medium">
                      {opt.capitalLocalized[lang] || opt.capital}
                    </span>
                  )}

                  {(currentQuestion.mode === 'area' || currentQuestion.mode === 'population') && (
                    <div className="flex items-center justify-between w-full gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`fi fi-${opt.iso2} text-2xl rounded-xs shrink-0`} />
                        <span className="text-sm font-medium truncate">
                          {opt.names[lang] || opt.name}
                        </span>
                      </div>
                      {isRevealed && (
                        <span className="text-xs font-mono tabular-nums shrink-0">
                          {currentQuestion.mode === 'area'
                            ? formatArea(opt.areaKm2, uiLang)
                            : formatPopulation(opt.population, uiLang)}
                        </span>
                      )}
                    </div>
                  )}

                  {currentQuestion.mode === 'calling_codes' && (
                    <div className="flex items-center justify-between w-full">
                      <span className="text-base font-mono font-semibold" dir="ltr">
                        {opt.callingCode}
                      </span>
                      {isRevealed && (
                        <span className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                          {opt.names[lang]}
                        </span>
                      )}
                    </div>
                  )}

                  {isRevealed && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  )}
                  {isRevealed && isChosen && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div
              className="mt-6 flex items-center justify-between gap-3 pt-4 border-t"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <div className="text-sm">
                {selectedOption === currentQuestion.correctIndex ? (
                  <span className="text-emerald-500 font-semibold inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {t.quiz.correct}
                  </span>
                ) : (
                  <span className="text-rose-500 font-semibold inline-flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" />
                    {t.quiz.incorrect}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 min-h-[44px] font-semibold text-sm rounded-xl transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--ui-accent)',
                  color: 'var(--ui-accent-contrast)',
                }}
              >
                {currentIdx + 1 >= questions.length ? t.quiz.finishQuiz : t.quiz.nextQuestion}
              </button>
            </div>
          )}
        </div>
      )}

      {activeMode && finished && (
        <div className="flex-1 overflow-y-auto p-5 max-w-2xl w-full mx-auto space-y-6">
          <div
            className="border rounded-2xl p-5 text-center space-y-2"
            style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
          >
            <Trophy className="w-10 h-10 mx-auto" style={{ color: 'var(--ui-accent)' }} />
            <h2 className="text-xl font-bold">{t.quiz.quizComplete}</h2>
            <p className="text-sm" style={{ color: 'var(--ui-muted)' }}>
              {activeModeLabel} · {regionDisplay}
            </p>
            <div
              className="grid grid-cols-3 gap-3 pt-4 border-t mt-4"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.quiz.score}
                </div>
                <div className="text-xl font-mono tabular-nums font-bold mt-0.5">
                  {score}/{questions.length}
                </div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.quiz.accuracy}
                </div>
                <div
                  className="text-xl font-mono tabular-nums font-bold mt-0.5"
                  style={{ color: 'var(--ui-accent)' }}
                >
                  {Math.round((score / questions.length) * 100)}%
                </div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.quiz.bestStreak}
                </div>
                <div className="text-xl font-mono tabular-nums font-bold mt-0.5">
                  {bestSessionStreak}
                </div>
              </div>
            </div>
          </div>

          {missed.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-sm font-semibold" style={{ color: 'var(--ui-muted)' }}>
                {t.quiz.reviewMissed} ({missed.length})
              </h3>
              <div
                className="divide-y border rounded-2xl overflow-hidden"
                style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
              >
                {missed.map((item, idx) => {
                  const correctOpt = item.question.options[item.question.correctIndex];
                  return (
                    <div
                      key={idx}
                      className="p-3.5 flex items-center justify-between gap-3 text-sm"
                      style={{ borderColor: 'var(--ui-border)' }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`fi fi-${correctOpt.iso2} text-xl rounded-xs shrink-0`} />
                        <div className="min-w-0">
                          <div className="font-semibold truncate">{correctOpt.names[lang]}</div>
                          <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                            {item.question.mode === 'country_to_capital' &&
                              `${t.search.capital}: ${correctOpt.capitalLocalized[lang]}`}
                            {item.question.mode === 'calling_codes' &&
                              `${t.search.callingCode}: ${correctOpt.callingCode}`}
                            {item.question.mode === 'area' &&
                              `${t.search.area}: ${formatArea(correctOpt.areaKm2, uiLang)}`}
                            {item.question.mode === 'population' &&
                              `${t.search.population}: ${formatPopulation(correctOpt.population, uiLang)}`}
                            {(item.question.mode === 'country_to_flag' ||
                              item.question.mode === 'flag_to_country') &&
                              (uiLang === 'ar'
                                ? CONTINENT_AR[correctOpt.continent]
                                : correctOpt.continent)}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-emerald-500 shrink-0">
                        {t.quiz.correctAnswer}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => startQuiz(activeMode)}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] font-semibold text-sm rounded-xl transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{t.quiz.playAgain}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveMode(null);
                setFinished(false);
              }}
              className="py-3 px-4 min-h-[44px] border font-medium text-sm rounded-xl"
              style={{
                backgroundColor: 'var(--ui-surface-2)',
                borderColor: 'var(--ui-border)',
                color: 'var(--ui-text)',
              }}
            >
              {t.quiz.allQuizzes}
            </button>
          </div>
        </div>
      )}

      {showConfig && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div
            className="w-full max-w-sm border rounded-2xl shadow-2xl p-5 space-y-5"
            style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">{t.quiz.settingsTitle}</h3>
              <button
                type="button"
                onClick={() => setShowConfig(false)}
                className="p-1"
                style={{ color: 'var(--ui-muted)' }}
                aria-label={t.quiz.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold" style={{ color: 'var(--ui-accent)' }}>
                {t.quiz.questionsCount}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[5, 10, 15].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className="py-2 text-sm font-mono rounded-xl border transition-colors"
                    style={{
                      backgroundColor:
                        questionCount === cnt ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                      borderColor:
                        questionCount === cnt ? 'var(--ui-accent)' : 'var(--ui-border)',
                      color:
                        questionCount === cnt ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                    }}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold" style={{ color: 'var(--ui-accent)' }}>
                {t.quiz.regionFilter}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(
                  ['World', 'Islands', 'Asia', 'Europe', 'Africa', 'North America', 'South America', 'Oceania'] as QuizRegion[]
                ).map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setRegion(reg)}
                    className="py-2 px-3 text-xs font-medium rounded-xl border text-start transition-colors"
                    style={{
                      backgroundColor: region === reg ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                      borderColor: region === reg ? 'var(--ui-accent)' : 'var(--ui-border)',
                      color: region === reg ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                    }}
                  >
                    {reg === 'Islands'
                      ? `${t.quiz.islands} (${ISLANDS_POOL.length})`
                      : reg === 'World'
                        ? `${t.quiz.world} (${SOVEREIGN_POOL.length})`
                        : uiLang === 'ar'
                          ? CONTINENT_AR[reg as Continent]
                          : reg}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowConfig(false)}
              className="w-full py-2.5 min-h-[44px] text-sm font-semibold rounded-xl"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              {t.quiz.done}
            </button>
          </div>
        </div>
      )}

      {showInfo && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div
            className="w-full max-w-sm border rounded-2xl shadow-2xl p-5 space-y-4"
            style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">{t.quiz.statsTitle}</h3>
              <button
                type="button"
                onClick={() => setShowInfo(false)}
                className="p-1"
                style={{ color: 'var(--ui-muted)' }}
                aria-label={t.quiz.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-muted)' }}>
              {t.quiz.statsDesc}
            </p>

            <div
              className="divide-y border rounded-xl overflow-hidden"
              style={{ backgroundColor: 'var(--ui-surface-2)', borderColor: 'var(--ui-border)' }}
            >
              {QUIZ_MODES.map((m) => {
                const st = quizStats.bestScores[m.id];
                return (
                  <div
                    key={m.id}
                    className="px-3 py-2.5 flex items-center justify-between text-xs"
                    style={{ borderColor: 'var(--ui-border)' }}
                  >
                    <span>{m.label}</span>
                    <span className="font-mono tabular-nums" style={{ color: 'var(--ui-muted)' }}>
                      {st && st.gamesPlayed > 0
                        ? `${t.quiz.best} ${st.bestPct}% · ${st.gamesPlayed} ${t.quiz.played}`
                        : t.quiz.notPlayed}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowInfo(false)}
              className="w-full py-2.5 min-h-[44px] text-sm font-semibold rounded-xl"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              {t.quiz.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
