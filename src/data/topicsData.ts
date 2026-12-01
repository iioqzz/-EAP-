export type ActionVerbType = 'List / Define' | 'Explain' | 'Suggest' | 'Argue / Speculate';

export interface Part1Segment {
  stage: string;
  stageZh: string;
  text: string;
  keyPhrases: string[];
}

export interface Part2QuestionItem {
  verb: ActionVerbType;
  question: string;
  extraOfficialExample?: string;
  whatToSayBullets: string[];
  modelAnswer: string;
  universalFrame: string;
}

export interface TopicData {
  id: string;
  number: string;
  name: string;
  nameZh: string;
  recallNote?: string;
  part1Prompt: string;
  part1Variants: string[];
  part1CoreAngle: string;
  part1PrepNotes: string[];
  part1Segments: Part1Segment[];
  part1PivotTip: string;
  tableSummary: {
    part1Story: string;
    listDefinePoints: string;
    explainPoints: string;
    suggestPoints: string;
    arguePoints: string;
    c1Lexis: string[];
  };
  part2Questions: Part2QuestionItem[];
}

export const EXAM_TIMELINE = [
  {
    phase: 'Part 1: Individual Talk',
    phaseZh: '第一部分：个人陈述',
    prep: '1 min (Notes allowed)',
    speak: 'Up to 2 mins',
    rules: 'Choose 1 of 2 topics; pencil & paper provided; examiner stays silent with non-verbal encouragement.',
    rulesZh: '二选一抽题，提供纸笔写提纲；考官只做点头等非语言鼓励，不打断问答。',
  },
  {
    phase: 'Part 2: Interview',
    phaseZh: '第二部分：考官问答',
    prep: '0 min (No prep / no card)',
    speak: 'Max 4 mins (3–4 questions)',
    rules: 'Choose 1 of 2 remaining topics (different from Part 1); covers List/Define, Explain, Suggest, Argue/Speculate.',
    rulesZh: '从剩余话题中二选一（与Part 1不同）；考官连续提问3-4个问题，不能看题卡，需展开理由和例子。',
  },
];

export const SCORING_BANDS = [
  {
    criterion: 'Idea Development (Part 1 & 2)',
    criterionZh: '观点展开与切题度',
    maxMarks: '20 pts × 2',
    c1Target: 'Response is particularly original or insightful, and contains detailed examples, explanations, or opinions; fully relevant.',
    actionableTip: '永远使用 “观点 + 原因 + 具体例子（如苏州/西浦校园经历）” 三段式，避免一句话答完被考官追问 Why。',
  },
  {
    criterion: 'Fluency & Cohesion',
    criterionZh: '流利度与逻辑衔接',
    maxMarks: '15 pts (C1)',
    c1Target: 'Speaks at length with little effort; hesitations/reformulations sound natural; wide range of cohesive features.',
    actionableTip: '减少机械化的 Firstly/Secondly，多用口语化自然过渡：What struck me was..., On top of that..., Looking back...。',
  },
  {
    criterion: 'Vocabulary',
    criterionZh: '词汇丰富度与搭配',
    maxMarks: 'Rubric Band',
    c1Target: 'Wide lexical range allowing reformulation; topic-specific & less common lexis with accurate collocations.',
    actionableTip: '每个话题牢记 4–5 个地道学术搭配（如 digital footprint, urban greenery, intrinsic motivation），避免重复 good/bad/important。',
  },
  {
    criterion: 'Grammar',
    criterionZh: '语法多样性与准确度',
    maxMarks: 'Rubric Band',
    c1Target: 'Uses a wide range of complex structures; mostly error-free with only minor slips.',
    actionableTip: '每段演讲至少刻意埋入 1 个定语从句、1 个倒装或强调句（Not only did it... / It was ... that...）以及 1 个虚拟/条件句。',
  },
  {
    criterion: 'Pronunciation',
    criterionZh: '发音清晰度与语调',
    maxMarks: 'Rubric Band',
    c1Target: 'Almost always easy to understand; varies prosodic features (stress, intonation, pausing) to convey meaning.',
    actionableTip: '关键转折词和重音词放慢停顿半秒，用升调引出悬念、降调收尾，哪怕偶尔有口音也显得从容自信。',
  },
];

export const CROSS_TOPIC_STRATEGY = [
  {
    title: '“西浦新生转型”万能故事核 (The XJTLU Transition Core)',
    applicableTopics: ['University', 'Communication', 'Education', 'Technology', 'Change'],
    explanation:
      '大一上学期从高中应试模式切换到西浦全英文互动课堂，同时用平板做笔记、参与小组英文展示。这一个真实经历稍换侧重点，就能通吃 5 个话题的 Part 1！',
  },
  {
    title: '“苏州城市与绿地生活”万能素材核 (The Suzhou Balance Core)',
    applicableTopics: ['Places', 'Environment', 'Health', 'Change'],
    explanation:
      '结合苏州金鸡湖/独墅湖生态公园、现代轨道交通与古城建筑（Hometown/Architecture），用“快节奏学习中走进城市绿地骑行慢跑、低碳通勤”串联地点、环保、健康与城市变迁。',
  },
  {
    title: '“AI 时代职业与自律”万能思辨核 (The Digital Responsibility Core)',
    applicableTopics: ['Jobs', 'People', 'Technology'],
    explanation:
      '无论考官问“科技技能工作”、“历史/名人影响”还是“网络安全与设备”，核心辩证逻辑都是：技术/榜样是双刃剑（double-edged sword），关键在于人类如何保持批判性思维（critical thinking）与伦理底线。',
  },
];

