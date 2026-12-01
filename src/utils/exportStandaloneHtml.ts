import {
  CROSS_TOPIC_STRATEGY,
  EXAM_TIMELINE,
  SCORING_BANDS,
  TOPICS_DATA,
} from '../data/topicsData';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function highlightHtml(text: string, phrases: string[]): string {
  let result = escapeHtml(text);
  const sorted = [...phrases].sort((a, b) => b.length - a.length);
  for (const phrase of sorted) {
    const escapedPhrase = escapeHtml(phrase).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedPhrase})`, 'gi');
    result = result.replace(regex, '<mark class="c1-mark">$1</mark>');
  }
  return result;
}

export function generateStandaloneHtml(): string {
  const matrixRows = TOPICS_DATA.map(
    (t) => `
      <tr data-topic="${escapeHtml(t.name.toLowerCase())} ${escapeHtml(t.nameZh)} ${escapeHtml(t.tableSummary.c1Lexis.join(' ').toLowerCase())}">
        <td>
          <div class="topic-title"><span class="num">${escapeHtml(t.number)}</span> <a href="#topic-${escapeHtml(t.id)}">${escapeHtml(t.name)}</a></div>
          <div class="topic-zh">${escapeHtml(t.nameZh)}</div>
          ${t.recallNote ? `<div class="recall">★ ${escapeHtml(t.recallNote)}</div>` : ''}
        </td>
        <td>
          <div class="prompt-q">${escapeHtml(t.part1Prompt)}</div>
          <div class="muted">${escapeHtml(t.tableSummary.part1Story)}</div>
        </td>
        <td>${escapeHtml(t.tableSummary.listDefinePoints)}</td>
        <td>${escapeHtml(t.tableSummary.explainPoints)}</td>
        <td>${escapeHtml(t.tableSummary.suggestPoints)}</td>
        <td>${escapeHtml(t.tableSummary.arguePoints)}</td>
        <td>
          <ol class="lexis-list">
            ${t.tableSummary.c1Lexis.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}
          </ol>
        </td>
      </tr>`
  ).join('\n');

  const topicCards = TOPICS_DATA.map((t) => {
    const fullSpeech = t.part1Segments.map((s) => s.text).join('\n\n');
    const wordCount = fullSpeech.trim().split(/\s+/).length;

    return `
      <article class="card topic-article" id="topic-${escapeHtml(t.id)}">
        <div class="card-header">
          <div>
            <div class="meta">TOPIC ${escapeHtml(t.number)} · ${escapeHtml(t.nameZh)} · ${wordCount} words</div>
            <h3>${escapeHtml(t.name)} — 通用高分答案与 Part 2 问答框架</h3>
            ${t.recallNote ? `<div class="recall">★ ${escapeHtml(t.recallNote)}</div>` : ''}
          </div>
          <a class="back-top" href="#matrix">↑ 返回总表</a>
        </div>

        <div class="prompt-box">
          <div><strong>Part 1 官方原题：</strong>${escapeHtml(t.part1Prompt)}</div>
          <div class="muted" style="margin-top:4px;"><strong>核心思路：</strong>${escapeHtml(t.part1CoreAngle)}</div>
          <div class="muted" style="margin-top:4px;"><strong>常见变体：</strong>${t.part1Variants.map(escapeHtml).join(' ｜ ')}</div>
        </div>

        <div class="prep-notes">
          <div class="sub-label">60 秒考场草稿速记提纲</div>
          <ul>
            ${t.part1PrepNotes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}
          </ul>
        </div>

        <div class="speech-section">
          <div class="sub-label">Part 1 通用两分钟示范稿（四段式）</div>
          ${t.part1Segments
            .map(
              (seg) => `
            <div class="seg-row">
              <div class="seg-label">
                <strong>${escapeHtml(seg.stage)}</strong>
                <span>${escapeHtml(seg.stageZh)}</span>
              </div>
              <div class="seg-body">
                <p>${highlightHtml(seg.text, seg.keyPhrases)}</p>
                <div class="seg-phrases">得分词伙：${seg.keyPhrases.map(escapeHtml).join(' · ')}</div>
              </div>
            </div>`
            )
            .join('')}
        </div>

        <div class="pivot-tip">
          <strong>临场变题应急切换：</strong>${escapeHtml(t.part1PivotTip)}
        </div>

        <div class="part2-section">
          <div class="sub-label">Part 2 考官问答（4 大动词题型示范 + 万能套用框架）</div>
          ${t.part2Questions
            .map(
              (q, idx) => `
            <div class="q-block">
              <div class="q-verb">Question ${idx + 1} · ${escapeHtml(q.verb)}</div>
              <div class="q-title">${escapeHtml(q.question)}</div>
              ${q.extraOfficialExample ? `<div class="recall">${escapeHtml(q.extraOfficialExample)}</div>` : ''}
              <div class="bullets">
                ${q.whatToSayBullets.map((b) => `<div class="bullet-item">${escapeHtml(b)}</div>`).join('')}
              </div>
              <p class="model-ans"><strong>C1 示范回答：</strong>${escapeHtml(q.modelAnswer)}</p>
              <p class="frame"><strong>万能句式框架：</strong><code>${escapeHtml(q.universalFrame)}</code></p>
            </div>`
            )
            .join('')}
        </div>
      </article>`;
  }).join('\n');

  const strategyCards = CROSS_TOPIC_STRATEGY.map(
    (s, idx) => `
      <div class="strategy-card">
        <div class="meta">策略 0${idx + 1} · 覆盖 ${s.applicableTopics.map(escapeHtml).join(' / ')}</div>
        <h4>${escapeHtml(s.title)}</h4>
        <p>${escapeHtml(s.explanation)}</p>
      </div>`
  ).join('\n');

  const rubricRows = SCORING_BANDS.map(
    (b) => `
      <tr>
        <td><strong>${escapeHtml(b.criterionZh)}</strong><div class="muted">${escapeHtml(b.criterion)}</div></td>
        <td class="num">${escapeHtml(b.maxMarks)}</td>
        <td>${escapeHtml(b.c1Target)}</td>
        <td><strong>${escapeHtml(b.actionableTip)}</strong></td>
      </tr>`
  ).join('\n');

  const timelineCards = EXAM_TIMELINE.map(
    (p) => `
      <div class="strategy-card">
        <div class="meta">${escapeHtml(p.phase)}</div>
        <h4>${escapeHtml(p.phaseZh)}</h4>
        <div class="muted" style="margin:6px 0;"><strong>准备：</strong>${escapeHtml(p.prep)} ｜ <strong>作答：</strong>${escapeHtml(p.speak)}</div>
        <p>${escapeHtml(p.rulesZh)}</p>
      </div>`
  ).join('\n');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>西浦 Y1S1 EAP SCW1 口语考试通用答案与全话题矩阵</title>
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --border: #e2e8f0;
      --text: #0f172a;
      --muted: #475569;
      --accent: #1d4ed8;
      --accent-soft: #eff6ff;
      --amber: #92400e;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.65;
    }
    a { color: var(--accent); text-decoration: none; }
    a:hover { text-decoration: underline; }
    header {
      position: sticky;
      top: 0;
      z-index: 20;
      background: rgba(255,255,255,0.96);
      border-bottom: 1px solid var(--border);
      backdrop-filter: blur(6px);
    }
    .header-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 12px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .brand { font-weight: 700; font-size: 16px; color: var(--text); }
    .nav-links { display: flex; flex-wrap: wrap; gap: 18px; font-size: 13px; font-weight: 500; }
    .btn {
      padding: 7px 14px;
      border-radius: 7px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-primary { background: var(--accent); border-color: var(--accent); color: #fff; }
    .container { max-width: 1280px; margin: 0 auto; padding: 28px 20px 64px; }
    .hero {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 28px;
    }
    .hero h1 { margin: 6px 0 8px; font-size: 24px; line-height: 1.3; }
    .meta { font-size: 12px; color: var(--accent); font-weight: 600; }
    .muted { font-size: 13px; color: var(--muted); }
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 14px;
    }
    .search-input {
      padding: 8px 12px;
      width: 260px;
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 13px;
      background: var(--surface);
    }
    .table-wrap {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow-x: auto;
      margin-bottom: 28px;
    }
    table { width: 100%; border-collapse: collapse; min-width: 1020px; font-size: 12.5px; text-align: left; }
    th {
      background: #f1f5f9;
      padding: 12px 14px;
      font-weight: 700;
      border-bottom: 1px solid var(--border);
      color: #334155;
    }
    td {
      padding: 14px;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    tr:last-child td { border-bottom: none; }
    .topic-title { font-size: 14px; font-weight: 700; }
    .num { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #64748b; font-size: 12px; }
    .topic-zh { font-size: 12px; color: var(--muted); margin-top: 2px; }
    .prompt-q { font-weight: 600; color: var(--text); margin-bottom: 4px; }
    .recall { font-size: 11.5px; color: var(--amber); font-weight: 600; margin-top: 4px; }
    .lexis-list { margin: 0; padding-left: 16px; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; margin-bottom: 36px; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px; margin-bottom: 28px; }
    .strategy-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 18px;
    }
    .strategy-card h4 { margin: 6px 0; font-size: 15px; }
    .strategy-card p { margin: 0; font-size: 13px; color: var(--muted); }
    .topic-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 20px;
    }
    .topic-chip {
      padding: 6px 12px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      color: var(--text);
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      margin-bottom: 24px;
      overflow: hidden;
    }
    .card-header {
      padding: 18px 22px;
      border-bottom: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      background: #f8fafc;
    }
    .card-header h3 { margin: 4px 0 0; font-size: 19px; }
    .back-top { font-size: 12px; font-weight: 600; white-space: nowrap; }
    .prompt-box { padding: 16px 22px; border-bottom: 1px solid var(--border); font-size: 14px; }
    .prep-notes { padding: 14px 22px; border-bottom: 1px solid var(--border); background: #f8fafc; }
    .prep-notes ul { margin: 6px 0 0; padding-left: 18px; font-size: 13px; color: #334155; }
    .sub-label { font-size: 12px; font-weight: 700; color: var(--accent); margin-bottom: 8px; }
    .speech-section { padding: 18px 22px; }
    .seg-row {
      display: grid;
      grid-template-columns: 180px 1fr;
      gap: 16px;
      padding: 12px 0;
      border-bottom: 1px solid #f1f5f9;
    }
    .seg-row:last-child { border-bottom: none; }
    .seg-label strong { display: block; font-size: 13px; }
    .seg-label span { font-size: 12px; color: var(--muted); }
    .seg-body p { margin: 0 0 6px; font-size: 14.5px; }
    .seg-phrases { font-size: 12px; color: var(--muted); }
    mark.c1-mark {
      background: var(--accent-soft);
      color: #1e3a8a;
      padding: 1px 4px;
      border-bottom: 1px solid #93c5fd;
      font-weight: 600;
    }
    body.hide-highlights mark.c1-mark {
      background: transparent;
      color: inherit;
      padding: 0;
      border-bottom: none;
      font-weight: inherit;
    }
    .pivot-tip {
      padding: 14px 22px;
      background: #fffbeb;
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      font-size: 13px;
      color: #78350f;
    }
    .part2-section { padding: 18px 22px; }
    .q-block { padding: 14px 0; border-bottom: 1px solid #f1f5f9; }
    .q-block:last-child { border-bottom: none; }
    .q-verb { font-size: 12px; font-weight: 700; color: var(--accent); }
    .q-title { font-size: 15px; font-weight: 700; margin: 2px 0 8px; }
    .bullets { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px; margin-bottom: 10px; }
    .bullet-item { background: #f8fafc; border: 1px solid var(--border); border-radius: 6px; padding: 8px 10px; font-size: 12.5px; }
    .model-ans { margin: 0 0 6px; font-size: 14px; }
    .frame { margin: 0; font-size: 12.5px; color: var(--muted); }
    .frame code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #1e3a8a; background: #eff6ff; padding: 2px 5px; border-radius: 4px; }
    @media (max-width: 720px) {
      .seg-row { grid-template-columns: 1fr; gap: 4px; }
    }
    @media print {
      header, .toolbar, .topic-nav, .back-top { display: none !important; }
      body { background: #fff; }
      .card, .hero, .table-wrap { break-inside: avoid-page; }
    }
  </style>
</head>
<body>
  <header>
    <div class="header-inner">
      <div class="brand">EAP SCW1 Speaking Prep · 离线完全版</div>
      <nav class="nav-links">
        <a href="#matrix">全话题矩阵总表</a>
        <a href="#strategy">一材多用策略</a>
        <a href="#answers">10大话题通用答案</a>
        <a href="#rubric">考试规则与评分标准</a>
      </nav>
      <div style="display:flex;gap:8px;">
        <button class="btn" onclick="document.body.classList.toggle('hide-highlights')">切换词伙高亮</button>
        <button class="btn btn-primary" onclick="window.print()">打印 / 存为 PDF</button>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <div class="meta">Xi'an Jiaotong-Liverpool University · Y1S1 EAP SCW1 (15% Module Mark)</div>
      <h1>西浦 Y1S1 口语考试通关手册：全话题内容矩阵与通用答案</h1>
      <p class="muted" style="margin:0;">涵盖官方练习册全部 10 个核心话题（University, Communication, Health, Jobs, People, Environment, Technology, Education, Places, Change）及考友实测回忆重点（家乡 / 建筑 / Change）。</p>
    </section>

    <section id="matrix">
      <div class="toolbar">
        <div>
          <h2 style="margin:0;font-size:20px;">一、全话题备考内容总表（每个话题可以说什么）</h2>
        </div>
        <input id="searchBox" class="search-input" type="text" placeholder="搜索话题、关键词或 C1 词伙..." oninput="filterMatrix()" />
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th style="width:155px;">话题 Topic</th>
              <th style="width:210px;">Part 1 题卡与通用故事</th>
              <th style="width:185px;">Part 2 · List / Define</th>
              <th style="width:185px;">Part 2 · Explain</th>
              <th style="width:185px;">Part 2 · Suggest</th>
              <th style="width:185px;">Part 2 · Argue / Speculate</th>
              <th style="width:165px;">C1 高分核心词伙</th>
            </tr>
          </thead>
          <tbody id="matrixBody">
            ${matrixRows}
          </tbody>
        </table>
      </div>
    </section>

    <section id="strategy">
      <h2 style="margin:0 0 12px;font-size:20px;">二、考场保底：3 个故事核串联 10 个话题（一材多用）</h2>
      <div class="grid-3">
        ${strategyCards}
      </div>
    </section>

    <section id="answers">
      <h2 style="margin:0 0 12px;font-size:20px;">三、10 大话题通用满分答案（Part 1 四段式示范 + Part 2 四类提问模板）</h2>
      <div class="topic-nav">
        ${TOPICS_DATA.map((t) => `<a class="topic-chip" href="#topic-${escapeHtml(t.id)}">${escapeHtml(t.number)} ${escapeHtml(t.name)} · ${escapeHtml(t.nameZh)}</a>`).join('')}
      </div>
      ${topicCards}
    </section>

    <section id="rubric">
      <h2 style="margin:0 0 12px;font-size:20px;">四、官方考试流程与评分细则</h2>
      <div class="grid-2">
        ${timelineCards}
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th style="width:200px;">评分维度</th>
              <th style="width:110px;">最高档分值</th>
              <th style="width:320px;">C1 / 20pt 官方要求</th>
              <th>考场实操提分动作</th>
            </tr>
          </thead>
          <tbody>
            ${rubricRows}
          </tbody>
        </table>
      </div>
    </section>
  </main>

  <script>
    function filterMatrix() {
      var q = (document.getElementById('searchBox').value || '').trim().toLowerCase();
      var rows = document.querySelectorAll('#matrixBody tr');
      rows.forEach(function(row) {
        var text = (row.getAttribute('data-topic') || '') + ' ' + row.innerText.toLowerCase();
        row.style.display = !q || text.indexOf(q) !== -1 ? '' : 'none';
      });
    }
  </script>
</body>
</html>`;
}
