import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, User, Award, ChevronRight, RefreshCw, Lock, BookOpen, AlertTriangle, ShieldAlert, Sparkles, Calendar, DollarSign, BadgeCheck, XCircle, TrendingUp, Activity, Clock, Skull, Trophy } from 'lucide-react';

// ==========================================
// 1. 全局配置与样式
// ==========================================

const SLOGANS = [
  "决战开门红，誓夺第一名！",
  "今日不努力，明日没饭吃！",
  "全员营销，颗粒归仓！",
  "没有借口，只有执行！",
  "将合规意识内化于心，外化于行！",
  "谁砸行的牌子，行党委就砸谁的饭碗！",
  "既要，又要，还要，更要！",
  "在这个赛道上，我们要形成闭环，打出组合拳！"
];

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700;900&display=swap');
    .font-serif-sc { font-family: 'Noto Serif SC', serif; }
    
    @keyframes marquee { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
    .animate-marquee { animation: marquee 30s linear infinite; }
    
    @keyframes stampIn {
      0% { opacity: 0; transform: translate(-50%, -50%) scale(3); }
      70% { opacity: 1; transform: translate(-50%, -50%) scale(0.9) rotate(-15deg); }
      100% { opacity: 0.9; transform: translate(-50%, -50%) scale(1) rotate(-12deg); }
    }
    .animate-stamp { animation: stampIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }

    @keyframes confetti {
      0% { transform: translateY(0) rotate(0deg); opacity: 1; }
      100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
    .confetti-piece { position: absolute; width: 10px; height: 10px; animation: confetti 3s ease-out forwards; }
    
    .paper-texture { background-image: url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%239C92AC' fill-opacity='0.05' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E"); }
    
    .crt-scanline {
      background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.02) 50%, rgba(0,0,0,0.02));
      background-size: 100% 4px;
    }

    .trait-shine {
      background: linear-gradient(45deg, rgba(255,255,255,0) 40%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0) 60%);
      background-size: 200% 200%;
      animation: shine 3s infinite;
    }
    @keyframes shine { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

    /* Rarity Borders */
    .border-UR { border-color: #d97706; box-shadow: 0 0 15px rgba(217, 119, 6, 0.4); background: linear-gradient(to bottom right, #fffbeb, #fef3c7); }
    .border-SSR { border-color: #dc2626; box-shadow: 0 0 10px rgba(220, 38, 38, 0.3); background: linear-gradient(to bottom right, #fef2f2, #fee2e2); }
    .border-SR { border-color: #7c3aed; background: linear-gradient(to bottom right, #faf5ff, #f3e8ff); }
    .border-R { border-color: #2563eb; background: #eff6ff; }
    .border-N { border-color: #9ca3af; background: #f9fafb; }
  `}</style>
);

// 职业路径
const CAREER_TRACKS = {
  common: [
    { level: 0, title: '综合柜员', reqKpi: 0, reqPol: 0, salary: '3,000', desc: '卑微的现金窗口操作员，主要任务是数钱、憋尿和挨骂。' }
  ],
  frontline: [
    { level: 1, title: '理财经理', reqKpi: 300000, reqPol: 20, salary: '8,000 + 提成', desc: '走出玻璃窗，开始在大街上拉存款、卖理财。' },
    { level: 2, title: '网点主任', reqKpi: 1000000, reqPol: 60, salary: '18,000 + 绩效', desc: '诸侯。掌管网点生杀大权，既要向上管理，又要向下压榨。' },
    { level: 3, title: '支行行长', reqKpi: 5000000, reqPol: 100, salary: '35,000 + 分红', desc: '封疆大吏。主要工作是开会、站队和分配指标。' }
  ],
  admin: [
    { level: 1, title: '机关借调人员', reqKpi: 0, reqPol: 40, salary: '5,000 (无编制)', desc: '没有编制的苦力，每天写材料到凌晨，也是背锅侠。' },
    { level: 2, title: '部门科长', reqKpi: 200000, reqPol: 80, salary: '15,000 + 稳岗', desc: '掌握了“推诿扯皮”的核心科技，擅长挑网点的毛病。' },
    { level: 3, title: '部门总经理', reqKpi: 1000000, reqPol: 150, salary: '30,000 + 年金', desc: '制定规则的人。一句话就能让全行忙活一个月。' }
  ]
};

// 天赋池
const TRAIT_POOL = [
  { id: 'ur1', name: '总行关系户', type: 'UR', weight: 2, desc: '姨夫是总行副行长。合规风险极大降低，几乎免疫开除。', styleClass: 'text-yellow-900 border-UR' },
  { id: 'ur2', name: '财阀私生子', type: 'UR', weight: 2, desc: '自带千万资源进组。KPI 进度条永远是满的。', styleClass: 'text-yellow-900 border-UR' },
  { id: 'ssr1', name: '吸储锦鲤', type: 'SSR', weight: 8, desc: '长得喜庆。随机事件中获得存款概率及金额翻倍。', styleClass: 'text-red-900 border-SSR' },
  { id: 'ssr2', name: '厅局风穿搭', type: 'SSR', weight: 8, desc: '天生领导相。政治觉悟初始极高，机关线如鱼得水。', styleClass: 'text-red-900 border-SSR' },
  { id: 'ssr3', name: '黑化强三倍', type: 'SSR', weight: 8, desc: '良心泯灭。违规操作收益翻倍，但合规扣分也翻倍。', styleClass: 'text-red-900 border-SSR' },
  { id: 'sr1', name: '笔杆子成精', type: 'SR', weight: 15, desc: '写材料神器。应对行政类事件成功率大幅提升。', styleClass: 'text-purple-900 border-SR' },
  { id: 'sr2', name: '酒神体质', type: 'SR', weight: 15, desc: '应酬事件不扣心情，反而增加心情。', styleClass: 'text-purple-900 border-SR' },
  { id: 'sr3', name: '甩锅大师', type: 'SR', weight: 15, desc: '遇到扣分事件，有概率无损转移给同事。', styleClass: 'text-purple-900 border-SR' },
  { id: 'r1', name: '特种兵身体', type: 'R', weight: 25, desc: '精力充沛。心情上限大幅提升，耐造。', styleClass: 'text-blue-900 border-R' },
  { id: 'r2', name: 'Excel仙人', type: 'R', weight: 25, desc: '数据处理快。处理报表不扣心情。', styleClass: 'text-blue-900 border-R' },
  { id: 'n1', name: '背锅侠', type: 'N', weight: 35, desc: '老实人。心情上限-20，初始合规分+10。', styleClass: 'text-gray-700 border-N' },
  { id: 'n2', name: '摸鱼达人', type: 'N', weight: 35, desc: '心态好。心情恢复快，但KPI获取降低10%。', styleClass: 'text-gray-700 border-N' },
];

// ==========================================
// 2. 动态情景库 (Expanded Scenarios)
// ==========================================

const EVENT_TEMPLATES = {
  // --- 柜员期 (Common) ---
  common: [
    {
      title: "关于客户大闹营业厅的处理",
      desc: "一位暴躁的大妈因为排队时间太长，在前台拍桌子：“你们这帮坐柜台的动作能不能快点？是不是在里面偷懒？”\n此时，监控正好对着你的脸，行长也在楼上看着监控。",
      baseOptions: [
        { text: "卑微道歉：“阿姨您消消气，我这就给您办。” (扣心情)", type: "safe", kpi: 0, sanity: -10, pol: 0, risk: 0, result: "大妈骂骂咧咧地办完了业务，你感觉尊严扫地。" },
        { text: "按章办事：按下呼叫器叫保安把人架走 (合规检定)", type: "check_pol", difficulty: 40, kpi: 0, sanity: 5, pol: -5, risk: 0, successResult: "保安把人架走了，行长虽然没说什么，但觉得你处理得当。", failResult: "大妈躺在地上撒泼，事情闹大了，行长把你骂了一顿。" },
        { text: "巧妙回怼：“阿姨，系统在转圈我也没办法呀。” (觉悟检定)", type: "check_pol", kpi: 0, sanity: 15, pol: 0, risk: -5, difficulty: 30 }
      ],
      specialOptions: [
        { reqTrait: 'r4', text: "【嗓门大】比她声音还大：“喊什么喊！再喊报警了！”", type: "win", kpi: 0, sanity: 20, pol: -10, risk: 5, result: "大妈被你的气势震慑住了，乖乖排队去了。" },
        { reqTrait: 'n1', text: "【背锅侠】默默忍受，甚至给她倒了一杯水", type: "safe", kpi: 0, sanity: -20, pol: 5, risk: 0, result: "大妈喝了水气消了，临走时说你是这里唯一的好人。" }
      ]
    },
    {
      title: "关于'神秘人'暗访的紧急通报",
      desc: "大堂经理在群里发疯：'有戴鸭舌帽的神秘人进来了！所有人立刻起立，露出八颗牙齿！' 你正在数钱，手里还拿着盒饭。",
      baseOptions: [
        { text: "立刻扔掉盒饭，起立假笑 (食物浪费，心情-10)", type: "safe", kpi: 0, sanity: -10, pol: 5, risk: 0, result: "你笑得比哭还难看，但好歹混过去了。神秘人给你记了个'仪表不整'。" },
        { text: "不管他，继续吃，饿死了 (硬刚)", type: "gamble", successRate: 0.2, kpi: 0, sanity: 20, pol: -20, risk: 0, successResult: "神秘人竟然没看见你！天选之子！", failResult: "全行通报批评：某柜员在营业时间公然进食，扣绩效2000！" }
      ],
      specialOptions: [
        { reqTrait: 'ssr2', text: "【厅局风】淡定地走过去问：'同志，哪个单位的？' (气场压制)", type: "win", kpi: 0, sanity: 10, pol: 20, risk: 0, result: "神秘人被你的气场震慑，以为你是总行微服私访的领导，吓跑了。" }
      ]
    },
    {
      title: "关于ETC任务指标的最后通牒",
      desc: "行长在晨会上拍桌子：'今天每人必须装5个ETC！装不完不许下班！去高速路口拦车也要给我装满！'",
      baseOptions: [
        { text: "去高速路口吸尾气拦车 (体力活)", type: "safe", kpi: 5000, sanity: -30, pol: 5, risk: 0, result: "你像个交警一样拦了一天车，脸都黑了，终于凑够了5个。" },
        { text: "自掏腰包给亲戚办，贴钱求人 (破财免灾)", type: "safe", kpi: 5000, sanity: -5, pol: 0, risk: 0, result: "你花了500块发红包，终于在家族群里求到了5个名额。七大姑八大姨夸你'有出息'。" }
      ],
      specialOptions: [
        { reqTrait: 'n2', text: "【摸鱼达人】去车库把行长的车给办了", type: "gamble", successRate: 0.5, kpi: 1000, sanity: 10, pol: -10, risk: 0, successResult: "行长竟然忘了自己办没办，稀里糊涂签字了。", failResult: "行长发现你拿他冲指标，让你去金库数硬币一个月。" }
      ]
    },
    {
      title: "关于VIP客户插队的请示",
      desc: "一个开着豪车的VIP客户直接走到窗口，把卡甩进来：“我有急事，先给我办了。”\n后面排队的普通客户已经开始起哄抗议了。",
      baseOptions: [
        { text: "安抚排队群众，优先给VIP办 (得罪群众，讨好大户)", type: "gamble", kpi: 2000, sanity: -5, pol: 5, risk: 0, successRate: 0.7 },
        { text: "刚正不阿：“请您去取号排队。” (得罪大户，合规)", type: "safe", kpi: -1000, sanity: 5, pol: 0, risk: 5 },
      ]
    },
    {
      title: "关于大额现金存款的合规审查",
      desc: "一个带着金链子的人提着一黑袋子现金（50万）要存，但他拒绝提供资金来源证明，并暗示如果你不办他就去隔壁行。",
      baseOptions: [
        { text: "坚持原则：不提供证明坚决不办", type: "safe", kpi: -5000, sanity: 0, pol: 5, risk: 10 },
        { text: "灵活处理：把50万拆成10笔4万9存进去 (严重违规！)", type: "gamble_risk", kpi: 50000, sanity: 20, pol: 0, risk: -40, successRate: 0.4 }, // 高风险
      ],
      specialOptions: [
        { reqTrait: 'ur1', text: "【总行关系户】直接给合规部老总打电话报备特批", type: "win", kpi: 50000, sanity: 10, pol: 10, risk: 0, result: "有了上头的特批，你光明正大地办了这笔业务，同事们都看呆了。" }
      ]
    }
  ],

  // --- 前台业务线 (Frontline) ---
  frontline: [
    {
      title: "关于重点客户维护的应酬",
      desc: "房地产公司的王总今晚组局。他暗示只要你今晚把他喝开心了，下个季度的一个亿存款就放在你这里。",
      baseOptions: [
        { text: "舍命陪君子：喝到胃出血也要陪好 (扣健康，加业绩)", type: "safe", kpi: 100000, sanity: -30, pol: 10, risk: 0 },
        { text: "借口身体不适逃酒 (保健康，丢业绩)", type: "safe", kpi: -50000, sanity: 10, pol: -10, risk: 0 },
      ],
      specialOptions: [
        { reqTrait: 'sr2', text: "【酒神体质】“今晚不醉不归！”", type: "win", kpi: 200000, sanity: 20, pol: 20, risk: 0, result: "你把一桌人都喝趴下了，王总把你当成了亲兄弟，非要跟你拜把子。" },
        { reqTrait: 'ssr2', text: "【厅局风穿搭】摆出高姿态，跟他谈宏观经济", type: "check_pol", difficulty: 50, kpi: 100000, sanity: 0, pol: 20, risk: 0, successResult: "王总被你的见识折服，觉得你是个人才，主动存了钱。", failResult: "王总觉得你在装X，场面一度十分尴尬。" }
      ]
    },
    {
      title: "关于信贷业务的尽职调查",
      desc: "你发现手头这笔贷款的企业财务报表有点假，但如果拒了，今年的KPI肯定完不成了。支行长也暗示你“差不多就行了”。",
      baseOptions: [
        { text: "睁一只眼闭一只眼：签字放款 (增加KPI，扣合规)", type: "gamble_risk", kpi: 80000, sanity: 10, pol: 10, risk: -30, successRate: 0.6 },
        { text: "坚守底线：在报告里提示风险 (扣KPI，加合规)", type: "safe", kpi: -20000, sanity: -10, pol: -10, risk: 20 }
      ]
    },
    {
      title: "关于月末存款冲量的'特殊手段'",
      desc: "月末最后一天，还差 5000 万存款。资金贩子老张打来电话：'万分之五，保你过关，但要走点不合规的通道'。",
      baseOptions: [
        { text: "买！富贵险中求！(高风险)", type: "gamble_risk", successRate: 0.4, kpi: 500000, sanity: 20, pol: 0, risk: -50, successResult: "资金准时到账，你成了全行的救世主！奖金翻倍！", failResult: "被审计系统监测到'资金异常流动'。你被定性为'买卖存款'，全行通报。" },
        { text: "算了，躺平挨骂 (保平安)", type: "safe", kpi: -50000, sanity: -10, pol: -10, risk: 5, result: "行长在会上骂了你半小时'没有狼性'，但你今晚睡得很香。" }
      ],
      specialOptions: [
        { reqTrait: 'ssr1', text: "【吸储锦鲤】发个朋友圈卖萌求存款", type: "win", kpi: 300000, sanity: 10, pol: 5, risk: 0, result: "也不知道为什么，几个大客户突然就转钱进来了。运气来了挡都挡不住。" }
      ]
    },
    {
      title: "关于私行客户的'无理要求'",
      desc: "一位存款过亿的阿姨暗示你：'小王啊，我女儿最近在找工作，我看你们银行就不错...' 她女儿是学艺术的，连加减乘除都算不明白。",
      baseOptions: [
        { text: "满口答应：'包在我身上！' (画大饼)", type: "check_pol", difficulty: 60, kpi: 200000, sanity: -10, pol: -10, risk: 10, successResult: "你把她女儿忽悠去做了大堂引导员，阿姨还挺满意。", failResult: "阿姨发现你根本没那本事，直接把钱转走了，还投诉你诈骗。" },
        { text: "委婉拒绝：'现在逢进必考...' (得罪人)", type: "safe", kpi: -100000, sanity: 5, pol: 5, risk: 0, result: "阿姨冷笑一声：'那我的钱也得考考虑虑了'。" }
      ],
      specialOptions: [
        { reqTrait: 'ur1', text: "【总行关系户】给人力部打个招呼走特招", type: "win", kpi: 500000, sanity: 20, pol: 30, risk: 0, result: "这就是特权的力量。阿姨的女儿入职了，阿姨追加了五千万结构性存款。" }
      ]
    }
  ],

  // --- 机关行政线 (Admin) ---
  admin: [
    {
      title: "关于紧急材料报送的任务",
      desc: "周五临下班，部门老总突然发来微信：“总行周一早会要汇报，你辛苦一下，周末把PPT做出来，要有高度、有抓手。”",
      baseOptions: [
        { text: "回复“好的收到”，通宵加班 (标准社畜)", type: "safe", kpi: 1000, sanity: -25, pol: 10, risk: 0 },
        { text: "直接装死不回消息 (赌他找不到人)", type: "gamble", kpi: 0, sanity: 20, pol: -20, risk: 0, successRate: 0.3 },
      ],
      specialOptions: [
        { reqTrait: 'sr1', text: "【笔杆子成精】30分钟搞定一份完美的PPT", type: "win", kpi: 5000, sanity: 5, pol: 20, risk: 0, result: "材料写得太好了，被总行领导点名表扬，你的才华藏不住了。" },
        { reqTrait: 'r3', text: "【PPT纺织工】用AI生成一份看起来很厉害的废话", type: "check_pol", difficulty: 40, kpi: 2000, sanity: 0, pol: 10, risk: 0, successResult: "通篇黑话，领导看不懂但觉得很厉害。", failResult: "领导一眼看出你在敷衍，让你重写。" }
      ]
    },
    {
      title: "关于监管通报的责任认定",
      desc: "分行被监管罚款了。老总让你写个情况说明，暗示把责任推给下面的网点，以此来保住部门的奖金。",
      baseOptions: [
        { text: "听领导的：把锅甩给网点 (加觉悟，扣良心)", type: "safe", kpi: 2000, sanity: -15, pol: 20, risk: 0 },
        { text: "刚正不阿：如实反映是管理不到位 (得罪领导)", type: "safe", kpi: 0, sanity: 10, pol: -30, risk: 10 },
        { text: "太极大法：写一份谁都看不懂的废话 (觉悟检定)", type: "check_pol", kpi: 0, sanity: 0, pol: 10, risk: 0, difficulty: 50 }
      ]
    },
    {
      title: "关于'降本增效'的方案撰写",
      desc: "行长要求写一份《关于落实降本增效精神的实施细则》。核心思想就是：既要马儿跑，又要马儿不吃草。",
      baseOptions: [
        { text: "从员工福利下手：建议取消食堂水果 (得罪同事)", type: "safe", kpi: 2000, sanity: -5, pol: 10, risk: 0, result: "行长夸你'有大局观'。同事们在背后扎你小人。" },
        { text: "从办公用品下手：建议双面打印 (不痛不痒)", type: "safe", kpi: 0, sanity: 0, pol: -5, risk: 0, result: "行长觉得你'思想不够深刻，力度不够大'，让你重写。" }
      ],
      specialOptions: [
        { reqTrait: 'sr1', text: "【笔杆子成精】写出一篇华丽的废话文学", type: "win", kpi: 5000, sanity: 5, pol: 20, risk: 0, result: "全篇'赋能'、'抓手'、'闭环'。行长没看懂，但觉得不明觉厉，直接签发了。" }
      ]
    },
    {
      title: "关于迎接总行检查的接待工作",
      desc: "总行领导要来视察，指定要喝'半糖去冰'的某品牌手冲咖啡，还要在要在30分钟内送到会议室。",
      baseOptions: [
        { text: "化身外卖小哥，狂奔去买", type: "safe", kpi: 1000, sanity: -20, pol: 5, risk: 0, result: "你跑得满头大汗，终于赶上了。领导喝了一口说：'还是有点凉了'。" },
        { text: "点外卖，赌骑手不超时", type: "gamble", successRate: 0.5, kpi: 0, sanity: 5, pol: -20, risk: 0, successResult: "运气不错，准时送达。", failResult: "外卖超时了！会议室气氛凝固，你成了千古罪人。" }
      ],
      specialOptions: [
        { reqTrait: 'ssr2', text: "【厅局风】安排一场'工作汇报'拖延时间", type: "check_pol", difficulty: 40, kpi: 2000, sanity: 0, pol: 15, risk: 0, successResult: "你侃侃而谈，领导听入迷了，根本忘了咖啡的事。", failResult: "领导打断了你的废话：'我咖啡呢？'" }
      ]
    }
  ]
};

// 结局模板
const ENDING_TEMPLATES = {
  sanity: {
    title: "关于XX同志突发精神疾病的通报",
    reason: "精神崩溃 (Sanity <= 0)",
    desc: [
      "在晨会上，你突然跳上会议桌，开始大声朗诵《满江红》。行长被吓得不轻，叫来了120。医生诊断为“重度职场应激障碍”。",
      "你再也无法忍受这种日复一日的机械生活。在一个普通的周二下午，你撕掉了工牌，冲出了网点，从此江湖再无你的传说。"
    ],
    future: "出院后，你回老家开了个卖烤肠的摊位，虽然赚得不多，但你的笑容比过去十年加起来都多。"
  },
  risk: {
    title: "关于给予XX同志开除处分的决定",
    reason: "触犯红线 (Risk <= 0)",
    desc: [
      "经审计核查，你在多笔业务中存在严重违规行为。虽然你试图解释是为了业绩，但红线就是红线，你被开除了。",
      "你的违规操作被银监局抓个正着，分行被重罚。作为直接责任人，你不仅丢了工作，还被行业禁入。"
    ],
    future: "你离开了金融圈。因为有不良记录，找工作屡屡碰壁，最后成为了一名全职网约车司机。"
  },
  demotion: {
    title: "关于XX同志劳动合同到期不续签的通知",
    reason: "考核不合格 (3年未晋升)",
    desc: [
      "三年期满，你依然在原地踏步。行里虽然没有明说，但把你调到了位置最偏远的清收大队，变相劝退。",
      "在激烈的内卷中，你逐渐掉队了。新来的00后不仅学历比你高，还比你更能卷。根据末位淘汰制，你被优化了。"
    ],
    future: "被裁员后，你考了三次公终于上岸。虽然工资减半，但看着这就着茶水看报纸的日子，你流下了感动的泪水。"
  },
  success: {
    title: "关于任命XX同志为分行副行长的公示",
    reason: "通关成功 (晋升至顶层)",
    desc: [
      "三年时间，你从一个卑微的柜员，一步步爬到了分行领导的位置。你的手段、你的城府、你的业绩，都让人叹为观止。",
      "你成功了。你站在落地窗前，俯瞰着这座城市。你付出了头发、健康和良知，换来了这身行头和地位。"
    ],
    future: "你成为了别人眼中的成功人士。但在深夜，你偶尔会怀念那个刚入职时，以为银行就是数钱的傻孩子。"
  }
};

const SEASONAL_DESC = {
  1: "【开门红】全行进入一级战备状态。行长在晨会上喊话：'不论黑猫白猫，抓到老鼠就是好猫！'",
  2: "【开门红】春节期间不打烊。你看着朋友圈别人在旅游，你在网点数钞票。",
  3: "【冲刺期】一季度收官之战。指标还差一大截，所有人都在疯狂打电话。",
  6: "【半年末】年中决算。财务部要求今晚必须平账，哪怕只差一分钱也不行。",
  12: "【年终决算】决战紫禁之巅。这一年的命运，就看这个月了。",
};

// ==========================================
// 3. 辅助函数
// ==========================================

const safeString = (str) => {
  if (typeof str === 'string') return str;
  if (typeof str === 'number') return String(str);
  return "";
};

const getPerformanceGrade = (kpi, target) => {
  const ratio = kpi / target;
  if (ratio >= 1.5) return 'S';
  if (ratio >= 1.2) return 'A';
  if (ratio >= 1.0) return 'B';
  if (ratio >= 0.6) return 'C';
  return 'D';
};

const generateScenarioEvent = (job, stats, traits, date) => {
  const { month } = date;
  let poolKey = 'common';
  
  if (job.level === 0) poolKey = 'common';
  else if (job.track === 'frontline') poolKey = 'frontline';
  else if (job.track === 'admin') poolKey = 'admin';

  const pool = EVENT_TEMPLATES[poolKey];
  const template = pool[Math.floor(Math.random() * pool.length)];
  
  // 1. 基础选项
  let finalOptions = [...template.baseOptions];

  // 2. 特殊选项 (需天赋匹配)
  if (template.specialOptions) {
    template.specialOptions.forEach(opt => {
      if (opt.reqTrait && traits.includes(opt.reqTrait)) {
        finalOptions.push(opt);
      }
    });
  }

  // 3. 补位选项 (如果不足3个)
  while (finalOptions.length < 3) {
    // 随机补充通用选项
    const fillers = [
        { text: "遇事不决，先去厕所躲一会 (摸鱼)", type: "safe", kpi: -200, sanity: 5, pol: 0, risk: 0, result: "你在厕所刷了十分钟抖音，出来时世界并没有毁灭。" },
        { text: "默默加班处理 (平庸)", type: "safe", kpi: 100, sanity: -5, pol: 2, risk: 0, result: "你多花了一个小时解决了问题，没人注意到你的努力。" },
        { text: "向同事求助 (消耗人情)", type: "safe", kpi: 0, sanity: 0, pol: -5, risk: 0, result: "同事帮你搞定了，但你欠了一顿奶茶。" }
    ];
    finalOptions.push(fillers[Math.floor(Math.random() * fillers.length)]);
  }

  // Shuffle
  finalOptions.sort(() => Math.random() - 0.5);
  finalOptions = finalOptions.slice(0, 3);

  return {
    id: `ev_${Date.now()}`,
    title: template.title,
    desc: template.desc,
    choices: finalOptions
  };
};

const deduceOutcome = (choice, stats) => {
  let outcome = { 
    text: choice.result || "处理完毕。", 
    effect: { kpi: choice.kpi, sanity: choice.sanity, pol: choice.pol, risk: choice.risk }, 
    stamp: "" 
  };

  // 逻辑判定
  if (choice.type === 'check_pol') {
      const roll = Math.random() * 100;
      const threshold = (choice.difficulty || 50) - (stats.pol * 0.5); 
      if (roll > threshold) {
          outcome.stamp = "完美过关";
          outcome.text = choice.successResult || outcome.text;
          outcome.effect.pol += 10; 
      } else {
          outcome.stamp = "弄巧成拙";
          outcome.text = choice.failResult || "你的话术太生硬，被一眼识破，场面尴尬。";
          outcome.effect.pol -= 10; 
          outcome.effect.sanity -= 20;
      }
  } else if (choice.type === 'gamble' || choice.type === 'gamble_risk') {
       const roll = Math.random();
       const rate = choice.successRate || 0.5;
       if (roll < rate) {
           outcome.stamp = "富贵险中求";
           outcome.text = choice.successResult || "赌赢了！不仅搞定了业绩，还没被发现。";
       } else {
           outcome.stamp = "玩脱了";
           outcome.text = choice.failResult || "常在河边走哪有不湿鞋？事情败露了！";
           outcome.effect.kpi = 0; 
           outcome.effect.risk -= 30;
           outcome.effect.sanity -= 30;
       }
  } else if (choice.type === 'win') {
       outcome.stamp = "降维打击";
  } else if (choice.type === 'safe') {
       outcome.stamp = choice.sanity > 0 ? "摸鱼成功" : "卑微社畜";
  }

  return outcome;
};


// ==========================================
// 4. UI 组件
// ==========================================

const Marquee = () => (
  <div className="w-full bg-[#d71920] text-white py-2 overflow-hidden whitespace-nowrap border-b-4 border-[#DAA520] shadow-md z-40 relative">
    <div className="animate-marquee inline-block font-bold tracking-widest text-sm md:text-base font-serif-sc">
      {SLOGANS.map((s, i) => <span key={i} className="mx-8 inline-flex items-center gap-2 text-yellow-100">★ {s}</span>)}
    </div>
  </div>
);

// 工牌风格数值面板 - 红色系
const IDCardStats = ({ job, stats, targetKpi }) => {
  const grade = getPerformanceGrade(stats.kpi, targetKpi);
  
  const sanityStatus = stats.sanity > 80 ? "精神焕发" : (stats.sanity > 40 ? "略显疲惫" : "濒临崩溃");
  const riskStatus = stats.risk > 80 ? "合规标兵" : (stats.risk > 40 ? "有待整改" : "高危预警");
  const polStatus = stats.pol > 80 ? "明日之星" : (stats.pol > 40 ? "懂得站队" : "职场小白");

  return (
    <div className="w-full bg-white rounded-sm shadow-md border border-gray-200 overflow-hidden relative mt-2">
      <div className="bg-[#d71920] h-12 w-full flex items-center justify-between px-4">
         <div className="flex items-center gap-2">
            <Briefcase size={16} className="text-yellow-400" />
            <span className="text-white font-serif-sc font-bold text-lg">{job.title}</span>
         </div>
         <div className="text-yellow-100 text-xs font-mono">
            LV.{job.level}
         </div>
      </div>

      <div className="p-4 grid grid-cols-2 gap-4">
         <div className="col-span-2 border-b border-gray-100 pb-3">
            <div className="flex justify-between items-end mb-1">
                <span className="text-xs text-gray-500 font-bold flex items-center gap-1"><TrendingUp size={12}/> 年度绩效考核 (KPI)</span>
                <span className={`font-black text-lg ${grade === 'S' ? 'text-[#d71920]' : 'text-gray-800'}`}>{grade}级</span>
            </div>
            <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                <div className="h-full bg-gradient-to-r from-red-400 to-[#d71920] transition-all duration-500" style={{width: `${Math.min(100, (stats.kpi / targetKpi) * 100)}%`}}></div>
            </div>
            <div className="text-[10px] text-gray-400 text-right mt-1">目标进度: {Math.min(100, ((stats.kpi / targetKpi) * 100)).toFixed(0)}%</div>
         </div>

         <div className="space-y-2">
            <div className={`text-[10px] font-bold flex items-center gap-1 ${stats.sanity < 30 ? 'text-red-600 animate-pulse' : 'text-gray-400'}`}>
                <Activity size={10}/> 精神状态
            </div>
            <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full transition-all duration-500 ${stats.sanity < 30 ? 'bg-red-500' : 'bg-green-500'}`} style={{width: `${Math.min(100, stats.sanity)}%`}}></div>
                </div>
            </div>
            <div className={`text-xs font-bold ${stats.sanity < 30 ? 'text-red-600 animate-pulse' : 'text-gray-700'}`}>{sanityStatus}</div>
         </div>

         <div className="space-y-2">
            <div className={`text-[10px] font-bold flex items-center gap-1 ${stats.risk < 40 ? 'text-red-600 animate-pulse' : 'text-gray-400'}`}>
                <ShieldAlert size={10}/> 合规风险
            </div>
            <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full transition-all duration-500 ${stats.risk < 60 ? 'bg-red-500' : 'bg-blue-500'}`} style={{width: `${Math.min(100, stats.risk)}%`}}></div>
                </div>
            </div>
            <div className={`text-xs font-bold ${stats.risk < 40 ? 'text-red-600 animate-pulse' : 'text-gray-700'}`}>{riskStatus}</div>
         </div>
      </div>
      
      <div className="bg-gray-50 px-4 py-2 border-t border-gray-100 flex justify-between items-center">
          <span className="text-[10px] text-gray-500 font-bold flex items-center gap-1"><Award size={10}/> 政治觉悟</span>
          <span className="text-xs font-serif-sc font-bold text-purple-700">{polStatus}</span>
      </div>
    </div>
  );
};

const RedHeaderDoc = ({ title, source, content, onConfirm, buttonText = "阅 毕", isPromotion = false }) => (
  <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-300">
    {isPromotion && (
        <div className="absolute inset-0 pointer-events-none z-[60] overflow-hidden">
            {[...Array(30)].map((_, i) => (
            <div 
                key={i}
                className="confetti-piece" 
                style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${1 + Math.random() * 2}s`,
                backgroundColor: ['#DAA520', '#FF4500', '#d71920'][Math.floor(Math.random() * 3)]
                }}
            />
            ))}
        </div>
    )}
    <div className={`bg-[#fffdf5] w-full max-w-lg shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative border border-gray-200 paper-texture transform transition-all scale-100 animate-in zoom-in-95 duration-300 max-h-[85vh] flex flex-col rounded-sm ${isPromotion ? 'ring-4 ring-[#DAA520] ring-offset-4' : ''}`}>
      <div className="p-6 md:p-10 flex flex-col items-center flex-1 overflow-y-auto">
        <h2 className="text-[#d71920] font-bold text-lg md:text-xl tracking-[0.2em] mb-2 font-serif-sc text-center flex-shrink-0">中国XX银行XX分行文件</h2>
        <div className="w-full h-0.5 bg-[#d71920] mb-1 flex-shrink-0"></div>
        <div className="w-full h-[1px] bg-[#d71920] mb-8 flex-shrink-0"></div>
        
        <h1 className="text-xl md:text-3xl font-black text-center mb-8 font-serif-sc leading-snug text-black px-2 flex-shrink-0">{safeString(title)}</h1>
        
        <div className="w-full text-left mb-8 font-serif-sc text-base md:text-lg leading-loose text-gray-800 indent-8 flex-1 whitespace-pre-wrap">
          {safeString(content)}
        </div>
        
        <div className="w-full flex flex-col items-end mt-auto relative pr-8 flex-shrink-0">
          <p className="font-serif-sc text-lg font-bold mb-1">{source || "人力资源部"}</p>
          <p className="font-serif-sc text-lg">{new Date().toLocaleDateString()}</p>
          <div className="absolute -top-8 -right-4 opacity-90 rotate-[-15deg] pointer-events-none mix-blend-multiply">
             <div className={`w-32 h-32 rounded-full border-4 ${isPromotion ? 'border-[#DAA520]' : 'border-[#d71920]'} flex items-center justify-center relative shadow-sm`}>
                <div className={`w-24 h-24 rounded-full border ${isPromotion ? 'border-[#DAA520]' : 'border-[#d71920]'} flex items-center justify-center`}>
                    <div className={`${isPromotion ? 'text-[#DAA520]' : 'text-[#d71920]'} text-[10px] text-center font-bold absolute top-2 w-20`}>中国XX银行XX分行</div>
                    <div className={`${isPromotion ? 'text-[#DAA520]' : 'text-[#d71920]'} text-5xl font-black mt-1`}>★</div>
                    <div className={`${isPromotion ? 'text-[#DAA520]' : 'text-[#d71920]'} text-[10px] font-bold absolute bottom-3`}>人事专用章</div>
                </div>
             </div>
          </div>
        </div>
        
        <button 
          onClick={onConfirm}
          className={`mt-8 px-12 py-3 ${isPromotion ? 'bg-[#DAA520] hover:bg-[#b8860b] border-[#DAA520]' : 'bg-[#d71920] hover:bg-[#b0151a] border-[#8b0000]'} text-white font-serif-sc text-xl font-bold rounded-sm shadow-lg border-2 transition-all hover:scale-105 active:scale-95 flex-shrink-0`}
        >
          {buttonText}
        </button>
      </div>
    </div>
  </div>
);