export const TOPICS_DATA: TopicData[] = [
  {
    id: 'university',
    number: '01',
    name: 'University',
    nameZh: '大学与校园生活',
    recallNote: '高频回忆：校园建筑 (Architecture / Campus buildings) 常与 Places 联动',
    part1Prompt: 'Describe a challenge that you have faced during your studies.',
    part1Variants: [
      'Describe an academic skill you had to learn at university.',
      'Describe a building or facility on your campus that you often use.',
    ],
    part1CoreAngle: '从“中文被动听课”过渡到“全英文学术小组展示与自主时间管理”的逆袭故事。',
    part1PrepNotes: [
      'What: English academic lectures + group presentation (Y1S1)',
      'Why hard: fast pace, unfamiliar terminology, shy to speak up',
      'Action: recorded notes on tablet, rehearsed with group, office hours',
      'Result: boosted confidence, better time management & teamwork',
    ],
    part1Segments: [
      {
        stage: '1. Hook & Context',
        stageZh: '切题引入',
        text: 'One of the most memorable challenges I have encountered in my studies was adapting to an all-English academic environment during my very first semester at university.',
        keyPhrases: ['most memorable challenges', 'all-English academic environment', 'very first semester'],
      },
      {
        stage: '2. Core Details & Example',
        stageZh: '细节与痛点',
        text: 'Unlike high school, where teachers spoon-fed us exam techniques, university required independent research and active participation in seminars. Initially, I struggled to keep up with dense reading lists and technical vocabulary, especially when preparing for a ten-minute group presentation. I felt overwhelmed because I was afraid of making grammatical mistakes in front of my peers.',
        keyPhrases: ['spoon-fed', 'independent research', 'active participation', 'keep up with', 'felt overwhelmed'],
      },
      {
        stage: '3. Action & Breakthrough',
        stageZh: '应对与突破',
        text: 'To overcome this hurdle, I completely restructured my daily routine. I started breaking complex assignments into manageable milestones, visited my tutor during office hours for constructive feedback, and practised speaking aloud with my teammates in the campus library every evening.',
        keyPhrases: ['overcome this hurdle', 'restructured my daily routine', 'manageable milestones', 'constructive feedback'],
      },
      {
        stage: '4. Reflection & Wrap-up',
        stageZh: '升华收尾',
        text: 'Not only did this experience dramatically improve my academic fluency, but it also taught me resilience. Looking back, stepping out of my comfort zone turned an intimidating obstacle into a valuable stepping stone for my future studies.',
        keyPhrases: ['Not only did...', 'resilience', 'stepping out of my comfort zone', 'stepping stone'],
      },
    ],
    part1PivotTip: '如果抽到“介绍校园建筑”，只需把第 2–3 段聚焦到“我在 Central Building / 图书馆小组讨论区如何攻克这一学习挑战”，完美复用！',
    tableSummary: {
      part1Story: '大一适应全英文学术课堂与小组展示（克服畏难→拆解任务→去图书馆排练→收获自信）。',
      listDefinePoints: '图书馆 (library)、教学楼 (lecture halls)、实验室 (laboratories)、体育馆 (sports centre)、宿舍 (dormitories)。',
      explainPoints: '住校原因：通勤省时 (cut commuting time)、学费性价比高 (affordable)、建立社交圈 (build social networks) 与培养独立性。',
      suggestPoints: '制定宿舍公约 (house rules)、主动开放沟通 (open communication)、互相尊重作息与边界 (respect personal boundaries)。',
      arguePoints: '合住更利于培养人际情商与低成本互助，而独居提供专注空间；大一建议合住、高年级按学习需求选择。',
      c1Lexis: ['academic transition', 'independent learning', 'communal living', 'personal boundaries', 'mutual compromise'],
    },
    part2Questions: [
      {
        verb: 'List / Define',
        question: 'What are some different buildings on campus?',
        whatToSayBullets: ['学习类：lecture halls, multi-functional library', '科研类：science laboratories, computer labs', '生活类：student dormitories, dining halls, sports complex'],
        modelAnswer: 'A modern university campus typically consists of several distinct types of buildings. For academic purposes, there are large lecture theatres, seminar rooms, and well-equipped laboratories for hands-on experiments. At the heart of most campuses is the library, which serves not just as a book repository, but as a collaborative study hub. Beyond academics, you will also find residential dormitories, canteens, and recreational facilities like a sports centre.',
        universalFrame: 'A typical [university/setting] includes several functional spaces: first, [academic facilities] for study; second, [collaborative hubs]; and finally, [living/recreational areas] that support daily wellbeing.',
      },
      {
        verb: 'Explain',
        question: 'Why do many students live in dormitories?',
        whatToSayBullets: ['经济实惠：比校外租房便宜且含水电安全保障', '通勤便利：步行几分钟到教学楼，省下大量时间', '社交归属：快速结识同龄人，缓解离家孤独感'],
        modelAnswer: 'There are two main reasons why dormitories are so popular, particularly among first-year students. Financially, on-campus housing is considerably more affordable and safer than renting a private apartment. Practically, living just a short walk from lecture halls eliminates daily commuting stress and makes it much easier to form study groups or attend early-morning classes. It also creates a built-in community, which helps new students avoid feeling isolated.',
        universalFrame: 'There are two primary reasons for this trend. From a practical perspective, [reason 1 + example]. Moreover, socially/financially speaking, [reason 2 + impact].',
      },
      {
        verb: 'Suggest',
        question: 'How can students get along with their roommates more effectively?',
        whatToSayBullets: ['提前立规矩：开学初沟通作息、卫生轮值与空调温度', '学会换位思考：使用耳机、轻手轻脚减少干扰', '保留共同活动：偶尔一起吃饭分享零食增进默契'],
        modelAnswer: 'The key to harmonious shared living is establishing clear boundaries early on. Students should have an honest conversation during their first week about sleep schedules, cleaning rotas, and noise levels. On top of that, small everyday gestures—such as wearing headphones late at night or asking before inviting guests over—go a long way in showing mutual respect and preventing minor irritations from escalating into conflicts.',
        universalFrame: 'To address this effectively, the most practical step is to [action 1] early on. In addition, [action 2] can go a long way in preventing misunderstandings and building mutual trust.',
      },
      {
        verb: 'Argue / Speculate',
        question: 'Which do you think is better? Living alone, or with roommates?',
        whatToSayBullets: ['对比视角：独居=绝对隐私与专注；合住=社交锻炼与省钱', '明确立场：倾向“大学初期合住，后期视需求独居”的平衡观点'],
        modelAnswer: 'While living alone certainly offers unmatched privacy and a distraction-free environment for studying, I personally believe living with roommates is more beneficial, especially in the first year of university. Sharing a space forces young adults to develop empathy, conflict-resolution skills, and compromise. As long as roommates maintain basic respect, the emotional support and companionship far outweigh the occasional inconvenience.',
        universalFrame: 'While [Option A] certainly offers [benefit A], I tend to believe that [Option B] is more advantageous overall, particularly because [core reason]. That said, it ultimately depends on [condition].',
      },
    ],
  },
  {
    id: 'communication',
    number: '02',
    name: 'Communication',
    nameZh: '沟通与公众演讲',
    part1Prompt: 'Describe a time when you had difficulty communicating.',
    part1Variants: [
      'Describe a presentation or speech you had to give.',
      'Describe a misunderstanding you resolved through better communication.',
    ],
    part1CoreAngle: '跨文化/跨专业小组讨论中因“语言表达不清+不敢打断”导致任务理解偏差，后通过视觉化图表与积极确认化解。',
    part1PrepNotes: [
      'Context: First international group project / unfamiliar terminology',
      'Difficulty: spoke too fast, nervous, misunderstood task division',
      'Fix: drew simple mind map, used clarifying questions, shared written summary',
      'Lesson: active listening & clarity matter more than fancy words',
    ],
    part1Segments: [
      {
        stage: '1. Hook & Context',
        stageZh: '背景铺垫',
        text: 'A situation where I genuinely struggled to communicate occurred during a collaborative university project in my first few weeks on campus, when I was paired with teammates from diverse academic and linguistic backgrounds.',
        keyPhrases: ['genuinely struggled', 'collaborative project', 'diverse linguistic backgrounds'],
      },
      {
        stage: '2. Core Details & Example',
        stageZh: '冲突与障碍',
        text: 'We were asked to design a short poster presentation in English within a tight deadline. Because I felt anxious about expressing complex ideas in a second language, I rushed through my explanation and relied on vague phrases. Consequently, my teammates misunderstood which section I was responsible for, and we ended up duplicating half of the research.',
        keyPhrases: ['within a tight deadline', 'relied on vague phrases', 'consequently', 'duplicating half of the research'],
      },
      {
        stage: '3. Resolution & Strategy',
        stageZh: '解决过程',
        text: 'Once we realised the confusion, I suggested slowing down and switching from purely verbal discussion to visual communication. I sketched a simple mind map on a whiteboard and followed up with a concise bulleted summary in our group chat to confirm everyone’s exact role.',
        keyPhrases: ['purely verbal discussion', 'visual communication', 'concise bulleted summary', 'confirm everyone’s role'],
      },
      {
        stage: '4. Reflection & Wrap-up',
        stageZh: '感悟收尾',
        text: 'That experience taught me a vital lesson: effective communication is rarely about using complicated vocabulary; rather, it depends on active listening, checking for mutual understanding, and choosing the clearest medium.',
        keyPhrases: ['effective communication', 'active listening', 'mutual understanding', 'clearest medium'],
      },
    ],
    part1PivotTip: '如果问到“难忘的演讲经历”，只需保留第 2 段和第 3 段并把“海报讨论”微调为“准备并上台做 5 分钟口头汇报”，逻辑丝滑。',
    tableSummary: {
      part1Story: '小组英文合作时因语速过快、用词模糊导致分工重叠，改用思维导图+文字确认成功解决。',
      listDefinePoints: '个人学术演讲 (individual presentations)、小组汇报 (group pitches)、研讨会辩论 (seminar discussions/debates)。',
      explainPoints: '怯场原因：害怕当众出丑 (fear of judgment)、担心忘词或口音失误、缺乏充分演练与受众眼神压力。',
      suggestPoints: '充分准备关键词卡片、对着镜子或朋友试讲 (rehearse aloud)、深呼吸控速、把注意力放在传递信息而非完美无瑕。',
      arguePoints: '组织规划力 (organisation) 是底层地基，演讲是放大器；没有条理再会说也显空洞，因此二者相辅相成，但组织力更决定长期执行。',
      c1Lexis: ['stage fright', 'active listening', 'mutual understanding', 'articulate clearly', 'coherent structure'],
    },
    part2Questions: [
      {
        verb: 'List / Define',
        question: 'What are some different types of public speaking at university?',
        whatToSayBullets: ['评估类：assessed individual or group presentations', '互动类：seminar discussions and academic debates', '课外类：student club pitches or welcome speeches'],
        modelAnswer: 'At university, public speaking takes several forms, both formal and informal. The most common type is assessed academic presentations, where students present research findings either individually or in teams. Additionally, students frequently participate in seminar debates, defend their ideas during Q&A sessions, or deliver persuasive speeches when running for student union and club leadership roles.',
        universalFrame: 'In a university context, [topic] generally falls into formal and informal categories: academically, we see [example 1 & 2], while outside the classroom, students engage in [example 3].',
      },
      {
        verb: 'Explain',
        question: 'Why are many people afraid of public speaking?',
        whatToSayBullets: ['心理因素：害怕被评判 (fear of negative evaluation)', '语言/准备因素：担心大脑空白 (mind going blank) 或发音卡顿', '生理反应：聚光灯效应放大紧张感'],
        modelAnswer: 'I think public speaking triggers anxiety primarily because of the fear of social judgment. When standing in front of an audience, people become hyper-aware of every pause or minor slip, worrying that their credibility will suffer. Furthermore, if someone is speaking in a second language or feels underprepared, the fear of forgetting key points creates a vicious cycle of nervousness.',
        universalFrame: 'The root cause of this phenomenon is largely psychological. People tend to worry about [concern 1], which is often amplified when [contextual factor], creating unnecessary pressure.',
      },
      {
        verb: 'Suggest',
        question: 'How can people feel less nervous about speaking in public?',
        whatToSayBullets: ['模拟演练：提前计时彩排，把开场白练熟建立前30秒安全感', '结构化笔记：用关键词代替逐字稿，防止背稿卡壳', '心理建设：把听众当成交流伙伴，放慢语速留出思考呼吸'],
        modelAnswer: 'To ease stage fright, thorough preparation is essential, especially memorising the first two sentences so you start smoothly. Instead of reading a word-for-word script, speakers should rely on concise cue cards, which keeps delivery natural. Practising in front of a small group of supportive friends and consciously pausing to breathe also helps regulate adrenaline.',
        universalFrame: 'A highly effective way to tackle this is through [method 1], which builds immediate confidence. Alongside that, [method 2] helps people stay calm and natural under pressure.',
      },
      {
        verb: 'Argue / Speculate',
        question: 'What is the more important skill for success? Public speaking or organisation?',
        whatToSayBullets: ['分析双方：演讲提升可见度与说服力；组织力保证内容扎实与按时交付', '立场选择：组织力更基础（甚至支撑了一场好演讲的逻辑结构）'],
        modelAnswer: 'Although public speaking is undeniably valuable for leadership and making a strong first impression, I would argue that organisation is the more fundamental skill for long-term success. Even the most charismatic speaker cannot sustain credibility without reliable time management and structured thinking. In fact, good organisation is the very foundation that makes a speech coherent and persuasive in the first place.',
        universalFrame: 'Although [Skill A] is undeniably valuable for [visibility/short-term impact], I would argue that [Skill B] is more fundamental in the long run, because it serves as the foundation for [core outcome].',
      },
    ],
  },
  {
    id: 'health',
    number: '03',
    name: 'Health',
    nameZh: '健康与智能设备',
    part1Prompt: 'Describe some habits that are important for physical health.',
    part1Variants: [
      'Describe a healthy lifestyle change you have made recently.',
      'Describe how you stay physically and mentally healthy during busy exam weeks.',
    ],
    part1CoreAngle: '把“规律作息 + 碎片化运动（傍晚慢跑/步数打卡）+ 均衡饮食”包装成亲身实践的“精力管理法则”。',
    part1PrepNotes: [
      'Habit 1: Consistent sleep schedule (7-8h, screens off 30m before bed)',
      'Habit 2: Regular moderate exercise (30-min evening jog around campus lake)',
      'Habit 3: Mindful nutrition & hydration (less sugary drinks)',
      'Outcome: better concentration in morning lectures & lower stress',
    ],
    part1Segments: [
      {
        stage: '1. Hook & Context',
        stageZh: '总起定调',
        text: 'When it comes to maintaining good physical health, I believe that consistency in small daily habits matters far more than intense, short-lived fitness routines.',
        keyPhrases: ['consistency', 'small daily habits', 'short-lived fitness routines'],
      },
      {
        stage: '2. Core Habits (Sleep & Exercise)',
        stageZh: '核心习惯一与二',
        text: 'First and foremost, prioritising quality sleep is essential. As a university student, it is tempting to stay up late scrolling on a phone, yet getting seven to eight hours of uninterrupted rest significantly strengthens the immune system and sharpens focus. Secondly, I make a conscious effort to incorporate moderate exercise into my schedule, such as a thirty-minute brisk walk or jog around the lake in the evening.',
        keyPhrases: ['first and foremost', 'uninterrupted rest', 'immune system', 'incorporate moderate exercise', 'brisk walk'],
      },
      {
        stage: '3. Diet & Mental Link',
        stageZh: '核心习惯三与联动效应',
        text: 'Equally important is balanced nutrition and proper hydration. Simply swapping sugary beverages for water and adding fresh vegetables to daily meals prevents afternoon energy crashes. On top of the physical benefits, these routines act as a natural stress reliever during demanding academic weeks.',
        keyPhrases: ['balanced nutrition', 'proper hydration', 'energy crashes', 'natural stress reliever'],
      },
      {
        stage: '4. Reflection & Wrap-up',
        stageZh: '总结收尾',
        text: 'Ultimately, treating sleep, movement, and diet as interconnected pillars rather than isolated chores has helped me feel more energetic and resilient every single day.',
        keyPhrases: ['interconnected pillars', 'isolated chores', 'energetic and resilient'],
      },
    ],
    part1PivotTip: '如果 Part 2 考到 Health（重点结合了 Smart devices & Health apps），你在 Part 1 也可以顺带提一句“我会用智能手表记录步数与睡眠时长”。',
    tableSummary: {
      part1Story: '坚持“固定睡眠+傍晚校园快走/慢跑+少糖多水”三大核心习惯，提升专注力与抗压能力。',
      listDefinePoints: '智能手表/手环 (smartwatches/fitness trackers)、智能体脂秤 (smart scales)、血糖/心率监测器、智能水杯。',
      explainPoints: '负面影响：屏幕蓝光扰乱睡眠 (disrupts sleep patterns)、久坐不动导致肥胖颈椎病 (sedentary lifestyle)、信息过载引发焦虑。',
      suggestPoints: '用步数/运动 App 设定微目标、饮食打卡追踪热量、冥想 App 减压、设置久坐提醒 (sedentary reminders)。',
      arguePoints: '总体利大于弊（量化反馈激励自律），但前提是理性看待数据、避免“数据焦虑”或过度依赖设备替代医生。',
      c1Lexis: ['sedentary lifestyle', 'preventative healthcare', 'sleep hygiene', 'self-monitoring', 'mental wellbeing'],
    },
    part2Questions: [
      {
        verb: 'List / Define',
        question: 'What are some different smart devices?',
        whatToSayBullets: ['穿戴类：smartwatches, fitness wristbands', '居家类：smart scales, air purifiers, smart speakers', '移动医疗类：portable blood pressure / sleep monitors'],
        modelAnswer: 'Nowadays, a wide variety of smart devices are integrated into everyday life. The most recognisable ones are smartphones and wearable trackers like smartwatches, which monitor heart rate and daily step counts. Inside the home, people also use smart scales to track body composition, smart speakers for voice assistance, and even connected sleep monitors to analyse rest quality.',
        universalFrame: 'Today, smart devices span several categories—from everyday wearables like [example 1] to connected home appliances such as [example 2] and specialised tools like [example 3].',
      },
      {
        verb: 'Explain',
        question: 'Why do some people think that technology is bad for health?',
        whatToSayBullets: ['久坐与视力：长时间盯电脑手机导致眼疲劳、颈椎痛和缺乏运动', '睡眠破坏：睡前刷短视频导致蓝光抑制褪黑素、熬夜成瘾', '心理健康：社交媒体攀比带来焦虑'],
        modelAnswer: 'Critics often point out that technology encourages a sedentary lifestyle. Spending hours hunched over laptops or smartphones reduces physical activity and frequently leads to eye strain and neck pain. Moreover, using screens late at night exposes users to blue light and endless notifications, which disrupts natural sleep cycles and contributes to chronic fatigue and anxiety.',
        universalFrame: 'Many people hold this concern mainly because [technology/habit] promotes [negative behaviour], which directly causes [physical/mental consequence] over time.',
      },
      {
        verb: 'Suggest',
        question: 'How can people use apps to improve their health?',
        whatToSayBullets: ['运动追踪：记录步数、跑步配速和居家跟练视频', '饮食与喝水：记录卡路里和定时喝水提醒', '心理调节：使用冥想呼吸 (mindfulness) 和睡眠白噪音 App'],
        modelAnswer: 'Health apps can be powerful tools when used deliberately. For instance, fitness apps offer guided home workouts and track daily step targets, making exercise feel like an achievable game. People can also use nutrition trackers to become more aware of hidden sugars in their diet, or mindfulness apps to practise ten-minute breathing exercises before going to sleep.',
        universalFrame: 'People can leverage apps in practical ways: for example, using [tool type 1] to build consistency through tracking, and [tool type 2] to support [secondary aspect].',
      },
      {
        verb: 'Argue / Speculate',
        question: 'Do you think that new technologies are helping people to improve their health?',
        whatToSayBullets: ['肯定面：早筛预警、远程问诊、运动数据可视化激励自律', '保留面：久坐与信息焦虑副作用依然存在，技术只是工具，关键在自控力'],
        modelAnswer: 'On balance, yes—I believe new technologies are genuinely helping people improve their health, provided they are used wisely. Wearable sensors can detect irregular heart rhythms early, and health apps lower the barrier to fitness guidance and telemedicine. While excessive screen time remains a risk, the overall empowerment and preventative awareness that technology brings far outweigh the drawbacks.',
        universalFrame: 'On balance, I believe the answer is yes, provided that [condition]. While drawbacks like [risk] still exist, the benefits of [key advantage] clearly outweigh them.',
      },
    ],
  },
  {
    id: 'jobs',
    number: '04',
    name: 'Jobs',
    nameZh: '职业、工作环境与安全',
    part1Prompt: 'Describe a job that requires good technology skills.',
    part1Variants: [
      'Describe a career you would like to pursue in the future.',
      'Describe a job that is important for society.',
    ],
    part1CoreAngle: '介绍“数据分析师 (Data Analyst)”或“数字产品设计师”——既能紧扣科技技能（Python/可视化/AI协作），又好结合大学所学专业！',
    part1PrepNotes: [
      'Job: Data Analyst (interprets complex data for business/healthcare decisions)',
      'Tech skills: Python/SQL, data visualisation dashboards, AI tools',
      'Human skills too: translating numbers into plain language for teams',
      'Why appealing: high demand, solves real problems, bridges tech & people',
    ],
    part1Segments: [
      {
        stage: '1. Hook & Definition',
        stageZh: '岗位定义引入',
        text: 'A profession that heavily relies on strong technological competence today is that of a data analyst, a role that has become indispensable across industries ranging from finance to healthcare.',
        keyPhrases: ['heavily relies on', 'technological competence', 'indispensable across industries'],
      },
      {
        stage: '2. Technical Skill Breakdown',
        stageZh: '核心技术栈',
        text: 'To perform this job effectively, an analyst must be proficient in programming languages such as Python or SQL to clean and extract massive datasets. On top of coding, they need to master data visualisation software and modern AI-assisted tools to turn raw, chaotic numbers into clear, interactive dashboards that highlight emerging trends.',
        keyPhrases: ['proficient in', 'extract massive datasets', 'data visualisation', 'raw, chaotic numbers', 'emerging trends'],
      },
      {
        stage: '3. Beyond Tech (Human Value)',
        stageZh: '软技能与社会价值',
        text: 'However, technical skills alone are never enough. A truly skilled data analyst must also communicate those digital insights in plain, persuasive language so that managers can make informed strategic decisions—for instance, helping a hospital allocate medical staff more efficiently or helping a company reduce supply-chain waste.',
        keyPhrases: ['technical skills alone', 'digital insights', 'informed strategic decisions', 'allocate efficiently'],
      },
      {
        stage: '4. Reflection & Future Outlook',
        stageZh: '展望收尾',
        text: 'What fascinates me most about this career is how it bridges hard technology with real-world problem solving, making it both intellectually demanding and deeply impactful.',
        keyPhrases: ['bridges hard technology with', 'intellectually demanding', 'deeply impactful'],
      },
    ],
    part1PivotTip: '不管你是什么专业，Data Analyst 都可以说成“比如应用在我们学科/医疗/城市管理里”，完全不会露怯，且和 Part 2 工作场所/远程办公无缝衔接。',
    tableSummary: {
      part1Story: '数据分析师 (Data Analyst)：需掌握 Python/SQL 与数据可视化，更要将冰冷数据转化为通俗商业/医疗决策。',
      listDefinePoints: '工作场所：传统办公室 (open-plan offices)、远程居家 (home offices)、实验室/工厂、户外高危岗位（消防员/飞行员）。',
      explainPoints: '舒适环境为何重要：提升专注与效率 (boost productivity)、减少职业倦怠 (prevent burnout)、吸引并留住核心人才。',
      suggestPoints: '改善条件：人体工学座椅与自然采光、弹性办公制度 (flexible hours)、心理健康支持；减少急救需求则靠安全培训与日常预防。',
      arguePoints: '居家 vs 现场：混合办公 (hybrid work) 最优；急救服务应当对所有人免费兜底（体现社会公平与公共安全），但需防滥用。',
      c1Lexis: ['work-life balance', 'employee retention', 'ergonomic workspace', 'hybrid working model', 'public safety net'],
    },
    part2Questions: [
      {
        verb: 'List / Define',
        question: 'What are some different workplaces?',
        extraOfficialExample: '官方样题补充：What are some dangerous jobs? (如 firefighters, deep-sea divers, construction workers)',
        whatToSayBullets: ['室内白领：corporate offices, co-working spaces', '专业场所：hospitals, research laboratories, schools', '灵活/户外：home offices, construction sites, emergency field locations'],
        modelAnswer: 'Modern workplaces vary enormously depending on the industry. Traditional settings include corporate offices and co-working spaces designed for teamwork, alongside specialised environments like hospitals, laboratories, and manufacturing plants. Meanwhile, many professionals now work remotely from home offices, whereas essential workers—such as firefighters or construction engineers—operate outdoors in high-risk environments.',
        universalFrame: 'Depending on the profession, there is a wide spectrum—from conventional settings like [example 1], to specialised facilities such as [example 2], and more flexible or high-risk environments like [example 3].',
      },
      {
        verb: 'Explain',
        question: 'Why is a comfortable working environment important?',
        extraOfficialExample: '官方样题补充：Why do some people enjoy doing dangerous jobs? (肾上腺素刺激、拯救生命的强烈使命感、高薪或荣誉)',
        whatToSayBullets: ['生理与效率：减少疲劳与颈椎伤病，直接提高专注度', '心理归属：缓解职场高压与倦怠感 (burnout)', '企业留人：降低离职率，激发团队创造力'],
        modelAnswer: 'A comfortable workplace directly shapes both employee wellbeing and company performance. Physically, proper lighting, quiet zones, and ergonomic furniture reduce fatigue and prevent long-term health issues. Psychologically, a supportive and pleasant atmosphere lowers daily stress, prevents burnout, and motivates staff to stay loyal and creative over the long term.',
        universalFrame: 'This matters on two distinct levels. Physically, [direct benefit]; and psychologically, it helps reduce [stress/burnout] while encouraging greater [positive output].',
      },
      {
        verb: 'Suggest',
        question: 'How can companies improve their employees’ working conditions?',
        extraOfficialExample: '官方样题补充：How can people help to reduce the everyday need for emergency services? (定期体检与居家防火检查、遵守交规、普及基础急救知识)',
        whatToSayBullets: ['硬件升级：人体工学椅、护眼照明、安静休息区', '制度优化：弹性上下班、尊重下班时间不发消息', '人文关怀：提供心理咨询与带薪休假保障'],
        modelAnswer: 'Companies can upgrade working conditions through both physical investment and cultural policy. On the practical side, providing ergonomic desks, natural light, and dedicated break areas makes the office healthier. Just as importantly, management can introduce flexible working hours and respect boundaries after work, ensuring employees have time to recharge properly.',
        universalFrame: 'Organisations can make meaningful improvements by combining practical upgrades, such as [action 1], with supportive policies like [action 2] to protect overall wellbeing.',
      },
      {
        verb: 'Argue / Speculate',
        question: 'Which do you think is better? Working from home or at the workplace?',
        extraOfficialExample: '官方样题补充：Do you think that emergency services should be free for everyone? (应该免费保障生命平等，但应对恶意虚报惩罚)',
        whatToSayBullets: ['居家优势：省通勤时间、自由灵活；缺点：易孤独、沟通效率低', '现场优势：面对面协作激发灵感、工作生活界限清晰', '结论：每周2-3天在岗的混合办公 (hybrid model) 兼顾效率与协作'],
        modelAnswer: 'Both setups have clear merits, so I think a hybrid model actually works best, though if forced to choose, working at the workplace has a slight edge for career growth. Offices foster spontaneous collaboration, mentorship, and a healthy boundary between work and personal life. While working from home saves commuting time, prolonged isolation can easily weaken team cohesion.',
        universalFrame: 'While [Option A] certainly saves [time/cost], I believe [Option B / a balanced hybrid approach] holds an edge overall, because it preserves [crucial human/social factor].',
      },
    ],
  },
  {
    id: 'people',
    number: '05',
    name: 'People',
    nameZh: '历史人物与名人效应',
    part1Prompt: 'Describe a person from history who made a big impact.',
    part1Variants: [
      'Describe a famous person or role model you admire.',
      'Describe someone who made an important contribution to science or society.',
    ],
    part1CoreAngle: '推荐讲“屠呦呦 (Tu Youyou)”！西浦考官极其熟悉且认可：发现青蒿素、挽救数百万生命、几十年冷板凳科研精神、首位中国本土诺贝尔科学奖得主。词汇高级且无需复杂历史专有名词。',
    part1PrepNotes: [
      'Who: Tu Youyou, Chinese pharmaceutical chemist (1930–)',
      'Achievement: discovered artemisinin (青蒿素) in 1970s to treat malaria',
      'Challenge: screened thousands of traditional herbal recipes, tested on herself',
      'Impact: saved millions of lives globally; 2015 Nobel Prize; resilience & humility',
    ],
    part1Segments: [
      {
        stage: '1. Hook & Introduction',
        stageZh: '人物定位引入',
        text: 'A historical figure whose contribution continues to inspire millions around the world is Tu Youyou, the pioneering Chinese pharmaceutical chemist who discovered artemisinin to treat malaria.',
        keyPhrases: ['historical figure', 'pioneering pharmaceutical chemist', 'treat malaria'],
      },
      {
        stage: '2. Struggles & Breakthrough',
        stageZh: '探索与突破过程',
        text: 'Back in the late 1960s, malaria was a devastating global disease, and existing drugs were losing effectiveness. Leading a small research team with very limited laboratory equipment, Tu Youyou systematically reviewed over two thousand ancient Chinese medical texts. After hundreds of failed experiments, she finally identified sweet wormwood extract as a promising candidate—and even volunteered to test the drug’s safety on herself first.',
        keyPhrases: ['devastating global disease', 'limited laboratory equipment', 'systematically reviewed', 'failed experiments', 'volunteered to test'],
      },
      {
        stage: '3. Global Impact',
        stageZh: '深远世界影响',
        text: 'Her breakthrough eventually led to therapies that have saved millions of lives, particularly in developing regions, and earned her the Nobel Prize in Physiology or Medicine in 2015. What makes her story extraordinary is that she never chased personal fame or wealth during decades of quiet research.',
        keyPhrases: ['saved millions of lives', 'developing regions', 'chased personal fame', 'quiet research'],
      },
      {
        stage: '4. Reflection & Wrap-up',
        stageZh: '个人启发收尾',
        text: 'To me, Tu Youyou proves that true greatness comes from persistence, intellectual curiosity, and combining traditional wisdom with modern science to serve humanity.',
        keyPhrases: ['persistence', 'intellectual curiosity', 'traditional wisdom with modern science', 'serve humanity'],
      },
    ],
    part1PivotTip: '如果问“当代你敬佩的榜样”或“有贡献的科学家”，屠呦呦（依然健在、也是历史级贡献者）照样 100% 切题！',
    tableSummary: {
      part1Story: '屠呦呦：在简陋条件下查阅两千古籍并亲身试药，提取青蒿素拯救数百万疟疾患者，不追名逐利。',
      listDefinePoints: '成名途径：演艺体育天赋 (artistic/athletic talent)、科研或商业突破、社交媒体网红/自媒体创作 (social media creators)。',
      explainPoints: '想出名的原因：经济回报丰厚 (financial rewards)、获得社会认可与成就感、拥有改变议题的话语权 (platform for influence)。',
      suggestPoints: '名人如何助人：发起环保/教育公益募捐、利用庞大粉丝群破除偏见或科普健康知识、担任青年正向榜样。',
      arguePoints: '是否应听从名人建议：绝不能盲从 (blindly follow)；在非专业领域（如医疗、理财）听取明星建议往往存在商业误导风险。',
      c1Lexis: ['role model', 'social influence', 'philanthropic work', 'critical evaluation', 'public visibility'],
    },
    part2Questions: [
      {
        verb: 'List / Define',
        question: 'What are some ways to become famous?',
        whatToSayBullets: ['传统实力派：体育冠军、影视演员、音乐人、畅销书作家', '专业贡献派：科学家、企业家、社会活动家', '数字时代新路径：短视频博主、直播主（viral content）'],
        modelAnswer: 'Traditionally, people achieved fame through exceptional talent in entertainment, professional sports, or groundbreaking contributions to science and literature. Today, however, social media platforms have created entirely new pathways. Ordinary individuals can rapidly gain global recognition by producing viral videos, sharing niche expertise online, or building a relatable personal brand.',
        universalFrame: 'Paths to [status] have shifted over time: conventionally, people relied on [traditional route], whereas today, digital platforms allow individuals to gain attention through [modern route].',
      },
      {
        verb: 'Explain',
        question: 'Why do some people want to be famous?',
        whatToSayBullets: ['物质驱动：高收入、商业代言与稀缺资源机会', '心理驱动：渴望被看见、被喜爱与实现自我价值', '社会驱动：拥有话语权去推动自己关心的社会公益议题'],
        modelAnswer: 'For many individuals, fame is closely associated with financial security, luxury, and exclusive career opportunities. Beyond material rewards, there is a deep psychological desire for validation and belonging—knowing that millions of people admire your work feels empowering. Some also seek fame because a large platform allows them to influence public opinion and champion social causes.',
        universalFrame: 'The motivation behind this usually blends external and internal factors: externally, it brings [tangible benefit], while internally, it satisfies the human desire for [psychological need].',
      },
      {
        verb: 'Suggest',
        question: 'How can celebrities help people improve their lives?',
        whatToSayBullets: ['慈善募捐：为贫困地区教育、罕见病研究筹集资金', '正向倡导：用影响力宣传心理健康、环保低碳、拒绝校园霸凌', '资源赋能：分享真实奋斗历程，鼓励普通青少年坚持梦想'],
        modelAnswer: 'Celebrities possess enormous visibility, which they can channel into meaningful social good. First, they can establish charitable foundations or host fundraising events for education and healthcare. Equally valuable is raising awareness—when public figures speak openly about mental health, environmental protection, or equality, it reduces stigma and inspires millions of fans to take positive action.',
        universalFrame: 'Public figures can make a real difference by using their reach in two ways: tangibly through [direct action/funding], and culturally by raising awareness about [important issue].',
      },
      {
        verb: 'Argue / Speculate',
        question: 'Do you think it is a good idea to listen to the advice of celebrities?',
        whatToSayBullets: ['分领域看待：健身/表演经验可借鉴；医学、金融投资、政治等专业领域不应轻信', '警惕商业利益：很多建议背后其实是付费广告或赞助 (sponsored endorsements)'],
        modelAnswer: 'Generally speaking, it is risky to follow celebrity advice uncritically. While an athlete’s training tips or an actor’s perseverance story can be genuinely motivating, fame does not equal expertise in fields like medicine, nutrition, or finance. Since many recommendations are tied to paid sponsorships, people should always verify advice with qualified professionals.',
        universalFrame: 'Generally speaking, it is unwise to accept this uncritically. While it may apply in [narrow area], [subject] lacks expertise in [critical area], so people should rely on verified evidence instead.',
      },
    ],
  },
  {
    id: 'environment',
    number: '06',
    name: 'Environment',
    nameZh: '环境污染与循环回收',
    part1Prompt: 'Describe some types of pollution that affect your city.',
    part1Variants: [
      'Describe an environmental problem in your country and how it is being addressed.',
      'Describe a green initiative you have noticed in your city.',
    ],
    part1CoreAngle: '城市常见“空气污染（尾气/冬季雾霾）+ 塑料/外卖垃圾污染”，并点出近年电动公交与垃圾分类带来的积极改善。',
    part1PrepNotes: [
      'Pollution 1: Air pollution (vehicle emissions, seasonal haze)',
      'Pollution 2: Plastic & takeaway packaging waste (delivery boom)',
      'Pollution 3 (brief): Traffic noise in busy districts',
      'Positive shift: electric buses, strict sorting bins, metro expansion',
    ],
    part1Segments: [
      {
        stage: '1. Hook & Context',
        stageZh: '切入城市现状',
        text: 'Like many rapidly developing urban centres, my city faces several environmental challenges, with air pollution and plastic waste being the two most noticeable issues in daily life.',
        keyPhrases: ['rapidly developing urban centres', 'most noticeable issues'],
      },
      {
        stage: '2. Air & Noise Pollution',
        stageZh: '空气与交通污染',
        text: 'Firstly, air quality is periodically affected by heavy traffic emissions and industrial activity nearby. During rush hour, thousands of private cars crowd the main roads, releasing exhaust fumes that sometimes create hazy skies and irritate people’s respiratory systems, not to mention the constant traffic noise in commercial districts.',
        keyPhrases: ['periodically affected by', 'traffic emissions', 'exhaust fumes', 'respiratory systems'],
      },
      {
        stage: '3. Plastic & Takeaway Waste',
        stageZh: '塑料与外卖包装污染',
        text: 'Secondly, the convenience of online food delivery has generated an alarming amount of single-use plastic pollution. Walk past any residential bin after lunch, and you will see piles of disposable containers, plastic bags, and cutlery that take centuries to decompose if they are not properly recycled.',
        keyPhrases: ['single-use plastic', 'disposable containers', 'take centuries to decompose'],
      },
      {
        stage: '4. Progress & Wrap-up',
        stageZh: '改善与展望收尾',
        text: 'Encouragingly, the local government has started replacing fuel buses with electric fleets and enforcing waste-sorting schemes. Although pollution has not disappeared overnight, these visible changes show that urban growth and sustainability can move forward together.',
        keyPhrases: ['electric fleets', 'waste-sorting schemes', 'urban growth and sustainability'],
      },
    ],
    part1PivotTip: '注意与 Part 2 呼应：Part 1 讲了外卖塑料盒难降解，Part 2 考官问“什么能回收/为什么回收重要”时立刻可以接着往下聊！',
    tableSummary: {
      part1Story: '城市两大污染：早晚高峰汽车尾气带来的空气问题 + 外卖兴起导致的一次性塑料垃圾；电动公交正在改善。',
      listDefinePoints: '可回收物：纸张纸板 (paper/cardboard)、塑料瓶 (PET plastics)、玻璃瓶、铝罐与旧电子产品 (e-waste)。',
      explainPoints: '回收的重要性：减少垃圾填埋占地 (landfill waste)、节约原材料与能源消耗、降低对野生动物生态的伤害。',
      suggestPoints: '社区鼓励方式：楼下设清晰图文分类箱、积分兑换日用品奖励 (reward schemes)、学校/居委会定期科普。',
      arguePoints: '回收影响大吗：有用但不是万能灵药；真正核心在于前端“减量与重复使用” (Reduce & Reuse)，加上企业生产端约束。',
      c1Lexis: ['single-use plastics', 'carbon footprint', 'landfill overflow', 'circular economy', 'behavioural incentive'],
    },
    part2Questions: [
      {
        verb: 'List / Define',
        question: 'What are some items that can be recycled?',
        whatToSayBullets: ['纸类：cardboard boxes, newspapers, old textbooks', '塑料与金属：beverage bottles, aluminium cans', '玻璃与电子：glass jars, broken electronics (e-waste) 需专门处理'],
        modelAnswer: 'A wide range of everyday household items can be recycled if sorted correctly. Common examples include paper products like cardboard delivery boxes and old notebooks, aluminium drink cans, glass jars, and rigid plastics such as water bottles. Additionally, electronic waste—including outdated smartphones and batteries—can be processed at specialised centres to recover valuable metals.',
        universalFrame: 'Everyday items suitable for [process] fall into several groups: standard household materials like [example 1 & 2], as well as specialised items such as [example 3].',
      },
      {
        verb: 'Explain',
        question: 'Why is recycling important for our environment?',
        whatToSayBullets: ['减量降污：大幅减少填埋与焚烧带来的土壤/空气毒素', '资源节能：再生铝和再生纸比全新开采节省大量水电与森林', '保护生态：防止塑料微粒流入海洋伤害生物'],
        modelAnswer: 'Recycling plays a vital role in protecting ecosystems and conserving finite resources. First, it diverts tons of waste away from overflowing landfills and incinerators, which reduces soil contamination and greenhouse gas emissions. Second, manufacturing products from recycled aluminium or paper consumes far less energy and water than extracting raw materials from scratch.',
        universalFrame: 'Its importance lies in two major impacts: first, it prevents harm by reducing [negative consequence]; second, it conserves [valuable resource] compared to starting from scratch.',
      },
      {
        verb: 'Suggest',
        question: 'How can local communities encourage more people to recycle?',
        whatToSayBullets: ['降低门槛：色彩清晰图标+方便投放的回收点', '正向激励：扫码积分换垃圾袋或咖啡券 (deposit-return / points)', '社区宣传：组织邻里旧物交换与环保工作坊'],
        modelAnswer: 'Local communities can boost participation by making recycling both effortless and rewarding. Installing clearly colour-coded bins with visual illustrations removes confusion about what goes where. On top of convenience, introducing small incentive programmes—such as earning community points or grocery vouchers for returning bottles—motivates residents to turn occasional recycling into a lasting habit.',
        universalFrame: 'Communities can encourage better habits by combining convenience with incentives: making [process] effortless through [practical change], while rewarding participation via [incentive].',
      },
      {
        verb: 'Argue / Speculate',
        question: 'Do you think that recycling has a significant impact on the environment?',
        whatToSayBullets: ['肯定面：确实减少资源浪费，培养公民环保意识', '批判辩证面：仅靠末端回收不够，因为回收率有限且仍耗能；源头“减少消费”与政府限制过度包装才更具决定性'],
        modelAnswer: 'Yes, recycling makes a meaningful difference, though it is certainly not a complete solution on its own. While it reduces landfill pressure and raises public awareness, processing waste still requires energy and many plastics can only be recycled once or twice. Therefore, recycling achieves its real impact only when paired with reducing unnecessary consumption and holding manufacturers accountable for excessive packaging.',
        universalFrame: 'It certainly has a positive impact, though it is not a silver bullet on its own. While it helps with [benefit], genuine long-term progress requires pairing it with [deeper systemic change].',
      },
    ],
  },
  {
    id: 'technology',
    number: '07',
    name: 'Technology',
    nameZh: '科技设备与网络隐私',
    part1Prompt: 'Describe a device that is helpful in your life.',
    part1Variants: [
      'Describe a piece of technology you use every day for study or work.',
      'Describe an app or digital tool that saves you time.',
    ],
    part1CoreAngle: '强烈推荐讲“平板电脑 + 触控笔 (Tablet with a stylus / iPad)”或“笔记本电脑 (Laptop)”。既可用来看课件/记无纸化笔记，又能顺滑引出 Part 2 的联网设备与隐私保护！',
    part1PrepNotes: [
      'Device: Tablet with stylus (bought before starting university)',
      'Academic use: annotating PDF lecture slides, organising digital folders',
      'Daily life use: reading e-books, video calls, split-screen multitasking',
      'Why indispensable: lightweight, paperless, saves hours of searching notes',
    ],
    part1Segments: [
      {
        stage: '1. Hook & Introduction',
        stageZh: '设备引出',
        text: 'If I had to choose one technological device that has become truly indispensable in my daily routine, it would be my tablet paired with a digital stylus, which I purchased right before starting university.',
        keyPhrases: ['truly indispensable', 'paired with a digital stylus'],
      },
      {
        stage: '2. Academic Productivity',
        stageZh: '学习核心用途',
        text: 'Its biggest impact has been on how I study. Instead of carrying stacks of heavy textbooks and loose paper handouts across campus, I download all my lecture slides as PDFs and annotate them directly during class. Whenever I need to revise for an exam, I can instantly search my handwritten notes by keyword—a feature that saves me hours of flipping through notebooks.',
        keyPhrases: ['loose paper handouts', 'annotate them directly', 'instantly search', 'saves me hours'],
      },
      {
        stage: '3. Everyday Versatility',
        stageZh: '生活多面助手',
        text: 'Beyond coursework, the device is remarkably versatile. I use the split-screen mode to read academic articles on one side while drafting outlines on the other, and in the evenings I rely on it to video-call my family or unwind with documentaries. Its lightweight design means I can turn any quiet corner of a café or library into a productive workspace.',
        keyPhrases: ['remarkably versatile', 'split-screen mode', 'drafting outlines', 'productive workspace'],
      },
      {
        stage: '4. Reflection & Balance',
        stageZh: '理性总结收尾',
        text: 'Of course, I still try to turn off social notifications while studying to avoid distractions. Overall, this compact device has transformed my learning efficiency and noticeably reduced my paper waste.',
        keyPhrases: ['avoid distractions', 'learning efficiency', 'reduced my paper waste'],
      },
    ],
    part1PivotTip: '注意避坑：讲平板或笔记本电脑比讲“智能手机”更容易拿高分，因为学术场景细节丰富，不容易流于“刷视频/聊天”的口水话。',
    tableSummary: {
      part1Story: '带手写笔的平板电脑：无纸化批注课件、关键词秒搜笔记、分屏阅读写作，轻便且环保。',
      listDefinePoints: '联网设备：智能手机、笔记本/平板、智能家居（音箱/摄像头）、联网可穿戴设备（智能手表）。',
      explainPoints: '分享隐私的危险：身份盗窃与金融诈骗 (identity theft & scams)、精准人肉追踪 (stalking)、数据泄露后无法彻底删除。',
      suggestPoints: '保护隐私方法：开启双因素认证 (2FA)、定期更新强密码、谨慎授予 App 定位/相册权限、避免使用未加密公共 Wi-Fi。',
      arguePoints: '科技公司该负责吗：应当承担主要技术安全责任（默认加密、反诈拦截），但个人用户的安全意识同样不可或缺。',
      c1Lexis: ['digital footprint', 'two-factor authentication', 'identity theft', 'data encryption', 'shared accountability'],
    },
    part2Questions: [
      {
        verb: 'List / Define',
        question: 'What are some devices that use the internet?',
        whatToSayBullets: ['个人移动终端：smartphones, laptops, tablets', '智能居家硬件：smart TVs, voice assistants, security cameras', '出行与穿戴：smartwatches, GPS car navigation systems'],
        modelAnswer: 'Nowadays, internet connectivity extends far beyond traditional computers. On a personal level, almost everyone relies on smartphones, laptops, and tablets for communication and study. Beyond those, the Internet of Things has connected everyday objects—such as smartwatches, smart TVs, voice-controlled home speakers, and even modern refrigerators or car navigation systems.',
        universalFrame: 'Internet-enabled devices have expanded from traditional tools like [example 1] to everyday mobile gadgets such as [example 2], and even connected household appliances like [example 3].',
      },
      {
        verb: 'Explain',
        question: 'Why might it be dangerous to share personal information online?',
        whatToSayBullets: ['财产与诈骗风险：身份证号、手机号、行程泄露易遭精准电信诈骗', '人身与名誉风险：家庭住址或实时定位被恶意追踪', '永久留痕：信息一旦上传即失去控制权 (permanent digital footprint)'],
        modelAnswer: 'Sharing sensitive personal details online exposes individuals to both financial and physical risks. Cybercriminals can exploit phone numbers, addresses, or birth dates to commit identity theft or launch convincing phishing scams. Even more concerning, once private photos or location details are uploaded to the internet, they leave a permanent digital footprint that is nearly impossible to erase completely.',
        universalFrame: 'Exposing [sensitive element] carries serious risks: financially, it leaves people vulnerable to [threat 1], and long-term, it creates [lasting consequence] that is hard to reverse.',
      },
      {
        verb: 'Suggest',
        question: 'How can internet users protect their privacy?',
        whatToSayBullets: ['账号防护：不同平台用独立强密码 + 开启双因素认证 (2FA)', '权限管理：关闭非必要定位与麦克风权限，发朋友圈屏蔽具体定位', '网络习惯：不点击陌生链接，不用无密码公共 Wi-Fi 登录网银'],
        modelAnswer: 'Users can significantly strengthen their online privacy through a few simple habits. Enabling two-factor authentication and using unique, strong passwords across accounts immediately blocks most unauthorised logins. In addition, people should regularly review app permissions to stop unnecessary location tracking, and avoid entering sensitive banking details when connected to unsecured public Wi-Fi.',
        universalFrame: 'Individuals can safeguard themselves by adopting practical security habits: technically, [action 1] adds a strong barrier, while behaviourally, [action 2] minimises unnecessary exposure.',
      },
      {
        verb: 'Argue / Speculate',
        question: 'Do you think technology companies should be responsible for online safety?',
        whatToSayBullets: ['平台主责：公司掌控代码、算法与庞大数据库，有义务默认加密并打击钓鱼账号', '用户协同：政府立法监管 + 用户保持常识警惕，多方共治才有效'],
        modelAnswer: 'Yes, I strongly believe technology companies bear the primary responsibility for online safety. Because these corporations design the platforms and profit from user data, they have the technical expertise and resources to enforce end-to-end encryption and detect fraudulent accounts. While users should certainly exercise common sense, ordinary people cannot be expected to defend against sophisticated cyberattacks alone.',
        universalFrame: 'Yes, I believe [institutions/companies] hold the primary responsibility here, since they have the resources and control to [systemic protection], even though individuals must also exercise basic caution.',
      },
    ],
  },
  {
    id: 'education',
    number: '08',
    name: 'Education',
    nameZh: '学科挑战、考试与压力管理',
    part1Prompt: 'Describe a subject that you found challenging at school.',
    part1Variants: [
      'Describe an exam or academic project you worked very hard for.',
      'Describe a teacher who helped you overcome a difficulty in a subject.',
    ],
    part1CoreAngle: '讲“高中物理 / 高等数学 (Physics / Calculus)”：公式理解抽象、初期刷题受挫，通过画概念图找规律 + 主动请教老师逆袭。',
    part1PrepNotes: [
      'Subject: High school Physics (specifically electromagnetism)',
      'Why tough: abstract concepts, connecting formulas to real problems',
      'Turning point: teacher advised visualising processes instead of rote memorising',
      'Outcome: scores improved, gained logical problem-solving mindset',
    ],
    part1Segments: [
      {
        stage: '1. Hook & Context',
        stageZh: '切题引入',
        text: 'Looking back on my secondary school years, the subject I found most intellectually challenging was definitely Physics, particularly topics like electromagnetism and mechanics.',
        keyPhrases: ['secondary school years', 'intellectually challenging', 'electromagnetism'],
      },
      {
        stage: '2. The Struggle',
        stageZh: '具体困难所在',
        text: 'Unlike subjects where memorising facts could guarantee a decent mark, Physics demanded abstract thinking and the ability to apply multiple formulas to unfamiliar real-world scenarios. At first, I made the mistake of memorising equations mechanically without grasping the underlying principles, so whenever a test question changed the setup slightly, I froze.',
        keyPhrases: ['guarantee a decent mark', 'abstract thinking', 'mechanically', 'underlying principles'],
      },
      {
        stage: '3. Turning Point & Method',
        stageZh: '破局方法',
        text: 'The turning point came when my Physics teacher suggested drawing step-by-step force diagrams before writing down a single number. I also formed a weekend study pair with a classmate so we could explain difficult concepts to each other in simple terms—because teaching someone else quickly exposes gaps in your own understanding.',
        keyPhrases: ['turning point', 'step-by-step diagrams', 'study pair', 'exposes gaps in your own understanding'],
      },
      {
        stage: '4. Reflection & Impact',
        stageZh: '升华收尾',
        text: 'Gradually, my test results climbed, and more importantly, I developed a calm, analytical mindset. Even today, that experience reminds me to prioritise deep comprehension over rote memorisation.',
        keyPhrases: ['analytical mindset', 'deep comprehension', 'rote memorisation'],
      },
    ],
    part1PivotTip: '如果你是文科生，把 “Physics” 换成 “Advanced Mathematics” 或 “Academic Essay Writing”，整套“机械记忆失败 → 理解底层逻辑 + 同伴互讲”结构照搬即可！',
    tableSummary: {
      part1Story: '高中物理（或数学/学术写作）：从死记公式失败，到画图理解底层原理+同伴互讲实现突破。',
      listDefinePoints: '考试类型：闭卷笔试 (closed-book written exams)、开卷考试、口试 (oral assessments/vivas)、实操实验考核。',
      explainPoints: '制定复习计划的意义：避免临时抱佛脚 (prevent cramming)、均衡分配弱势学科时间、掌控进度降低未知焦虑。',
      suggestPoints: '考前减压方法：番茄工作法劳逸结合、保证睡眠不熬夜、适度有氧散步、考前做全真限时模拟熟悉节奏。',
      arguePoints: '多考试 vs 多平时作业 (coursework)：平时作业+演讲更能体现真实批判思维与持续努力，减少“一考定胜负”的偶然性。',
      c1Lexis: ['rote memorisation', 'continuous assessment', 'time management', 'prevent cramming', 'holistic evaluation'],
    },
    part2Questions: [
      {
        verb: 'List / Define',
        question: 'What are some different types of exams?',
        whatToSayBullets: ['传统笔试：closed-book written tests (multiple-choice + essays)', '开卷/限时论文：open-book exams / take-home assessments', '口语与实操：oral interviews, lab practical tests'],
        modelAnswer: 'Educational institutions use several distinct exam formats depending on what skills they want to test. The most traditional type is closed-book written exams, combining multiple-choice questions with analytical essays. Beyond that, many universities employ open-book exams to test critical application rather than memory, as well as oral exams—just like this speaking interview—and practical lab assessments.',
        universalFrame: 'Depending on the learning objectives, [category] includes traditional forms like [type 1], alongside applied formats such as [type 2] and interactive ones like [type 3].',
      },
      {
        verb: 'Explain',
        question: 'Why is it important to create a study schedule for exams?',
        whatToSayBullets: ['防止拖延与突击：避免考前通宵 cramming 导致记忆混乱', '合理分配资源：给薄弱科目留出充足缓冲', '心理掌控感：清晰可见的每日任务减少迷茫恐慌'],
        modelAnswer: 'Creating a study schedule is crucial because it prevents last-minute cramming, which rarely leads to long-term retention. By breaking revision into daily blocks weeks in advance, students can allocate extra time to weaker topics without neglecting easier ones. Equally important, having a clear checklist gives students a sense of control, which dramatically lowers pre-exam panic.',
        universalFrame: 'Establishing a structured plan is vital for two reasons: academically, it prevents [negative habit] and ensures balanced coverage; psychologically, it provides a clear sense of control.',
      },
      {
        verb: 'Suggest',
        question: 'How can students deal with stress before an exam?',
        whatToSayBullets: ['规律间歇：用 45 分钟专注+10 分钟起身拉伸替代连续熬夜', '身体调节：轻度运动（散步/慢跑）与充足睡眠比多背两页书更重要', '预期管理：全真计时做一套模拟题，减少对考场未知的恐惧'],
        modelAnswer: 'To manage pre-exam stress effectively, students need to balance focused study with deliberate recovery. Studying in forty-five-minute blocks followed by short screen-free breaks keeps the brain fresh. Physical movement—such as taking a brisk twenty-minute walk outdoors—helps burn off nervous energy, and getting a full night’s sleep before the exam is far more effective than staying up all night.',
        universalFrame: 'To handle [pressure] constructively, students should pair smart pacing, like [technique 1], with physical self-care such as [technique 2] to keep their mind sharp.',
      },
      {
        verb: 'Argue / Speculate',
        question: 'Which do you think is better? More exams or more coursework?',
        whatToSayBullets: ['笔试局限：高风险偶然性强、偏重死记硬背', '作业优势：鼓励持续阅读、独立调研、团队合作且更贴近真实职场', '立场：偏向以平时作业为主、辅以适度考试防止 AI 代写'],
        modelAnswer: 'Personally, I favour placing greater emphasis on coursework rather than relying heavily on high-stakes exams. Coursework—such as essays, research projects, and presentations—encourages continuous effort, critical research, and real-world problem solving, whereas a single two-hour exam can be ruined by temporary illness or anxiety. That said, keeping a few controlled exams helps ensure academic integrity.',
        universalFrame: 'Personally, I favour [Option A] over heavy reliance on [Option B], because it rewards [deeper skill] rather than temporary performance—though keeping a small balance of [Option B] helps maintain fairness.',
      },
    ],
  },
  {
    id: 'places',
    number: '09',
    name: 'Places',
    nameZh: '地点、家乡与建筑绿地',
    recallNote: '考场高频回忆：曾考过“描述你的家乡 (Hometown)”与“建筑 (Architecture)”！',
    part1Prompt: 'Describe a place where you had a special experience.',
    part1Variants: [
      '官方样题：Describe a city that you have visited.',
      '回忆群真题：Describe your hometown / Describe an impressive building or piece of architecture.',
    ],
    part1CoreAngle: '以“苏州平江路 / 拙政园或金鸡湖畔（Suzhou: ancient architecture meets modern lakeside park）”为核心模板！既能当“特别经历的地点”，也能秒改成“参观过的城市 / 家乡 / 印象深刻的建筑”！',
    part1PrepNotes: [
      'Where: Pingjiang Road / Humble Administrator’s Garden or Jinji Lake in Suzhou',
      'What makes it special: blend of white-walled classical architecture & serene waterways',
      'The experience: evening walk after busy week, local tea house, peaceful atmosphere',
      'Why memorable: restored my inner calm & appreciation for cultural heritage',
    ],
    part1Segments: [
      {
        stage: '1. Hook & Location',
        stageZh: '地点介绍（可无缝替换家乡/城市）',
        text: 'A place where I had a truly unforgettable experience—and one that perfectly captures the charm of Suzhou—is the historic Pingjiang Road district, famous for its traditional white-walled architecture and peaceful canals.',
        keyPhrases: ['truly unforgettable experience', 'white-walled architecture', 'peaceful canals'],
      },
      {
        stage: '2. Sensory & Architectural Details',
        stageZh: '建筑与环境细节',
        text: 'What immediately strikes you upon arriving is the harmonious blend of heritage and everyday life. Narrow cobblestone alleys run alongside shaded waterways, lined with wooden teahouses, curved tiled roofs, and small independent bookshops. Unlike overcrowded tourist traps, early evening there feels remarkably authentic and unhurried.',
        keyPhrases: ['harmonious blend', 'cobblestone alleys', 'curved tiled roofs', 'authentic and unhurried'],
      },
      {
        stage: '3. The Special Experience',
        stageZh: '个人特别经历',
        text: 'I visited this neighbourhood right after finishing a particularly stressful week of university assignments. Sitting by the water with a cup of local green tea, listening to gentle background music and watching lanterns light up along the stone bridges, I felt all my academic tension gradually melt away.',
        keyPhrases: ['particularly stressful week', 'lanterns light up', 'tension gradually melt away'],
      },
      {
        stage: '4. Reflection & Wrap-up',
        stageZh: '升华收尾',
        text: 'That evening reminded me how strongly physical spaces shape our emotional wellbeing. Whenever I need a mental reset or want to show friends the cultural soul of the city, this timeless place is always my first choice.',
        keyPhrases: ['shape our emotional wellbeing', 'mental reset', 'cultural soul'],
      },
    ],
    part1PivotTip: '考场救命变体切换：①考“Hometown”：把第 1 句改成 "...in my hometown of [城市名], there is a historic neighbourhood..."；②考“Architecture”：重点放大第 2 段的 white-walled architecture, curved tiled roofs, harmonious blend with modern buildings（如东方之门或西浦中心楼）。',
    tableSummary: {
      part1Story: '苏州平江路（或金鸡湖畔）：粉墙黛瓦与小桥流水交织，期末高压后傍晚漫步喝茶彻底治愈身心（可秒变家乡/建筑题）。',
      listDefinePoints: '苏州名胜：古典园林（拙政园 Humble Administrator’s Garden）、平江路历史街区、金鸡湖与苏州博物馆（贝聿铭设计建筑）。',
      explainPoints: '城市绿地公园的意义：吸收二氧化碳改善微气候 (urban heat island)、提供免费社交与运动空间、显著缓解都市人心理焦虑。',
      suggestPoints: '维护绿地：自觉带走垃圾不踩踏草坪、参与社区植树/护绿志愿活动、通过城市规划法规保护现有公园不被商业开发吞并。',
      arguePoints: '是否应限制城市建筑数量：应当适度控制高密度开发（保留通风廊道与公共绿地），而非一刀切禁止建设，因为人口住房需求也需满足。',
      c1Lexis: ['cultural heritage', 'urban green spaces', 'architectural harmony', 'urban heat island', 'sustainable planning'],
    },
    part2Questions: [
      {
        verb: 'List / Define',
        question: 'What are some famous places in Suzhou?',
        whatToSayBullets: ['古典园林：Humble Administrator’s Garden (拙政园) 等 UNESCO 遗产', '文化建筑：Suzhou Museum (贝聿铭设计，古典与现代融合)', '现代地标：Jinji Lake & Suzhou Center (金鸡湖现代化天际线)'],
        modelAnswer: 'Suzhou is renowned for seamlessly combining ancient heritage with modern urban design. Historically, its UNESCO-listed classical gardens—such as the Humble Administrator’s Garden—and the Suzhou Museum designed by I. M. Pei attract visitors from across the globe. On the modern side, Jinji Lake in Suzhou Industrial Park offers a vibrant skyline, lakeside parks, and contemporary cultural venues.',
        universalFrame: 'This city is best known for blending tradition with modernity: on the historical side, landmarks like [place 1 & 2] stand out, while contemporary areas such as [place 3] showcase rapid development.',
      },
      {
        verb: 'Explain',
        question: 'Why are parks and green spaces important in cities?',
        whatToSayBullets: ['生态净化：吸附粉尘、吸收碳排放、缓解城市热岛效应', '身心健康：提供免费慢跑骑行场地，降低都市生活压抑感', '社区连接：老人、孩子与上班族共享的包容性公共空间'],
        modelAnswer: 'Urban parks act as the lungs of a city, both ecologically and socially. Environmentally, trees filter air pollutants, cool down concrete neighbourhoods during hot summers, and preserve local biodiversity. Socially, green spaces provide free, accessible places for residents of all ages to exercise, walk their dogs, and reconnect with nature, which significantly reduces urban stress.',
        universalFrame: 'These spaces are indispensable on both environmental and social fronts: ecologically, they help [environmental benefit], while for residents, they provide an accessible sanctuary for [health/social benefit].',
      },
      {
        verb: 'Suggest',
        question: 'How can people help to maintain green spaces and parks?',
        whatToSayBullets: ['日常文明：做到“无痕游园”（不乱扔垃圾、不折花木、遛狗牵绳）', '志愿参与：参加周末公园清洁日或社区植树护绿行动', '公众监督：爱护公共座椅设施，发现破坏及时向管理处反馈'],
        modelAnswer: 'Maintaining public parks relies heavily on everyday civic responsibility. At the most basic level, visitors should follow a "leave no trace" mindset—taking their litter home, staying on designated pathways, and keeping pets under control. Beyond personal habits, residents can join weekend community clean-up drives or volunteer for local tree-planting initiatives.',
        universalFrame: 'Preserving [shared resource] begins with everyday personal responsibility, such as [simple habit], and can be strengthened through collective community efforts like [volunteer action].',
      },
      {
        verb: 'Argue / Speculate',
        question: 'Do you think governments should limit the number of buildings in cities?',
        whatToSayBullets: ['支持适度限制：防止交通瘫痪、绿地消失与“混凝土森林”压抑感', '反对一刀切：城市人口增长需要保障房与公共设施', '核心结论：与其限制“数量”，不如严格规划“密度与绿地配比”（如建垂直绿化/保护公园红线）'],
        modelAnswer: 'Rather than imposing a strict cap on the total number of buildings, I believe governments should strictly regulate building density and protect green-space ratios. Growing cities still need affordable housing and schools, so halting construction altogether is unrealistic. However, enforcing height limits near historic districts and requiring developers to include parks ensures cities remain liveable rather than turning into concrete jungles.',
        universalFrame: 'Rather than imposing an outright ban or strict cap, I believe authorities should focus on smart regulation—balancing [practical need like housing] with strict protections for [liveability/heritage].',
      },
    ],
  },
  {
    id: 'change',
    number: '10',
    name: 'Change',
    nameZh: '人生变迁与现代交通',
    recallNote: '考场高频回忆：群里同学实测刚考过 Change！务必熟练！',
    part1Prompt: 'Describe a change that happened during your life.',
    part1Variants: [
      'Describe a positive change in your lifestyle or city in recent years.',
      'Describe a transition from high school to university.',
    ],
    part1CoreAngle: '讲“离开家乡来到新城市读大学（独立生活+跨省高铁/城市地铁出行方式的巨变）”。既完美切中个人成长改变，又顺带埋下 Part 2 现代交通的伏笔！',
    part1PrepNotes: [
      'Change: Moving from my hometown to live independently at university',
      'Before: lived with parents, relied on family, rigid daily routine',
      'After: manage finances, navigate new city via metro/high-speed rail, self-directed study',
      'Impact: became adaptable, resilient, broadened horizons',
    ],
    part1Segments: [
      {
        stage: '1. Hook & Context',
        stageZh: '变化引出',
        text: 'One of the most transformative changes in my life happened just a few months ago when I left my hometown to live independently and begin my university studies in a new city.',
        keyPhrases: ['most transformative changes', 'live independently', 'begin my university studies'],
      },
      {
        stage: '2. Before vs. After Contrast',
        stageZh: '前后对比（得分关键）',
        text: 'Previously, my daily life was highly predictable: my parents took care of meals and household chores, and my routine revolved entirely around high school textbooks. Almost overnight, I had to manage my own budget, coordinate my own academic deadlines, and navigate a much larger city using the metro and high-speed rail.',
        keyPhrases: ['highly predictable', 'revolved entirely around', 'almost overnight', 'manage my own budget'],
      },
      {
        stage: '3. Challenges & Adaptation',
        stageZh: '适应过程',
        text: 'Naturally, the transition was not effortless. During the first couple of weeks, I experienced moments of homesickness and felt unsure about balancing social activities with demanding coursework. Gradually, however, building a consistent weekly schedule and connecting with supportive classmates helped me find my footing.',
        keyPhrases: ['transition was not effortless', 'moments of homesickness', 'find my footing'],
      },
      {
        stage: '4. Reflection & Wrap-up',
        stageZh: '升华收尾',
        text: 'Looking back, this shift taught me that real personal growth rarely happens in comfort. Stepping into an unfamiliar environment has made me far more adaptable, self-reliant, and excited for future challenges.',
        keyPhrases: ['real personal growth', 'unfamiliar environment', 'adaptable, self-reliant'],
      },
    ],
    part1PivotTip: '如果问“城市近年来的变化”，可以改口聊“高架桥与地铁网络/共享单车普及”，直接把 Part 2 的素材搬到 Part 1！',
    tableSummary: {
      part1Story: '离开家乡到异地读大学独立生活：从父母包办到自主管理预算、时间与乘坐地铁高铁穿梭城市，学会适应与独立。',
      listDefinePoints: '现代交通：高铁 (high-speed rail)、城市地铁、电动汽车 (EVs)、共享单车 (bike-sharing schemes)。',
      explainPoints: '如何改善城市：大幅缩短通勤耗时 (slash commute times)、缓解路面拥堵、连接偏远郊区促进经济就业流动。',
      suggestPoints: '兼顾环保的举措：大力补贴公共交通与电动公交、建设安全连贯的自行车道、收取拥堵费用于植树或新能源研发。',
      arguePoints: '是否应禁止私家车进城：市中心核心区可设无车步行区，但全市“一刀切禁车”不可行（考虑老人出行、应急与郊区覆盖不足）。',
      c1Lexis: ['public transit network', 'traffic congestion', 'electric mobility', 'urban connectivity', 'gradual transition'],
    },
    part2Questions: [
      {
        verb: 'List / Define',
        question: 'What are some modern types of transportation?',
        whatToSayBullets: ['轨道骨干：high-speed rail (高铁), automated urban metro systems', '绿色微出行：electric vehicles (EVs), app-based shared bicycles', '新兴探索：autonomous shuttle buses / electric scooters'],
        modelAnswer: 'Modern transportation offers travellers far cleaner and faster options than in the past. Between cities, high-speed rail networks have revolutionised medium-distance travel. Within urban areas, residents commonly rely on extensive underground metro lines, electric buses, and app-based shared bicycles for the "last mile" of their commute, alongside a rapid shift towards private electric vehicles.',
        universalFrame: 'Today’s [systems/options] cover multiple layers of need: for long distances we rely on [example 1], while daily urban movement is powered by [example 2] and eco-friendly options like [example 3].',
      },
      {
        verb: 'Explain',
        question: 'How have those types of transportation improved cities?',
        whatToSayBullets: ['效率提升：准点不受堵车影响，缩短早晚高峰通勤时间', '空间拓展：把郊区与市中心连通，缓解中心区高房价压力', '空气改善：电动化与集约出行减少尾气排放'],
        modelAnswer: 'First and foremost, reliable metro and rail networks have drastically reduced commuting times and eased road congestion, making cities much more productive. Moreover, high-speed transit connects suburban neighbourhoods to city centres, which spreads economic opportunities and makes housing more affordable. Finally, switching to electric buses and shared bikes directly lowers urban air and noise pollution.',
        universalFrame: 'These advancements have transformed [setting] in three clear ways: boosting efficiency by [benefit 1], expanding accessibility to [benefit 2], and reducing [negative impact].',
      },
      {
        verb: 'Suggest',
        question: 'How can governments protect the environment while improving transport systems?',
        whatToSayBullets: ['公交优先与清洁能源：车队全面电动化、票价补贴吸引私家车主弃车乘地铁', '慢行基础设施：规划有护栏的自行车专用道与阴凉步行道', '政策引导：市中心收拥堵费反哺环保公交建设'],
        modelAnswer: 'Governments can align transport expansion with sustainability by prioritising clean public transit over wider highways. Replacing diesel buses with electric fleets, building protected bike lanes, and keeping metro fares affordable naturally encourages people to leave cars at home. Authorities can also introduce congestion charges in crowded city centres and reinvest that revenue into renewable energy infrastructure.',
        universalFrame: 'Governments can strike this balance by prioritising [sustainable option] over [polluting option], while using smart incentives such as [policy] to shift public behaviour.',
      },
      {
        verb: 'Argue / Speculate',
        question: 'Do you think private vehicles (such as cars) should be banned in cities?',
        whatToSayBullets: ['绝对禁令不现实：残疾人、老人、夜间急救及公交未覆盖郊区仍刚需汽车', '折中智慧方案：在历史老街或最拥堵商圈设“无车步行区”，其余区域推广电动车与拥堵费调控'],
        modelAnswer: 'A complete citywide ban on private cars seems unrealistic, as elderly residents, families with young children, and people living in poorly connected suburbs still genuinely depend on them. Instead, I support creating car-free pedestrian zones in historic centres and busy shopping districts while upgrading public transport. Combining restricted core zones with affordable metro networks achieves cleaner air without sacrificing essential mobility.',
        universalFrame: 'An absolute citywide ban goes too far and would unfairly affect [vulnerable/dependent groups]. A smarter compromise is to restrict [problem] in [specific core zones] while providing better alternatives elsewhere.',
      },
    ],
  },
];
