import React, { useMemo, useState } from 'react';
import { Check, ArrowUpRight, Search, Printer, Download } from 'lucide-react';
import { CROSS_TOPIC_STRATEGY, TopicData } from '../data/topicsData';
import { generateStandaloneHtml } from '../utils/exportStandaloneHtml';

interface TopicMatrixTableProps {
  topics: TopicData[];
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onSelectTopic: (id: string) => void;
}

type MatrixFilter = 'all' | 'recall' | 'unmastered';

export const TopicMatrixTable: React.FC<TopicMatrixTableProps> = ({
  topics,
  masteredIds,
  onToggleMastered,
  onSelectTopic,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<MatrixFilter>('all');

  const filteredTopics = useMemo(() => {
    return topics.filter((topic) => {
      if (filter === 'recall' && !topic.recallNote) return false;
      if (filter === 'unmastered' && masteredIds.includes(topic.id)) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const haystack = [
        topic.name,
        topic.nameZh,
        topic.part1Prompt,
        topic.tableSummary.part1Story,
        topic.tableSummary.listDefinePoints,
        topic.tableSummary.explainPoints,
        topic.tableSummary.suggestPoints,
        topic.tableSummary.arguePoints,
        ...topic.tableSummary.c1Lexis,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [topics, filter, searchQuery, masteredIds]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadHtml = () => {
    const html = generateStandaloneHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'eap-scw1-speaking-prep.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-10">
      {/* Section Header & Controls */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-blue-700 tracking-wide">
            Part 1 &amp; Part 2 Content Matrix · 全话题可讲内容总表
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            10 个官方核心话题：考什么、说什么、用什么词
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            下表完整覆盖 SCW1 练习册全部 10 个话题及考场回忆高频变体（家乡 / 建筑 / Change）。点击任意行右侧「查看通用答案」即可进入完整逐字稿与 Part 2 答题框架。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 no-print">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索话题、关键词或词汇..."
              className="w-60 pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              全部话题 ({topics.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('recall')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === 'recall'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              回忆高频 ({topics.filter((t) => Boolean(t.recallNote)).length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('unmastered')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === 'unmastered'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              待复习 ({topics.length - masteredIds.length})
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>导出独立 HTML</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>打印 / 存PDF</span>
          </button>
        </div>
      </div>

      {/* Main Comprehensive Matrix Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {filteredTopics.length === 0 ? (
          <div className="py-16 px-6 text-center space-y-3">
            <p className="text-sm font-medium text-slate-900">没有匹配的话题内容</p>
            <p className="text-xs text-slate-500">请尝试清空搜索词或切换回「全部话题」。</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFilter('all');
              }}
              className="px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
            >
              重置筛选条件
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1080px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                  <th className="py-3.5 px-4 w-12 text-center">掌握</th>
                  <th className="py-3.5 px-4 w-44">话题 Topic</th>
                  <th className="py-3.5 px-4 w-56">Part 1 题卡与通用故事线</th>
                  <th className="py-3.5 px-4 w-52">Part 2 · List / Define</th>
                  <th className="py-3.5 px-4 w-52">Part 2 · Explain</th>
                  <th className="py-3.5 px-4 w-52">Part 2 · Suggest</th>
                  <th className="py-3.5 px-4 w-52">Part 2 · Argue / Speculate</th>
                  <th className="py-3.5 px-4 w-48">C1 高分核心词伙</th>
                  <th className="py-3.5 px-4 w-28 text-right no-print">答案</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs leading-relaxed text-slate-700">
                {filteredTopics.map((topic) => {
                  const isMastered = masteredIds.includes(topic.id);
                  return (
                    <tr
                      key={topic.id}
                      className={`align-top transition-colors hover:bg-slate-50/80 ${
                        isMastered ? 'bg-emerald-50/20' : 'bg-white'
                      }`}
                    >
                      <td className="py-4 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => onToggleMastered(topic.id)}
                          aria-label={`标记 ${topic.name} 为已掌握`}
                          className={`w-6 h-6 rounded-md border inline-flex items-center justify-center transition-colors ${
                            isMastered
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-white border-slate-300 text-transparent hover:border-blue-600'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </td>

                      <td className="py-4 px-4">
                        <div className="space-y-1">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-mono-num text-[11px] font-semibold text-slate-400">
                              {topic.number}
                            </span>
                            <button
                              type="button"
                              onClick={() => onSelectTopic(topic.id)}
                              className="text-sm font-bold text-slate-900 hover:text-blue-700 text-left transition-colors"
                            >
                              {topic.name}
                            </button>
                          </div>
                          <p className="text-xs font-medium text-slate-600">{topic.nameZh}</p>
                          {topic.recallNote && (
                            <p className="text-[11px] font-medium text-amber-700 pt-0.5">
                              ★ {topic.recallNote}
                            </p>
                          )}
                        </div>
                      </td>

                      <td className="py-4 px-4 space-y-1.5">
                        <p className="font-medium text-slate-900">{topic.part1Prompt}</p>
                        <p className="text-slate-600">{topic.tableSummary.part1Story}</p>
                      </td>

                      <td className="py-4 px-4 text-slate-700">
                        {topic.tableSummary.listDefinePoints}
                      </td>

                      <td className="py-4 px-4 text-slate-700">
                        {topic.tableSummary.explainPoints}
                      </td>

                      <td className="py-4 px-4 text-slate-700">
                        {topic.tableSummary.suggestPoints}
                      </td>

                      <td className="py-4 px-4 text-slate-700">
                        {topic.tableSummary.arguePoints}
                      </td>

                      <td className="py-4 px-4">
                        <div className="text-slate-800 font-medium space-y-1">
                          {topic.tableSummary.c1Lexis.map((term, idx) => (
                            <div key={term} className="leading-snug">
                              <span className="text-slate-400 font-mono-num mr-1">
                                {idx + 1}.
                              </span>
                              <span>{term}</span>
                            </div>
                          ))}
                        </div>
                      </td>

                      <td className="py-4 px-4 text-right no-print">
                        <button
                          type="button"
                          onClick={() => onSelectTopic(topic.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>通用答案</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Cross-Topic Story Reuse Section */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-900">
            考场保底技巧：3 个故事核串联全部 10 个话题（一材多用）
          </h3>
          <p className="text-sm text-slate-600">
            如果临场时间紧张，优先记熟以下 3 条主线故事，遇到陌生子题可直接横向迁移：
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CROSS_TOPIC_STRATEGY.map((item, idx) => (
            <div
              key={item.title}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
            >
              <div className="text-xs font-medium text-slate-500">
                策略 0{idx + 1} · 覆盖 {item.applicableTopics.join(' / ')}
              </div>
              <h4 className="text-base font-bold text-slate-900 leading-snug">{item.title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{item.explanation}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