const Stamp = ({ text }) => {
  const isReject = ['玩脱了', '检定失败', '违规', '严重警告', '无效申诉', '玩脱了', '考核不合格', '降级'].includes(text);
  const colorClass = isReject ? 'border-black text-black' : 'border-[#d71920] text-[#d71920]';
  return (
    <div className={`fixed top-1/2 left-1/2 z-[60] pointer-events-none animate-stamp`}>
       <div className={`w-48 h-48 md:w-64 md:h-64 rounded-full border-8 ${colorClass} flex items-center justify-center opacity-80 mix-blend-multiply bg-white/10 backdrop-blur-[2px]`}>
          <div className={`w-[90%] h-[90%] rounded-full border-2 ${colorClass} flex items-center justify-center p-4`}>
            <span className={`text-4xl md:text-5xl font-black text-center leading-tight ${colorClass} tracking-widest font-serif-sc`}>
              {safeString(text)}
            </span>
          </div>
       </div>
    </div>
  );
};

// 结局画面组件
const GameOverScreen = ({ endingData, onRestart }) => {
  if (!endingData) return null;
  return (
    <div className="fixed inset-0 bg-[#8B0000] z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#fffdf5] w-full max-w-lg shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative border-4 border-[#DAA520] paper-texture flex flex-col items-center p-8 rounded-sm my-auto">
        <div className="absolute top-0 left-0 w-full h-2 bg-[#DAA520]"></div>
        
        {endingData.reason.includes("通关") ? <Trophy size={64} className="text-[#DAA520] mb-4 drop-shadow-md" /> : <Skull size={64} className="text-gray-400 mb-4" />}
        
        <h2 className="text-3xl font-black text-[#d71920] font-serif-sc mb-2 text-center">{endingData.title}</h2>
        <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-8">{endingData.reason}</p>
        
        <div className="w-full text-left mb-6 font-serif-sc text-lg leading-loose text-gray-800 indent-8 bg-gray-50 p-4 border border-gray-200 rounded">
          {endingData.desc}
        </div>

        <div className="w-full text-center mb-8">
            <h3 className="text-md font-bold text-gray-400 mb-2">—— AI 推演未来 ——</h3>
            <p className="text-md text-gray-600 font-serif-sc italic">"{endingData.future}"</p>
        </div>

        <button 
          onClick={onRestart}
          className="px-12 py-3 bg-[#d71920] text-white font-bold rounded-sm shadow-lg hover:bg-[#b0151a] transition-all hover:scale-105 border-2 border-[#8b0000]"
        >
          {endingData.reason.includes("通关") ? "载誉归来 (再玩一局)" : "重新投胎 (再玩一局)"}
        </button>
      </div>
    </div>
  );
};

