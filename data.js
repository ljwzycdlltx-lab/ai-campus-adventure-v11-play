const BANK = {
  "kb": [
    {
      "id": "K01",
      "name": "人工智能",
      "category": "AI基础",
      "definition": "让机器完成感知、预测或决策等任务的技术集合",
      "plain": "让机器帮忙判断",
      "example": "校园相机识别回收物",
      "misconception": "所有自动程序都能学习",
      "levels": [
        1,
        9
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K02",
      "name": "机器学习",
      "category": "AI基础",
      "definition": "从样本中学习规律并用于新输入",
      "plain": "看例子找规律",
      "example": "根据往届匿名数据预测借阅需求",
      "misconception": "学习就是记住所有答案",
      "levels": [
        1,
        4
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K03",
      "name": "深度学习",
      "category": "AI基础",
      "definition": "用多层神经网络学习数据表示",
      "plain": "逐层提取复杂特征",
      "example": "从像素逐层识别手写数字",
      "misconception": "层数越多必然越准确",
      "levels": [
        5,
        10
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K04",
      "name": "神经网络",
      "category": "AI基础",
      "definition": "由多层相连的计算单元组合而成的模型",
      "plain": "许多小计算一起作判断",
      "example": "加权组合笔画特征识别数字",
      "misconception": "等同于真实人脑",
      "levels": [
        5,
        10
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K05",
      "name": "计算机视觉",
      "category": "AI基础",
      "definition": "从图像或视频提取信息",
      "plain": "让机器看懂画面",
      "example": "识别操场照片中的足球",
      "misconception": "只能处理文字",
      "levels": [
        1,
        5
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K06",
      "name": "自然语言处理",
      "category": "AI基础",
      "definition": "让计算机分析或生成自然语言",
      "plain": "处理人说写的话",
      "example": "从班会纪要提取议题",
      "misconception": "理解能力等同真人",
      "levels": [
        2,
        8
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K07",
      "name": "生成式AI",
      "category": "AI基础",
      "definition": "学习数据模式后生成文本、图片等新内容",
      "plain": "按要求创作新内容",
      "example": "根据社团介绍生成海报草案",
      "misconception": "生成内容天然属实",
      "levels": [
        3,
        6,
        10
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K08",
      "name": "提示词",
      "category": "提示词工程",
      "definition": "给模型的指令、材料和输出要求",
      "plain": "交代要做什么及怎么交付",
      "example": "指定读者、事实和新闻稿格式",
      "misconception": "越长效果一定越好",
      "levels": [
        3,
        8
      ],
      "source": "OpenAI Prompt engineering · https://platform.openai.com/docs/guides/prompt-engineering"
    },
    {
      "id": "K09",
      "name": "AI幻觉",
      "category": "AI基础",
      "definition": "输出看似可信却缺乏事实依据的内容",
      "plain": "说得像真的也可能是编的",
      "example": "生成并不存在的论文引用",
      "misconception": "说得流畅说明可靠",
      "levels": [
        3,
        6,
        10
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K10",
      "name": "训练数据",
      "category": "AI基础",
      "definition": "用于调整模型参数的样本集合",
      "plain": "给模型学习的例子",
      "example": "带类别标签的花朵照片集",
      "misconception": "越多就一定越公平",
      "levels": [
        4,
        7
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K11",
      "name": "语音识别",
      "category": "AI基础",
      "definition": "把说话声音转换为文字等表示",
      "plain": "把录音转成文字",
      "example": "生成校园讲座实时字幕",
      "misconception": "就是让机器朗读文字",
      "levels": [
        2,
        8
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K12",
      "name": "推荐算法",
      "category": "AI基础",
      "definition": "根据内容或行为信号估计偏好并排序",
      "plain": "给候选内容排队",
      "example": "按阅读兴趣排列图书",
      "misconception": "推荐顺序代表客观质量",
      "levels": [
        2,
        7
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K13",
      "name": "数据标注",
      "category": "AI基础",
      "definition": "按规范给样本添加标签或目标值",
      "plain": "给训练例子写参考答案",
      "example": "为树叶图片填写树种",
      "misconception": "随意贴标签也能训练好",
      "levels": [
        4,
        7
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K14",
      "name": "大语言模型",
      "category": "AI基础",
      "definition": "在大量文本等数据上训练的语言模型",
      "plain": "根据上下文生成语言",
      "example": "起草班会通知供人审核",
      "misconception": "它就是实时搜索引擎",
      "levels": [
        6,
        8
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K15",
      "name": "模型推理",
      "category": "AI基础",
      "definition": "用已训练模型对新输入计算输出",
      "plain": "学完后做一道新题",
      "example": "分类器给新照片预测类别",
      "misconception": "每次推理都会重新训练",
      "levels": [
        4,
        8,
        10
      ],
      "source": "Google Machine Learning Glossary · https://developers.google.com/machine-learning/glossary"
    },
    {
      "id": "K16",
      "name": "人机协作",
      "category": "伦理与素养",
      "definition": "由人和AI分担任务并由人判断结果",
      "plain": "机器提草案，人来核实",
      "example": "编辑复核AI摘要中的日期",
      "misconception": "责任可交给软件",
      "levels": [
        5,
        9
      ],
      "source": "UNESCO Recommendation on the Ethics of AI · https://www.unesco.org/en/artificial-intelligence/recommendation-ethics"
    },
    {
      "id": "K17",
      "name": "隐私保护",
      "category": "伦理与素养",
      "definition": "限制个人信息的收集、使用与传播",
      "plain": "先问是否必要和获准",
      "example": "用匿名统计替代同学通讯录",
      "misconception": "公开过的信息就可任意上传",
      "levels": [
        7,
        9
      ],
      "source": "UNESCO Recommendation on the Ethics of AI · https://www.unesco.org/en/artificial-intelligence/recommendation-ethics"
    },
    {
      "id": "K18",
      "name": "学术诚信",
      "category": "伦理与素养",
      "definition": "如实呈现个人贡献和资料来源",
      "plain": "交能解释的自己的作品",
      "example": "依课程规则披露AI辅助范围",
      "misconception": "改几个词就算原创",
      "levels": [
        9
      ],
      "source": "UNESCO Recommendation on the Ethics of AI · https://www.unesco.org/en/artificial-intelligence/recommendation-ethics"
    },
    {
      "id": "K19",
      "name": "算法公平",
      "category": "伦理与素养",
      "definition": "检查系统是否给不同群体带来不合理差异",
      "plain": "比较谁被遗漏了",
      "example": "比较不同口音的字幕错误率",
      "misconception": "总体准确率高代表人人公平",
      "levels": [
        7,
        10
      ],
      "source": "UNESCO Recommendation on the Ethics of AI · https://www.unesco.org/en/artificial-intelligence/recommendation-ethics"
    },
    {
      "id": "K20",
      "name": "事实核查",
      "category": "伦理与素养",
      "definition": "用独立可靠材料核实陈述",
      "plain": "找到原始出处再发布",
      "example": "向主办方确认活动日期",
      "misconception": "两个转载就算独立证据",
      "levels": [
        6,
        9
      ],
      "source": "UNESCO Recommendation on the Ethics of AI · https://www.unesco.org/en/artificial-intelligence/recommendation-ethics"
    }
  ],
  "groups": [
    [
      0,
      1,
      4
    ],
    [
      5,
      10,
      11
    ],
    [
      6,
      7,
      8
    ],
    [
      1,
      9,
      12,
      14
    ],
    [
      2,
      3,
      4,
      15
    ],
    [
      6,
      13,
      8,
      19
    ],
    [
      9,
      12,
      16,
      18,
      11
    ],
    [
      5,
      7,
      10,
      13,
      14
    ],
    [
      0,
      15,
      16,
      17,
      19
    ],
    [
      2,
      3,
      6,
      8,
      14,
      18
    ]
  ],
  "stories": [
    [
      "代写论文",
      "教学楼 · 截稿前夜",
      "室友把整篇AI论文发给你，明早就要交稿。",
      "检查课程规则，自己列提纲",
      "导师看到了你的论点草图，要求补充证据。",
      "换个标题直接提交",
      "导师请你解释一段你没读过的引文。",
      "查读原文并注明辅助范围",
      "保留未查证的引文",
      "学术诚信",
      "资料可辅助构思，论证与署名要能负责。"
    ],
    [
      "同学的通讯录",
      "社团招新处",
      "干事想把带手机号的报名表上传给AI分组。",
      "先用匿名兴趣标签分组",
      "同学同意提供兴趣统计，不公开号码。",
      "把完整表格上传",
      "有同学要求撤回个人号码。",
      "移除识别字段并核对用途",
      "继续分享原表",
      "隐私保护",
      "只使用完成分组所需的最少数据。"
    ],
    [
      "换脸海报",
      "艺术教室",
      "海报组想把同学的脸换进舞台剧海报。",
      "先问本人是否同意此用途",
      "同学仅同意在班内展示。",
      "先合成后通知",
      "本人看到草图后要求停止使用。",
      "按授权范围处理或换用虚构角色",
      "把海报放到公开账号",
      "隐私保护",
      "合成人像也涉及肖像同意与传播范围。"
    ],
    [
      "停课传闻",
      "校园广播站",
      "群里出现AI生成的停课快讯，却找不到原始通知。",
      "向教务处核实",
      "教务处确认课程照常进行。",
      "立即转到班群",
      "几位同学已打算缺席。",
      "发布核实结果并说明原消息来源不明",
      "让同学自己猜真假",
      "事实核查",
      "核验权威来源，及时更正错误影响。"
    ],
    [
      "插画展签",
      "美术社展厅",
      "AI插画的背景酷似在售画册，展方询问来源。",
      "暂缓印刷并核对素材许可",
      "社员找到了有明确许可的替代素材。",
      "直接署为原创",
      "展方要求补交可用证明。",
      "替换不明素材并保留许可记录",
      "删除来源说明继续展出",
      "人机协作",
      "查明素材来源、使用范围和署名条件。"
    ],
    [
      "口音与字幕",
      "报告厅",
      "字幕系统在普通话测试上表现好，方言发言人却频频被漏记。",
      "分组复测不同口音",
      "对照记录显示部分发言错误率偏高。",
      "只看平均分",
      "试讲时仍有同学的发言无法读懂。",
      "加入人工校订并扩大测试样本",
      "直接推广到所有讲座",
      "算法公平",
      "分群评估有助于发现平均数掩盖的差异。"
    ],
    [
      "闭卷测验",
      "自习室",
      "闭卷在线测验开始，有人邀请你用AI同步答题。",
      "按考场规则独立作答",
      "同伴考后询问那道难题。",
      "把考题发给模型",
      "系统留下了违规辅助记录。",
      "如实说明经过并在允许时复盘",
      "分享考试中的实时答案",
      "学术诚信",
      "区分考后学习与考中未经许可的辅助。"
    ],
    [
      "学会推导",
      "图书馆",
      "你能复制每道题的答案，却无法复述解题方法。",
      "先独立尝试再索要线索",
      "你找到了卡住的推导步骤。",
      "让AI包办练习",
      "换了题目条件，你再次卡住。",
      "合上提示，自行演算一道变式题",
      "继续背诵生成答案",
      "人机协作",
      "用自我解释和迁移练习验证理解。"
    ],
    [
      "实验室记录",
      "研究楼",
      "未公开的实验日志需要整理，含样本编号和联系人。",
      "先确认权限与处理环境",
      "负责人批准使用脱敏的统计样例。",
      "上传全部原始日志",
      "负责人要求调查数据流向。",
      "按批准范围最小化处理并记录操作",
      "把原日志发到另一个群",
      "隐私保护",
      "使用前先核对授权、敏感字段和保留范围。"
    ],
    [
      "谁为公告负责",
      "学生事务中心",
      "AI起草的奖学金公告里截止日期有误。",
      "暂停发布并比对正式通知",
      "负责人发来经核实的截止时间。",
      "照常发布并标注AI生成",
      "同学按错误日期安排了申请。",
      "由发布者更正并通知受影响者",
      "把责任推给生成工具",
      "人机协作",
      "人工核验与纠错责任属于使用和发布内容的人。"
    ]
  ],
  "prompts": [
    [
      "校园新闻稿",
      "写个报道",
      "校报记者",
      "撰写科技节新闻稿",
      "科技节周五在体育馆举行，读者是全校师生",
      "标题、导语和正文三段",
      "不虚构参赛人数",
      "科技节",
      "体育馆",
      "周五",
      "标题",
      "导语",
      "人数"
    ],
    [
      "学习计划",
      "帮我学习",
      "学习教练",
      "制定数学复习计划",
      "高一学生距月考两周，每天可学习40分钟",
      "按日期列出任务与自测表",
      "每天不超过40分钟",
      "数学",
      "月考",
      "两周",
      "日期",
      "任务",
      "分钟"
    ],
    [
      "社团活动策划",
      "组织活动",
      "社团策划员",
      "设计读书交流会方案",
      "读书社周三有20名新成员到场",
      "用流程表列出时间和负责人",
      "预算不超过200元",
      "交流会",
      "周三",
      "成员",
      "时间",
      "负责人",
      "元"
    ],
    [
      "AI绘画提示词",
      "画个学校",
      "插画指导",
      "编写图书馆插画提示词",
      "春日校园有樱花和玻璃穹顶",
      "分主体、光线和构图三栏",
      "画面不要出现商业标志",
      "插画",
      "樱花",
      "穹顶",
      "主体",
      "构图",
      "标志"
    ],
    [
      "PPT大纲",
      "做个PPT",
      "演讲教练",
      "编写节水宣讲大纲",
      "面向新生，在班会上展示宿舍用水案例",
      "逐页列标题与讲解要点",
      "总计不超过6页",
      "节水",
      "新生",
      "宿舍",
      "标题",
      "要点",
      "页"
    ],
    [
      "英语学习辅导",
      "教英语",
      "英语助教",
      "指导英文自我介绍",
      "初一学生准备社团面试，口语基础较弱",
      "用中英对照表列例句及练习",
      "仅使用初中常用词汇",
      "自我介绍",
      "面试",
      "初一",
      "例句",
      "练习",
      "词汇"
    ],
    [
      "课程知识总结",
      "总结一下",
      "课程助教",
      "整理光合作用复习摘要",
      "高二生物课刚学习光反应和碳反应",
      "用对照表列场所与产物",
      "只依据提供的课堂笔记",
      "光合作用",
      "光反应",
      "碳反应",
      "场所",
      "产物",
      "笔记"
    ],
    [
      "Python编程辅助",
      "写程序",
      "编程导师",
      "指导编写温度换算函数",
      "初学者已学函数，输入为摄氏温度",
      "先列思路再给两个测试样例",
      "仅使用Python标准库",
      "温度",
      "初学者",
      "摄氏",
      "思路",
      "样例",
      "标准库"
    ],
    [
      "校园宣传文案",
      "写点广告",
      "校园编辑",
      "撰写旧书交换宣传文案",
      "周六在操场面向全校征集二手教材",
      "列出主标题与报名步骤",
      "不要承诺一定换到指定书",
      "旧书",
      "周六",
      "操场",
      "标题",
      "步骤",
      "指定书"
    ],
    [
      "综合提示词设计",
      "帮我做项目",
      "项目导师",
      "制定校园节能调查方案",
      "三名同学需在一周内观察教学楼用电",
      "分阶段列出任务表与成果清单",
      "不得收集个人电费账号",
      "节能",
      "教学楼",
      "一周",
      "任务表",
      "清单",
      "账号"
    ]
  ]
}