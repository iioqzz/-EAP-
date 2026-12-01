import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  FileText,
  Volume2,
} from 'lucide-react';
import { TopicData } from '../data/topicsData';

interface UniversalAnswerStudioProps {
  topics: TopicData[];
  selectedTopicId: string;
  onSelectTopic: (id: string) => void;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onStartPracticeForTopic: (id: string) => void;
}

function highlightTextSegments(text: string, phrases: string[], enabled: boolean): React.ReactNode {
  if (!enabled || phrases.length === 0) return text;
  const escaped = phrases
    .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .sort((a, b) => b.length - a.length);
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    const isMatch = phrases.some((p) => p.toLowerCase() === part.toLowerCase());
    if (isMatch) {
      return (
        <mark
          key={`${part}-${idx}`}
          className="bg-blue-50 text-blue-900 font-medium px-1 py-0.5 rounded-xs border-b border-blue-300"
        >
          {part}
        </mark>
      );
    }
    return <React.Fragment key={`${part}-${idx}`}>{part}</React.Fragment>;
  });
}

export const UniversalAnswerStudio: React.FC<UniversalAnswerStudioProps> = ({
  topics,
  selectedTopicId,
  onSelectTopic,
  masteredIds,
  onToggleMastered,
  onStartPracticeForTopic,
}) => {
  const [highlightLexis, setHighlightLexis] = useState(true);
  const [showPrepNotes, setShowPrepNotes] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const currentIndex = topics.findIndex((t) => t.id === selectedTopicId);
  const topic = topics[currentIndex >= 0 ? currentIndex : 0];
  const isMastered = masteredIds.includes(topic.id);

  const fullPart1Text = useMemo(() => {
    return topic.part1Segments.map((seg) => seg.text).join('\n\n');
  }, [topic]);

  const wordCount = useMemo(() => {
    return fullPart1Text.trim().split(/\s+/).length;
  }, [fullPart1Text]);

  const estimatedSeconds = Math.round((wordCount / 135) * 60);

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(label);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSpeak = (text: string, id: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (speakingId === id) {
      setSpeakingId(null);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.94;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const prevTopic = currentIndex > 0 ? topics[currentIndex - 1] : null;
  const nextTopic = currentIndex < topics.length - 1 ? topics[currentIndex + 1] : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Topic Navigation Rail */}
      <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-xl overflow-hidden lg:sticky lg:top-20">
        <div className="px-4 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-900">10 个官方核心话题</span>
          <span className="text-xs font-mono-num text-slate-500">
            {masteredIds.length}/{topics.length} 已掌握
          </span>
        </div>
        <nav className="divide-y divide-slate-100">
          {topics.map((item) => {
            const active = item.id === topic.id;
            const done = masteredIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                  setSpeakingId(null);
                  onSelectTopic(item.id);
                }}
                className={`w-full px-4 py-3 text-left flex items-center justify-between gap-2 transition-colors ${
                  active ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono-num text-xs ${
                        active ? 'text-blue-700 font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span
                      className={`text-sm font-semibold truncate ${
                        active ? 'text-blue-900' : 'text-slate-800'
                      }`}
                    >
                      {item.name}
                    </span>
                    {item.recallNote && (
                      <span className="text-[11px] font-medium text-amber-700 shrink-0">★</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 truncate pl-6">{item.nameZh}</p>
                </div>
                {done && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Answer Studio Workspace */}
      <div className="lg:col-span-9 space-y-8">
        {/* Topic Header Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono-num font-semibold text-blue-700">
                  TOPIC {topic.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{topic.nameZh}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">{wordCount} words</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">
                  约 {Math.floor(estimatedSeconds / 60)}m {estimatedSeconds % 60}s 语速
                </span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                {topic.name} 通用高分答案与套用模版
              </h2>
              {topic.recallNote && (
                <p className="text-xs font-medium text-amber-700">★ {topic.recallNote}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleMastered(topic.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  isMastered
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{isMastered ? '已掌握此话题' : '标记为已掌握'}</span>
              </button>
              <button
                type="button"
                onClick={() => onStartPracticeForTopic(topic.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>计时模拟此题</span>
              </button>
            </div>
          </div>

          {/* Part 1 Prompt & Variants */}
          <div className="pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">Part 1 官方题卡原题</p>
              <p className="text-base font-semibold text-slate-900">{topic.part1Prompt}</p>
              <p className="text-xs text-slate-600 pt-1">核心思路：{topic.part1CoreAngle}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">同类变体 / 考场拓展题卡</p>
              <ul className="text-xs text-slate-700 space-y-1">
                {topic.part1Variants.map((variant) => (
                  <li key={variant} className="leading-relaxed">
                    • {variant}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Part 1 Universal Answer Section */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Part 1 通用两分钟示范稿（四段式记忆法）
              </h3>
              <p className="text-xs text-slate-500">
                自然语速约 1 分 40 秒，符合 C1 级连贯度与复杂句要求，不超时不冷场
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setHighlightLexis((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                  highlightLexis
                    ? 'bg-blue-50 border-blue-200 text-blue-800'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{highlightLexis ? '已高亮加分词伙' : '高亮加分词伙'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPrepNotes((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                  showPrepNotes
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>1分钟草稿提纲</span>
              </button>
              <button
                type="button"
                onClick={() => handleSpeak(fullPart1Text, `part1-${topic.id}`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{speakingId === `part1-${topic.id}` ? '停止朗读' : '英文朗读'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopy(fullPart1Text, `part1-${topic.id}`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                {copiedId === `part1-${topic.id}` ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>复制全文</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {showPrepNotes && (
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
              <p className="text-xs font-semibold text-slate-700 mb-2">
                考场 60 秒草稿纸速记关键词（只写词组，不写整句）：
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                {topic.part1PrepNotes.map((note, idx) => (
                  <div key={note} className="font-mono-num">
                    <span className="text-blue-700 font-semibold mr-1.5">0{idx + 1}.</span>
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="divide-y divide-slate-200">
            {topic.part1Segments.map((seg) => (
              <div key={seg.stage} className="p-6 grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-3 space-y-1">
                  <p className="text-xs font-bold text-slate-900">{seg.stage}</p>
                  <p className="text-xs text-slate-500">{seg.stageZh}</p>
                </div>
                <div className="md:col-span-9 space-y-2.5">
                  <p className="text-[15px] leading-7 text-slate-800">
                    {highlightTextSegments(seg.text, seg.keyPhrases, highlightLexis)}
                  </p>
                  <p className="text-xs text-slate-500">
                    得分词伙：{seg.keyPhrases.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="px-6 py-4 bg-amber-50/60 border-t border-slate-200 text-xs text-slate-700 leading-relaxed">
            <span className="font-semibold text-amber-900">临场变题应急切换：</span>
            {topic.part1PivotTip}
          </div>
        </section>

        {/* Part 2 Interview Universal Answers */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/70">
            <h3 className="text-base font-bold text-slate-900">
              Part 2 考官问答（4 大核心动词题型通用满分模板）
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              无准备时间，考官按 List/Define → Explain → Suggest → Argue/Speculate 依次追问（通常 3–4 题）。
            </p>
          </div>

          <div className="divide-y divide-slate-200">
            {topic.part2Questions.map((qItem, idx) => (
              <div key={qItem.verb} className="p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-blue-700">
                      Question {idx + 1} · {qItem.verb}
                    </div>
                    <h4 className="text-base font-bold text-slate-900">{qItem.question}</h4>
                    {qItem.extraOfficialExample && (
                      <p className="text-xs font-medium text-amber-800">
                        {qItem.extraOfficialExample}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSpeak(qItem.modelAnswer, `part2-${topic.id}-${idx}`)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{speakingId === `part2-${topic.id}-${idx}` ? '停止' : '听示范'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(qItem.modelAnswer, `part2-${topic.id}-${idx}`)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedId === `part2-${topic.id}-${idx}` ? (
                        <span className="text-emerald-700">已复制</span>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>复制</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Talking bullets */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs text-slate-600">
                  {qItem.whatToSayBullets.map((b) => (
                    <div key={b} className="bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2">
                      {b}
                    </div>
                  ))}
                </div>

                {/* Model Answer */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500">C1 示范口语回答（约 35–45 秒）</p>
                  <p className="text-[15px] leading-7 text-slate-800">{qItem.modelAnswer}</p>
                </div>

                {/* Universal Plug-and-Play Frame */}
                <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-900">万能套用句式框架：</span>
                  <span className="font-mono text-[12px] text-blue-900">{qItem.universalFrame}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Next / Prev Bar */}
        <div className="flex items-center justify-between pt-2">
          {prevTopic ? (
            <button
              type="button"
              onClick={() => onSelectTopic(prevTopic.id)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>上一话题：{prevTopic.name}</span>
            </button>
          ) : (
            <div />
          )}

          {nextTopic && (
            <button
              type="button"
              onClick={() => onSelectTopic(nextTopic.id)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <span>下一话题：{nextTopic.name}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