// ==========================================
// 5. App Component
// ==========================================

export default function BankerSimulator() {
  const [phase, setPhase] = useState('intro'); 
  const [selectedTraits, setSelectedTraits] = useState([]);
  const [availableTraits, setAvailableTraits] = useState([]);
  const [stats, setStats] = useState({ kpi: 0, sanity: 80, pol: 20, risk: 100 });
  const [job, setJob] = useState({ level: 0, track: 'common' }); 
  const [date, setDate] = useState({ year: 2026, month: 1 });
  const [turnCount, setTurnCount] = useState(1);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [showStamp, setShowStamp] = useState(null);
  const [notification, setNotification] = useState(null);
  const [rerollCount, setRerollCount] = useState(3);
  const [isDeducing, setIsDeducing] = useState(false); 
  const [isPromotion, setIsPromotion] = useState(false);
  const [endingData, setEndingData] = useState(null); 

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [currentEvent]);

  const getJobDetails = () => {
    const trackList = CAREER_TRACKS[job.track] || CAREER_TRACKS['common'];
    return trackList.find(j => j.level === job.level) || trackList[trackList.length - 1];
  };

  const getTargetKpi = () => {
      return getJobDetails().reqKpi || 100000;
  };

  const rollTraits = (isInitial = false) => {
    if (!isInitial && rerollCount <= 0) return;
    let pool = [...TRAIT_POOL];
    let drawn = [];
    for (let i = 0; i < 3; i++) {
        const totalWeight = pool.reduce((acc, t) => acc + t.weight, 0);
        let random = Math.random() * totalWeight;
        for (let j = 0; j < pool.length; j++) {
            random -= pool[j].weight;
            if (random <= 0) {
                drawn.push(pool[j]);
                pool.splice(j, 1);
                break;
            }
        }
    }
    const rarityOrder = { 'UR': 0, 'SSR': 1, 'SR': 2, 'R': 3, 'N': 4 };
    drawn.sort((a, b) => rarityOrder[a.type] - rarityOrder[b.type]);
    setAvailableTraits(drawn);
    setSelectedTraits([]); 
    if (!isInitial) setRerollCount(prev => prev - 1);
  };

  const confirmTraits = () => {
    if (selectedTraits.length !== 1) return;
    let newStats = { ...stats };
    const t = TRAIT_POOL.find(trait => trait.id === selectedTraits[0]);
    if (t.type === 'UR') { newStats.kpi += 500000; newStats.pol += 30; }
    if (t.type === 'SSR') { newStats.kpi += 100000; newStats.pol += 10; }
    if (t.id === 'ur1') newStats.risk = 9999; 

    setStats(newStats);
    setNotification({
      title: "关于录用XX同志的通知",
      content: `经行党委研究决定，录用你为我行【${getJobDetails().title}】。${getJobDetails().desc}\n\n【核心考核目标】\n请务必在 3年 (36个月) 内，通过年度考核晋升为【支行行长】。未能按期晋升者，将实行末位淘汰。`,
      source: "总行人力资源部",
      action: () => { setPhase('playing'); generateNextEvent({ year: 2026, month: 1 }, job, newStats); },
      btnText: "遵 命"
    });
    setPhase('hired');
  };

  const generateNextEvent = (currentDate, currentJob, currentStats) => {
    setNotification(null);
    setShowStamp(null);
    setIsPromotion(false);
    setDate(currentDate);
    setTurnCount(prev => prev + 1);

    if (currentStats.sanity <= 0) { triggerEnding('sanity', currentJob, currentStats); return; }
    if (currentStats.risk <= 0 && !selectedTraits.includes('ur1')) { triggerEnding('risk', currentJob, currentStats); return; }

    if (currentDate.year >= 2029) {
        if (currentJob.level >= 3) triggerEnding('success', currentJob, currentStats);
        else triggerEnding('demotion', currentJob, currentStats);
        return;
    }

    if (currentDate.month === 12) {
        setCurrentEvent({
            id: 'year_end_review',
            title: '年终述职大会',
            desc: '这是今年的最后一个月。行长坐在台下看着你：“简单说说你这一年的工作吧。”',
            choices: [
                { text: '实事求是汇报业绩', type: 'safe', kpi: 0, sanity: -10, pol: 0, risk: 0, yearEndCheck: true },
                { text: 'PPT造车吹嘘功劳 (觉悟检定)', type: 'check_pol', kpi: 0, sanity: 0, pol: 20, risk: 0, difficulty: 50, yearEndCheck: true }
            ]
        });
        return;
    }

    if (currentDate.month === 1 && currentDate.year > 2026) {
        handlePromotionCheck(currentJob, currentStats);
        return;
    }

    if (currentJob.level === 0 && currentStats.kpi > 100000 && currentDate.month > 3) {
        setCurrentEvent({
             id: 'career_choice',
             title: '人生的十字路口',
             desc: '你结束了柜员见习期。现在摆在你面前有两条路。',
             choices: [
                 { text: '我要去前台！我要赚钱！(客户经理)', nextTrack: 'frontline' },
                 { text: '我要去机关！我要当官！(借调人员)', nextTrack: 'admin' }
             ]
        });
        return;
    }

    const event = generateScenarioEvent(currentJob, currentStats, selectedTraits, currentDate);
    setCurrentEvent(event);
  };

  const triggerEnding = (type, currentJob, currentStats) => {
      const template = ENDING_TEMPLATES[type];
      const desc = template.desc[Math.floor(Math.random() * template.desc.length)];
      setEndingData({
          title: template.title,
          reason: template.reason,
          desc: desc,
          future: template.future,
          finalStats: currentStats,
          finalJob: currentJob
      });
      setPhase('gameover');
  };

  const handlePromotionCheck = (currentJob, currentStats) => {
      const trackList = CAREER_TRACKS[currentJob.track];
      const nextJobLevel = currentJob.level + 1;
      const nextJobInfo = trackList.find(j => j.level === nextJobLevel);
      const currentJobInfo = getJobDetails();

      let grade = 'C';
      if (currentStats.kpi >= currentJobInfo.reqKpi * 1.5) grade = 'S';
      else if (currentStats.kpi >= currentJobInfo.reqKpi) grade = 'A';
      else grade = 'C';

      if ((grade === 'S' || grade === 'A') && nextJobInfo) {
          const promotedJob = { ...currentJob, level: nextJobLevel };
          setJob(promotedJob);
          setIsPromotion(true);
          setNotification({
              title: `关于聘任XX同志为${nextJobInfo.title}的通知`,
              content: `鉴于你在${date.year-1}年度考核中成绩优异（评级：${grade}），经研究决定，提拔你为【${nextJobInfo.title}】。`,
              source: "分行党委组织部",
              action: () => generateNextEvent({ year: date.year, month: 1 }, promotedJob, currentStats),
              btnText: "不辱使命",
              isPromotion: true
          });
      } else {
          setNotification({
              title: `关于${date.year-1}年度考核结果的通知`,
              content: `你在本年度考核中评级为【${grade}】。暂无岗位调整，请继续努力。`,
              source: "人力资源部",
              action: () => generateNextEvent({ year: date.year, month: 1 }, currentJob, currentStats),
              btnText: "继续搬砖"
          });
      }
  };

  const handleChoice = (choice) => {
    if (choice.nextTrack) {
        setJob({ level: 1, track: choice.nextTrack });
        setNotification({
            title: "关于XX同志岗位调整的通知",
            content: `根据本人意愿及组织安排，你已转岗至【${choice.nextTrack === 'frontline' ? '客户经理' : '机关借调人员'}】。`,
            source: "人力资源部",
            action: () => generateNextEvent(advanceDate(date), { level: 1, track: choice.nextTrack }, stats),
            btnText: "收到"
       });
       return;
    }

    setIsDeducing(true);
    
    setTimeout(() => {
        setIsDeducing(false);
        const outcome = deduceOutcome(choice, stats);
        setShowStamp(outcome.stamp);
        
        let polBonus = 0;
        if (choice.yearEndCheck) {
            polBonus = outcome.stamp.includes("成功") || outcome.stamp.includes("过关") ? 20 : -10;
        }

        const newStats = {
            kpi: Math.max(0, stats.kpi + outcome.effect.kpi),
            sanity: Math.min(100, Math.max(0, stats.sanity + outcome.effect.sanity)),
            pol: Math.min(100, Math.max(0, stats.pol + outcome.effect.pol + polBonus)),
            risk: Math.min(100, Math.max(0, stats.risk + outcome.effect.risk))
        };
        setStats(newStats);

        setTimeout(() => {
            if (newStats.sanity <= 0) { triggerEnding('sanity', job, newStats); return; }
            if (newStats.risk <= 0 && !selectedTraits.includes('ur1')) { triggerEnding('risk', job, newStats); return; }

            if (choice.yearEndCheck) {
                generateNextEvent(advanceDate(date), job, newStats);
            } else {
                setNotification({
                    title: "业务办理结果反馈",
                    content: safeString(outcome.text),
                    source: "AI推演系统",
                    action: () => generateNextEvent(advanceDate(date), job, newStats),
                    btnText: "知 悉"
                });
            }
        }, 1200);
    }, 600);
  };

  const advanceDate = (d) => {
      let newM = d.month + 1;
      let newY = d.year;
      if (newM > 12) { newM = 1; newY++; }
      return { year: newY, month: newM };
  };

  const restartGame = () => {
      setPhase('intro');
      setStats({ kpi: 0, sanity: 80, pol: 20, risk: 100 });
      setJob({ level: 0, track: 'common' });
      setDate({ year: 2026, month: 1 });
      setTurnCount(1);
      setEndingData(null);
      setRerollCount(3);
      setSelectedTraits([]);
  };

  // --- Render ---

  if (phase === 'intro') {
      return (
        <div className="min-h-screen bg-[#d71920] flex items-center justify-center p-4 overflow-y-auto">
            <GlobalStyles />
            <div className="bg-[#fffdf5] p-8 md:p-12 max-w-2xl w-full shadow-2xl text-center border-4 border-yellow-500 paper-texture relative overflow-hidden rounded-sm my-auto">
                <div className="absolute top-0 left-0 w-full h-2 bg-[#DAA520]"></div>
                <h1 className="text-4xl md:text-7xl font-black text-[#d71920] font-serif-sc mb-4 tracking-wider">银行人模拟器</h1>
                <div className="flex justify-center items-center gap-2 text-gray-500 font-serif-sc mb-8">
                     <span className="w-8 h-[1px] bg-gray-400"></span>
                     <span className="tracking-[0.2em] uppercase text-xs md:text-sm">AI Narrative Edition</span>
                     <span className="w-8 h-[1px] bg-gray-400"></span>
                </div>
                <p className="text-lg md:text-xl text-gray-800 font-serif-sc leading-relaxed mb-8">
                    “这不仅仅是一份工作，这是一场关于人性、欲望与生存的博弈。”
                </p>
                <button 
                    onClick={() => { setPhase('traits'); rollTraits(true); }}
                    className="px-12 py-3 md:px-16 md:py-4 bg-[#d71920] text-white text-xl md:text-2xl font-bold rounded-sm shadow-[0_10px_20px_rgba(139,0,0,0.3)] hover:scale-105 transition-transform border border-[#8B0000]"
                >
                    开始入职
                </button>
            </div>
        </div>
      );
  }

  if (phase === 'gameover') {
      return <GameOverScreen endingData={endingData} onRestart={restartGame} />;
  }

  const jobDetails = getJobDetails();

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-slate-800 font-sans selection:bg-red-200 pb-20 crt-scanline">
      <GlobalStyles />
      <Marquee />

      {/* Trait Selection */}
      {phase === 'traits' && (
        <div className="container mx-auto px-4 py-8 max-w-md animate-in fade-in slide-in-from-bottom-4 duration-700">
           <div className="text-center mb-8">
             <h2 className="text-2xl md:text-3xl font-serif-sc font-bold text-gray-800 mb-2">请配置你的“出厂设置”</h2>
             <p className="text-gray-500 text-sm md:text-base">从下方抽取的天赋中，选择 <span className="text-red-600 font-bold">1 个</span> 作为你的核心竞争力。</p>
             <button 
                onClick={() => rollTraits(false)} 
                disabled={rerollCount <= 0}
                className={`mt-4 flex items-center gap-2 px-6 py-2 border rounded shadow-sm mx-auto font-bold text-sm transition-all
                  ${rerollCount > 0 ? 'bg-white border-gray-300 hover:bg-gray-50 text-gray-700' : 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'}
                `}
              >
                <RefreshCw size={16} className={rerollCount > 0 ? '' : 'opacity-50'} /> 
                刷新天赋池 ({rerollCount}/3)
             </button>
           </div>

           <div className="grid grid-cols-1 gap-4 mb-20">
             {availableTraits.map(t => {
               if (!t) return null;
               return (
                 <div 
                   key={t.id}
                   onClick={() => setSelectedTraits(selectedTraits.includes(t.id) ? [] : [t.id])}
                   className={`cursor-pointer relative p-6 border-4 rounded-sm transition-all duration-300 h-auto flex flex-col justify-between overflow-hidden
                     ${selectedTraits.includes(t.id) 
                        ? 'transform scale-105 shadow-2xl z-10 ' + (t.styleClass || '')
                        : 'bg-white opacity-95 hover:scale-105 hover:shadow-lg ' + (t.type === 'N' ? 'border-gray-200' : (t.styleClass || '').split(' ').pop())}
                   `}
                 >
                   {(t.type === 'UR' || t.type === 'SSR') && <div className="absolute inset-0 trait-shine opacity-30 pointer-events-none"></div>}
                   <div className="flex justify-between items-start relative z-10">
                      <span className={`text-xs font-black px-2 py-1 rounded border shadow-sm bg-white text-gray-600`}>{t.type}</span>
                      {selectedTraits.includes(t.id) && <Award size={28} className="text-red-600 animate-bounce" />}
                   </div>
                   <div className="text-center my-4 relative z-10">
                       <h3 className="font-serif-sc font-bold text-xl md:text-2xl mb-2">{t.name}</h3>
                   </div>
                   <p className="text-sm opacity-80 leading-relaxed text-center font-serif-sc relative z-10">{t.desc}</p>
                 </div>
               );
             })}
           </div>
           
           <div className="fixed bottom-0 left-0 w-full bg-white border-t p-4 flex justify-between items-center z-50 shadow-lg">
               <button 
                  disabled={selectedTraits.length !== 1} 
                  onClick={confirmTraits} 
                  className="mx-auto px-12 py-3 bg-[#d71920] text-white font-bold rounded-sm shadow-lg disabled:opacity-50 disabled:grayscale hover:bg-[#b0151a] transition-all w-full md:w-auto"
                >
                  确认入职
                </button>
           </div>
        </div>
      )}

      {(phase === 'hired' || notification) && (
        <RedHeaderDoc 
          title={notification?.title} 
          content={notification?.content} 
          source={notification?.source}
          onConfirm={notification?.action}
          buttonText={notification?.btnText}
          isPromotion={isPromotion}
        />
      )}

      {phase === 'playing' && !notification && (
        <div className="max-w-md mx-auto min-h-screen bg-gray-50 shadow-xl relative flex flex-col">
            
            {/* Header: Date + Turn */}
            <div className="bg-[#f8f9fa] border-b border-gray-200 p-3 flex justify-between items-center text-xs font-mono text-gray-500 sticky top-0 z-40">
                <div className="flex items-center gap-2 text-red-700 font-bold bg-red-50 px-2 py-1 rounded">
                    <Calendar size={14} /> <span>{date.year}年{date.month}月</span>
                </div>
                <span>NO.2026{turnCount.toString().padStart(3, '0')}</span>
            </div>

            {/* Main Stats Card */}
            <div className="px-4 pt-4 pb-2">
                <IDCardStats job={jobDetails} stats={stats} targetKpi={getTargetKpi()} />
            </div>

            {/* Content Area */}
            <div className="flex-1 p-4 pb-20 overflow-y-auto" ref={scrollRef}>
                {showStamp && <Stamp text={showStamp} />}
                
                {currentEvent && (
                    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Event Card */}
                        <div className="bg-white p-5 rounded-sm shadow-sm border-t-4 border-[#d71920] relative overflow-hidden">
                            {currentEvent.isScenario && (
                                <div className="absolute top-2 right-2 flex items-center gap-1 text-[10px] text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100">
                                    <Sparkles size={10} /> 剧情
                                </div>
                            )}
                            <h3 className="font-bold text-gray-900 text-lg mb-2 leading-snug font-serif-sc">{safeString(currentEvent.title)}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap font-serif-sc">{safeString(currentEvent.desc)}</p>
                        </div>

                        {/* Options */}
                        <div className="space-y-3">
                            <div className="text-center text-xs text-gray-400 my-1">— 请 批 示 —</div>
                            {currentEvent.choices && currentEvent.choices.map((choice, idx) => (
                                <button 
                                    key={idx} 
                                    onClick={() => handleChoice(choice)} 
                                    disabled={isDeducing}
                                    className="w-full text-left p-4 bg-white border border-gray-200 rounded-sm hover:border-[#d71920] hover:shadow-md transition-all active:scale-[0.98] disabled:opacity-50 relative overflow-hidden group"
                                >
                                    {choice.type.includes('gamble') && <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-400 group-hover:bg-[#d71920]"></div>}
                                    {choice.type === 'win' && <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-400 group-hover:bg-yellow-600"></div>}
                                    
                                    <div className="flex items-start gap-3 pl-2">
                                        <div className="bg-gray-100 text-gray-500 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 font-sans">{String.fromCharCode(65 + idx)}</div>
                                        <div>
                                            <div className="text-sm font-bold text-gray-800 leading-snug font-serif-sc">{safeString(choice.text)}</div>
                                            {/* Hint Tags */}
                                            <div className="flex gap-2 mt-1">
                                                {choice.type.includes('gamble') && <span className="text-[10px] text-red-500 flex items-center gap-0.5"><AlertTriangle size={8}/> 高风险</span>}
                                                {choice.type.includes('check') && <span className="text-[10px] text-purple-500 flex items-center gap-0.5"><Sparkles size={8}/> 属性检定</span>}
                                                {choice.type === 'win' && <span className="text-[10px] text-yellow-600 flex items-center gap-0.5"><Award size={8}/> 天赋加成</span>}
                                            </div>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
}
