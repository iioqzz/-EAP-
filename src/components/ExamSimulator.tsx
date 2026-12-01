import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Shuffle,
  Eye,
  EyeOff,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { TopicData } from '../data/topicsData';

interface ExamSimulatorProps {
  topics: TopicData[];
  initialTopicId?: string | null;
  onClearInitialTopic?: () => void;
  onMarkMastered: (id: string) => void;
}

type SimStage =
  | 'part1_pick'
  | 'part1_prep'
  | 'part1_speak'
  | 'part2_pick'
  | 'part2_interview'
  | 'completed';

function pickTwoTopics(topics: TopicData[], excludeId?: string | null): [TopicData, TopicData] {
  const pool = excludeId ? topics.filter((t) => t.id !== excludeId) : [...topics];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return [shuffled[0], shuffled[1]];
}

function formatClock(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ExamSimulator: React.FC<ExamSimulatorProps> = ({
  topics,
  initialTopicId,
  onClearInitialTopic,
  onMarkMastered,
}) => {
  const [stage, setStage] = useState<SimStage>('part1_pick');
  const [part1Choices, setPart1Choices] = useState<[TopicData, TopicData]>(() =>
    pickTwoTopics(topics)
  );
  const [part1Topic, setPart1Topic] = useState<TopicData | null>(null);
  const [part2Choices, setPart2Choices] = useState<[TopicData, TopicData]>(() =>
    pickTwoTopics(topics)
  );
  const [part2Topic, setPart2Topic] = useState<TopicData | null>(null);

  const [secondsLeft, setSecondsLeft] = useState<number>(60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [scratchpad, setScratchpad] = useState<string>('');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [part2QIndex, setPart2QIndex] = useState<number>(0);

  // If user clicked "计时模拟此题" from a specific topic
  useEffect(() => {
    if (initialTopicId) {
      const target = topics.find((t) => t.id === initialTopicId);
      if (target) {
        setPart1Topic(target);
        setStage('part1_prep');
        setSecondsLeft(60);
        setIsRunning(true);
        setScratchpad('');
        setShowHint(false);
        setPart2QIndex(0);
      }
      onClearInitialTopic?.();
    }
  }, [initialTopicId, topics, onClearInitialTopic]);

  // Timer tick
  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) {
      setIsRunning(false);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning, secondsLeft]);

  const handleDrawPart1 = () => {
    setPart1Choices(pickTwoTopics(topics));
  };

  const handleSelectPart1Topic = (topic: TopicData) => {
    setPart1Topic(topic);
    setStage('part1_prep');
    setSecondsLeft(60);
    setIsRunning(true);
    setScratchpad('');
    setShowHint(false);
  };

  const handleStartPart1Speak = () => {
    setStage('part1_speak');
    setSecondsLeft(120);
    setIsRunning(true);
    setShowHint(false);
  };

  const handleMoveToPart2Pick = () => {
    const excludeId = part1Topic?.id ?? null;
    setPart2Choices(pickTwoTopics(topics, excludeId));
    setStage('part2_pick');
    setIsRunning(false);
    setShowHint(false);
  };

  const handleSelectPart2Topic = (topic: TopicData) => {
    setPart2Topic(topic);
    setPart2QIndex(0);
    setStage('part2_interview');
    setSecondsLeft(240);
    setIsRunning(true);
    setShowHint(false);
  };

  const handleResetAll = () => {
    setStage('part1_pick');
    setPart1Choices(pickTwoTopics(topics));
    setPart1Topic(null);
    setPart2Topic(null);
    setIsRunning(false);
    setSecondsLeft(60);
    setScratchpad('');
    setShowHint(false);
    setPart2QIndex(0);
  };

  const elapsedPart1Speak = 120 - secondsLeft;

  return (
    <div className="space-y-8">
      {/* Header & Progress */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-blue-700 tracking-wide">
            Official SCW1 Mock Exam · 8 分钟全真考场模拟
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            模拟真实抽题、60 秒记笔记与考官连续追问
          </h2>
        </div>

        <button
          type="button"
          onClick={handleResetAll}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>重新随机抽题</span>
        </button>
      </div>

      {/* Stepper Indicator */}
      <div className="bg-white border border-slate-200 rounded-xl px-5 py-3.5 flex flex-wrap items-center gap-4 text-xs">
        {[
          { key: 'part1_pick', label: '1. Part 1 二选一' },
          { key: 'part1_prep', label: '2. 准备 60s' },
          { key: 'part1_speak', label: '3. 个人陈述 2m' },
          { key: 'part2_pick', label: '4. Part 2 换题二选一' },
          { key: 'part2_interview', label: '5. 考官问答 4m' },
        ].map((step, idx) => {
          const active = stage === step.key;
          return (
            <div key={step.key} className="flex items-center gap-3">
              {idx > 0 && <span className="text-slate-300">/</span>}
              <span
                className={`font-medium ${
                  active ? 'text-blue-700 font-bold' : 'text-slate-500'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Stage 1: Pick 1 of 2 Topics for Part 1 */}
      {stage === 'part1_pick' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                Part 1 抽题：考官为你提供两个话题，请选择其中 1 个
              </h3>
              <p className="text-xs text-slate-500">
                规则提示：选定后立即进入 60 秒草稿准备，且考场内不可再次更换题卡。
              </p>
            </div>
            <button
              type="button"
              onClick={handleDrawPart1}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>换一组抽题</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {part1Choices.map((choice) => (
              <div
                key={choice.id}
                className="border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6 hover:border-blue-400 transition-colors"
              >
                <div className="space-y-2">
                  <div className="text-xs font-medium text-slate-500">
                    Topic {choice.number} · {choice.nameZh}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">{choice.name}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{choice.part1Prompt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectPart1Topic(choice)}
                  className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                >
                  选择 {choice.name} 并开始 60 秒准备
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stage 2 & 3: Part 1 Prep & Speak */}
      {(stage === 'part1_prep' || stage === 'part1_speak') && part1Topic && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Timer & Prompt Card */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-blue-700">
                  {stage === 'part1_prep'
                    ? 'PART 1 PREPARATION · 审题写笔记'
                    : 'PART 1 INDIVIDUAL TALK · 正式陈述'}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {part1Topic.name} ({part1Topic.nameZh})
                </h3>
              </div>

              <div className="text-right">
                <div
                  className={`font-mono-num text-3xl font-bold ${
                    secondsLeft <= 10
                      ? 'text-red-600'
                      : stage === 'part1_prep'
                      ? 'text-amber-600'
                      : 'text-slate-900'
                  }`}
                >
                  {formatClock(secondsLeft)}
                </div>
                <p className="text-[11px] text-slate-500 font-mono-num">
                  {stage === 'part1_prep' ? '剩余准备时间' : `已陈述 ${formatClock(elapsedPart1Speak)}`}
                </p>
              </div>
            </div>

            {/* Prompt Box */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-2">
              <p className="text-xs font-semibold text-slate-500">Part 1 Student Prompt Card</p>
              <p className="text-lg font-bold text-slate-900">{part1Topic.part1Prompt}</p>
            </div>

            {/* Timer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsRunning((r) => !r)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isRunning ? '暂停计时' : '继续计时'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  {showHint ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showHint ? '隐藏参考答案' : '查看通用参考'}</span>
                </button>
              </div>

              {stage === 'part1_prep' ? (
                <button
                  type="button"
                  onClick={handleStartPart1Speak}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                >
                  <span>进入 2 分钟正式陈述</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleMoveToPart2Pick}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <span>完成 Part 1，进入 Part 2</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Optional Hint Reveal */}
            {showHint && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <p className="text-xs font-semibold text-slate-700">四段式速记提纲与示范：</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  {part1Topic.part1PrepNotes.map((n) => (
                    <div key={n} className="bg-slate-50 px-3 py-2 rounded-md">
                      {n}
                    </div>
                  ))}
                </div>
                <div className="space-y-2 pt-2">
                  {part1Topic.part1Segments.map((seg) => (
                    <p key={seg.stage} className="text-sm text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900 mr-1.5">[{seg.stageZh}]</span>
                      {seg.text}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Scratchpad (Exam Paper Simulation) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900">考场草稿纸 (Scratchpad)</h4>
              <span className="text-xs text-slate-500">Part 1 期间可随时看笔记</span>
            </div>
            <textarea
              value={scratchpad}
              onChange={(e) => setScratchpad(e.target.value)}
              rows={10}
              placeholder="在此速记关键词（不要写完整句子）：&#10;1. Hook / Where / When...&#10;2. Example details...&#10;3. Turning point / Action...&#10;4. Reflection..."
              className="w-full p-3.5 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 leading-relaxed"
            />
          </div>
        </div>
      )}

      {/* Stage 4: Part 2 Pick (Excluding Part 1 topic) */}
      {stage === 'part2_pick' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900">
              Part 2 抽题：考官给出另外两个话题（已自动排除 Part 1 的 {part1Topic?.name}）
            </h3>
            <p className="text-xs text-slate-500">
              规则提示：Part 2 没有准备时间，选好话题后考官会直接口头提问 3–4 个问题（最长 4 分钟）。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {part2Choices.map((choice) => (
              <div
                key={choice.id}
                className="border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6 hover:border-blue-400 transition-colors"
              >
                <div className="space-y-2">
                  <div className="text-xs font-medium text-slate-500">
                    Topic {choice.number} · {choice.nameZh}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">{choice.name}</h4>
                  <p className="text-xs text-slate-600">
                    包含 4 个递进式考官提问：List/Define → Explain → Suggest → Argue/Speculate
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectPart2Topic(choice)}
                  className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                >
                  选择 {choice.name} 并开始 4 分钟问答
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stage 5: Part 2 Interview */}
      {stage === 'part2_interview' && part2Topic && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-blue-700">
                PART 2 INTERVIEW · 考官追问 Q{part2QIndex + 1} / {part2Topic.part2Questions.length}
              </span>
              <h3 className="text-xl font-bold text-slate-900">
                {part2Topic.name} ({part2Topic.nameZh})
              </h3>
            </div>

            <div className="text-right">
              <div
                className={`font-mono-num text-3xl font-bold ${
                  secondsLeft <= 20 ? 'text-red-600' : 'text-slate-900'
                }`}
              >
                {formatClock(secondsLeft)}
              </div>
              <p className="text-[11px] text-slate-500">Part 2 最长 4 分钟总计时</p>
            </div>
          </div>

          {(() => {
            const currentQ = part2Topic.part2Questions[part2QIndex];
            return (
              <div className="space-y-5">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-2">
                  <p className="text-xs font-semibold text-blue-700">
                    Action Verb · {currentQ.verb}
                  </p>
                  <p className="text-xl font-bold text-slate-900">{currentQ.question}</p>
                  <p className="text-xs text-slate-500 pt-1">
                    提示：尽量回答 30–45 秒，主动给出原因 + 1 个具体例子，避免只答一两句！
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsRunning((r) => !r)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{isRunning ? '暂停' : '继续'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      {showHint ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{showHint ? '隐藏示范回答' : '查看思路与示范'}</span>
                    </button>
                  </div>

                  {part2QIndex < part2Topic.part2Questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setPart2QIndex((i) => i + 1);
                        setShowHint(false);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                    >
                      <span>下一题 (Q{part2QIndex + 2})</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setIsRunning(false);
                        if (part1Topic) onMarkMastered(part1Topic.id);
                        if (part2Topic) onMarkMastered(part2Topic.id);
                        setStage('completed');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
                    >
                      <span>完成全真模拟</span>
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {showHint && (
                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs text-slate-700">
                      {currentQ.whatToSayBullets.map((b) => (
                        <div key={b} className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                          {b}
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">{currentQ.modelAnswer}</p>
                    <p className="text-xs text-blue-900 font-mono">
                      万能框架：{currentQ.universalFrame}
                    </p>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* Stage 6: Completed */}
      {stage === 'completed' && (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
          <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-700 inline-flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">本次全真口语模拟已完成</h3>
          <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            你已完成 Part 1（<span className="font-semibold text-slate-900">{part1Topic?.name}</span>）与 Part 2（<span className="font-semibold text-slate-900">{part2Topic?.name}</span>）全流程演练，这两个话题已自动为你标记为「已掌握」。
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <button
              type="button"
              onClick={handleResetAll}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              再来一轮随机模拟
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
