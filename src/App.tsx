import { useEffect, useState } from 'react';
import { TOPICS_DATA } from './data/topicsData';
import { TopicMatrixTable } from './components/TopicMatrixTable';
import { UniversalAnswerStudio } from './components/UniversalAnswerStudio';
import { ExamSimulator } from './components/ExamSimulator';
import { RubricGuide } from './components/RubricGuide';

type ActiveTab = 'matrix' | 'answers' | 'simulator' | 'rubric';

const STORAGE_KEY = 'eap_scw1_mastered_topics_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('matrix');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(TOPICS_DATA[0].id);
  const [simTopicId, setSimTopicId] = useState<string | null>(null);
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredIds));
    } catch {
      // Ignore storage errors in private mode
    }
  }, [masteredIds]);

  const handleToggleMastered = (id: string) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleMarkMastered = (id: string) => {
    setMasteredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleOpenTopicAnswer = (id: string) => {
    setSelectedTopicId(id);
    setActiveTab('answers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPracticeForTopic = (id: string) => {
    setSimTopicId(id);
    setActiveTab('simulator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'matrix', label: 'Topic Matrix' },
    { id: 'answers', label: 'Universal Answers' },
    { id: 'simulator', label: 'Exam Simulator' },
    { id: 'rubric', label: 'Rules & Rubric' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('matrix')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 font-display cursor-pointer"
          >
            EAP SCW1 Prep
          </button>

          {/* Zone 2: 4 single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                    isActive
                      ? 'text-blue-700 border-blue-700 font-semibold'
                      : 'text-slate-600 border-transparent hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => {
                setSimTopicId(null);
                setActiveTab('simulator');
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Mock Exam
            </button>
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Compact Exam Overview Banner */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Xi&apos;an Jiaotong-Liverpool University</span>
              <span aria-hidden="true">·</span>
              <span>Y1S1 EAP SCW1 (15% Module Mark)</span>
              <span aria-hidden="true">·</span>
              <span>8-Minute Individual Assessment</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              西浦 Y1S1 口语考试通关手册：全话题矩阵与万能通用答案
            </h1>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-8 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100 shrink-0">
            <div>
              <p className="text-xs text-slate-500">官方核心话题</p>
              <p className="text-xl font-bold font-mono-num text-slate-900 mt-0.5">
                {TOPICS_DATA.length} Topics
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Part 1 + Part 2</p>
              <p className="text-xl font-bold font-mono-num text-slate-900 mt-0.5">
                50 Scripts
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">备考掌握进度</p>
              <p className="text-xl font-bold font-mono-num text-blue-700 mt-0.5">
                {masteredIds.length} / {TOPICS_DATA.length}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'matrix' && (
          <TopicMatrixTable
            topics={TOPICS_DATA}
            masteredIds={masteredIds}
            onToggleMastered={handleToggleMastered}
            onSelectTopic={handleOpenTopicAnswer}
          />
        )}

        {activeTab === 'answers' && (
          <UniversalAnswerStudio
            topics={TOPICS_DATA}
            selectedTopicId={selectedTopicId}
            onSelectTopic={setSelectedTopicId}
            masteredIds={masteredIds}
            onToggleMastered={handleToggleMastered}
            onStartPracticeForTopic={handleStartPracticeForTopic}
          />
        )}

        {activeTab === 'simulator' && (
          <ExamSimulator
            topics={TOPICS_DATA}
            initialTopicId={simTopicId}
            onClearInitialTopic={() => setSimTopicId(null)}
            onMarkMastered={handleMarkMastered}
          />
        )}

        {activeTab === 'rubric' && <RubricGuide />}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>Y1S1 EAP SCW1 Speaking Exam Preparation · All 10 Official Topics</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('matrix')}
              className="hover:text-slate-900 transition-colors"
            >
              全话题内容矩阵
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('answers')}
              className="hover:text-slate-900 transition-colors"
            >
              通用答案库
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('rubric')}
              className="hover:text-slate-900 transition-colors"
            >
              官方评分细则
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
