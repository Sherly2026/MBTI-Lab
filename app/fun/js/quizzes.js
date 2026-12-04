/**
 * 趣味短测题库（非临床诊断，仅供娱乐与自我探索）
 */
window.FUN_QUIZZES = (function () {
  const SCALE = ["非常不像我", "不太像我", "说不准", "比较像我", "非常像我"];

  function bandResult(score, bands) {
    for (let i = 0; i < bands.length; i += 1) {
      if (score <= bands[i].max) return bands[i].id;
    }
    return bands[bands.length - 1].id;
  }

  function avgScore(answers, questions) {
    let sum = 0;
    let n = 0;
    questions.forEach(function (q) {
      const v = answers[q.id];
      if (typeof v !== "number") return;
      const s = q.reverse ? 6 - v : v;
      sum += s;
      n += 1;
    });
    return n ? sum / n : 3;
  }

  function multiDimPick(answers, questions, dims) {
    const scores = {};
    dims.forEach(function (d) {
      scores[d] = 0;
    });
    const counts = {};
    dims.forEach(function (d) {
      counts[d] = 0;
    });
    questions.forEach(function (q) {
      const v = answers[q.id];
      if (typeof v !== "number") return;
      const s = q.reverse ? 6 - v : v;
      (q.dims || [q.dim]).forEach(function (d) {
        if (!scores.hasOwnProperty(d)) return;
        scores[d] += s * (q.weight || 1);
        counts[d] += 1;
      });
    });
    dims.forEach(function (d) {
      scores[d] = counts[d] ? scores[d] / counts[d] : 0;
    });
    return dims.slice().sort(function (a, b) {
      return scores[b] - scores[a];
    })[0];
  }

  const QUIZZES = {
    nongdan: {
      id: "nongdan",
      brand: "浓淡测",
      eyebrow: "MBTI Lab · Trend Fun",
      lede: "社交媒体热议的「浓人 / 淡人」光谱：你是氛围发射器，还是情绪低功耗模式？",
      minutes: "2–3",
      theme: { accent: "#c45c4a", soft: "rgba(196,92,74,.14)", from: "#f7ebe6", to: "#efe4df" },
      scale: SCALE,
      questions: [
        { id: "nd1", text: "朋友圈或群聊里，我经常主动分享心情、吐槽或表情包。" },
        { id: "nd2", text: "聊天时我喜欢连发好几条，怕对方漏看重点。" },
        { id: "nd3", text: "别人冷淡回复时，我会反复琢磨是不是自己哪里惹到了。" },
        { id: "nd4", text: "聚会上我很容易成为把气氛炒热的那个人。" },
        { id: "nd5", text: "我更习惯「有事说事」，不太主动寒暄或表情轰炸。", reverse: true },
        { id: "nd6", text: "情绪来了我会立刻表达，不太能闷着。" },
        { id: "nd7", text: "别人说我太「高能量」或「戏多」，我内心其实有点认同。" },
        { id: "nd8", text: "长时间安静相处对我来说很舒服，不需要一直找话题。", reverse: true },
      ],
      score: function (answers, qs) {
        const avg = avgScore(answers, qs);
        const id = bandResult(avg, [
          { id: "dan", max: 2.6 },
          { id: "mid", max: 3.5 },
          { id: "nong", max: 5 },
        ]);
        return { key: id, score: Math.round(((avg - 1) / 4) * 100) };
      },
      results: {
        dan: {
          title: "淡人本淡",
          tag: "低功耗社交",
          summary: "你更像情绪稳定的「静音键」：不爱表演，也不轻易被带节奏。",
          analysis:
            "你把社交能量花在刀刃上，讨厌无效热闹。别人眼中的「冷淡」，往往是你边界清晰、拒绝内耗的方式。\n\n适合深度一对一，不适合强行营业。提醒自己：偶尔主动一点表情或回应，能减少被误解的成本，但不需要变成浓人。",
          traits: ["边界清晰", "低表演欲", "耐得住静", "拒绝内耗"],
          tip: "把「我在听」用一句话说出来，比表情包更省力也更真诚。",
        },
        mid: {
          title: "浓淡随缘",
          tag: "情境切换型",
          summary: "熟人面前可以很浓，陌生人面前自动调淡——你是社交调音台。",
          analysis:
            "你不是固定标签，而是会读场：需要气氛时你能顶上，需要独处时你也能秒切换。这是成熟社交的弹性。\n\n风险是两边都不彻底：浓的时候怕被说戏多，淡的时候怕被说冷漠。明确「对谁浓、对谁淡」比追求人设更重要。",
          traits: ["弹性强", "看人下菜", "能量管理", "不爱标签"],
          tip: "给不同关系设定默认模式，减少每次都要重新校准的耗能。",
        },
        nong: {
          title: "浓人浓度超标",
          tag: "氛围发射器",
          summary: "你的存在感本身就是滤镜：情绪可见、分享欲强、容易点燃房间。",
          analysis:
            "你用表达连接世界，讨厌「猜」和「憋」。浓是你的社交货币，也能变成负担——过度解释、过度在意回复、过度营业。\n\n把浓度用在真正在乎的人身上，会比全员广播更有质量。学会「发完就放下」，浓人也能很轻盈。",
          traits: ["高表达", "情绪外放", "感染力强", "怕被冷落"],
          tip: "重要消息可以浓，日常碎碎念给自己设个「发送冷却」。",
        },
      },
    },

    sensitive: {
      id: "sensitive",
      brand: "敏感测",
      eyebrow: "MBTI Lab · Trend Fun",
      lede: "测测你的情绪雷达有多灵敏：是细腻洞察，还是容易被刺痛？",
      minutes: "2–3",
      theme: { accent: "#5a7a9a", soft: "rgba(90,122,154,.14)", from: "#eef3f7", to: "#e5ecf2" },
      scale: SCALE,
      questions: [
        { id: "sg1", text: "别人语气稍微不对，我马上能感觉到「空气变了」。" },
        { id: "sg2", text: "批评或玩笑即使是好意，我也会在心里反复回放。" },
        { id: "sg3", text: "嘈杂、强光、拥挤的环境会让我很快耗尽。" },
        { id: "sg4", text: "艺术、电影或他人故事很容易把我整破防。" },
        { id: "sg5", text: "我能很快察觉朋友情绪低落，即使他们没说。" },
        { id: "sg6", text: "被误解时，我会比事情本身更难受。" },
        { id: "sg7", text: "大多数批评我听完就过，不太放在心上。", reverse: true },
        { id: "sg8", text: "独处恢复对我来说几乎是刚需。" },
      ],
      score: function (answers, qs) {
        const avg = avgScore(answers, qs);
        const id = bandResult(avg, [
          { id: "armor", max: 2.5 },
          { id: "tuned", max: 3.5 },
          { id: "radar", max: 5 },
        ]);
        return { key: id, score: Math.round(((avg - 1) / 4) * 100) };
      },
      results: {
        armor: {
          title: "钝感力在线",
          tag: "抗干扰模式",
          summary: "你不太容易被细微情绪波动带走，决策更稳、恢复更快。",
          analysis:
            "较低敏感并不等于冷漠，更像是你把注意力放在目标和事实上。你可能错过一些微表情，但也不容易被带节奏。\n\n偶尔主动问一句「你还好吗」，能补上钝感留下的信息缺口。",
          traits: ["抗压", "少内耗", "目标导向", "情绪回放少"],
          tip: "重要关系里，把「确认」当成礼貌，而不是矫情。",
        },
        tuned: {
          title: "适度敏感",
          tag: "有开关的雷达",
          summary: "你能感知氛围，也大致知道何时该关掉接收器。",
          analysis:
            "这是很实用的中间态：共情够用，又不至于天天破防。关键是识别触发点——睡眠、饥饿、特定人——并提前降噪。",
          traits: ["共情适中", "可调节", "会恢复", "察觉力不错"],
          tip: "列出 3 个高敏触发场景，各准备一个「退出话术」。",
        },
        radar: {
          title: "高敏雷达",
          tag: "细腻接收器",
          summary: "你对气味、语气、目光和潜台词异常灵敏，世界对你音量偏大。",
          analysis:
            "高敏感是天赋也是耗能：你能看见别人看不见的细节，也更容易被细节割伤。保护方式不是变钝，而是选环境、选剂量、选可信的人。\n\n把敏感写成创作、研究或助人，比硬扛噪音更划算。",
          traits: ["洞察细腻", "易共情", "感官敏锐", "需要回血"],
          tip: "每天留一段「无输入时间」，让雷达降温。",
        },
      },
    },

    peoplepleaser: {
      id: "peoplepleaser",
      brand: "讨好测",
      eyebrow: "MBTI Lab · Trend Fun",
      lede: "你是真心体贴，还是习惯性讨好？用几道情境题看看边界在哪。",
      minutes: "2–3",
      theme: { accent: "#6b8f71", soft: "rgba(107,143,113,.14)", from: "#eef5ef", to: "#e5efe6" },
      scale: SCALE,
      questions: [
        { id: "pp1", text: "即使心里不愿意，我也很难说出「不」。" },
        { id: "pp2", text: "别人不开心时，我会下意识觉得是自己的责任。" },
        { id: "pp3", text: "我会提前猜测对方想听什么，再调整自己的说法。" },
        { id: "pp4", text: "被讨厌或被冷落的想象，会让我特别焦虑。" },
        { id: "pp5", text: "我的需求经常排在别人后面，事后才觉得委屈。" },
        { id: "pp6", text: "冲突来了，我更想先求和，而不是先讲清楚。" },
        { id: "pp7", text: "我可以坦然拒绝，且不需要长篇解释。", reverse: true },
        { id: "pp8", text: "帮完别人后如果没被感谢，我会明显失落。" },
      ],
      score: function (answers, qs) {
        const avg = avgScore(answers, qs);
        const id = bandResult(avg, [
          { id: "bound", max: 2.5 },
          { id: "kind", max: 3.5 },
          { id: "please", max: 5 },
        ]);
        return { key: id, score: Math.round(((avg - 1) / 4) * 100) };
      },
      results: {
        bound: {
          title: "边界清晰派",
          tag: "善意有限公司",
          summary: "你能关心人，但不把自我价值绑在「被需要」上。",
          analysis:
            "你会帮助，但以可负担为前提。拒绝时不表演愧疚，这其实让关系更干净。继续保持即可，偶尔检查是否在亲密关系里过度理性。",
          traits: ["会拒绝", "责任清晰", "少委屈", "关系对等"],
          tip: "对重要的人，可以多透露一点真实需求，让亲密有温度。",
        },
        kind: {
          title: "体贴但未失守",
          tag: "温暖边缘人",
          summary: "你重视和谐，已经开始练习把「我」放回句子里。",
          analysis:
            "你有讨好倾向，但还没被它完全接管。关键练习是：拒绝时只给短理由，不自动补偿；被冷脸时先问事实，再问自我价值。",
          traits: ["顾及他人", "有觉察", "偶发委屈", "可训练"],
          tip: "本周故意做一次「善意的拒绝」，并记录事后真实后果。",
        },
        please: {
          title: "讨好模式启动中",
          tag: "先你后我",
          summary: "你习惯用付出换安全，怕冲突胜过怕委屈。",
          analysis:
            "讨好常来自早期「乖就安全」的学习。它让你人缘不差，却可能让愤怒迟到爆发、关系失衡。\n\n疗愈不是变自私，而是让帮助出于选择。从最小的「不」开始，重建身体对边界的记忆。",
          traits: ["难拒绝", "过度负责", "怕被厌弃", "自我靠后"],
          tip: "把「我需要想想」当成默认缓冲句，给自己 24 小时。",
        },
      },
    },

    animalvibe: {
      id: "animalvibe",
      brand: "萌兽测",
      eyebrow: "MBTI Lab · Trend Fun",
      lede: "不是严肃灵塑，是今日流行的「你最像哪种动物气场」趣味对照。",
      minutes: "2–3",
      theme: { accent: "#b08a3a", soft: "rgba(176,138,58,.14)", from: "#f7f1e4", to: "#efe8da" },
      scale: SCALE,
      questions: [
        { id: "av1", text: "面对新环境，我更想先观察再进入。", dim: "owl" },
        { id: "av2", text: "我享受成为焦点，带动大家一起玩。", dim: "fox" },
        { id: "av3", text: "我做事有耐力，稳定输出比爆发更像我。", dim: "ox" },
        { id: "av4", text: "自由和空间对我比规则更重要。", dim: "cat" },
        { id: "av5", text: "团队里我常是默默撑场面、护短的那一个。", dim: "dog" },
        { id: "av6", text: "灵感来时我很跳，无聊时我比谁都懒。", dim: "cat" },
        { id: "av7", text: "我喜欢把复杂事情拆清楚再行动。", dim: "owl" },
        { id: "av8", text: "竞争或游戏里，我会燃起好胜心。", dim: "fox" },
      ],
      score: function (answers, qs) {
        const key = multiDimPick(answers, qs, ["owl", "fox", "ox", "cat", "dog"]);
        return { key: key, score: 0 };
      },
      results: {
        owl: {
          title: "夜鸮气场",
          tag: "冷静观察者",
          summary: "你先看懂再出手，气场是「安静里有答案」。",
          analysis: "像夜鸮一样，你在信息不足时不急着叫。别人靠热闹连接，你靠判断连接。记得适时分享结论，否则容易被当成疏离。",
          traits: ["观察", "夜行思路", "少废话", "一击到位"],
          tip: "把洞察翻译成一句可读的建议，夜鸮也会很有人缘。",
        },
        fox: {
          title: "赤狐气场",
          tag: "灵巧社交玩家",
          summary: "你机敏、好看场合、懂得借力打力。",
          analysis: "狐狸塑的你擅长读空气与机会。趣味和策略并存时你最亮。注意别把关系都玩成博弈，留一点不设防的真实。",
          traits: ["机敏", "会借势", "魅力外放", "讨厌无聊"],
          tip: "每周留一段「不表演」的相处，专门练真诚。",
        },
        ox: {
          title: "耕牛气场",
          tag: "稳扎稳打派",
          summary: "你靠持续力取胜，不靠短视频式爆发。",
          analysis: "牛塑的价值是可信。你可能不够「 offline 有趣」，但长期合作你最香。记得给自己放假，稳定不是自我压榨。",
          traits: ["耐力", "可靠", "务实", "后劲足"],
          tip: "把成就可视化，避免「一直干却没被看见」。",
        },
        cat: {
          title: "猫咪气场",
          tag: "自由选择者",
          summary: "你亲近人，但不接受被安排；亲密需要邀请。",
          analysis: "猫塑强调自主与审美。你可可爱爱也能很有主见。被人追着要回应时容易烦——提前说明你的社交节奏会省很多事。",
          traits: ["自主", "节奏感", "选择性亲近", "讨厌被催"],
          tip: "用「我晚点回你」替代已读不回，关系更丝滑。",
        },
        dog: {
          title: "忠犬气场",
          tag: "同盟守护者",
          summary: "你把信任当最高货币，对同伴极护短。",
          analysis: "狗塑的你重义气、重回应。付出多时也怕不被同等对待。选人对了你是宝藏，选人错了会过度消耗——练习识别单向奔赴。",
          traits: ["忠诚", "护短", "情感热", "怕被弃"],
          tip: "问自己：这份忠诚是选择，还是习惯性付出？",
        },
      },
    },

    ancientvibe: {
      id: "ancientvibe",
      brand: "古风测",
      eyebrow: "MBTI Lab · Trend Fun",
      lede: "趣味向「你更像哪类古代人设」：不是史鉴长测，是今日份古风滤镜。",
      minutes: "2–3",
      theme: { accent: "#8a6b4a", soft: "rgba(138,107,74,.14)", from: "#f4efe8", to: "#ebe4da" },
      scale: SCALE,
      questions: [
        { id: "ag1", text: "我更想运筹帷幄，而不是冲在最前线。", dim: "strategist" },
        { id: "ag2", text: "我愿意为信念或理想承担不被理解的代价。", dim: "idealist" },
        { id: "ag3", text: "我享受把日子过成诗，也在意生活审美。", dim: "poet" },
        { id: "ag4", text: "秩序、规则和执行力让我有安全感。", dim: "official" },
        { id: "ag5", text: "危难时刻我更能爆发出保护他人的行动力。", dim: "general" },
        { id: "ag6", text: "我常在出世与入世之间摇摆，想保留自我。", dim: "hermit" },
        { id: "ag7", text: "我喜欢用文字或表达影响人心。", dim: "poet" },
        { id: "ag8", text: "把复杂局面收拾到可运行，会给我巨大成就感。", dim: "strategist" },
      ],
      score: function (answers, qs) {
        const key = multiDimPick(answers, qs, ["strategist", "idealist", "poet", "official", "general", "hermit"]);
        return { key: key, score: 0 };
      },
      results: {
        strategist: {
          title: "军师型古风",
          tag: "如亮如良",
          summary: "你像帷幄里的人：先看见棋局，再落一子。",
          analysis: "你擅长长期布局与信息优势。别人催你表态时你会烦。把「还在想」说清楚，军师也不会被误解成拖延。",
          traits: ["远虑", "谋定", "惜言", "关键一击"],
          tip: "给团队一个可见的时间点，谋略才显得可靠。",
        },
        idealist: {
          title: "执道型古风",
          tag: "如屈如海",
          summary: "你把原则看得比短期利益更重，宁可迂也难违心。",
          analysis: "理想主义者在古代叙事里常带悲壮滤镜。现代启示是：原则要配策略与盟友，否则容易独自燃烧。",
          traits: ["守正", "感怀", "难妥协", "意义驱动"],
          tip: "把理想拆成可验证的小步，执着才会可持续。",
        },
        poet: {
          title: "文心型古风",
          tag: "如李如苏",
          summary: "你用感受与表达给世界染色，生活需要美感。",
          analysis: "文心型怕俗、怕被格式化。你的输出是情绪与意象。务实事务可外包或模板化，把精力留给真正动人的部分。",
          traits: ["审美", "感发", "自由气", "厌俗"],
          tip: "给创作留固定时段，比等灵感更像古人功夫。",
        },
        official: {
          title: "能臣型古风",
          tag: "如包如张",
          summary: "你信制度与执行，把事情做对、做稳是成就。",
          analysis: "能臣气场务实、负责。也可能对低效率极度不耐。记住：人不是流程，流程是为人服务的。",
          traits: ["尽责", "条理", "标准感", "结果导向"],
          tip: "表扬具体行为，你的高标准会更好被接受。",
        },
        general: {
          title: "将胆型古风",
          tag: "如云如飞",
          summary: "临场你能顶上，保护与行动写在反射弧里。",
          analysis: "将胆型在危机中发光，和平时期可能坐不住。练「等待」与「协同」，你的勇会更有纵深。",
          traits: ["果决", "护人", "临场强", "耻感重"],
          tip: "大战之前先确认粮草（资源与后援）。",
        },
        hermit: {
          title: "隐士型古风",
          tag: "如陶如庄",
          summary: "你需要可退之地：不是逃避，是保全清明。",
          analysis: "隐士气场珍惜精神空间。完全切断会孤独，完全入世会异化。设计你的「半隐」生活方式即可。",
          traits: ["留白", "自洽", "远喧嚣", "慢节奏"],
          tip: "每周固定半天「无社交日」，名正言顺地隐。",
        },
      },
    },

    talent: {
      id: "talent",
      brand: "天赋测",
      eyebrow: "MBTI Lab · Trend Fun",
      lede: "用情境偏好找出你更醒目的天赋优势带（娱乐向，非专业测评）。",
      minutes: "2–3",
      theme: { accent: "#3d7a6a", soft: "rgba(61,122,106,.14)", from: "#e8f3ef", to: "#dfece7" },
      scale: SCALE,
      questions: [
        { id: "tf1", text: "我能把混乱信息迅速收成清晰结构。", dim: "structure" },
        { id: "tf2", text: "我擅长让人感到被理解、愿意开口。", dim: "empathy" },
        { id: "tf3", text: "我总能想到别人没想到的点子或角度。", dim: "idea" },
        { id: "tf4", text: "动手实操、现场调整让我更有掌控感。", dim: "craft" },
        { id: "tf5", text: "我能推动一群人朝目标前进。", dim: "lead" },
        { id: "tf6", text: "长期钻研一个难问题会让我兴奋。", dim: "structure" },
        { id: "tf7", text: "审美、表达或表演是我自然的加分项。", dim: "idea" },
        { id: "tf8", text: "把事情落地、收尾、复盘是我的舒适区。", dim: "craft" },
      ],
      score: function (answers, qs) {
        const key = multiDimPick(answers, qs, ["structure", "empathy", "idea", "craft", "lead"]);
        return { key: key, score: 0 };
      },
      results: {
        structure: {
          title: "结构洞察天赋",
          tag: "把混沌变地图",
          summary: "你的优势是建模：看见系统、漏洞与路径。",
          analysis: "适合研究、策略、产品与分析角色。注意别只停留在脑子里的完美模型，找一个能帮你落地的搭档。",
          traits: ["逻辑", "抽象", "系统感", "嫌含糊"],
          tip: "每个洞察配一个「下一步动作」。",
        },
        empathy: {
          title: "人际感受天赋",
          tag: "把人心变通路",
          summary: "你能读情绪、建信任，是关系里的润滑与镜子。",
          analysis: "适合咨询、教育、客户成功、社区运营。记得保护自己，共情不是无限客服。",
          traits: ["共情", "倾听", "连接", "氛围感"],
          tip: "工作后做情绪「洗手」：写下不属于你的情绪并放下。",
        },
        idea: {
          title: "创意发散天赋",
          tag: "把可能变火花",
          summary: "你擅长新角度、新叙事、新玩法。",
          analysis: "适合内容、设计、策划、创新业务。用截止时间驯服发散，创意才会变成作品。",
          traits: ["发散", "审美", "联想", "厌重复"],
          tip: "灵感库 + 每周只完成一个最小作品。",
        },
        craft: {
          title: "手作落地天赋",
          tag: "把想法变实物",
          summary: "你在做中学、做中真，执行与技艺是超能力。",
          analysis: "适合工程、操作、运营执行、手艺与现场岗位。别低估自己的「会做」，这在团队里极度稀缺。",
          traits: ["实操", "反馈快", "收尾强", "厌空谈"],
          tip: "把技艺包装成可展示案例，机会会找到你。",
        },
        lead: {
          title: "带动统筹天赋",
          tag: "把人齐成队伍",
          summary: "你能定方向、分责任、让事情发生。",
          analysis: "适合管理、创业、项目负责人。领导力要配倾听，否则会变成独角戏。",
          traits: ["推动", "决断", "组织", "要结果"],
          tip: "每次决策后问团队：谁需要什么支持？",
        },
      },
    },

    career: {
      id: "career",
      brand: "职途测",
      eyebrow: "MBTI Lab · Trend Fun",
      lede: "趣味向职业气场匹配：不是招聘结论，是帮你看清更顺的赛道类型。",
      minutes: "2–3",
      theme: { accent: "#4a6a8a", soft: "rgba(74,106,138,.14)", from: "#eef2f6", to: "#e4ebf2" },
      scale: SCALE,
      questions: [
        { id: "cr1", text: "我更喜欢可量化的目标与清晰反馈。", dim: "biz" },
        { id: "cr2", text: "我希望工作能直接帮助具体的人。", dim: "care" },
        { id: "cr3", text: "我愿意花很长时间研究一个专业问题。", dim: "research" },
        { id: "cr4", text: "变化快、玩法新的环境让我更有劲。", dim: "creative" },
        { id: "cr5", text: "稳定的流程与可预期节奏更让我安心。", dim: "ops" },
        { id: "cr6", text: "我享受表达、呈现与影响他人看法。", dim: "creative" },
        { id: "cr7", text: "谈条件、谈资源、谈结果不让我尴尬。", dim: "biz" },
        { id: "cr8", text: "把复杂服务跑顺、不出错会给我成就感。", dim: "ops" },
      ],
      score: function (answers, qs) {
        const key = multiDimPick(answers, qs, ["biz", "care", "research", "creative", "ops"]);
        return { key: key, score: 0 };
      },
      results: {
        biz: {
          title: "商业推进赛道",
          tag: "目标与交易",
          summary: "销售、运营增长、创业、商务、投资相关角色可能更顺。",
          analysis: "你对结果敏感，能承受博弈。注意补上长期信任与产品深度，避免只追短指标。",
          traits: ["结果导向", "谈判感", "节奏快", "机会嗅觉"],
          tip: "选一个真正相信的产品/方向，业绩会更可持续。",
        },
        care: {
          title: "助人服务赛道",
          tag: "人与支持",
          summary: "教育、咨询、医疗相关、客户成功、社工氛围岗位更贴你。",
          analysis: "你的意义感来自具体的人变好。设置工作边界，防止耗竭。",
          traits: ["支持", "耐心", "责任心", "关系质量"],
          tip: "用「帮助的剂量」管理日程，而不是来者不拒。",
        },
        research: {
          title: "专业深耕赛道",
          tag: "问题与深度",
          summary: "研究、分析、技术专家、策略顾问类角色更匹配。",
          analysis: "你靠难度驱动。找能把成果翻译给世界的搭档，深度才有舞台。",
          traits: ["钻研", "严谨", "耐孤独", "厌浅层"],
          tip: "每季度对外讲一次你的研究，可见度会改变机会。",
        },
        creative: {
          title: "内容创意赛道",
          tag: "表达与玩法",
          summary: "媒体、设计、广告、直播、产品创新等更对味。",
          analysis: "你需要新鲜刺激与表达出口。用作品集说话，比简历头衔更有效。",
          traits: ["创意", "表达", "趋势感", "讨厌僵化"],
          tip: "建立个人作品发布节奏，算法和贵人都吃这一套。",
        },
        ops: {
          title: "系统运营赛道",
          tag: "流程与稳定",
          summary: "项目运营、供应链、行政体系、质量与落地岗很适合你。",
          analysis: "你让组织少出事、多复利。把「稳定性」写成业绩语言，晋升会更容易。",
          traits: ["条理", "可靠", "风险意识", "收尾强"],
          tip: "主动提出一项效率改进，你的价值会从隐形变显性。",
        },
      },
    },

    city: {
      id: "city",
      brand: "城居测",
      eyebrow: "MBTI Lab · Trend Fun",
      lede: "测测你更适合哪种中国城市气场（娱乐向，不构成迁居建议）。",
      minutes: "2–3",
      theme: { accent: "#7a5a6a", soft: "rgba(122,90,106,.14)", from: "#f6eef2", to: "#eee6ea" },
      scale: SCALE,
      questions: [
        { id: "ct1", text: "我愿意用更高节奏换取更多机会与刺激。", dim: "shanghai" },
        { id: "ct2", text: "我看重互联网氛围、创业与新事物密度。", dim: "hangzhou" },
        { id: "ct3", text: "我需要强文化底蕴与偏慢但仍有质量的生活。", dim: "chengdu" },
        { id: "ct4", text: "我喜欢清晰规则、秩序感与现代化便利。", dim: "singapore_like" },
        { id: "ct5", text: "我能接受卷，也想待在资源最集中的地方。", dim: "beijing" },
        { id: "ct6", text: "美食、松弛感与人情味对我很重要。", dim: "chengdu" },
        { id: "ct7", text: "临海、开放、外贸或多元文化让我兴奋。", dim: "shenzhen" },
        { id: "ct8", text: "我想要创新产业+生活质量的折中解。", dim: "hangzhou" },
      ],
      score: function (answers, qs) {
        // singapore_like maps to 苏州/杭州秩序感，这里收成「苏杭秩序」用 hangzhou/suzhou vibe → 用 shenzhen for open, remap singapore_like to suzhou
        const map = { shanghai: "shanghai", hangzhou: "hangzhou", chengdu: "chengdu", singapore_like: "suzhou", beijing: "beijing", shenzhen: "shenzhen" };
        const dims = ["shanghai", "hangzhou", "chengdu", "singapore_like", "beijing", "shenzhen"];
        const raw = multiDimPick(answers, qs, dims);
        return { key: map[raw] || raw, score: 0 };
      },
      results: {
        shanghai: {
          title: "上海气场更合拍",
          tag: "精致与效率",
          summary: "你适合节奏快、标准高、机会密的超一线舞台。",
          analysis: "上海塑强调专业、审美与结果。你会享受精致便利，也要准备好竞争与房租的现实感。",
          traits: ["效率", "眼界", "标准高", "耐得住卷"],
          tip: "用垂直领域的不可替代性对抗「大而全」的焦虑。",
        },
        beijing: {
          title: "北京气场更合拍",
          tag: "资源与叙事",
          summary: "你适合文化、政策、媒体与宏大议题交汇之处。",
          analysis: "北京塑看重视野与圈子质量。生活粗糙点没关系，关键是你是否吃「意义与资源」这套。",
          traits: ["视野", "议题感", "人脉密度", "抗折腾"],
          tip: "选一个长期议题深扎，比到处局更有复利。",
        },
        shenzhen: {
          title: "深圳气场更合拍",
          tag: "速度与实干",
          summary: "你适合移民城市的开放、产业速度与结果说话。",
          analysis: "深圳塑少历史包袱、多执行。适合想靠本事翻盘的人。记得主动经营社区，避免只有工作没有生活。",
          traits: ["实干", "开放", "迭代快", "少抱怨"],
          tip: "工作之外固定一项「非功利爱好」，防止燃尽。",
        },
        hangzhou: {
          title: "杭州气场更合拍",
          tag: "互联网与湖山",
          summary: "你想要产业机会，又想保留一点生活美学。",
          analysis: "杭州塑是科技+山水的折中。适合互联网、电商、设计与新消费相关人群。注意行业周期，保持可迁移技能。",
          traits: ["折中", "审美", "数字感", "要生活"],
          tip: "把作品与副业做成抗周期缓冲。",
        },
        chengdu: {
          title: "成都气场更合拍",
          tag: "松弛与文化",
          summary: "你更吃人情、美食与可呼吸的节奏。",
          analysis: "成都塑不是不进取，而是拒绝无效自我压榨。适合内容、本地生活、文化旅游与要幸福感的人。进取时靠项目驱动即可。",
          traits: ["松弛", "烟火气", "文化感", "重体验"],
          tip: "用「项目冲刺+日常松弛」双轨，避免被误解为躺平。",
        },
        suzhou: {
          title: "苏杭秩序气场",
          tag: "精工与安定",
          summary: "你喜欢现代化便利，也要干净、可预期、有品质的城市界面。",
          analysis: "更接近苏州/新一线精工城市：产业有、生活齐、炫目感弱一点。适合要稳定发展与家庭友好的阶段。",
          traits: ["秩序", "品质", "可预期", "少噪音"],
          tip: "在安定中保留一个对外连接窗口，防止信息茧房。",
        },
      },
    },

    lack: {
      id: "lack",
      brand: "内缺测",
      eyebrow: "MBTI Lab · Trend Fun",
      lede: "探探你内心更常感到「缺一块」的是什么（趣味觉察，非诊断）。",
      minutes: "2–3",
      theme: { accent: "#6a5a8a", soft: "rgba(106,90,138,.12)", from: "#f2eef7", to: "#ebe6f2" },
      scale: SCALE,
      questions: [
        { id: "lk1", text: "我常觉得自己不够被稳定地爱着或选中。", dim: "love" },
        { id: "lk2", text: "我担心自己能力不够，配不上想要的位置。", dim: "worth" },
        { id: "lk3", text: "我缺乏可依靠的秩序感，生活常有点漂。", dim: "security" },
        { id: "lk4", text: "我渴望被看见、被承认，而不只是默默付出。", dim: "recognition" },
        { id: "lk5", text: "我缺少真正懂我的深度联结。", dim: "love" },
        { id: "lk6", text: "我害怕未来不确定，总想多存一点安全感。", dim: "security" },
        { id: "lk7", text: "做出成绩后如果没人夸，我会空落落的。", dim: "recognition" },
        { id: "lk8", text: "我常怀疑「我这样好不好 / 够不够好」。", dim: "worth" },
      ],
      score: function (answers, qs) {
        const key = multiDimPick(answers, qs, ["love", "worth", "security", "recognition"]);
        return { key: key, score: 0 };
      },
      results: {
        love: {
          title: "此刻更缺：被爱与归属",
          tag: "联结缺口",
          summary: "你内心记账本上，「有没有人坚定选我」权重很高。",
          analysis: "缺爱感会让人讨好或提前撤退。补法不是抓住所有人，而是经营少量高信任关系，并练习独自时的自我安抚。",
          traits: ["重归属", "怕抛弃", "敏感于距离", "渴望确认"],
          tip: "每周给自己写三句「我值得被爱」的具体证据。",
        },
        worth: {
          title: "此刻更缺：自我价值感",
          tag: "配得感缺口",
          summary: "你容易用表现证明「我可以」，停下来会心虚。",
          analysis: "价值感外包给成绩时，休息都会有罪疚。把价值从表现拆出一部分：品格、关系、技艺过程本身。",
          traits: ["自我怀疑", "高标准", "怕露怯", "要证据"],
          tip: "列一份「与业绩无关的优点清单」，月更一次。",
        },
        security: {
          title: "此刻更缺：安全与确定",
          tag: "秩序缺口",
          summary: "不确定会放大焦虑，你想抓住可控的一切。",
          analysis: "缺安全感时人会过度准备或回避冒险。用小确定（储蓄、作息、技能）垫底，再去碰不确定。",
          traits: ["求稳", "风险放大", "要预案", "怕突变"],
          tip: "为最怕的事写一页「最坏情况应对卡」。",
        },
        recognition: {
          title: "此刻更缺：被看见",
          tag: "承认缺口",
          summary: "你付出很多，却常觉得掌声来晚或来偏。",
          analysis: "被看见的需求很真实。与其等伯乐，不如设计可被看见的作品与表达，同时甄别谁的承认对你重要。",
          traits: ["要反馈", "怕埋没", "表现欲藏着", "在意评价"],
          tip: "主动同步进展给关键的人，而不是等被发现。",
        },
      },
    },

    desire: {
      id: "desire",
      brand: "渴望测",
      eyebrow: "MBTI Lab · Trend Fun",
      lede: "你此刻最想被满足的核心需求更接近哪一种？趣味版需求罗盘。",
      minutes: "2–3",
      theme: { accent: "#a65a4a", soft: "rgba(166,90,74,.14)", from: "#f7eeea", to: "#f0e5e0" },
      scale: SCALE,
      questions: [
        { id: "ds1", text: "我最想要自由：时间、选择与不被绑死。", dim: "freedom" },
        { id: "ds2", text: "我最想要成就：把一件大事做成并被记住。", dim: "achieve" },
        { id: "ds3", text: "我最想要亲密：有人懂我、站在我这边。", dim: "intimacy" },
        { id: "ds4", text: "我最想要平静：少噪音、少焦虑、日子安稳。", dim: "peace" },
        { id: "ds5", text: "限制和套路会让我很快想逃。", dim: "freedom" },
        { id: "ds6", text: "没有进展的日子会让我坐立不安。", dim: "achieve" },
        { id: "ds7", text: "独处太久我会想念深度陪伴。", dim: "intimacy" },
        { id: "ds8", text: "冲突和戏剧化会让我只想关机。", dim: "peace" },
      ],
      score: function (answers, qs) {
        const key = multiDimPick(answers, qs, ["freedom", "achieve", "intimacy", "peace"]);
        return { key: key, score: 0 };
      },
      results: {
        freedom: {
          title: "最渴望：自由",
          tag: "空间与选项",
          summary: "你要可退出、可转向、不被定义的生活弹性。",
          analysis: "自由需求强时，承诺会让你窒息——除非承诺是你自己选的。设计「有边界的自由」：固定少数责任，其余保持流动。",
          traits: ["厌束缚", "要选项", "自主", "怕锁死"],
          tip: "把自由写成具体指标：每周可控时间、可拒绝清单。",
        },
        achieve: {
          title: "最渴望：成就",
          tag: "进度与高峰",
          summary: "你靠做成事获得活着的实感。",
          analysis: "成就欲是引擎，也可能让你无法享受当下。交替安排「征服目标」与「无目的玩」，成就感才不会塌成空虚。",
          traits: ["要赢", "要进展", "高驱力", "怕停滞"],
          tip: "设立过程里程碑庆祝，而不是只在终点才允许高兴。",
        },
        intimacy: {
          title: "最渴望：亲密",
          tag: "懂与同行",
          summary: "你要深度联结，多于热闹社交。",
          analysis: "亲密渴望让你对关系质量极挑剔。与其广结缘，不如深耕；同时保持自我生活，避免把对方变成唯一氧气。",
          traits: ["求懂", "重质量", "怕表面", "要同盟"],
          tip: "主动发起一次深度对话，而不是等对方来懂你。",
        },
        peace: {
          title: "最渴望：平静",
          tag: "降噪与安稳",
          summary: "你想把人生音量调低，换呼吸感。",
          analysis: "平静不是躺平，是神经系统的刚需。减少输入、清理关系债务、固定作息，比再加一个目标更有效。",
          traits: ["求静", "厌戏剧", "要可预期", "护能量"],
          tip: "每天 20 分钟无屏幕时间，当作「平静剂量」。",
        },
      },
    },
  };

  const ORDER = [
    "nongdan",
    "sensitive",
    "peoplepleaser",
    "animalvibe",
    "ancientvibe",
    "talent",
    "career",
    "city",
    "lack",
    "desire",
  ];

  return {
    SCALE: SCALE,
    ORDER: ORDER,
    QUIZZES: QUIZZES,
    list: function () {
      return ORDER.map(function (id) {
        return QUIZZES[id];
      });
    },
    get: function (id) {
      return QUIZZES[id] || null;
    },
  };
})();
