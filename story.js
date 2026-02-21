// ============================================================
// 月球暗巷 — 故事内容
// ============================================================

const Story = {
  scenes: {

    // ========================================================
    //  开场：世界观与角色介绍
    // ========================================================

    intro_1: {
      mission: '了解你的处境',
      text: `<span class="location">[ 2072年 · 月球 ]</span>
人类在月球上建了一座城市。
只有一座。名叫<em>阿尔忒弥斯</em>。
五个巨大的铝合金穹顶像气泡一样扣在月球表面——阿姆斯特朗、奥尔德林、康拉德、比恩、谢泼德。每个穹顶直径不到两百米。连在一起，整座城市不过半公里宽。
<strong>两千人住在这里。</strong>
从矿工到走私者，从游客到亿万富翁。他们呼吸的每一口空气，都是桑切斯铝业冶炼铝矿时的副产品。
一家公司生产了全城的氧气。记住这一点。后面会考。`,
      choices: [
        {
          text: '继续',
          next: 'intro_2'
        }
      ]
    },

    intro_2: {
      text: `<span class="location">[ 你是谁 ]</span>
你叫<em>贾丝明·巴沙拉</em>。朋友叫你<strong>爵士</strong>。
26岁。在月球上出生长大。
白天，你是一名快递员——在穹顶之间送包裹，月薪 12,000 斯拉克。
晚上，你是一名走私者——替客户把违禁品（雪茄、打火机、烈酒原料）偷运进城。每月外快约 10,000 斯拉克。
<span class="system">[ 斯拉克 (SLG) = 阿尔忒弥斯的货币。1 SLG = 把 1 克货物从地球运到月球的费用。大约等于 1 美元。]</span>
你住在比恩穹顶的一个 3.5 平米铁盒子里。吃合成食品，喝再生水。
你的人生不差，但也好不到哪去。`,
      choices: [
        {
          text: '那我想要什么？',
          next: 'intro_3'
        }
      ]
    },

    intro_3: {
      text: `<span class="location">[ 你的目标 ]</span>
你想要一间<em>焊接工坊</em>。
你爸阿玛尔是阿尔忒弥斯最好的焊工。你从小看他干活——那种把两块金属变成一体的手艺，是你唯一真正崇拜过的东西。你们后来闹翻了（长话短说，你青春期做了蠢事），但焊接这门手艺你没丢。
一间工坊的年租金：<strong>416,922 斯拉克</strong>。
你现在的存款：<strong>8,000 斯拉克</strong>。
靠送快递和走私，你大约需要再攒 <strong>18 个月</strong>。
除非——有人给你一份改变一切的工作。
<span class="system">┌─────────────────────────────────┐</span>
<span class="system">│  终极目标：攒够钱开自己的工坊  │</span>
<span class="system">│  当前余额：8,000 / 416,922 SLG │</span>
<span class="system">└─────────────────────────────────┘</span>`,
      choices: [
        {
          text: '继续',
          next: 'intro_4'
        }
      ]
    },

    intro_4: {
      text: `<span class="location">[ 你该知道的规则 ]</span>
<strong>1. 月球会杀人</strong>
穹顶外是真空。零气压，极端温度。出去需要穿 100 公斤的 EVA 宇航服。你正在学——但还没拿到资格证。
<strong>2. 火是头号敌人</strong>
穹顶里是纯氧环境。任何明火都可能瞬间失控。这就是为什么可燃物全是违禁品——也是为什么走私有利可图。
<strong>3. 只有一个警察</strong>
治安官鲁迪。他盯了你好几年。证据够把你驱逐回地球——但不知道为什么，他还没动手。
<strong>4. 被抓 = 流放</strong>
阿尔忒弥斯没有监狱。犯了事就是一张回地球的单程票。你在地球上什么都没有。月球才是你的家。
<span class="system">[ 提示：每个选择都会影响你的金钱、声望、NPC信任度和道德值。这些数值决定故事走向和结局。]</span>`,
      choices: [
        {
          text: '继续',
          next: 'intro_5'
        }
      ]
    },

    intro_5: {
      text: `<span class="location">[ 操作指南 ]</span>
<span class="system">点击文本区域 → 跳过打字效果</span>
<span class="system">右上角 SLG → 你的钱包（点击7次可开启调试面板）</span>
<span class="system">右上角 [技能] → 查看已习得/未习得的技能</span>
<span class="system">右上角 [存档] / [读档] → 随时保存进度</span>
<span class="system">顶部任务栏 → 当前应该做什么</span>
<span class="system">—— 隐藏秘籍 ——</span>
<span class="system">在游戏中用键盘输入经典秘籍代码，可能会有惊喜。</span>
<span class="system">（提示：试试 DOOM、GTA 或者 Quake 的老玩家都懂的那些……）</span>
好了。你知道了你是谁，你在哪，你想要什么。
<strong>那就开始吧。</strong>`,
      choices: [
        {
          text: '进入游戏',
          effects(s) { s.chapter = 0; },
          next: 'prologue_wake'
        }
      ]
    },

    // ========================================================
    //  序章：又一个月球日
    // ========================================================

    prologue_wake: {
      mission: '去港口取走私货物',
      text: `<span class="location">[ 比恩穹顶 · 你的房间 · 肯尼亚时间 06:40 ]</span>
闹钟响了。不是真正的闹钟——是机模贴在枕头下面的震动。你把脸从枕头里拔出来，花了两秒想起自己是谁。
贾丝明·巴沙拉。爵士。二十六岁。月球居民。送货员。以及——如果你对自己诚实的话——走私者。
房间四平米。不，大概三平米半。在阿尔忒弥斯，空间是按斯拉克计价的，而你的预算只够住在比恩穹顶这个勉强能转身的铁盒子里。好处是房租便宜。坏处是你翻个身就能碰到三面墙。
机模又震了。你瞥了一眼屏幕。
<span class="system">[ 新讯息 ] 名越：货到了。今天的。你来不来？</span>
名越是港口的检查员。也是你的"合作伙伴"——说白了就是你贿赂他帮你把违禁品带进城。今天有一批货要处理。`,
      choices: [
        {
          text: '起床，准备去港口取货',
          effects(s) { /* nothing */ },
          next: 'prologue_corridor'
        },
        {
          text: '回一条讯息：「半小时到。多少钱？」',
          effects(s) { s.trust.namyue += 5; },
          next: 'prologue_corridor'
        }
      ]
    },

    prologue_corridor: {
      text: `<span class="location">[ 比恩穹顶 · 走廊 ]</span>
你推开门——不对，是滑开门，这里的门都是滑的，省空间。走廊窄得两个人错身都得侧着。
空气有股永远散不掉的金属味。阿尔忒弥斯的大气是纯氧，气压只有地球的五分之一。好处是呼吸不费力。坏处是任何明火都能在零点几秒内把你变成一根人形蜡烛。这也是为什么你的走私生意有市场——雪茄、打火机、乙醛，所有可燃的东西在这儿都是违禁品。
楼梯很长，但在月球上，台阶每级有半米高。你像弹簧一样一路蹦下去。月球重力只有地球的六分之一。刚来的人会觉得自己像超级英雄。住久了就知道，不过是骨质疏松来得更早。
穹顶之间有通道相连。从比恩到奥尔德林，穿过阿姆斯特朗中心穹顶，十分钟的路。`,
      choices: [
        {
          text: '直奔货运气密舱',
          next: 'prologue_airlock'
        },
        {
          text: '先去哈特奈尔酒吧吃个早餐',
          next: 'prologue_bar_early'
        }
      ]
    },

    prologue_bar_early: {
      text: `<span class="location">[ 阿姆斯特朗穹顶 · 哈特奈尔酒吧 ]</span>
酒吧这个点还没什么人。比利在吧台后面擦杯子——这件事他大概一天要做八百遍。
"早啊，爵士。"他头也不抬，"老样子？"
老样子就是一杯合成咖啡和一块蛋白质棒。味道像用纸板泡的水加一根橡皮。但这里的选择就这些。
你咬着蛋白质棒环顾四周。角落里有个穿着考究的男人在独饮——这个点喝酒，要么是刚下夜班，要么是有心事。吧台另一头，一个面熟的女人在翻机模。
<span class="system">[ 早餐 -150 SLG ]</span>`,
      onEnter(s) { s.slugs -= 150; },
      choices: [
        {
          text: '跟比利聊几句最近的八卦',
          effects(s) { s.trust.billy += 5; },
          next: 'prologue_billy_chat'
        },
        {
          text: '吃完就走，名越还在等',
          next: 'prologue_airlock'
        }
      ]
    },

    prologue_billy_chat: {
      text: `"最近城里不太平。"比利把杯子在灯下照了照，像是在跟杯子说话。
"怎么说？"
"谢泼德那边来了几个生面孔。不像游客。"他压低声音，"听说跟桑切斯铝业有关。你知道那家公司——给全城供氧的。"
你当然知道。桑切斯铝业冶炼铝的副产品是氧气，全城两千多人呼吸的每一口空气都是他们的生产废料。垄断了氧气，就等于捏住了阿尔忒弥斯的喉咙。
"还有——"比利顿了一下，"鲁迪最近查得紧。你小心点。"
鲁迪。治安官。唯一的治安官。他盯了你好几年了。
<span class="inner">鲁迪是个问题。但暂时不是今天的问题。</span>`,
      onEnter(s) {
        s.flags.billy_info = true;
        s.trust.billy += 5;
      },
      choices: [
        {
          text: '「谢了，比利。回见。」去港口取货',
          next: 'prologue_airlock'
        }
      ]
    },

    prologue_airlock: {
      mission: '跟名越完成走私交易',
      text: `<span class="location">[ 奥尔德林穹顶 · 货运气密舱 ]</span>
货运气密舱永远是一副兵荒马乱的样子。集装箱从地球飞来，经过肯尼亚太空集团的火箭送上月球，在这里拆包、检验、分发。空气里弥漫着月尘的铁锈味——那些微小的混蛋颗粒像带刺的玻璃碎片，吸进肺里能把肺泡撕成筛子。
名越站在检查台后面。他看到你，微微抬了下下巴。
你走过去。台上放着一个标准尺寸的货箱。
名越翻了翻里面的东西——3公斤散装烟草、50包卷烟纸、20只打火机、10罐打火机液。全是可燃物。全是违禁品。
他把箱子放下，没盖戳。
"最近风声紧。"名越说。`,
      choices: [
        {
          text: '「多少？」——直接谈价',
          next: 'prologue_negotiate'
        },
        {
          text: '「紧到什么程度？」——先探口风',
          next: 'prologue_probe'
        },
        {
          text: '「那我改天来。」——放弃这单',
          next: 'prologue_abort'
        }
      ]
    },

    prologue_negotiate: {
      text: `名越伸出三根手指。
"三百。"
平时是两百。他这是在加价。但在这一行，讨价还价是基本功。
你掂量了一下。三公斤烟草加配件，卖出去大概能赚两千斯拉克。三百的过关费不算离谱，但原则问题是——你不能让他觉得加价是理所当然的。`,
      choices: [
        {
          text: '「两百五，老价。别因为风声紧就涨价。」',
          effects(s) { s.slugs -= 250; s.rep.underground += 2; },
          next: 'prologue_smuggle_done'
        },
        {
          text: '「三百就三百。快点。」',
          effects(s) { s.slugs -= 300; s.trust.namyue += 5; },
          next: 'prologue_smuggle_done'
        },
        {
          text: '「两百，老规矩。你不干我找别人。」',
          effects(s) { s.slugs -= 200; s.trust.namyue -= 10; s.rep.underground += 5; },
          next: 'prologue_smuggle_done'
        }
      ]
    },

    prologue_probe: {
      text: `名越环顾一圈，确认没人注意这边。
"鲁迪这周在港口区转了三次。不是巡逻那种转——是盯梢那种转。"
你的胃微微一紧。鲁迪来港口区盯梢，不一定是冲你来的。但也不一定不是。
"而且，"名越继续说，"上头下了新规定，抽检率要提高。不是我一个人能说了算的。"
他又伸出三根手指。"三百。真不是我坑你。"`,
      onEnter(s) { s.flags.rudy_spotted_you = true; },
      choices: [
        {
          text: '「明白了。三百，给你。」',
          effects(s) { s.slugs -= 300; s.trust.namyue += 5; },
          next: 'prologue_smuggle_done'
        },
        {
          text: '「鲁迪的事我来处理。两百五，不能再多了。」',
          effects(s) { s.slugs -= 250; },
          next: 'prologue_smuggle_done'
        }
      ]
    },

    prologue_abort: {
      text: `名越耸耸肩。"随你。但东西放不了太久，检验区有监控轮换。"
你转身离开货运气密舱。三公斤烟草在那儿等着，但你的直觉说今天不对劲。直觉在月球上值很多钱——在地球上也是。
<span class="inner">这意味着今天少赚两千斯拉克。但至少不用冒被鲁迪逮住的风险。在阿尔忒弥斯，被驱逐回地球是最重的惩罚。没有监狱——只有单程票。</span>`,
      onEnter(s) { s.morality += 5; s.rep.official += 3; },
      choices: [
        {
          text: '去酒吧，你需要一杯酒',
          next: 'prologue_bar_main'
        }
      ]
    },

    prologue_smuggle_done: {
      mission: '送货给客户，然后回酒吧',
      text(s) {
        const paid = s.slugs; // already deducted
        return `名越在箱子上盖了阿尔忒弥斯的戳子。官方手续完成。
<span class="system">[ 走私交易完成 ]</span>
你把箱子搬上小货车。接下来是送货环节——客户是个住在康拉德穹顶的退休工程师，好这口。合法的快递员白天送合法的东西，晚上你送另一种。
半小时后，货送到了。工程师笑呵呵地塞给你一个信封。
<span class="system">[ +2,000 SLG | 走私利润 ]</span>
你数了数今天的收支。港口过关费已经付了，净利润还行。这就是你的日常。月球上最古老的职业之一。
<span class="inner">你已经干这行六年了。每次都告诉自己"再干最后一年"。</span>`;
      },
      onEnter(s) {
        s.slugs += 2000;
        s.flags.smuggle_success = true;
        s.flags.namyue_bribed = true;
        Engine.addSkill('smuggle', '走私流程');
      },
      choices: [
        {
          text: '去酒吧庆祝一下',
          next: 'prologue_bar_main'
        },
        {
          text: '回家休息——等等，机模又在震',
          next: 'prologue_gizmo_trond'
        }
      ]
    },

    prologue_bar_main: {
      text(s) {
        const visited = s.visitedScenes.includes('prologue_bar_early');
        const base = `<span class="location">[ 阿姆斯特朗穹顶 · 哈特奈尔酒吧 ]</span>`;
        if (visited) {
          return base + `\n酒吧比早上热闹多了。你在老位子坐下。比利看你一眼，已经在调酒了。
"你那个朋友——"比利把一杯什么东西推过来，"说的不是我。是你的机模在响。"
果然。机模在口袋里疯狂震动。`;
        }
        return base + `\n哈特奈尔酒吧是阿尔忒弥斯最接近"社区中心"的地方。不是因为它有多好，而是因为它是唯一一个所有人都会来的地方。富人、穷人、游客、走私者、治安官——所有人都在这里喝同样难喝的合成酒。
比利在吧台后面。他是那种什么都知道但什么都不说的人——除非你问对了问题，或者付对了价钱。
你刚坐下，机模就开始震。`;
      },
      choices: [
        {
          text: '查看机模讯息',
          next: 'prologue_gizmo_trond'
        }
      ]
    },

    prologue_gizmo_trond: {
      mission: '查看特龙·兰德维克的加密讯息',
      text: `<span class="system">[ 新讯息 · 加密频道 ]</span>
<span class="system">发件人：T.兰德维克</span>
<span class="system">内容：有一份工作。面谈。今晚。谢泼德穹顶我家。报酬不是你平时的级别。——特龙</span>
特龙·兰德维克。挪威电信大亨。阿尔忒弥斯最有钱的人之一。住在谢泼德穹顶——那个穹顶的房子比你整层楼都大。
你替他送过几次"特殊快递"。他出手大方，从不问多余的问题。但他也从不亲自发加密讯息。
<span class="inner">"报酬不是你平时的级别"——这句话要么意味着好事，要么意味着大事。在你的经验里，大事和好事很少是同一件事。</span>`,
      onEnter(s) { s.chapter = 0; },
      choices: [
        {
          text: '「今晚见。」回复特龙',
          next: 'prologue_end'
        },
        {
          text: '「什么工作？先说说再定。」试探一下',
          next: 'prologue_trond_probe'
        }
      ]
    },

    prologue_trond_probe: {
      text: `回复发出去三秒，特龙的消息就来了。
<span class="system">不在线上说。来了你就知道了。就今晚。</span>
<span class="inner">行吧。有钱人说话都这样——不告诉你为什么，但你知道最终还是会去。因为你需要钱。因为你永远需要钱。</span>`,
      choices: [
        {
          text: '「行。」',
          next: 'prologue_end'
        }
      ]
    },

    prologue_end: {
      text: `你关掉机模，深吸一口气。纯氧，20%地球标准气压。吸进去没什么感觉，但你知道外面——穹顶铝壳外面——是真空。没有空气，没有声音，零下170度到零上120度来回切换。
阿尔忒弥斯的穹顶壁只有几厘米厚。几厘米铝合金和碎石，隔开了生与死。
你在这几厘米的安全余量里讨生活。
<span class="inner">今晚去谢泼德见特龙。看看这位挪威大亨想让你干什么。</span>
<span class="system">[ 序章完 ]</span>`,
      choices: [
        {
          text: '夜幕降临——前往谢泼德穹顶',
          effects(s) { s.chapter = 1; },
          next: 'ch1_travel'
        }
      ]
    },

    // ========================================================
    //  第一章：不该接的电话
    // ========================================================

    ch1_travel: {
      mission: '前往谢泼德穹顶，面见特龙·兰德维克',
      text: `<span class="location">[ 阿姆斯特朗穹顶 → 谢泼德穹顶 · 通道 ]</span>
从城市中心到谢泼德穹顶，要穿过一条两百米长的连接通道。通道壁是半透明的——你能看到外面的月球表面。灰色的。永远是灰色的。没有风，没有云，没有任何活着的东西。只有无尽的灰色土壤和远处锯齿状的环形山。
一对游客夫妇停在观景窗前自拍。男人穿着印有"I ♥ ARTEMIS"的T恤。女人举着机模试图把地球拍进画面——那个蓝色的小点挂在漆黑的天幕上，像一颗快要熄灭的灯泡。
你从他们身边走过。你已经很久没有觉得这片风景有什么特别了。
谢泼德穹顶到了。这里的空气都闻起来更贵。走廊更宽，灯光更暖，脚下铺的是仿实木地板——在月球上，木头比黄金还贵。`,
      choices: [
        {
          text: '直奔兰德维克府邸',
          next: 'ch1_mansion_door'
        },
        {
          text: '在附近转一圈，观察环境',
          next: 'ch1_recon'
        }
      ]
    },

    ch1_recon: {
      text: `你在谢泼德穹顶绕了一圈。职业习惯——在进任何地方之前，先搞清楚出口在哪。
两个出口。一个通向阿姆斯特朗穹顶的主通道，你刚才走过来的。另一个是货运通道，平时锁着，但你知道密码——去年替特龙送"快递"的时候他给你的。
兰德维克府邸在穹顶最高层。整层都是他的。门口没有看到保安——不对，窗户边有个影子。那应该是伊琳娜。特龙的保镖。前俄罗斯某部门的人。她有一张看谁都像欠她钱的脸。
<span class="inner">两个出口。一个保镖。一个有钱的客户。一份不知道内容的工作。呼吸，爵士。</span>`,
      onEnter(s) { s.rep.underground += 2; },
      choices: [
        {
          text: '够了，去敲门',
          next: 'ch1_mansion_door'
        }
      ]
    },

    ch1_mansion_door: {
      text: `<span class="location">[ 谢泼德穹顶 · 兰德维克府邸 ]</span>
门是真正的木门。你敲了三下。
伊琳娜开的门。果然是那张经典表情——仿佛你的存在本身就冒犯了她。她没说话，侧身让你进去。
府邸内部跟阿尔忒弥斯的其他地方完全不同。真皮沙发，实木书架，甚至有一幅油画——是从地球运上来的，光运费就够你工作十年。
特龙·兰德维克坐在沙发上。五十多岁，北欧人的金发已经花白，但眼睛亮得像两枚硬币。他手里转着一杯不知道什么酒——在他这个收入水平，大概是真正的威士忌，不是合成的。
"爵士。坐。"他指了指对面的椅子。`,
      choices: [
        {
          text: '坐下，等他开口',
          next: 'ch1_trond_pitch'
        },
        {
          text: '「先说好，我不干杀人放火的活。」',
          effects(s) { s.morality += 5; },
          next: 'ch1_trond_pitch'
        }
      ]
    },

    ch1_trond_pitch: {
      mission: '听取特龙的提议，决定是否接受',
      text(s) {
        const quip = s.morality > 0
          ? `特龙笑了。"放心。虽然结果可能涉及一点……烟花效果。"\n他放下酒杯，身体前倾。`
          : `特龙放下酒杯，身体前倾。`;
        return `${quip}
"你知道桑切斯铝业？"
"给全城供氧的那家。"
"对。也是目前最大的铝和硅生产商。"他停了一下，"最近有人在暗中收购桑切斯的股份。一个巴西集团——帕拉西奥。如果他们拿到控股权，就等于控制了阿尔忒弥斯的氧气供应。"
<span class="inner">一个巴西犯罪集团控制了月球唯一城市的氧气。这不是商业新闻，这是恐怖故事。</span>
"我需要你去月球表面，破坏桑切斯的几台丰田矿车。没有矿石就没法冶炼。没有冶炼就没有收入。没有收入，帕拉西奥的收购就不值钱了。"
他看着你。
"报酬：十万斯拉克。"
<span class="system">[ 任务提议：破坏桑切斯矿车 · 报酬 100,000 SLG ]</span>`;
      },
      choices: [
        {
          text: '「十万？这不是一般的快递活。为什么找我？」',
          next: 'ch1_why_me'
        },
        {
          text: '「十五万。出舱作业的风险你又不是不知道。」',
          next: 'ch1_negotiate_higher'
        },
        {
          text: '「我需要想想。」',
          next: 'ch1_think_it_over'
        }
      ]
    },

    ch1_why_me: {
      text: `"因为你会出舱。"特龙说，"或者说，你正在学。戴尔·夏皮罗在教你，对吧？"
你眨了眨眼。这个信息不是随便能知道的。
"我需要一个能在月球表面行动的人，同时又不是公会的注册成员——公会的人每一步都有记录。而你，"他微笑了一下，"你习惯不留记录。"
<span class="inner">他做过调查。对你做过调查。这说明两件事：第一，他很认真。第二，你在他面前没有什么隐私。</span>`,
      choices: [
        {
          text: '「我还没拿到EVA认证。」',
          next: 'ch1_eva_concern'
        },
        {
          text: '「行。十万。我干。」',
          effects(s) {
            s.flags.accepted_trond_job = true;
            s.trust.trond += 15;
            s.morality -= 10;
          },
          next: 'ch1_accepted'
        }
      ]
    },

    ch1_negotiate_higher: {
      text: `特龙盯着你看了三秒。然后他笑了——不是被冒犯的笑，是觉得有趣的笑。
"十二万。"他说。"这已经是很大的善意了。你一年的送货薪水才十四万四。我给你十个月的工资。"
<span class="inner">他甚至知道你一年赚多少。</span>`,
      onEnter(s) { s.flags.negotiated_higher = true; },
      choices: [
        {
          text: '「十二万。成交。」',
          effects(s) {
            s.flags.accepted_trond_job = true;
            s.trust.trond += 10;
            s.morality -= 10;
            s.rep.underground += 3;
          },
          next: 'ch1_accepted'
        },
        {
          text: '「我还是要想想。明天答复你。」',
          next: 'ch1_think_it_over'
        }
      ]
    },

    ch1_eva_concern: {
      text: `"所以你需要加紧训练。"特龙说，"戴尔不用知道具体的事。你只需要从他那里学会基本的出舱操作。破坏矿车的技术部分，我有一个人帮你——斯沃博达。你应该认识他，帮你买过不该买的化学品那位。"
斯沃博达。你的技术顾问。好吧，看来特龙把你身边的人都摸透了。
"时间线是两周。两周后，帕拉西奥的收购案就要通过。在那之前，矿车必须停摆。"
<span class="system">[ 任务时限：两周 ]</span>`,
      choices: [
        {
          text: '「两周太紧了……但十万斯拉克够松的。我干。」',
          effects(s) {
            s.flags.accepted_trond_job = true;
            s.trust.trond += 15;
            s.morality -= 10;
          },
          next: 'ch1_accepted'
        },
        {
          text: '「让我再想一晚。」',
          next: 'ch1_think_it_over'
        }
      ]
    },

    ch1_think_it_over: {
      text: `特龙点点头，没有催你。"明天晚上之前给我答复。"他说，"但爵士——"
他站起来，走到窗边。窗外是月球表面。灰色的荒原在地平线上弯曲，因为月球太小了，你能看到曲率。
"有些事你不做，就会有别人做。而别人做的结果，可能是整座城市的氧气被一个犯罪集团掐在手里。你想想这意味着什么。"
伊琳娜已经打开了门。你该走了。
<span class="inner">十万斯拉克。两周。破坏矿车。对抗一个巴西犯罪集团。用你还没学会的技能。在你可能死掉的真空环境里。这听起来不像一份工作，更像一种自杀的创意方式。</span>`,
      choices: [
        {
          text: '回家。你需要睡一觉。',
          next: 'ch1_night_decision'
        }
      ]
    },

    ch1_night_decision: {
      mission: '做出决定：接不接特龙的活',
      text: `<span class="location">[ 比恩穹顶 · 你的房间 · 深夜 ]</span>
你躺在床上盯着天花板。天花板离你的鼻子大概五十厘米。
十万斯拉克。够你付八个月房租，加上你一直想要的那套私人焊接工具，再加上给爸爸寄一笔钱——如果你还跟他说话的话。
但如果失败了呢？被桑切斯的人发现，最好的结果是坐火箭回地球。最坏的结果是死在月球表面，变成又一具穿着EVA服的尸体，被月尘慢慢掩埋。
机模亮了。戴尔的消息。
<span class="system">明天有空吗？可以加练一次EVA。你上次的装备检查漏了两步。——戴尔</span>
<span class="inner">你需要EVA训练。不管接不接特龙的活。</span>`,
      choices: [
        {
          text: '回复戴尔：「明天见。」然后回复特龙：「我干。」',
          effects(s) {
            s.flags.accepted_trond_job = true;
            s.trust.trond += 10;
            s.morality -= 10;
          },
          next: 'ch1_accepted_delayed'
        },
        {
          text: '只回复戴尔。特龙的事……再说',
          next: 'ch1_dodge'
        }
      ]
    },

    ch1_accepted: {
      text(s) {
        const amount = s.flags.negotiated_higher ? '十二万' : '十万';
        return `你站起来。"${amount}。不许拖欠。"
特龙举起酒杯。"一言为定。"
伊琳娜送你出门。在门口，她做了一件出乎意料的事——她递给你一张小纸条。纸条上是一串数字。
"紧急联络频道。"她说，声音像砂纸，"如果出了事，用这个。"
你把纸条塞进口袋，在谢泼德穹顶的走廊上站了一会儿。走廊空荡荡的。你的脚步声在仿实木地板上回响。
<span class="inner">你刚刚接了一份可能让你死在月球表面的工作。但至少报酬不错。</span>
<span class="system">[ 第一章完 ]</span>`;
      },
      onEnter(s) { Engine.addClue('emergency_channel'); },
      choices: [
        {
          text: '第二天——去找戴尔训练',
          effects(s) { s.chapter = 2; },
          next: 'ch2_prep'
        }
      ]
    },

    ch1_accepted_delayed: {
      text: `你发了两条消息。一条给戴尔，一条给特龙。
特龙秒回：
<span class="system">好。明天我把详细计划发给你。——T</span>
<span class="inner">就这样。两条消息。你的人生转了个弯。希望不是转进悬崖。</span>
你关掉机模，闭上眼。明天开始训练。
<span class="system">[ 第一章完 ]</span>`,
      choices: [
        {
          text: '第二天——前往EVA训练场',
          effects(s) { s.chapter = 2; },
          next: 'ch2_prep'
        }
      ]
    },

    ch1_dodge: {
      text: `你只回了戴尔。特龙的消息还亮着，未读的红点像一只眼睛。
<span class="inner">不急。先学会不死在月球外面，再决定要不要为了十万斯拉克冒死。</span>
你翻了个身。明天再说。
<span class="system">[ 第一章完 ]</span>`,
      onEnter(s) { s.morality += 5; },
      choices: [
        {
          text: '第二天——前往EVA训练场',
          effects(s) {
            s.chapter = 2;
            s.flags.accepted_trond_job = true; // 最终还是得接
          },
          next: 'ch2_prep'
        }
      ]
    },

    // ========================================================
    //  第二章：穿上那套皮
    // ========================================================

    ch2_prep: {
      mission: '跟戴尔完成EVA训练',
      text: `<span class="location">[ 阿姆斯特朗穹顶 · EVA集训室 · 次日 ]</span>
EVA——舱外活动。说白了就是穿着一百公斤的宇航服到月球表面去干活。在地球上你连这套衣服都提不起来，但在月球重力下，它只有大约十七公斤的体感重量。
戴尔·夏皮罗已经在集训室等你了。他是公会注册的EVA专家——这意味着他有合法资格在月球表面活动。你没有。你只是他的"学员"。
"迟到了。"他说。但他在笑。
戴尔比你大三岁。你们以前约会过。现在不了。但他还是愿意教你EVA——你不确定这是因为友谊还是因为他还没死心。
"今天学什么？"你问。
"今天——"他拍了拍挂在墙上的一套EVA服，"你要学会不死。"`,
      choices: [
        {
          text: '「听起来是个不错的起点。」',
          next: 'ch2_suit_check'
        },
        {
          text: '「上次出了什么问题？」',
          next: 'ch2_last_time'
        }
      ]
    },

    ch2_last_time: {
      text: `"上次你的装备检查漏了两步。"戴尔的表情变得严肃，"氧气瓶阀门确认和通讯频道测试。在模拟器里无所谓。在外面——"他指了指穹顶壁的方向，"漏一步就是一条命。"
<span class="inner">他没有在吓你。在月球表面，任何小错误都可能致命。不是夸张——是物理定律。真空不跟你讲道理。</span>`,
      choices: [
        {
          text: '「不会再犯了。我们开始吧。」',
          next: 'ch2_suit_check'
        }
      ]
    },

    ch2_suit_check: {
      mission: '完成EVA装备检查（别漏项）',
      text: `<span class="location">[ EVA装备检查流程 ]</span>
戴尔把检查清单投影在墙上。
"EVA服穿上之后，出舱之前，每一步都要做到。少一步我就不开气密舱的门。"
<span class="system">[ EVA装备检查清单 ]</span>
<span class="system">1. 检查氧气瓶压力 — 必须满载</span>
<span class="system">2. 通讯频道测试 — 确认双向通话</span>
<span class="system">3. 温控系统启动 — 确认加热元件工作</span>
<span class="system">4. 头盔密封检查 — 听不到嘶声</span>
<span class="system">5. 手套灵活性测试 — 五指均可弯曲</span>
<span class="system">6. 靴底磁力锁测试 — 确保附着力</span>
你穿上了EVA服。一百公斤裹在身上，像被一个温柔的巨人抱住。在月球重力下，体感大概是背了一个大书包。
"开始检查。"戴尔说。`,
      choices: [
        {
          text: '严格按照清单，逐项检查',
          effects(s) {
            s.flags.eva_suit_checked = true;
            s.trust.dale += 10;
          },
          next: 'ch2_check_pass'
        },
        {
          text: '快速过一遍，你想赶紧出去',
          effects(s) {
            s.trust.dale -= 5;
          },
          next: 'ch2_check_rush'
        }
      ]
    },

    ch2_check_pass: {
      text: `你花了十五分钟，一项一项过。氧气——满。通讯——"戴尔，听到吗？""响亮清晰。"温控——绿灯。头盔——密封完好，没有泄漏的嘶声。手套——五指灵活。靴底磁力锁——咔嗒，锁定。
"完美。"戴尔点了下头。这是你第一次在装备检查上没被他纠正。
<span class="inner">一件小事。但在月球上，小事就是大事。</span>
<span class="system">[ 习得技能：EVA装备检查 ]</span>`,
      onEnter(s) {
        Engine.addSkill('eva_inspect', 'EVA装备检查');
      },
      choices: [
        {
          text: '进入气密舱',
          next: 'ch2_airlock'
        }
      ]
    },

    ch2_check_rush: {
      text: `你快速过了一遍。氧气？差不多满。通讯？没问题。其他的……看起来都正常。
"停。"戴尔的声音像刀片，"温控。"
你低头看。温控指示灯是黄色的，不是绿色的。你错过了。
"黄灯意味着加热元件有一路不工作。"戴尔走过来，按了一串操作序列，灯变绿了。"在外面，月球暗面的温度是零下一百七十度。一路加热元件故障意味着你身体的一侧会在二十分钟内开始结冰。"
他看着你，不说话。那种"我不骂你但你自己想想"的眼神。
<span class="inner">好吧。他是对的。</span>`,
      choices: [
        {
          text: '「不会有下次了。」重新检查一遍',
          effects(s) {
            s.trust.dale += 3;
            s.flags.eva_suit_checked = true;
          },
          next: 'ch2_airlock'
        }
      ]
    },

    ch2_airlock: {
      text: `<span class="location">[ 气密舱 ]</span>
气密舱是一个四平米的金属盒子。两扇门——内门通向城市，外门通向真空。两扇门永远不能同时打开，否则整个穹顶的空气会在几秒内被吸走。
戴尔关上内门。你听到锁栓咬合的声音。然后是减压——舱内的空气被慢慢抽走。你的耳朵开始疼。EVA服开始膨胀，因为外面的气压在下降。
"呼吸正常。"戴尔在通讯里说，"减压完成需要三分钟。这三分钟里，检查一遍你的氧气读数。"
你看了一眼手腕上的显示面板。氧气100%。可用时间：4小时12分钟。
三分钟后，外门亮了绿灯。
"准备好了？"戴尔问。`,
      choices: [
        {
          text: '「开门。」',
          next: 'ch2_surface'
        }
      ]
    },

    ch2_surface: {
      isEVA: true,
      mission: '跟随戴尔，在月球表面练习行走',
      text: `<span class="location">[ 月球表面 ]</span>
外门打开。
你永远无法完全习惯这一刻。
没有声音。绝对的、彻底的、宇宙级别的寂静。你只能听到自己的呼吸和EVA服里生命维持系统的嗡鸣。
脚下是灰色的月球土壤——月壤。它看起来像水泥粉，踩上去却像踩在湿沙上。你的靴印清晰得像刻上去的。在月球上，没有风，没有雨。你的脚印可以保存一百万年。
远处的地平线近得不真实。月球太小了，曲率肉眼可见——你总觉得自己站在一个巨大球体的顶端。天空是黑的。不是夜晚的黑——是虚无的黑。太阳挂在一个不该出现的角度，不发散，不温暖，只是一个刺目的白点。
戴尔走在前面。他的动作流畅而自信——EVA老手的步态。在月球上走路要用一种弹跳步，像慢动作跑步。
"跟上。"他说，"今天的训练区在两百米外。注意你的脚——月尘很滑。"`,
      choices: [
        {
          text: '小心翼翼地跟上，模仿戴尔的步态',
          effects(s) { s.trust.dale += 3; },
          next: 'ch2_training_ground'
        },
        {
          text: '试着加快速度——你想证明自己',
          next: 'ch2_stumble'
        }
      ]
    },

    ch2_stumble: {
      isEVA: true,
      text: `你加快了脚步。月球重力下你的每一步都能跳出一米多高——感觉很爽。像飞一样。
然后你的靴子碰到一块半埋在月壤里的石头。
在地球上，你会踉跄一步然后站稳。在月球上，你的身体带着一百公斤的EVA服，以六分之一重力的速度缓慢地、不可逆转地失去平衡。你像一棵被锯倒的树，慢慢地、优雅地、完全控制不住地朝左侧倒去。
砰。
你侧面着地。月尘扬起来——不是像地球上那样迅速落下，而是缓慢地飘散，像水中的墨滴。有些颗粒要花好几分钟才能落回地面。
"……第一课。"戴尔蹲下来，伸出手，"月球上不要跑。"
<span class="inner">你的脸在头盔里热得发烫。好在他看不见。</span>`,
      choices: [
        {
          text: '抓住他的手，爬起来。「收到。」',
          effects(s) { s.trust.dale += 5; },
          next: 'ch2_training_ground'
        }
      ]
    },

    ch2_training_ground: {
      isEVA: true,
      text: `<span class="location">[ 月球表面 · 训练区 ]</span>
训练区是一块被标记桩围出来的平地。远处能看到桑切斯铝业的熔炼厂——一个巨大的、蜘蛛一样的金属结构趴在月球表面上。再远处，几台丰田矿车正在自动采集矿石。它们像缓慢移动的金属甲虫，每台有四米高、十米长。
<span class="inner">那就是你要破坏的东西。但现在不是想这个的时候。</span>
"好。"戴尔停下来，"今天练两个科目。第一：负重移动。第二：基础工具使用。"
他从腰带上解下一个工具箱。
"在月球上搬东西和地球完全不同。重力是六分之一，但惯性不变。一个六十公斤的工具箱你能轻松举起来，但如果你突然停下——它不会停。它会带着你继续滑出去。"`,
      choices: [
        {
          text: '认真学习负重移动技巧',
          next: 'ch2_training_move'
        },
        {
          text: '「那些矿车——」偷偷打听一下',
          next: 'ch2_training_ask_cart',
          condition(s) { return s.flags.accepted_trond_job; }
        }
      ]
    },

    ch2_training_ask_cart: {
      isEVA: true,
      text: `"那些矿车——"你尽量让语气显得随意，"是自动的？"
戴尔顺着你的目光看过去。"丰田月村型。全自动。采集辉长岩矿石，送到熔炼厂。每台电池2.4兆瓦时，六个轮子，每个直径一米五。"他转回头，"为什么问？"
"就好奇。"
戴尔盯着你看了一秒。他在EVA头盔后面的表情你看不太清。
"好奇。"他重复了一遍，然后不再追问。"来，练负重。"
<span class="inner">他没信。但他没问。这就是戴尔——他给你空间，但他不是傻子。</span>`,
      onEnter(s) { Engine.addClue('cart_specs'); },
      choices: [
        {
          text: '继续训练',
          next: 'ch2_training_move'
        }
      ]
    },

    ch2_training_move: {
      isEVA: true,
      text: `接下来的一个小时，你学到了月球负重移动的精髓：
<strong>不要用"提"的思维，要用"推"的思维。</strong>重力小，但摩擦力也小。靠推比靠举更安全。
<strong>转弯时先减速。</strong>惯性不会因为重力减小而消失。你和六十公斤的工具箱一起急转弯，结果只会是你们一起摔进月尘里。
<strong>永远保持三点接触。</strong>在斜面或不平地形上，至少三个支撑点——两脚一手，或两手一脚。
你练了二十遍。搬起、移动、放下。搬起、移动、放下。单调但必要。每一遍戴尔都在旁边看着，偶尔纠正你的姿势。
"不错。"他终于说。在戴尔的词典里，"不错"约等于最高赞扬。
<span class="system">[ 习得技能：月表移动 ]</span>`,
      onEnter(s) {
        Engine.addSkill('lunar_move', '月表移动');
      },
      choices: [
        {
          text: '继续第二个科目：工具使用',
          next: 'ch2_training_tools'
        }
      ]
    },

    ch2_training_tools: {
      isEVA: true,
      text: `<span class="location">[ 训练区 · 工具实操 ]</span>
戴尔从工具箱里取出一把气焊枪。在阳光下，焊枪的金属表面反射出刺眼的白光。
"真空焊接。"他说，"和地球完全不同。没有空气意味着没有氧化。焊缝反而更干净。但也意味着——"
"没有对流散热。"你接过来。
他挑了挑眉。"做过功课？"
"斯沃博达给我看过资料。"
<span class="inner">其实是斯沃博达在你的机模上塞了十八页的焊接教程。你看了三页就睡着了。但基本原理还是记住了。</span>
"好。那你知道在真空中焊接，热量只能通过辐射和传导消散。这意味着冷却更慢。你需要——"
他被打断了。
你的头盔通讯里突然出现了一段杂音。然后是一个声音——不是戴尔的。`,
      choices: [
        {
          text: '「戴尔，你听到了吗？」',
          next: 'ch2_incident'
        }
      ]
    },

    ch2_incident: {
      isEVA: true,
      mission: '穹顶外壳受损！决定是否前往B-7区',
      text: `"听到了。"戴尔已经切换到公共频道。"这是公会的紧急广播。"
<span class="system">[ 紧急广播 ] 注意所有舱外人员。B-7区外壳检测发现异常。可能存在微陨石撞击损伤。请避开B-7区域。公会外检组正在派遣。</span>
B-7区。比恩穹顶第七区段。你平时回家要经过的地方。
"微陨石撞击。"戴尔的语气变了，变得紧绷。"如果穿透了外壳——"
"那是真空泄漏。"
"不是直接泄漏。穹顶是双层壳——两层六厘米厚的铝合金中间夹碎石。微陨石大概只打穿了外层。但如果不修补，下一次撞击就可能打穿内层。"
戴尔看向比恩穹顶的方向。在月球表面，穹顶看起来像一个巨大的银色半球，反射着阳光。
"公会外检组在另一边。等他们过来至少要一个小时。"`,
      choices: [
        {
          text: '「我们过去看看。」',
          next: 'ch2_go_check'
        },
        {
          text: '「不是我们的事。让公会处理。」',
          effects(s) { s.morality -= 3; },
          next: 'ch2_stay_put'
        }
      ]
    },

    ch2_go_check: {
      isEVA: true,
      text: `"你还不是公会成员。"戴尔提醒你。
"我知道。但如果外层已经破了，每多等一分钟风险就大一分。"
戴尔沉默了三秒。然后他说："跟紧我。别碰任何东西，除非我说可以。"
你们朝B-7区移动。弹跳步，两百米，月球上大概三分钟。
远远地你就看到了——一个碟子大小的凹陷在穹顶外壳上，边缘是亮银色的新鲜金属，像一个闪闪发光的伤疤。
戴尔凑近检查。"外壳穿透了。碎石层暴露。内壳……"他用手指摸了摸，"内壳完好。但外壳这个口子需要马上补。"
他回头看你。
"这是一个现场教学机会。你敢不敢试？"`,
      choices: [
        {
          text: '「教我。」',
          effects(s) {
            s.trust.dale += 15;
            s.rep.guild += 10;
          },
          next: 'ch2_repair'
        },
        {
          text: '「你来。我在旁边看。」',
          effects(s) { s.trust.dale += 5; },
          next: 'ch2_watch_repair'
        }
      ]
    },

    ch2_stay_put: {
      isEVA: true,
      text: `"你说得对。"戴尔说。但他的语气听起来不太对。
你们继续训练。但戴尔的心思明显不在这了——他时不时看向比恩穹顶的方向。
二十分钟后，公会广播又响了。
<span class="system">[ 广播 ] B-7区外壳损伤确认。外检组已到达。修复中。感谢所有舱外人员配合。</span>
"修好了。"你说。
"嗯。"戴尔收回目光。"继续练。"
<span class="inner">但你注意到他后来的语气一直有点冷。不是生气——是失望。在月球上，所有人都得看彼此的命。你刚才的选择告诉了他一些关于你的事。</span>`,
      choices: [
        {
          text: '继续完成训练',
          next: 'ch2_return'
        }
      ]
    },

    ch2_repair: {
      isEVA: true,
      mission: '在戴尔指导下修复穹顶外壳',
      text: `<span class="location">[ B-7区 · 穹顶外壳 ]</span>
戴尔手把手地指导你。
"气焊枪调到低功率。真空环境下金属熔化温度不变，但散热更慢——小心别烧穿。"
你握着焊枪。手在发抖。不是因为冷——EVA服的温控系统工作正常。是因为你手底下是几厘米铝合金，铝合金下面是两千个人的命。
"深呼吸。"戴尔的声音稳如磐石。"从凹陷边缘开始，螺旋向内。每一圈停两秒，让金属自然冷却。"
你开始焊接。
第一圈。手很抖。焊缝不够平整。
"没关系。继续。"
第二圈。好一点了。
第三圈。你找到了节奏。呼吸——焊——停——呼吸——焊——停。
第四圈。凹陷被填满了。焊缝不够漂亮，但密实。
"气密测试。"戴尔把一瓶检测液喷在焊缝上。液体在真空中迅速蒸发，但在缝隙处——没有气泡。密封完好。
"通过。"戴尔拍了拍你的肩甲。在EVA服里你几乎感觉不到，但你知道那是什么意思。
<span class="system">[ 习得技能：真空焊接 ]</span>`,
      onEnter(s) {
        Engine.addSkill('vacuum_weld', '真空焊接');
        s.flags.eva_incident_saved_dale = true;
      },
      choices: [
        {
          text: '完成修复，返回气密舱',
          next: 'ch2_return'
        }
      ]
    },

    ch2_watch_repair: {
      isEVA: true,
      text: `戴尔点点头，没说什么。他蹲下来，动作行云流水——调焊枪、定位、焊接。三分钟，凹陷被完美填补。
你在一旁看着。每一个步骤你都记下了。这不是第一次看他工作，但在真实的月球表面、面对真实的穹顶损伤时看，感觉完全不同。
"这就是为什么公会存在。"戴尔站起来，"两千人的命悬在几厘米的金属上。我们是修补那几厘米的人。"
<span class="inner">你突然理解了一些东西。EVA不只是一项技能。它是一种责任。</span>`,
      choices: [
        {
          text: '返回气密舱',
          next: 'ch2_return'
        }
      ]
    },

    ch2_return: {
      isEVA: true,
      mission: '返回气密舱',
      text: `<span class="location">[ 返回途中 ]</span>
你们朝气密舱走回去。月球表面的景色一成不变——灰色的土壤、黑色的天空、刺眼的太阳。但你看它的方式变了。
你脚下的每一步都清晰而踏实。弹跳步已经不再像刚才那样笨拙了——你找到了节奏。人类的身体是奇妙的适应机器。
气密舱外门打开。你走进去。门关闭。加压开始。耳膜发胀。三分钟后，内门亮了绿灯。
你回到了城市内部。空气涌入的瞬间，你闻到了那熟悉的金属味——月尘味。但这一次，它闻起来像家的味道。`,
      choices: [
        {
          text: '进入气密舱除尘程序',
          next: 'ch2_decontam'
        }
      ]
    },

    ch2_decontam: {
      text: `<span class="location">[ 气密舱 · 除尘室 ]</span>
月尘是魔鬼。微观下每颗粒子都像带刺的玻璃碎片——因为月球没有风雨侵蚀，尘粒永远保持锋利。吸进肺里会切割肺泡组织。长期暴露会导致比尘肺病更恶劣的后果。
所以每次从外面回来，都要经过严格的除尘程序。
高压气流在你的EVA服上扫了三遍。然后是粘性辊——戴尔帮你滚了关节缝隙和靴底。最后是静电除尘板。
"清了。可以脱了。"
脱EVA服是另一门学问。不能直接拽——要按顺序释放锁扣。头盔先，然后躯干，最后四肢。戴尔帮你卸下背板的时候，你发现自己的内衣已经被汗浸透了。
"正常。"他说，"第一次出舱的人回来都这样。有人还会哭。"
"我不会哭。"
"我知道。"`,
      choices: [
        {
          text: '「今天……谢了。」',
          effects(s) { s.trust.dale += 5; },
          next: 'ch2_debrief'
        },
        {
          text: '默默点头，开始收拾装备',
          next: 'ch2_debrief'
        }
      ]
    },

    ch2_debrief: {
      text(s) {
        const repaired = s.flags.eva_incident_saved_dale;
        const hasWeld = s.skills.includes('vacuum_weld');

        let extra = '';
        if (hasWeld) {
          extra = `\n"你今天在B-7区的表现——"戴尔顿了一下，"不赖。手法还很粗糙，但胆量够了。"
"够拿认证了吗？"
"还早。但方向对了。"`;
        } else if (repaired) {
          extra = `\n"下次有这种机会，"戴尔整理着工具箱，"你自己上。看我做和自己做完全是两码事。"`;
        } else {
          extra = `\n戴尔整理着工具箱，没有提B-7区的事。但那种淡淡的距离感还在。
<span class="inner">你知道怎么修复这个——下次冲在前面就行了。</span>`;
        }

        return `<span class="location">[ EVA集训室 ]</span>
"今天的总结。"戴尔靠在墙上，交叉双臂。"装备检查${s.flags.eva_suit_checked ? '——通过' : '——有待提高'}。月表移动——基本合格。工具使用——未完成，下次继续。"${extra}
你换好衣服，准备离开。在门口，你的机模震了。
<span class="system">[ 新讯息 · 加密频道 ]</span>
<span class="system">发件人：T.兰德维克</span>
<span class="system">计划已备好。斯沃博达已收到技术文件。准备好了来找我。时间不多了。</span>
你看着屏幕。窗外，穹顶的弧形壁面反射着人工灯光。在这道弧线外面，是你今天刚刚踏足的真空世界。你将再次走进那片虚无——但下一次不是为了训练。`;
      },
      choices: [
        {
          text: '看了看戴尔的背影，把机模收起来',
          next: 'ch2_end'
        }
      ]
    },

    ch2_end: {
      text(s) {
        const skillCount = s.skills.length;
        const trustDale = s.trust.dale;

        let summary = '你习得了';
        if (s.skills.length > 0) {
          summary += ` ${s.skills.length} 项技能`;
        }

        let daleStatus = '';
        if (trustDale >= 70) {
          daleStatus = '戴尔信任你。这在接下来的日子里可能是你最重要的资本。';
        } else if (trustDale >= 50) {
          daleStatus = '戴尔对你保持着谨慎的好感。不算坏。';
        } else {
          daleStatus = '戴尔似乎对你有些保留。在月球上，盟友的态度可能决定生死。';
        }

        return `<span class="location">[ 比恩穹顶 · 你的房间 · 夜 ]</span>
你躺在床上。身体的每块肌肉都在酸痛——月球重力下穿着一百公斤的EVA服走了两个小时，你的骨骼和肌肉都在抗议。
<span class="system">[ 第二章完 ]</span>
<span class="system">—— 存档点 ——</span>
<span class="system">斯拉克: ${s.slugs.toLocaleString()} SLG</span>
<span class="system">技能: ${s.skills.length}/16</span>
<span class="system">${daleStatus}</span>
<span class="inner">窗外的走廊安静了。整座城市都在沉睡。在月球上没有真正的夜晚——一个月球日等于28个地球日——但阿尔忒弥斯用肯尼亚时间。现在是深夜。

特龙的计划在等着你。斯沃博达的技术文件在等着你。两周的倒计时在等着你。

但今晚，你只是一个在三平米半的铁盒子里、浑身酸痛的二十六岁月球女孩。

明天再说吧。</span>`;
      },
      choices: [
        {
          text: '[ 感谢游玩 · MVP 试玩版到此结束 ]',
          next: 'credits'
        }
      ]
    },

    credits: {
      text: `<span class="location">[ 月球暗巷 · MVP 试玩版 ]</span>
感谢你的游玩。
你刚刚体验了<em>序章</em>、<em>第一章</em>和<em>第二章</em>的内容。
完整版将包含<strong>十章</strong>的故事、<strong>五个结局</strong>以及更多可解锁的技能和分支。
<span class="system">—— 世界观素材来自安迪·威尔《月球城市》 ——</span>
<span class="system">—— 游戏设计与开发：月球暗巷团队 ——</span>
<span class="inner">在月球上，每一口呼吸都有代价。你选择呼吸什么样的空气。</span>`,
      choices: [
        {
          text: '回到主菜单',
          next: null,
          effects() { location.reload(); }
        }
      ]
    }

  }
};
