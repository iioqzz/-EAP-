import React from 'react';
import { EXAM_TIMELINE, SCORING_BANDS } from '../data/topicsData';

export const RubricGuide: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="space-y-1.5 max-w-2xl">
        <p className="text-xs font-medium text-blue-700 tracking-wide">
          Y1S1 EAP SCW1 Official Rules &amp; Descriptors · 考场规则与评分细则
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          知己知彼：考试流程、回忆贴士与高分评分标准
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          整理自西浦 Y1S1 EAP SCW1 官方任务单（Task Sheet）、评分量表（Descriptors 26-27）及考友实测回忆。
        </p>
      </div>

      {/* Exam Flow */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {EXAM_TIMELINE.map((phase) => (
          <div key={phase.phase} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-blue-700">{phase.phase}</p>
              <h3 className="text-lg font-bold text-slate-900">{phase.phaseZh}</h3>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
              <div>
                <p className="text-slate-500">准备时间 Prep</p>
                <p className="font-mono-num font-semibold text-slate-900 mt-0.5">{phase.prep}</p>
              </div>
              <div>
                <p className="text-slate-500">作答时长 Speak</p>
                <p className="font-mono-num font-semibold text-slate-900 mt-0.5">{phase.speak}</p>
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{phase.rulesZh}</p>
            <p className="text-xs text-slate-500 leading-relaxed">{phase.rules}</p>
          </div>
        ))}
      </div>

      {/* Official Marking Rubric Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/70">
          <h3 className="text-base font-bold text-slate-900">
            官方评分标准与提分拆解（Marking Descriptors C1 目标）
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                <th className="py-3.5 px-5 w-52">评分维度 Criterion</th>
                <th className="py-3.5 px-5 w-28">权重 / 最高档</th>
                <th className="py-3.5 px-5 w-80">官方最高档描述 (20pt / C1)</th>
                <th className="py-3.5 px-5">考场实操提分动作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs leading-relaxed text-slate-700">
              {SCORING_BANDS.map((band) => (
                <tr key={band.criterion} className="align-top">
                  <td className="py-4 px-5">
                    <p className="font-bold text-slate-900 text-sm">{band.criterionZh}</p>
                    <p className="text-slate-500 mt-0.5">{band.criterion}</p>
                  </td>
                  <td className="py-4 px-5 font-mono-num font-semibold text-blue-700">
                    {band.maxMarks}
                  </td>
                  <td className="py-4 px-5 text-slate-600">{band.c1Target}</td>
                  <td className="py-4 px-5 text-slate-800 font-medium">{band.actionableTip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Practical Exam-Room Tactics & Recall Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h3 className="text-base font-bold text-slate-900">考友实测回忆关键提醒</h3>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <li>
              <span className="font-semibold text-slate-900">1. Part 2 经常只问 3 个问题：</span>
              如果前面回答得比较充分（每题 40 秒左右），考官在时间接近 4 分钟时会直接跳题或提前结束，任务单明确写明“被打断不影响分数 (This will not affect your mark)”，反而说明你内容充实！
            </li>
            <li>
              <span className="font-semibold text-slate-900">2. 高频命中话题（家乡 / 建筑 / Change）：</span>
              请务必重点练习 <span className="font-semibold">Places</span>（用苏州平江路/古城园林兼顾“家乡”和“建筑”）和 <span className="font-semibold">Change</span>（大学独立生活+现代交通）。
            </li>
            <li>
              <span className="font-semibold text-slate-900">3. 禁止背诵死板模板：</span>
              评分表 0 分档明确警告“100% off topic (e.g. a memorised speech which is irrelevant)”。务必在开头第一句话就精准复述或改写题卡问题，表明你完全切题。
            </li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h3 className="text-base font-bold text-slate-900">考场合法“救场句”（规则允许且不扣分）</h3>
          <p className="text-xs text-slate-500">
            任务单明确允许：Part 1 准备阶段可问生词含义；Part 2 没听清或没听懂可请考官重复或解释。
          </p>
          <div className="space-y-2.5 text-xs text-slate-700 pt-1">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
              <p className="font-semibold text-slate-900">Part 1 准备时遇到题卡生词：</p>
              <p className="font-mono text-blue-900 mt-1">
                &ldquo;Excuse me, could you briefly explain what [word/phrase] means on this card?&rdquo;
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
              <p className="font-semibold text-slate-900">Part 2 没听清考官提问：</p>
              <p className="font-mono text-blue-900 mt-1">
                &ldquo;Sorry, I didn&apos;t quite catch the last part. Could you repeat the question, please?&rdquo;
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
              <p className="font-semibold text-slate-900">Part 2 需要 2 秒缓冲思考：</p>
              <p className="font-mono text-blue-900 mt-1">
                &ldquo;That&apos;s an interesting question—let me think for a second. From my perspective...&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
