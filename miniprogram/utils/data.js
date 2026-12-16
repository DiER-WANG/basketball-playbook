(function (root) {
  const p = (x, y) => ({ x, y });
  const base = [p(50, 76), p(17, 57), p(83, 57), p(22, 24), p(78, 24)];
  const step = (title, description, positions, ball = 0, action = "move") => ({
    title,
    description,
    positions,
    ball,
    action,
  });
  const plays = [
    {
      id: "pick-roll",
      name: "挡拆配合",
      en: "PICK & ROLL",
      category: "挡拆",
      players: 2,
      difficulty: "入门",
      duration: 12,
      description: "一个掩护，两种选择。最经典、也最实用的双人进攻配合。",
      tags: ["持球掩护", "顺下终结"],
      tip: "掩护者提前站稳，保持合法位置；持球人贴近掩护肩部突破，让防守难以绕过。",
      steps: [
        step(
          "拉开空间",
          [
            "1 号在弧顶持球，5 号从侧翼准备上提。",
            "其余队友在实战中拉开空间。",
          ].join(""),
          [p(50, 76), p(78, 43)],
        ),
        step("上提掩护", "5 号上提至持球人右侧，双脚站稳，建立合法掩护。", [
          p(50, 76),
          p(59, 69),
        ]),
        step("借掩护突破", "1 号紧贴掩护向右突破，5 号完成掩护后转身顺下。", [
          p(76, 48),
          p(58, 43),
        ]),
        step(
          "击地传球",
          "1 号观察防守，将球传给顺下的 5 号。",
          [p(76, 42), p(50, 22)],
          1,
          "pass",
        ),
        step(
          "篮下终结",
          "5 号接球后攻筐。若防守收缩，持球人可选择中距离投篮。",
          [p(76, 42), p(50, 17)],
          1,
          "shot",
        ),
      ],
    },
    {
      id: "give-go",
      name: "传切配合",
      en: "GIVE & GO",
      category: "传切",
      players: 2,
      difficulty: "入门",
      duration: 10,
      description: "传球不是结束，而是跑动的开始。用一次空切创造轻松得分。",
      tags: ["空切", "快速传球"],
      tip: "传球后先做假动作，再突然切入。接球队员面向篮筐，随时观察切入路线。",
      steps: [
        step("侧翼落位", "1 号弧顶持球，2 号在右侧翼准备接球。", [
          p(50, 76),
          p(83, 52),
        ]),
        step(
          "传球到侧翼",
          "1 号传给 2 号，保持防守注意力在球上。",
          [p(50, 76), p(83, 52)],
          1,
          "pass",
        ),
        step(
          "反跑切入",
          "1 号先向外做假动作，再沿中路加速切入。",
          [p(48, 37), p(83, 52)],
          1,
        ),
        step(
          "回传终结",
          "2 号将球送到切入队员身前，1 号接球上篮。",
          [p(50, 18), p(83, 52)],
          0,
          "pass",
        ),
        step(
          "完成上篮",
          "1 号接球后控制脚步，完成篮下终结。",
          [p(50, 16), p(83, 52)],
          0,
          "shot",
        ),
      ],
    },
    {
      id: "dribble-handoff",
      name: "手递手配合",
      en: "DRIBBLE HANDOFF",
      category: "挡拆",
      players: 2,
      difficulty: "入门",
      duration: 10,
      description: "近距离交球与掩护结合，为接球人创造突破或投篮空间。",
      tags: ["手递手", "借掩护"],
      tip: "交球时保护球，掩护者停稳后再掩护，避免移动掩护。",
      steps: [
        step(
          "侧翼持球",
          "5 号侧翼持球，1 号从弧顶向其靠近。",
          [p(50, 76), p(80, 50)],
          1,
        ),
        step(
          "靠近交接",
          "1 号绕到 5 号身边，准备接手递手传球。",
          [p(72, 55), p(80, 50)],
          1,
        ),
        step(
          "手递手交球",
          "5 号将球交给 1 号，同时站稳形成掩护。",
          [p(80, 44), p(80, 50)],
          0,
          "pass",
        ),
        step("突破攻筐", "1 号借掩护冲击篮筐，5 号向外拉开。", [
          p(55, 21),
          p(82, 62),
        ]),
        step(
          "篮下终结",
          "1 号根据防守情况完成上篮。",
          [p(50, 17), p(82, 62)],
          0,
          "shot",
        ),
      ],
    },
    {
      id: "triangle",
      name: "三角传切",
      en: "TRIANGLE CUT",
      category: "传切",
      players: 3,
      difficulty: "入门",
      duration: 14,
      description: "三人保持三角站位，利用传球、切入和补位持续制造机会。",
      tags: ["三角站位", "空切补位"],
      tip: "传球后立即切入，第三人及时补位。三人避免同时挤入禁区。",
      steps: [
        step("三角落位", "1 号弧顶持球，2 号侧翼，3 号底角。", [
          p(50, 76),
          p(83, 52),
          p(83, 20),
        ]),
        step(
          "侧翼传球",
          "1 号把球传至侧翼 2 号，准备切入。",
          [p(50, 76), p(83, 52), p(83, 20)],
          1,
          "pass",
        ),
        step(
          "切入与补位",
          "1 号切向篮下，3 号上提填补弧顶空位。",
          [p(50, 26), p(83, 52), p(50, 76)],
          1,
        ),
        step(
          "找到空切",
          "2 号传给切入的 1 号；如果切入被封堵，可传给弧顶 3 号。",
          [p(50, 18), p(83, 52), p(50, 76)],
          0,
          "pass",
        ),
        step(
          "完成终结",
          "1 号接球攻筐，其余队员维持空间。",
          [p(50, 16), p(83, 52), p(50, 76)],
          0,
          "shot",
        ),
      ],
    },
    {
      id: "split",
      name: "交叉掩护",
      en: "SPLIT ACTION",
      category: "掩护",
      players: 3,
      difficulty: "进阶",
      duration: 14,
      description: "内线接球策应，两名外线交叉跑动，利用无球掩护创造空位。",
      tags: ["低位策应", "无球掩护"],
      tip: "低位策应球员保持视野，外线掩护者站稳，再由切入者贴身绕过。",
      steps: [
        step("低位落位", "1 号侧翼持球，2 号弧顶，5 号低位。", [
          p(82, 53),
          p(50, 76),
          p(67, 26),
        ]),
        step(
          "传入低位",
          "1 号将球传给低位 5 号。",
          [p(82, 53), p(50, 76), p(67, 26)],
          2,
          "pass",
        ),
        step(
          "外线交叉",
          "1 号上提为 2 号做无球掩护。",
          [p(60, 65), p(55, 72), p(67, 26)],
          2,
        ),
        step(
          "绕掩护切入",
          "2 号贴近掩护，沿左侧切向篮下。",
          [p(78, 61), p(40, 23), p(67, 26)],
          2,
        ),
        step(
          "策应传球",
          "5 号把球传给切入的 2 号。",
          [p(78, 61), p(50, 17), p(67, 26)],
          1,
          "pass",
        ),
        step(
          "接球终结",
          "2 号接球上篮。",
          [p(78, 61), p(50, 16), p(67, 26)],
          1,
          "shot",
        ),
      ],
    },
    {
      id: "double-screen",
      name: "双人掩护",
      en: "DOUBLE SCREEN",
      category: "掩护",
      players: 4,
      difficulty: "进阶",
      duration: 16,
      description: "连续两道无球掩护，让射手从底角兜出获得投篮机会。",
      tags: ["连续掩护", "射手跑位"],
      tip: "两名掩护者保持间距并提前站稳，射手紧贴掩护跑动，接球时面向篮筐。",
      steps: [
        step("落位准备", "1 号弧顶持球，2 号底角，4、5 号在弱侧准备掩护。", [
          p(50, 76),
          p(17, 20),
          p(23, 39),
          p(30, 56),
        ]),
        step("建立掩护", "4、5 号沿射手跑动路线站稳，形成连续掩护。", [
          p(50, 76),
          p(17, 20),
          p(26, 40),
          p(31, 59),
        ]),
        step("射手兜出", "2 号沿两名队友身侧绕出到左侧翼。", [
          p(50, 76),
          p(21, 68),
          p(26, 40),
          p(31, 59),
        ]),
        step(
          "传球给射手",
          "1 号及时传球给 2 号，掩护者向内外拉开。",
          [p(50, 76), p(21, 68), p(50, 25), p(80, 42)],
          1,
          "pass",
        ),
        step(
          "空位投篮",
          "2 号接球后调整脚步，完成投篮。",
          [p(50, 76), p(21, 68), p(50, 25), p(80, 42)],
          1,
          "shot",
        ),
      ],
    },
    {
      id: "four-out",
      name: "四人突分",
      en: "DRIVE & KICK",
      category: "突分",
      players: 4,
      difficulty: "入门",
      duration: 12,
      description: "突破吸引协防，队友及时移动，找到外线的空位机会。",
      tags: ["突破分球", "空间站位"],
      tip: "突破时抬头观察；弱侧队友不要站着等球，随突破方向调整接球角度。",
      steps: [
        step("拉开空间", "四名队员保持外线间距，1 号弧顶持球。", [
          p(50, 76),
          p(17, 55),
          p(83, 55),
          p(83, 20),
        ]),
        step("中路突破", "1 号突破进入禁区，吸引防守收缩。", [
          p(50, 40),
          p(17, 55),
          p(83, 60),
          p(83, 20),
        ]),
        step(
          "分球底角",
          "1 号将球分给右侧底角 4 号。",
          [p(50, 35), p(17, 55), p(83, 65), p(83, 20)],
          3,
          "pass",
        ),
        step(
          "底角投篮",
          "4 号接球投篮，1 号准备争抢篮板。",
          [p(50, 26), p(17, 55), p(83, 65), p(83, 20)],
          3,
          "shot",
        ),
      ],
    },
    {
      id: "horns",
      name: "牛角战术",
      en: "HORNS",
      category: "挡拆",
      players: 5,
      difficulty: "进阶",
      duration: 16,
      description: "双内线落位肘区，两侧底角拉开，为持球人提供多种进攻选择。",
      tags: ["双高位", "多重选择"],
      tip: "双内线错开掩护时机，底角球员保持空间。本示范展示右侧掩护顺下的基础变化。",
      steps: [
        step(
          "牛角落位",
          "1 号弧顶持球，4、5 号站在两侧肘区，2、3 号拉开至底角。",
          [p(50, 76), p(12, 20), p(88, 20), p(36, 46), p(64, 46)],
        ),
        step("右侧上提", "5 号上提给 1 号做掩护，4 号留在左侧高位策应。", [
          p(50, 76),
          p(12, 20),
          p(88, 20),
          p(36, 46),
          p(59, 68),
        ]),
        step("持球突破", "1 号借掩护向右突破，5 号顺下，4 号外弹。", [
          p(76, 46),
          p(12, 20),
          p(88, 20),
          p(32, 67),
          p(54, 36),
        ]),
        step(
          "顺下接球",
          "1 号传给顺下的 5 号；底角队员保持空间。",
          [p(76, 46), p(12, 20), p(88, 20), p(32, 67), p(50, 20)],
          4,
          "pass",
        ),
        step(
          "篮下终结",
          "5 号接球完成终结，弱侧队友准备后续配合。",
          [p(76, 46), p(12, 20), p(88, 20), p(32, 67), p(50, 16)],
          4,
          "shot",
        ),
      ],
    },
    {
      id: "five-out",
      name: "五外传切",
      en: "5-OUT MOTION",
      category: "传切",
      players: 5,
      difficulty: "入门",
      duration: 16,
      description: "五名球员全部拉到外线，通过传球、空切与轮转维持进攻流动。",
      tags: ["五外站位", "连续传切"],
      tip: "传球后切入，未接球则向空底角移动。相邻队友依次补位，避免扎堆。",
      steps: [
        step("五外落位", "五名队员分布在弧顶、两侧翼与两底角。", base),
        step("侧翼接球", "1 号将球传给左侧翼 2 号。", base, 1, "pass"),
        step(
          "中路空切",
          "1 号向篮下切入，3 号补到弧顶，5 号补到右侧翼。",
          [p(50, 25), p(17, 57), p(50, 76), p(22, 24), p(83, 57)],
          1,
        ),
        step(
          "传给空切",
          "2 号看准时机将球传给 1 号。",
          [p(50, 18), p(17, 57), p(50, 76), p(22, 24), p(83, 57)],
          0,
          "pass",
        ),
        step(
          "空切终结",
          "1 号接球上篮。若无机会，则跑向右底角并开始下一轮传切。",
          [p(50, 16), p(17, 57), p(50, 76), p(22, 24), p(83, 57)],
          0,
          "shot",
        ),
      ],
    },
    {
      id: "fastbreak",
      name: "三线快攻",
      en: "3-LANE FAST BREAK",
      category: "快攻",
      players: 3,
      difficulty: "入门",
      duration: 12,
      description: "中路推进，两侧快速跟进。用速度和宽度创造前场人数优势。",
      tags: ["三线推进", "快速终结"],
      tip: "两翼沿边线快速推进，保持传球角度。本战术建议使用全场模式观看。",
      full: true,
      steps: [
        step("后场启动", "1 号在后场持球，2、3 号分别沿两侧跑动。", [
          p(50, 85),
          p(15, 76),
          p(85, 76),
        ]),
        step("三线推进", "持球人中路推进，两翼领先一到两个身位。", [
          p(50, 60),
          p(15, 48),
          p(85, 48),
        ]),
        step(
          "快速分球",
          "1 号将球传给右路 3 号。",
          [p(50, 40), p(18, 26), p(82, 26)],
          2,
          "pass",
        ),
        step(
          "翼侧切入",
          "3 号切向篮下，2 号准备弱侧篮板。",
          [p(50, 32), p(32, 18), p(58, 16)],
          2,
        ),
        step(
          "快攻终结",
          "3 号完成上篮，其他队员做好篮板与退防准备。",
          [p(50, 32), p(32, 18), p(50, 12)],
          2,
          "shot",
        ),
      ],
    },
  ];
  // 职业比赛常见战术的教学简化版本，并非特定球队录像复刻。
  plays.push(
    ...[
      {
        id: "pick-pop",
        name: "挡拆外弹",
        en: "PICK & POP",
        category: "挡拆",
        players: 2,
        difficulty: "进阶",
        duration: 16,
        description: "掩护者不顺下，而是外弹到空位接球投篮。",
        usage: "NBA / FIBA · 对付内线沉退",
        tip: "先完成合法掩护再外弹；传球要送到射手可直接起手的位置。",
        numbers: [1, 5],
        tags: ["PICK & POP", "NBA / FIBA · 对付内线沉退"],
        reads: [
          "内线沉退：回传外弹射手。",
          "内线扑出：射手突破或再传。",
          "换防：观察错位，避免强投。",
        ],
        defenseLabel: "绕掩护追防 + 内线沉退",
        defensePolicy: "drop",
        steps: [
          {
            title: "高位落位",
            description: "1 号持球，5 号准备上提。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 77,
                y: 43,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "建立掩护",
            description: "5 号站稳，给持球人右侧掩护。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 59,
                y: 69,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "突破与外弹",
            description: "1 号向右突破，5 号外弹到弧顶。",
            positions: [
              {
                x: 76,
                y: 45,
              },
              {
                x: 50,
                y: 75,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "回传弧顶",
            description: "沉退内线保护禁区时，将球回传 5 号。",
            positions: [
              {
                x: 76,
                y: 42,
              },
              {
                x: 50,
                y: 75,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "空位投篮",
            description: "5 号接球投篮；若防守扑出，可再突破。",
            positions: [
              {
                x: 76,
                y: 42,
              },
              {
                x: 50,
                y: 75,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "ghost-screen",
        name: "假掩护外弹",
        en: "GHOST SCREEN",
        category: "挡拆",
        players: 2,
        difficulty: "进阶",
        duration: 16,
        description: "射手假装上提掩护，接触前迅速外弹，利用换防犹豫创造机会。",
        usage: "NBA · 五外与小个阵容",
        tip: "Ghost 不需要身体接触；观察两名防守者是否都扑向持球人。",
        numbers: [1, 5],
        tags: ["GHOST SCREEN", "NBA · 五外与小个阵容"],
        reads: [
          "两人守球：传给外弹者。",
          "直接换防：攻击错位。",
          "防守不换：持球人利用短暂空隙。",
        ],
        defenseLabel: "假掩护诱导收缩",
        defensePolicy: "ghost",
        steps: [
          {
            title: "外线落位",
            description: "1 号弧顶持球，5 号从右侧接近。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 81,
                y: 58,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "假装掩护",
            description: "5 号跑到持球人右侧，诱导防守沟通。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 61,
                y: 70,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "迅速外弹",
            description: "5 号未接触就拉开，1 号横向运球吸引注意。",
            positions: [
              {
                x: 64,
                y: 66,
              },
              {
                x: 84,
                y: 58,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "传给外弹",
            description: "防守短暂收缩时，1 号传给 5 号。",
            positions: [
              {
                x: 64,
                y: 66,
              },
              {
                x: 84,
                y: 58,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "接球决策",
            description: "5 号空位投篮；若被补防，继续突分。",
            positions: [
              {
                x: 64,
                y: 66,
              },
              {
                x: 84,
                y: 58,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "backdoor",
        name: "背切配合",
        en: "BACKDOOR CUT",
        category: "传切",
        players: 2,
        difficulty: "进阶",
        duration: 16,
        description: "利用防守过度封堵传球路线，突然从其背后切入篮下。",
        usage: "职业 / 校园比赛 · 破解上抢",
        tip: "先向球做接球假动作，再突然变向；传球人保留运球与视野。",
        numbers: [1, 2],
        tags: ["BACKDOOR CUT", "职业 / 校园比赛 · 破解上抢"],
        reads: [
          "防守封传球线：背切。",
          "防守退守：正常接球。",
          "篮下协防：不要勉强传球。",
        ],
        defenseLabel: "侧翼封传球线",
        defensePolicy: "deny",
        steps: [
          {
            title: "侧翼准备",
            description: "1 号持球，2 号在右侧翼。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 84,
                y: 53,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "诱导上抢",
            description: "2 号向外要球，吸引防守站到传球线上。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 80,
                y: 65,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "突然背切",
            description: "2 号沿防守身后切向篮筐。",
            positions: [
              {
                x: 50,
                y: 70,
              },
              {
                x: 65,
                y: 30,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "击地传入",
            description: "1 号把球传到切入队员身前。",
            positions: [
              {
                x: 50,
                y: 70,
              },
              {
                x: 50,
                y: 18,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "接球上篮",
            description: "2 号接球后完成攻筐。",
            positions: [
              {
                x: 50,
                y: 70,
              },
              {
                x: 50,
                y: 16,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "pin-down",
        name: "下掩护接球",
        en: "PIN DOWN",
        category: "掩护",
        players: 3,
        difficulty: "进阶",
        duration: 16,
        description: "内线给底角射手做下掩护，射手兜到侧翼接球。",
        usage: "NBA / FIBA · 射手无球起手",
        tip: "射手贴近掩护肩部；防守追过来时可卷切，防守穿过时可外弹。",
        numbers: [1, 2, 5],
        tags: ["PIN DOWN", "NBA / FIBA · 射手无球起手"],
        reads: [
          "追防：卷切攻筐。",
          "绕下：外弹接球投篮。",
          "换防：掩护者卡住小个队员。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "射手落底角",
            description: "1 号弧顶持球，2 号底角，5 号低位。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 17,
                y: 20,
              },
              {
                x: 28,
                y: 36,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "向下掩护",
            description: "5 号为 2 号在左侧建立合法掩护。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 17,
                y: 20,
              },
              {
                x: 26,
                y: 37,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "兜到侧翼",
            description: "2 号贴掩护外侧兜出，5 号准备顺下。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 20,
                y: 62,
              },
              {
                x: 38,
                y: 32,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "传球接应",
            description: "1 号传给侧翼 2 号。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 20,
                y: 62,
              },
              {
                x: 50,
                y: 24,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "接球投篮",
            description: "2 号利用短暂空间起手投篮。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 20,
                y: 62,
              },
              {
                x: 50,
                y: 24,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "flare",
        name: "外弹掩护",
        en: "FLARE SCREEN",
        category: "掩护",
        players: 3,
        difficulty: "进阶",
        duration: 16,
        description: "无球球员借掩护向远离球的方向拉开，创造外线接球空间。",
        usage: "NBA / FIBA · 弱侧空间",
        tip: "与下掩护不同，射手向远离球的方向跑；传球要越过防守的视线。",
        numbers: [1, 2, 5],
        tags: ["FLARE SCREEN", "NBA / FIBA · 弱侧空间"],
        reads: [
          "防守追过：快速出手。",
          "防守提前堵外弹：反向切入。",
          "换防：5 号顺下找错位。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "弧顶组织",
            description: "1 号左侧持球，2 号弧顶，5 号右侧高位。",
            positions: [
              {
                x: 23,
                y: 64,
              },
              {
                x: 50,
                y: 75,
              },
              {
                x: 66,
                y: 65,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "建立外弹掩护",
            description: "5 号在 2 号右侧站稳。",
            positions: [
              {
                x: 23,
                y: 64,
              },
              {
                x: 50,
                y: 75,
              },
              {
                x: 63,
                y: 70,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "向弱侧拉开",
            description: "2 号借掩护跑向右侧翼。",
            positions: [
              {
                x: 23,
                y: 64,
              },
              {
                x: 85,
                y: 58,
              },
              {
                x: 63,
                y: 70,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "横传弱侧",
            description: "1 号把球送给外弹射手。",
            positions: [
              {
                x: 23,
                y: 64,
              },
              {
                x: 85,
                y: 58,
              },
              {
                x: 52,
                y: 40,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "外线投篮",
            description: "2 号接球起手，5 号准备篮板。",
            positions: [
              {
                x: 23,
                y: 64,
              },
              {
                x: 85,
                y: 58,
              },
              {
                x: 52,
                y: 32,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "spain",
        name: "西班牙挡拆",
        en: "SPAIN PICK & ROLL",
        category: "挡拆",
        players: 3,
        difficulty: "进阶",
        duration: 16,
        description: "在持球挡拆后，第三人给顺下者的防守人做背掩护，再外弹。",
        usage: "NBA / FIBA · 三人挡拆组合",
        tip: "背掩护必须对防守者留出合法时间和距离；不要直接冲撞防守人。",
        numbers: [1, 2, 5],
        tags: ["SPAIN PICK & ROLL", "NBA / FIBA · 三人挡拆组合"],
        reads: [
          "内线被背掩护：传顺下。",
          "弱侧协防顺下：回传外弹射手。",
          "三人换防：找内线错位。",
        ],
        defenseLabel: "追防 + 沉退内线遇背掩护",
        defensePolicy: "spain",
        steps: [
          {
            title: "三人落位",
            description: "1 号持球，5 号准备挡拆，2 号在罚球线附近。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 50,
                y: 43,
              },
              {
                x: 76,
                y: 48,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "持球掩护",
            description: "5 号上提做右侧掩护，2 号向内线防守者靠近。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 59,
                y: 69,
              },
              {
                x: 58,
                y: 44,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "背掩护顺下",
            description: "1 号突破，5 号顺下；2 号给 X5 做合法背掩护。",
            positions: [
              {
                x: 77,
                y: 46,
              },
              {
                x: 58,
                y: 41,
              },
              {
                x: 50,
                y: 29,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "射手外弹",
            description: "2 号完成掩护后外弹；1 号把球传给顺下的 5 号。",
            positions: [
              {
                x: 77,
                y: 43,
              },
              {
                x: 50,
                y: 77,
              },
              {
                x: 50,
                y: 20,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "顺下终结",
            description: "5 号攻筐，2 号在弧顶提供第二个选择。",
            positions: [
              {
                x: 77,
                y: 43,
              },
              {
                x: 50,
                y: 77,
              },
              {
                x: 50,
                y: 16,
              },
            ],
            ball: 2,
            action: "shot",
          },
        ],
      },
      {
        id: "chicago",
        name: "芝加哥配合",
        en: "CHICAGO ACTION",
        category: "掩护",
        players: 3,
        difficulty: "进阶",
        duration: 16,
        description: "射手先借下掩护，再从高位队友手中接手递手传球。",
        usage: "NBA / 欧洲联赛 · 连续无球配合",
        tip: "下掩护与交球的节奏要连贯；持球队员可假交球自己突破。",
        numbers: [1, 2, 5],
        tags: ["CHICAGO ACTION", "NBA / 欧洲联赛 · 连续无球配合"],
        reads: [
          "射手被追防：接球后突破。",
          "手递手被封：持球内线假交球。",
          "换防：寻找顺下错位。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "高位持球",
            description: "5 号高位持球，2 号底角，1 号准备下掩护。",
            positions: [
              {
                x: 23,
                y: 46,
              },
              {
                x: 16,
                y: 20,
              },
              {
                x: 50,
                y: 75,
              },
            ],
            ball: 2,
            action: "move",
          },
          {
            title: "完成下掩护",
            description: "1 号在左侧站稳，2 号准备向上绕出。",
            positions: [
              {
                x: 24,
                y: 44,
              },
              {
                x: 16,
                y: 20,
              },
              {
                x: 50,
                y: 75,
              },
            ],
            ball: 2,
            action: "move",
          },
          {
            title: "接近手递手",
            description: "2 号兜到 5 号左肩，准备交球。",
            positions: [
              {
                x: 24,
                y: 44,
              },
              {
                x: 43,
                y: 70,
              },
              {
                x: 50,
                y: 75,
              },
            ],
            ball: 2,
            action: "move",
          },
          {
            title: "交球后突破",
            description: "5 号交给 2 号并站稳，2 号借掩护冲击禁区。",
            positions: [
              {
                x: 17,
                y: 60,
              },
              {
                x: 57,
                y: 40,
              },
              {
                x: 50,
                y: 66,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "完成攻筐",
            description: "2 号攻筐；5 号顺下作为回传选择。",
            positions: [
              {
                x: 17,
                y: 60,
              },
              {
                x: 50,
                y: 16,
              },
              {
                x: 62,
                y: 30,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "short-roll",
        name: "短顺下策应",
        en: "SHORT ROLL",
        category: "挡拆",
        players: 3,
        difficulty: "进阶",
        duration: 16,
        description: "持球人遇夹击时传给短顺下的内线，由内线处理前场人数优势。",
        usage: "NBA / FIBA · 破解持球夹击",
        tip: "内线接球后先看篮筐再看底角，避免在罚球线停住球。",
        numbers: [1, 2, 5],
        tags: ["SHORT ROLL", "NBA / FIBA · 破解持球夹击"],
        reads: [
          "两人夹持球人：找短顺下。",
          "底角防守收缩：分底角。",
          "协防不来：内线自己攻筐。",
        ],
        defenseLabel: "持球夹击 + 底角协防",
        defensePolicy: "trap",
        steps: [
          {
            title: "侧翼拉开",
            description: "1 号持球，2 号右底角，5 号高位。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 64,
                y: 48,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "持球掩护",
            description: "5 号给 1 号做右侧掩护。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 59,
                y: 69,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "短顺下接球",
            description: "1 号遇夹击，传给罚球线附近的 5 号。",
            positions: [
              {
                x: 76,
                y: 57,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 53,
                y: 44,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "吸引协防分球",
            description: "5 号面向篮筐，吸引 X2 收缩后传到底角。",
            positions: [
              {
                x: 76,
                y: 57,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 32,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "底角投篮",
            description: "2 号利用协防离开的空位投篮。",
            positions: [
              {
                x: 76,
                y: 57,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 26,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "double-drag",
        name: "双拖曳挡拆",
        en: "DOUBLE DRAG",
        category: "挡拆",
        players: 4,
        difficulty: "进阶",
        duration: 16,
        description: "转换进攻中两名大个连续掩护，一人顺下、一人外弹。",
        usage: "NBA · 转换进攻衔接",
        tip: "两道掩护保持距离，第一名掩护者外弹、第二名顺下，避免堵住突破路线。",
        numbers: [1, 2, 4, 5],
        tags: ["DOUBLE DRAG", "NBA · 转换进攻衔接"],
        reads: [
          "内线沉退：顺下或持球投篮。",
          "协防收缩：底角或外弹。",
          "连续换防：利用内线错位。",
        ],
        defenseLabel: "连续追防 + 沉退",
        defensePolicy: "drop",
        steps: [
          {
            title: "提前拉开",
            description: "1 号弧顶持球，2 号底角，4、5 号准备连续掩护。",
            positions: [
              {
                x: 42,
                y: 79,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 53,
                y: 63,
              },
              {
                x: 68,
                y: 61,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "两道掩护",
            description: "4、5 号分别在持球人右侧站稳。",
            positions: [
              {
                x: 42,
                y: 79,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 52,
                y: 73,
              },
              {
                x: 66,
                y: 64,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "突破顺下外弹",
            description: "1 号沿右侧突破，4 号外弹、5 号顺下。",
            positions: [
              {
                x: 80,
                y: 46,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 44,
                y: 77,
              },
              {
                x: 60,
                y: 36,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "传给顺下",
            description: "1 号传给 5 号，保留底角和外弹选择。",
            positions: [
              {
                x: 80,
                y: 43,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 44,
                y: 77,
              },
              {
                x: 50,
                y: 20,
              },
            ],
            ball: 3,
            action: "pass",
          },
          {
            title: "篮下终结",
            description: "5 号接球攻筐。",
            positions: [
              {
                x: 80,
                y: 43,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 44,
                y: 77,
              },
              {
                x: 50,
                y: 16,
              },
            ],
            ball: 3,
            action: "shot",
          },
        ],
      },
      {
        id: "iverson",
        name: "艾弗森横切",
        en: "IVERSON CUT",
        category: "掩护",
        players: 4,
        difficulty: "进阶",
        duration: 16,
        description:
          "射手沿罚球线从一侧横切到另一侧，借两名高位队友的掩护接球。",
        usage: "NBA · 高位双掩护起手",
        tip: "两名高位队员不要挤在一起；横切被封时，射手可背切。",
        numbers: [1, 2, 4, 5],
        tags: ["IVERSON CUT", "NBA · 高位双掩护起手"],
        reads: [
          "追防：接球后继续突破。",
          "提前封右侧：背切。",
          "双掩护换防：内线顺下。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "双高位落位",
            description: "1 号弧顶持球，2 号左侧翼，4、5 号两侧肘区。",
            positions: [
              {
                x: 50,
                y: 78,
              },
              {
                x: 15,
                y: 47,
              },
              {
                x: 36,
                y: 46,
              },
              {
                x: 64,
                y: 46,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "第一道掩护",
            description: "2 号贴近 4 号，从罚球线横切。",
            positions: [
              {
                x: 50,
                y: 78,
              },
              {
                x: 39,
                y: 49,
              },
              {
                x: 36,
                y: 46,
              },
              {
                x: 64,
                y: 46,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "第二道掩护",
            description: "2 号继续借 5 号掩护跑到右侧翼。",
            positions: [
              {
                x: 50,
                y: 78,
              },
              {
                x: 84,
                y: 48,
              },
              {
                x: 36,
                y: 46,
              },
              {
                x: 64,
                y: 46,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "侧翼接球",
            description: "1 号传给 2 号，5 号顺下、4 号拉开。",
            positions: [
              {
                x: 50,
                y: 78,
              },
              {
                x: 84,
                y: 48,
              },
              {
                x: 32,
                y: 68,
              },
              {
                x: 55,
                y: 28,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "接球投篮",
            description: "2 号利用横切后的空间出手。",
            positions: [
              {
                x: 50,
                y: 78,
              },
              {
                x: 84,
                y: 48,
              },
              {
                x: 32,
                y: 68,
              },
              {
                x: 55,
                y: 28,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "zipper",
        name: "拉链上提",
        en: "ZIPPER CUT",
        category: "掩护",
        players: 4,
        difficulty: "进阶",
        duration: 16,
        description: "后卫从底角沿禁区侧边借下掩护上提，接球后接高位挡拆。",
        usage: "NBA / FIBA · 半场进攻起手",
        tip: "先拉链接球，再挡拆；掩护者不要提前跟着射手移动。",
        numbers: [1, 2, 4, 5],
        tags: ["ZIPPER CUT", "NBA / FIBA · 半场进攻起手"],
        reads: [
          "上提被追：接球进入挡拆。",
          "防守封弧顶：反向背切。",
          "挡拆被夹击：找短顺下。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "底角后卫落位",
            description: "1 号右侧持球，2 号左底角，4 号低位，5 号高位。",
            positions: [
              {
                x: 83,
                y: 64,
              },
              {
                x: 18,
                y: 20,
              },
              {
                x: 27,
                y: 39,
              },
              {
                x: 61,
                y: 49,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "拉链上提",
            description: "2 号借 4 号下掩护，沿左侧向弧顶跑。",
            positions: [
              {
                x: 83,
                y: 64,
              },
              {
                x: 39,
                y: 73,
              },
              {
                x: 27,
                y: 39,
              },
              {
                x: 61,
                y: 49,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "弧顶接球",
            description: "1 号传给 2 号，并向侧翼拉开。",
            positions: [
              {
                x: 86,
                y: 59,
              },
              {
                x: 45,
                y: 76,
              },
              {
                x: 17,
                y: 25,
              },
              {
                x: 61,
                y: 49,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "衔接挡拆",
            description: "5 号为 2 号做右侧掩护，2 号突破。",
            positions: [
              {
                x: 86,
                y: 59,
              },
              {
                x: 73,
                y: 46,
              },
              {
                x: 17,
                y: 25,
              },
              {
                x: 55,
                y: 65,
              },
            ],
            ball: 1,
            action: "move",
          },
          {
            title: "突破终结",
            description: "2 号攻筐，5 号顺下提供接应。",
            positions: [
              {
                x: 86,
                y: 59,
              },
              {
                x: 50,
                y: 16,
              },
              {
                x: 17,
                y: 25,
              },
              {
                x: 62,
                y: 29,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "elevator",
        name: "电梯门掩护",
        en: "ELEVATOR SCREEN",
        category: "掩护",
        players: 4,
        difficulty: "进阶",
        duration: 16,
        description: "射手穿过两名掩护者之间的空隙，掩护者随后站稳形成屏障。",
        usage: "NBA · 射手弧顶接球",
        tip: "射手先穿过，两名掩护者提前停稳并留合法距离；不能移动夹住防守人。",
        numbers: [1, 2, 4, 5],
        tags: ["ELEVATOR SCREEN", "NBA · 射手弧顶接球"],
        reads: [
          "追防被掩护：接球投篮。",
          "防守提前上抢：射手反切。",
          "换防：内线顺下。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "双内线准备",
            description: "1 号左侧翼持球，2 号篮下，4、5 号罚球线两侧。",
            positions: [
              {
                x: 18,
                y: 62,
              },
              {
                x: 50,
                y: 22,
              },
              {
                x: 39,
                y: 51,
              },
              {
                x: 61,
                y: 51,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "射手穿门",
            description: "2 号从两名内线中间上提。",
            positions: [
              {
                x: 18,
                y: 62,
              },
              {
                x: 50,
                y: 49,
              },
              {
                x: 39,
                y: 51,
              },
              {
                x: 61,
                y: 51,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "掩护者站稳",
            description: "2 号跑出后，4、5 号靠近并停稳，阻挡追防路线。",
            positions: [
              {
                x: 18,
                y: 62,
              },
              {
                x: 50,
                y: 77,
              },
              {
                x: 44,
                y: 51,
              },
              {
                x: 56,
                y: 51,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "传给弧顶",
            description: "1 号传给 2 号。",
            positions: [
              {
                x: 18,
                y: 62,
              },
              {
                x: 50,
                y: 77,
              },
              {
                x: 44,
                y: 51,
              },
              {
                x: 56,
                y: 51,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "弧顶投篮",
            description: "2 号接球投篮。",
            positions: [
              {
                x: 18,
                y: 62,
              },
              {
                x: 50,
                y: 77,
              },
              {
                x: 44,
                y: 51,
              },
              {
                x: 56,
                y: 51,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "hammer",
        name: "锤子战术",
        en: "HAMMER ACTION",
        category: "突分",
        players: 4,
        difficulty: "进阶",
        duration: 16,
        description:
          "持球人沿一侧底线突破，弱侧队友做背掩护，让底角射手获得空位。",
        usage: "NBA / FIBA · 底线突分",
        tip: "弱侧掩护与底线突破同时发生；长距离传球必须看清底线通道。",
        numbers: [1, 2, 4, 5],
        tags: ["HAMMER ACTION", "NBA / FIBA · 底线突分"],
        reads: [
          "弱侧协防底线：传弱侧底角。",
          "底角被守住：看内线顺下。",
          "底线通道关闭：停止强传。",
        ],
        defenseLabel: "强侧收缩 + 弱侧背掩护",
        defensePolicy: "hammer",
        steps: [
          {
            title: "强弱侧拉开",
            description: "1 号右侧持球，2 号弱侧翼，4 号左低位，5 号右侧。",
            positions: [
              {
                x: 85,
                y: 51,
              },
              {
                x: 17,
                y: 54,
              },
              {
                x: 27,
                y: 26,
              },
              {
                x: 69,
                y: 42,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "底线突破",
            description: "5 号给 1 号掩护，1 号冲向右侧底线。",
            positions: [
              {
                x: 83,
                y: 24,
              },
              {
                x: 17,
                y: 54,
              },
              {
                x: 24,
                y: 37,
              },
              {
                x: 77,
                y: 48,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "弱侧背掩护",
            description: "4 号为 2 号的防守人做背掩护，2 号沉到左底角。",
            positions: [
              {
                x: 76,
                y: 16,
              },
              {
                x: 13,
                y: 20,
              },
              {
                x: 22,
                y: 41,
              },
              {
                x: 58,
                y: 31,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "横传底角",
            description: "1 号沿底线传球到弱侧底角。",
            positions: [
              {
                x: 76,
                y: 16,
              },
              {
                x: 13,
                y: 20,
              },
              {
                x: 22,
                y: 41,
              },
              {
                x: 58,
                y: 31,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "底角投篮",
            description: "2 号接球投篮，4、5 号准备篮板。",
            positions: [
              {
                x: 76,
                y: 16,
              },
              {
                x: 13,
                y: 20,
              },
              {
                x: 44,
                y: 24,
              },
              {
                x: 58,
                y: 27,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "ucla",
        name: "UCLA 空切",
        en: "UCLA CUT",
        category: "传切",
        players: 4,
        difficulty: "进阶",
        duration: 16,
        description: "弧顶传到侧翼后，传球人借高位背掩护切向篮下。",
        usage: "NBA / FIBA / NCAA · 传切起手",
        tip: "背掩护对无视野的防守者需留足空间；侧翼持球人及时观察切入者。",
        numbers: [1, 2, 4, 5],
        tags: ["UCLA CUT", "NBA / FIBA / NCAA · 传切起手"],
        reads: [
          "防守追随传球人：借背掩护。",
          "篮下协防：回传高位。",
          "防守封切：切入者拉到底角。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "高位准备",
            description: "1 号弧顶持球，2 号右侧翼，4 号左底角，5 号高位。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 83,
                y: 52,
              },
              {
                x: 16,
                y: 20,
              },
              {
                x: 50,
                y: 48,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "传给侧翼",
            description: "1 号传给 2 号，5 号准备背掩护。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 83,
                y: 52,
              },
              {
                x: 16,
                y: 20,
              },
              {
                x: 50,
                y: 48,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "借背掩护空切",
            description: "1 号贴 5 号切向篮筐，4 号保持弱侧空间。",
            positions: [
              {
                x: 44,
                y: 27,
              },
              {
                x: 83,
                y: 52,
              },
              {
                x: 16,
                y: 20,
              },
              {
                x: 50,
                y: 48,
              },
            ],
            ball: 1,
            action: "move",
          },
          {
            title: "传给切入",
            description: "2 号将球传给 1 号。",
            positions: [
              {
                x: 50,
                y: 18,
              },
              {
                x: 83,
                y: 52,
              },
              {
                x: 16,
                y: 20,
              },
              {
                x: 50,
                y: 57,
              },
            ],
            ball: 0,
            action: "pass",
          },
          {
            title: "空切终结",
            description: "1 号攻筐，5 号外弹接应。",
            positions: [
              {
                x: 50,
                y: 16,
              },
              {
                x: 83,
                y: 52,
              },
              {
                x: 16,
                y: 20,
              },
              {
                x: 50,
                y: 66,
              },
            ],
            ball: 0,
            action: "shot",
          },
        ],
      },
      {
        id: "pistol",
        name: "手枪早攻",
        en: "PISTOL ACTION",
        category: "挡拆",
        players: 4,
        difficulty: "进阶",
        duration: 16,
        description: "侧翼后卫先手递手接球，再借跟进内线的掩护进入早攻。",
        usage: "NBA · 转换衔接半场",
        tip: "两侧队友保持宽度，交球后持球人紧接第二道掩护，不停球等待。",
        numbers: [1, 2, 3, 5],
        tags: ["PISTOL ACTION", "NBA · 转换衔接半场"],
        reads: [
          "追防：快速衔接挡拆。",
          "提前换防：内线顺下。",
          "弱侧协防：分球到底角。",
        ],
        defenseLabel: "手递手追防 + 内线沉退",
        defensePolicy: "drop",
        steps: [
          {
            title: "侧翼早攻落位",
            description: "1 号右侧持球，2 号同侧准备交接，3 号弱侧，5 号跟进。",
            positions: [
              {
                x: 81,
                y: 74,
              },
              {
                x: 84,
                y: 53,
              },
              {
                x: 17,
                y: 25,
              },
              {
                x: 56,
                y: 71,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "侧翼手递手",
            description: "1 号靠近 2 号交球，2 号开始向中路运球。",
            positions: [
              {
                x: 83,
                y: 58,
              },
              {
                x: 77,
                y: 61,
              },
              {
                x: 17,
                y: 25,
              },
              {
                x: 60,
                y: 61,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "跟进挡拆",
            description: "5 号在 2 号左侧站稳，2 号借掩护冲中路。",
            positions: [
              {
                x: 87,
                y: 22,
              },
              {
                x: 57,
                y: 46,
              },
              {
                x: 17,
                y: 25,
              },
              {
                x: 65,
                y: 57,
              },
            ],
            ball: 1,
            action: "move",
          },
          {
            title: "顺下接球",
            description: "5 号顺下，2 号传给内线。",
            positions: [
              {
                x: 87,
                y: 22,
              },
              {
                x: 57,
                y: 43,
              },
              {
                x: 17,
                y: 25,
              },
              {
                x: 50,
                y: 22,
              },
            ],
            ball: 3,
            action: "pass",
          },
          {
            title: "篮下终结",
            description: "5 号接球上篮，两底角保持空间。",
            positions: [
              {
                x: 87,
                y: 22,
              },
              {
                x: 57,
                y: 43,
              },
              {
                x: 17,
                y: 25,
              },
              {
                x: 50,
                y: 16,
              },
            ],
            ball: 3,
            action: "shot",
          },
        ],
      },
      {
        id: "floppy",
        name: "低位绕掩护",
        en: "FLOPPY ACTION",
        category: "掩护",
        players: 5,
        difficulty: "进阶",
        duration: 16,
        description: "射手从篮下选择单侧或双侧掩护跑出接球，制造防守判断难题。",
        usage: "NBA / FIBA · 射手选择路线",
        tip: "本例展示双掩护一侧；射手也可改走另一侧，不能机械照跑。",
        numbers: [1, 2, 3, 4, 5],
        tags: ["FLOPPY ACTION", "NBA / FIBA · 射手选择路线"],
        reads: [
          "左侧被封：改走单掩护侧。",
          "追防：卷切。",
          "换防：找内线错位。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "篮下射手落位",
            description: "1 号弧顶持球，2 号篮下；3、4 号在左侧，5 号右低位。",
            positions: [
              {
                x: 50,
                y: 78,
              },
              {
                x: 50,
                y: 18,
              },
              {
                x: 22,
                y: 38,
              },
              {
                x: 29,
                y: 51,
              },
              {
                x: 77,
                y: 35,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "选择双掩护侧",
            description: "2 号向左侧移动，3、4 号提前站稳。",
            positions: [
              {
                x: 50,
                y: 78,
              },
              {
                x: 24,
                y: 26,
              },
              {
                x: 22,
                y: 38,
              },
              {
                x: 29,
                y: 51,
              },
              {
                x: 77,
                y: 35,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "绕出侧翼",
            description: "2 号连续借掩护跑到左侧翼，5 号保留另一侧接应。",
            positions: [
              {
                x: 50,
                y: 78,
              },
              {
                x: 19,
                y: 65,
              },
              {
                x: 22,
                y: 38,
              },
              {
                x: 29,
                y: 51,
              },
              {
                x: 77,
                y: 35,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "射手接球",
            description: "1 号传给 2 号，其余队友拉开。",
            positions: [
              {
                x: 50,
                y: 78,
              },
              {
                x: 19,
                y: 65,
              },
              {
                x: 15,
                y: 22,
              },
              {
                x: 44,
                y: 31,
              },
              {
                x: 83,
                y: 53,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "接球投篮",
            description: "2 号接球投篮，4、5 号准备篮板。",
            positions: [
              {
                x: 50,
                y: 78,
              },
              {
                x: 19,
                y: 65,
              },
              {
                x: 15,
                y: 22,
              },
              {
                x: 44,
                y: 31,
              },
              {
                x: 83,
                y: 53,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
      {
        id: "flex",
        name: "Flex 连续进攻",
        en: "FLEX OFFENSE",
        category: "传切",
        players: 5,
        difficulty: "进阶",
        duration: 16,
        description: "底线横切与下掩护连续衔接，通过重复的掩护和补位创造机会。",
        usage: "职业 / NCAA / 校园 · 连续半场进攻",
        tip: "一次底线切入没机会，立即接下一次下掩护，不把球停在一侧。",
        numbers: [1, 2, 3, 4, 5],
        tags: ["FLEX OFFENSE", "职业 / NCAA / 校园 · 连续半场进攻"],
        reads: [
          "底线切入空位：直接传入。",
          "切入被守住：找上提内线。",
          "换防：掩护者卡位。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "两高三低落位",
            description:
              "1 号左高位持球，2 号右高位，3 号左底角，4 号低位，5 号右底角。",
            positions: [
              {
                x: 34,
                y: 73,
              },
              {
                x: 66,
                y: 73,
              },
              {
                x: 13,
                y: 22,
              },
              {
                x: 36,
                y: 25,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "高位转移",
            description: "1 号传给 2 号，4 号准备底线掩护。",
            positions: [
              {
                x: 34,
                y: 73,
              },
              {
                x: 66,
                y: 73,
              },
              {
                x: 13,
                y: 22,
              },
              {
                x: 36,
                y: 25,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "底线横切",
            description: "3 号借 4 号沿底线切向篮下，1 号下去准备掩护 4 号。",
            positions: [
              {
                x: 29,
                y: 48,
              },
              {
                x: 66,
                y: 73,
              },
              {
                x: 50,
                y: 19,
              },
              {
                x: 36,
                y: 25,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            ball: 1,
            action: "move",
          },
          {
            title: "接应切入",
            description: "2 号传给 3 号；4 号借 1 号下掩护上提。",
            positions: [
              {
                x: 29,
                y: 48,
              },
              {
                x: 66,
                y: 73,
              },
              {
                x: 50,
                y: 17,
              },
              {
                x: 34,
                y: 69,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "篮下终结",
            description: "3 号攻筐；若没接到球，4 号高位接球继续下一轮。",
            positions: [
              {
                x: 29,
                y: 48,
              },
              {
                x: 66,
                y: 73,
              },
              {
                x: 50,
                y: 16,
              },
              {
                x: 34,
                y: 69,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            ball: 2,
            action: "shot",
          },
        ],
      },
      {
        id: "triangle-offense",
        name: "三角进攻低位策应",
        en: "TRIANGLE OFFENSE",
        category: "传切",
        players: 5,
        difficulty: "进阶",
        duration: 16,
        description:
          "强侧组成侧翼、底角和低位三角，弱侧两人接应。本例展示低位传入后的分球。",
        usage: "NBA · 三角进攻基础变化",
        tip: "三角进攻是完整阅读体系；这套示范只是低位策应的一个基础分支。",
        numbers: [1, 2, 3, 4, 5],
        tags: ["TRIANGLE OFFENSE", "NBA · 三角进攻基础变化"],
        reads: [
          "低位单防：低位进攻。",
          "底角协防：分底角。",
          "低位传球被封：弱侧转移。",
        ],
        defenseLabel: "低位单防 + 底角协防",
        defensePolicy: "post",
        steps: [
          {
            title: "强侧三角落位",
            description:
              "1 号弧顶持球，2 号右侧翼、3 号右底角、5 号右低位，4 号弱侧高位。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 83,
                y: 54,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 23,
                y: 57,
              },
              {
                x: 67,
                y: 27,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "传到强侧翼",
            description: "1 号传给 2 号，随后向弱侧移位。",
            positions: [
              {
                x: 36,
                y: 76,
              },
              {
                x: 83,
                y: 54,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 23,
                y: 57,
              },
              {
                x: 67,
                y: 27,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "低位传入",
            description: "2 号把球传给 5 号，3 号准备底角接应。",
            positions: [
              {
                x: 36,
                y: 76,
              },
              {
                x: 83,
                y: 54,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 23,
                y: 57,
              },
              {
                x: 67,
                y: 27,
              },
            ],
            ball: 4,
            action: "pass",
          },
          {
            title: "低位吸引分球",
            description: "5 号吸引底角协防，把球分给 3 号。",
            positions: [
              {
                x: 36,
                y: 76,
              },
              {
                x: 79,
                y: 63,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 23,
                y: 57,
              },
              {
                x: 60,
                y: 24,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "底角投篮",
            description: "3 号投篮；无协防时，5 号也可低位单打。",
            positions: [
              {
                x: 36,
                y: 76,
              },
              {
                x: 79,
                y: 63,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 23,
                y: 57,
              },
              {
                x: 60,
                y: 24,
              },
            ],
            ball: 2,
            action: "shot",
          },
        ],
      },
      {
        id: "horns-flare",
        name: "牛角外弹变化",
        en: "HORNS FLARE",
        category: "掩护",
        players: 5,
        difficulty: "进阶",
        duration: 16,
        description:
          "双高位站位中先传给一名内线，传球人借另一名内线外弹掩护接球。",
        usage: "NBA / FIBA · 牛角体系变化",
        tip: "传球、掩护、外弹按节奏连续发生；底角球员不要同时上提。",
        numbers: [1, 2, 3, 4, 5],
        tags: ["HORNS FLARE", "NBA / FIBA · 牛角体系变化"],
        reads: [
          "外弹无人跟：接球投篮。",
          "换防：掩护者顺下。",
          "封外弹：反向切入。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "牛角落位",
            description: "1 号弧顶持球，4、5 号两高位，2、3 号底角。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 13,
                y: 20,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 35,
                y: 47,
              },
              {
                x: 65,
                y: 47,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "传给左高位",
            description: "1 号传给 4 号，5 号准备为 1 号掩护。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 13,
                y: 20,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 35,
                y: 47,
              },
              {
                x: 65,
                y: 59,
              },
            ],
            ball: 3,
            action: "pass",
          },
          {
            title: "右侧外弹掩护",
            description: "5 号站稳，1 号向右侧翼外弹。",
            positions: [
              {
                x: 83,
                y: 63,
              },
              {
                x: 13,
                y: 20,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 35,
                y: 47,
              },
              {
                x: 64,
                y: 70,
              },
            ],
            ball: 3,
            action: "move",
          },
          {
            title: "高位回传",
            description: "4 号回传 1 号，5 号顺下。",
            positions: [
              {
                x: 83,
                y: 63,
              },
              {
                x: 13,
                y: 20,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 35,
                y: 47,
              },
              {
                x: 55,
                y: 30,
              },
            ],
            ball: 0,
            action: "pass",
          },
          {
            title: "外线投篮",
            description: "1 号接球投篮，保留顺下与底角选择。",
            positions: [
              {
                x: 83,
                y: 63,
              },
              {
                x: 13,
                y: 20,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 35,
                y: 47,
              },
              {
                x: 55,
                y: 30,
              },
            ],
            ball: 0,
            action: "shot",
          },
        ],
      },
      {
        id: "zone-highpost",
        name: "高位破解 2–3 联防",
        en: "HIGH POST VS 2–3 ZONE",
        category: "破联防",
        players: 5,
        difficulty: "进阶",
        duration: 16,
        description: "把球送到罚球线高位，利用高位与短角配合攻击联防衔接。",
        usage: "FIBA / 校园比赛 · 对付 2–3 联防",
        tip: "高位接球先转身看篮筐；短角在防守底线球员身后移动，传球不要停滞。",
        numbers: [1, 2, 3, 4, 5],
        tags: ["HIGH POST VS 2–3 ZONE", "FIBA / 校园比赛 · 对付 2–3 联防"],
        reads: [
          "中间防守上提：传短角。",
          "底线防守收缩：分侧翼。",
          "高位没人上来：高位投篮。",
        ],
        defenseLabel: "2–3 联防随球轮转",
        defensePolicy: "zone",
        steps: [
          {
            title: "四外一高位",
            description: "1 号弧顶持球，2、3 号侧翼，4 号右短角，5 号罚球线。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 58,
              },
              {
                x: 83,
                y: 58,
              },
              {
                x: 78,
                y: 19,
              },
              {
                x: 50,
                y: 46,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "侧翼转移",
            description: "1 号传给 3 号，吸引右侧联防移动。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 58,
              },
              {
                x: 83,
                y: 58,
              },
              {
                x: 78,
                y: 19,
              },
              {
                x: 50,
                y: 46,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "高位接球",
            description: "3 号传给罚球线 5 号，4 号沿底线寻找空隙。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 58,
              },
              {
                x: 83,
                y: 58,
              },
              {
                x: 72,
                y: 18,
              },
              {
                x: 50,
                y: 46,
              },
            ],
            ball: 4,
            action: "pass",
          },
          {
            title: "传到短角",
            description: "中间防守者上提时，5 号把球传给短角 4 号。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 58,
              },
              {
                x: 83,
                y: 58,
              },
              {
                x: 65,
                y: 20,
              },
              {
                x: 50,
                y: 42,
              },
            ],
            ball: 3,
            action: "pass",
          },
          {
            title: "短角终结",
            description: "4 号接球攻筐；底线防守不离开时，可回分侧翼。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 58,
              },
              {
                x: 83,
                y: 58,
              },
              {
                x: 50,
                y: 16,
              },
              {
                x: 50,
                y: 42,
              },
            ],
            ball: 3,
            action: "shot",
          },
        ],
      },
      {
        id: "blob-box",
        name: "底线球 Box",
        en: "BLOB BOX",
        category: "底线球",
        players: 5,
        difficulty: "进阶",
        duration: 16,
        description:
          "四名队员以箱型站位互相掩护，优先找篮下接球，再找外线安全接应。",
        usage: "NBA / FIBA · 底线发球",
        tip: "发球人不踏线，遵守 5 秒规则；没有空位时先找安全接应，避免冒险。",
        numbers: [1, 2, 3, 4, 5],
        tags: ["BLOB BOX", "NBA / FIBA · 底线发球"],
        reads: [
          "篮下切入空位：直接发入。",
          "换防挡住切入：找外线接应。",
          "接近 5 秒：优先安全传球。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "箱型站位",
            description: "1 号底线外发球，2、3 号高位，4、5 号低位。",
            positions: [
              {
                x: 18,
                y: 4,
              },
              {
                x: 35,
                y: 46,
              },
              {
                x: 65,
                y: 46,
              },
              {
                x: 35,
                y: 23,
              },
              {
                x: 65,
                y: 23,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "低位交叉掩护",
            description: "4 号为 5 号做掩护，2 号准备向外接应。",
            positions: [
              {
                x: 18,
                y: 4,
              },
              {
                x: 32,
                y: 58,
              },
              {
                x: 65,
                y: 46,
              },
              {
                x: 44,
                y: 23,
              },
              {
                x: 63,
                y: 23,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "内线切向篮下",
            description: "5 号借掩护切向篮筐，3 号拉到侧翼。",
            positions: [
              {
                x: 18,
                y: 4,
              },
              {
                x: 32,
                y: 67,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 44,
                y: 23,
              },
              {
                x: 50,
                y: 17,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "发到篮下",
            description: "1 号抓住窗口传给 5 号。",
            positions: [
              {
                x: 18,
                y: 4,
              },
              {
                x: 32,
                y: 67,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 44,
                y: 23,
              },
              {
                x: 50,
                y: 17,
              },
            ],
            ball: 4,
            action: "pass",
          },
          {
            title: "接球终结",
            description: "5 号接球攻筐；2、3 号同时是发球安全点。",
            positions: [
              {
                x: 18,
                y: 4,
              },
              {
                x: 32,
                y: 67,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 44,
                y: 23,
              },
              {
                x: 50,
                y: 16,
              },
            ],
            ball: 4,
            action: "shot",
          },
        ],
      },
      {
        id: "slob-stack",
        name: "边线球叠位掩护",
        en: "SLOB STACK",
        category: "边线球",
        players: 5,
        difficulty: "进阶",
        duration: 16,
        description: "边线发球时通过叠位分散防守，后卫接球后立即衔接挡拆。",
        usage: "NBA / FIBA · 边线发球衔接",
        tip: "发球后及时进场补位；叠位解散时不要多人跑到同一接球点。",
        numbers: [1, 2, 3, 4, 5],
        tags: ["SLOB STACK", "NBA / FIBA · 边线发球衔接"],
        reads: [
          "封弧顶：找侧翼安全点。",
          "接球追防：马上衔接挡拆。",
          "换防：找顺下错位。",
        ],
        defenseLabel: "追防与协防",
        defensePolicy: "chase",
        steps: [
          {
            title: "边线叠位",
            description: "1 号左边线外发球，其余队员在左侧叠位。",
            positions: [
              {
                x: 4,
                y: 60,
              },
              {
                x: 26,
                y: 59,
              },
              {
                x: 33,
                y: 52,
              },
              {
                x: 34,
                y: 40,
              },
              {
                x: 37,
                y: 30,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "分散接应",
            description: "3 号拉到右底角，4 号为 2 号提供掩护。",
            positions: [
              {
                x: 4,
                y: 60,
              },
              {
                x: 31,
                y: 68,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 33,
                y: 52,
              },
              {
                x: 55,
                y: 48,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "后卫接球",
            description: "2 号跑到弧顶接发球，1 号准备进场。",
            positions: [
              {
                x: 4,
                y: 60,
              },
              {
                x: 48,
                y: 77,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 16,
                y: 23,
              },
              {
                x: 55,
                y: 48,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "衔接挡拆",
            description: "5 号为 2 号做右侧掩护，1 号进场拉开。",
            positions: [
              {
                x: 18,
                y: 61,
              },
              {
                x: 73,
                y: 44,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 16,
                y: 23,
              },
              {
                x: 60,
                y: 67,
              },
            ],
            ball: 1,
            action: "move",
          },
          {
            title: "突破终结",
            description: "2 号攻筐，5 号顺下。",
            positions: [
              {
                x: 18,
                y: 61,
              },
              {
                x: 50,
                y: 16,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 16,
                y: 23,
              },
              {
                x: 63,
                y: 28,
              },
            ],
            ball: 1,
            action: "shot",
          },
        ],
      },
    ],
  );
  const api = {
    plays,
    categories: [
      "全部",
      "挡拆",
      "传切",
      "掩护",
      "突分",
      "快攻",
      "破联防",
      "底线球",
      "边线球",
    ],
    numbers: { 2: [1, 5], 3: [1, 2, 5], 4: [1, 2, 4, 5], 5: [1, 2, 3, 4, 5] },
  };
  // 每个战术的球员号码与教学文字对应。
  api.plays.forEach((play) => {
    play.numbers =
      play.numbers ||
      (play.id === "give-go"
        ? [1, 2]
        : play.id === "triangle" || play.id === "fastbreak"
          ? [1, 2, 3]
          : play.id === "four-out"
            ? [1, 2, 3, 4]
            : api.numbers[play.players]);
  });

  // 防守是预设教学情境：每一步保存坐标，动画只做插值，不宣称真实比赛模拟。
  const defenseDefaults = {
    挡拆: [
      "绕掩护追防 + 内线沉退",
      "drop",
      [
        "沉退：观察持球投篮和顺下。",
        "协防收缩：及时分球到外线。",
        "换防：评估错位，不强行传球。",
      ],
    ],
    传切: [
      "贴防与切入追防",
      "chase",
      [
        "传球后观察防守视线，寻找空切。",
        "篮下协防到位：回传外线。",
        "切入被封：补位继续进攻。",
      ],
    ],
    掩护: [
      "无球追防",
      "chase",
      [
        "追防：贴掩护跑动或卷切。",
        "提前封接球路线：反向切入。",
        "换防：观察掩护者的错位。",
      ],
    ],
    突分: [
      "突破吸引协防",
      "hammer",
      [
        "协防收缩：传给空位队友。",
        "外线扑防：多传一次或突破。",
        "传球路线被封：保护球并重组。",
      ],
    ],
    快攻: [
      "三攻二 · 两人退防",
      "transition",
      [
        "观察两名退防者的分工。",
        "防守扑持球人：传向侧翼。",
        "篮下被守住：减速组织进攻。",
      ],
    ],
    底线球: [
      "盯人追防与内线保护",
      "chase",
      [
        "掩护后优先找篮下空位。",
        "换防堵住切入：找安全接应。",
        "临近发球时限：不要冒险。",
      ],
    ],
    边线球: [
      "盯人封接球",
      "chase",
      [
        "接球路线被封：另一人接应。",
        "追防到位：衔接挡拆。",
        "无人接球：移动寻找安全角度。",
      ],
    ],
  };
  function guard(position) {
    const dx = 50 - position.x,
      dy = 13 - position.y;
    const length = Math.hypot(dx, dy) || 1;
    return p(
      Math.max(8, Math.min(92, position.x + (dx / length) * 8)),
      Math.max(8, Math.min(92, position.y + (dy / length) * 8)),
    );
  }
  plays.forEach((play) => {
    const defaults = defenseDefaults[play.category] || defenseDefaults["传切"];
    play.usage =
      play.usage || (play.full ? "比赛通用 · 转换快攻" : "比赛通用 · 基础配合");
    play.reads = play.reads || defaults[2];
    play.defenseLabel = play.defenseLabel || defaults[0];
    play.defensePolicy = play.defensePolicy || defaults[1];
    play.defenderNumbers = play.full ? [1, 5] : play.numbers.slice();
    play.steps.forEach((current, index) => {
      const previous = play.steps[Math.max(0, index - 1)];
      const driver = current.positions[0];
      current.defenders = current.positions.map((position, j) => {
        const old = previous.positions[j];
        return guard(
          index === 0
            ? position
            : p(
                old.x * 0.55 + position.x * 0.45,
                old.y * 0.55 + position.y * 0.45,
              ),
        );
      });
      const big = play.numbers.indexOf(5);
      if (["drop", "spain"].includes(play.defensePolicy) && big >= 0) {
        current.defenders[big] =
          index === 0
            ? guard(current.positions[big])
            : p(50 + (driver.x - 50) * 0.22, driver.y > 45 ? 36 : 27);
      }
      if (play.defensePolicy === "ghost" && index >= 2) {
        current.defenders[0] = p(59, 58);
        current.defenders[1] = p(71, 61);
      }
      if (play.defensePolicy === "deny" && index === 1)
        current.defenders[1] = p(73, 64);
      if (play.defensePolicy === "trap" && index >= 2) {
        current.defenders[0] = p(driver.x + 5, driver.y - 7);
        current.defenders[big] = p(driver.x - 7, driver.y - 2);
        if (index === 2) current.defenders[1] = p(62, 27);
      }
      if (play.defensePolicy === "hammer" && play.players >= 4 && index >= 2) {
        current.defenders[1] = p(30, 31);
        current.defenders[2] = p(44, 24);
      }
      if (play.defensePolicy === "post" && index >= 2)
        current.defenders[2] = p(70, 29);
      if (play.defensePolicy === "zone") {
        const zone = [
          [36, 62],
          [64, 62],
          [24, 29],
          [50, 26],
          [76, 29],
        ];
        const shift = (current.positions[current.ball].x - 50) * 0.16;
        current.defenders = zone.map(([x, y]) => p(x + shift, y));
        if (index === 2 || index === 3) current.defenders[3] = p(50, 35);
      }
      if (play.full) {
        const y = [60, 40, 25, 21, 20][Math.min(index, 4)];
        current.defenders = [p(39, y), p(index >= 2 ? 63 : 61, y - 7)];
      }
      const focus =
        index === 0
          ? "先看防守站位与进攻间距。"
          : index === 1
            ? "观察防守如何绕掩护或封接球。"
            : play.reads[0];
      current.defenseRead = play.defenseLabel + "。" + focus;
    });
  });
  // 基础挡拆：X1 追防，X5 沉退，保留持球人与顺下队员之间的传球窗口。
  const pickRoll = plays.find((play) => play.id === "pick-roll");
  pickRoll.steps[2].defenders = [p(67, 55), p(59, 30)];
  pickRoll.steps[3].defenders = [p(71, 49), p(60, 25)];
  pickRoll.steps[4].defenders = [p(73, 48), p(60, 22)];
  pickRoll.steps[2].defenseRead =
    "X1 被掩护后追防，X5 沉退保护篮筐；此时观察顺下窗口。";
  pickRoll.steps[3].defenseRead =
    "X5 偏向持球人时，击地传给顺下的 5 号；X5 守住传球线时，持球人保留投篮。";
  const spain = plays.find((play) => play.id === "spain");
  spain.steps[2].defenders = [p(70, 55), p(65, 46), p(57, 34)];
  spain.steps[3].defenders = [p(71, 50), p(55, 58), p(58, 30)];
  spain.steps[2].defenseRead =
    "2 号给 X5 做背掩护，使沉退内线难以跟随 5 号顺下；X2 需要沟通换防或追出。";

  plays.forEach((play) => {
    play.side = "offense";
    play.isDefense = false;
    play.offensePlayers = play.numbers.length;
  });
  // 防守战术使用逐步手工布置的对手与防守轮转，不使用上方进攻示例的自动追防规则。
  plays.push(
    ...[
      {
        id: "def-man",
        name: "半场盯人防守",
        en: "MAN-TO-MAN",
        category: "盯人防守",
        players: 5,
        offensePlayers: 5,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 3, 4, 5],
        defenderNumbers: [1, 2, 3, 4, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "有球者施压，近侧防守封传球线，远侧收缩协防，随球转移共同恢复站位。",
        usage: "比赛通用 · 团队防守",
        tags: ["防守", "MAN-TO-MAN", "盯人防守"],
        tip: "眼睛同时看球和对手，协防后先保护篮筐再回位；不要只跟着球跑。",
        reads: [
          "球转侧翼：近侧接管，远侧向中路收缩。",
          "持球突破：低位协防延缓，其余队员补位。",
          "跳传弱侧：接球侧扑防，其他人恢复阵型。",
        ],
        defenseLabel: "半场盯人防守",
        defensePolicy: "manual",
        steps: [
          {
            title: "五人对位",
            description: "X1 防持球人，X2/X3 兼顾侧翼，X4/X5 保护两侧低位。",
            defenseRead: "X1 防持球人，X2/X3 兼顾侧翼，X4/X5 保护两侧低位。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 17,
                y: 22,
              },
              {
                x: 83,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 25,
                y: 50,
              },
              {
                x: 71,
                y: 50,
              },
              {
                x: 32,
                y: 26,
              },
              {
                x: 63,
                y: 26,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "球转强侧",
            description: "3 号接球，X3 上前防球；X1 与弱侧队员向球侧移动。",
            defenseRead: "3 号接球，X3 上前防球；X1 与弱侧队员向球侧移动。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 17,
                y: 22,
              },
              {
                x: 83,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 59,
                y: 66,
              },
              {
                x: 42,
                y: 49,
              },
              {
                x: 76,
                y: 50,
              },
              {
                x: 40,
                y: 26,
              },
              {
                x: 72,
                y: 28,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "协防突破",
            description: "3 号向内突破，X5 提前保护篮筐，X3 从侧后追防。",
            defenseRead: "3 号向内突破，X5 提前保护篮筐，X3 从侧后追防。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 66,
                y: 36,
              },
              {
                x: 17,
                y: 22,
              },
              {
                x: 83,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 57,
                y: 64,
              },
              {
                x: 44,
                y: 43,
              },
              {
                x: 73,
                y: 42,
              },
              {
                x: 31,
                y: 25,
              },
              {
                x: 58,
                y: 26,
              },
            ],
            ball: 2,
            action: "move",
          },
          {
            title: "弱侧扑防",
            description: "球转到 2 号，X2 及时扑防，其他防守者重新平衡站位。",
            defenseRead: "球转到 2 号，X2 及时扑防，其他防守者重新平衡站位。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 67,
                y: 43,
              },
              {
                x: 17,
                y: 22,
              },
              {
                x: 83,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 40,
                y: 65,
              },
              {
                x: 23,
                y: 50,
              },
              {
                x: 63,
                y: 43,
              },
              {
                x: 29,
                y: 26,
              },
              {
                x: 55,
                y: 27,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "恢复阵型",
            description: "优先阻止直通篮下，保持各自对位并准备下一轮转移。",
            defenseRead: "优先阻止直通篮下，保持各自对位并准备下一轮转移。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 17,
                y: 22,
              },
              {
                x: 83,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 43,
                y: 66,
              },
              {
                x: 23,
                y: 50,
              },
              {
                x: 71,
                y: 50,
              },
              {
                x: 29,
                y: 26,
              },
              {
                x: 63,
                y: 26,
              },
            ],
            ball: 1,
            action: "move",
          },
        ],
      },
      {
        id: "def-shell",
        name: "四人协防轮转",
        en: "SHELL DRILL",
        category: "协防轮转",
        players: 4,
        offensePlayers: 4,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 3, 4],
        defenderNumbers: [1, 2, 3, 4],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "用四人外线训练有球、近侧和远侧的防守职责，练习突破协防与跳传后的回位。",
        usage: "比赛通用 · 局部防守配合",
        tags: ["防守", "SHELL DRILL", "协防轮转"],
        tip: "训练时先明确每个人的职责；协防不是四个人一起扑球。",
        reads: [
          "传球时：防守位置随球移动。",
          "突破时：最近协防者延缓，底线队友保护篮筐。",
          "球跳到弱侧：接球侧先扑防，其他人补位。",
        ],
        defenseLabel: "四人协防轮转",
        defensePolicy: "manual",
        steps: [
          {
            title: "四人外线对位",
            description: "X1 对位持球人，其余队员站在球和自己对手之间。",
            defenseRead: "X1 对位持球人，其余队员站在球和自己对手之间。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 29,
                y: 53,
              },
              {
                x: 71,
                y: 53,
              },
              {
                x: 64,
                y: 26,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "近侧接管",
            description: "球转到左翼，X2 接管防球，远侧两人向禁区收缩。",
            defenseRead: "球转到左翼，X2 接管防球，远侧两人向禁区收缩。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 40,
                y: 66,
              },
              {
                x: 23,
                y: 51,
              },
              {
                x: 62,
                y: 48,
              },
              {
                x: 55,
                y: 25,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "突破协防",
            description: "2 号向内突破，X1 延缓突破，X4 优先保护篮筐。",
            defenseRead: "2 号向内突破，X1 延缓突破，X4 优先保护篮筐。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 32,
                y: 36,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 44,
                y: 32,
              },
              {
                x: 25,
                y: 43,
              },
              {
                x: 64,
                y: 46,
              },
              {
                x: 55,
                y: 24,
              },
            ],
            ball: 1,
            action: "move",
          },
          {
            title: "跳传回位",
            description: "球跳传给 3 号，X3 扑防，X1/X2/X4 回到合理位置。",
            defenseRead: "球跳传给 3 号，X3 扑防，X1/X2/X4 回到合理位置。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 32,
                y: 36,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 66,
              },
              {
                x: 35,
                y: 40,
              },
              {
                x: 77,
                y: 50,
              },
              {
                x: 74,
                y: 28,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "准备下一回合",
            description: "四人重新建立外线防守和篮下保护的关系。",
            defenseRead: "四人重新建立外线防守和篮下保护的关系。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 29,
                y: 53,
              },
              {
                x: 77,
                y: 50,
              },
              {
                x: 64,
                y: 26,
              },
            ],
            ball: 2,
            action: "move",
          },
        ],
      },
      {
        id: "def-help-recover",
        name: "协防与回位",
        en: "HELP & RECOVER",
        category: "协防轮转",
        players: 3,
        offensePlayers: 3,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 5],
        defenderNumbers: [1, 2, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "突破出现时弱侧队员短暂协防，球分到外线后快速回位，避免丢失自己的对手。",
        usage: "比赛通用 · 局部防守配合",
        tags: ["防守", "HELP & RECOVER", "协防轮转"],
        tip: "协防只需及时阻挡突破路线，不要无条件冲到持球人身边。",
        reads: [
          "直接突破：协防者先占据进攻路线。",
          "分球底角：协防者立即回追扑防。",
          "协防来不及：优先保护篮筐并呼叫轮转。",
        ],
        defenseLabel: "协防与回位",
        defensePolicy: "manual",
        steps: [
          {
            title: "保持弱侧位置",
            description: "X1 防球，X2 在弱侧兼顾对手和篮筐，X5 防右侧队员。",
            defenseRead: "X1 防球，X2 在弱侧兼顾对手和篮筐，X5 防右侧队员。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 17,
                y: 24,
              },
              {
                x: 83,
                y: 55,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 25,
                y: 29,
              },
              {
                x: 75,
                y: 50,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "突破触发协防",
            description: "1 号进入禁区，X2 从弱侧上前延缓，X1 继续追防。",
            defenseRead: "1 号进入禁区，X2 从弱侧上前延缓，X1 继续追防。",
            positions: [
              {
                x: 50,
                y: 35,
              },
              {
                x: 17,
                y: 24,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 45,
              },
              {
                x: 42,
                y: 25,
              },
              {
                x: 76,
                y: 28,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "传出后立即回位",
            description: "球分到底角 2 号，X2 回追，X1 重新接管 1 号。",
            defenseRead: "球分到底角 2 号，X2 回追，X1 重新接管 1 号。",
            positions: [
              {
                x: 50,
                y: 34,
              },
              {
                x: 17,
                y: 24,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 42,
              },
              {
                x: 29,
                y: 29,
              },
              {
                x: 76,
                y: 28,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "控制扑防",
            description: "X2 缩短距离后减速举手，避免直接飞过接球人。",
            defenseRead: "X2 缩短距离后减速举手，避免直接飞过接球人。",
            positions: [
              {
                x: 50,
                y: 45,
              },
              {
                x: 17,
                y: 24,
              },
              {
                x: 87,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 53,
              },
              {
                x: 23,
                y: 29,
              },
              {
                x: 78,
                y: 27,
              },
            ],
            ball: 1,
            action: "move",
          },
          {
            title: "重建对位",
            description: "恢复对位和弱侧保护，为下一次突破做好准备。",
            defenseRead: "恢复对位和弱侧保护，为下一次突破做好准备。",
            positions: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 17,
                y: 24,
              },
              {
                x: 83,
                y: 55,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 60,
              },
              {
                x: 23,
                y: 29,
              },
              {
                x: 75,
                y: 50,
              },
            ],
            ball: 1,
            action: "move",
          },
        ],
      },
      {
        id: "def-drop",
        name: "挡拆沉退防守",
        en: "DROP COVERAGE",
        category: "挡拆防守",
        players: 2,
        offensePlayers: 2,
        side: "defense",
        isDefense: true,
        numbers: [1, 5],
        defenderNumbers: [1, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "X1 从掩护上方挤过追防，X5 留在篮筐方向，兼顾持球人突破和顺下。",
        usage: "比赛通用 · 局部防守配合",
        tags: ["防守", "DROP COVERAGE", "挡拆防守"],
        tip: "沉退过深会给持球投篮空间。这里仅展示两人局部配合，实战还需要弱侧协防。",
        reads: [
          "持球人投篮强：X5 适当上提，X1 更积极追过掩护。",
          "掩护者顺下：X5 保持篮筐与顺下者之间的位置。",
          "掩护者外弹：根据队伍安排沟通轮转或改变防守方式。",
        ],
        defenseLabel: "挡拆沉退防守",
        defensePolicy: "manual",
        steps: [
          {
            title: "明确职责",
            description: "X1 在球与篮筐之间防持球人，X5 对位内线。",
            defenseRead: "X1 在球与篮筐之间防持球人，X5 对位内线。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 78,
                y: 43,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 71,
                y: 39,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "内线沉退",
            description: "5 号上提掩护，X1 准备挤过，X5 不跟着掩护者跑到外线。",
            defenseRead: "5 号上提掩护，X1 准备挤过，X5 不跟着掩护者跑到外线。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 59,
                y: 69,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 58,
                y: 49,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "追防与护筐",
            description: "1 号借掩护突破，X1 从侧后追防，X5 兼顾顺下和突破。",
            defenseRead: "1 号借掩护突破，X1 从侧后追防，X5 兼顾顺下和突破。",
            positions: [
              {
                x: 76,
                y: 44,
              },
              {
                x: 50,
                y: 32,
              },
            ],
            defenders: [
              {
                x: 68,
                y: 51,
              },
              {
                x: 55,
                y: 28,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "恢复防球位置",
            description: "X1 回到持球人前方，X5 继续守住顺下者。",
            defenseRead: "X1 回到持球人前方，X5 继续守住顺下者。",
            positions: [
              {
                x: 78,
                y: 46,
              },
              {
                x: 50,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 73,
                y: 40,
              },
              {
                x: 54,
                y: 30,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "延缓后重组",
            description: "持球人回撤重新组织，防守恢复一外一内的关系。",
            defenseRead: "持球人回撤重新组织，防守恢复一外一内的关系。",
            positions: [
              {
                x: 50,
                y: 72,
              },
              {
                x: 50,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 65,
              },
              {
                x: 50,
                y: 30,
              },
            ],
            ball: 0,
            action: "move",
          },
        ],
      },
      {
        id: "def-switch",
        name: "挡拆换防",
        en: "SWITCH COVERAGE",
        category: "挡拆防守",
        players: 2,
        offensePlayers: 2,
        side: "defense",
        isDefense: true,
        numbers: [1, 5],
        defenderNumbers: [1, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "掩护发生时 X1 与 X5 明确交换对位，一人接管持球人，一人跟住顺下者。",
        usage: "比赛通用 · 局部防守配合",
        tags: ["防守", "SWITCH COVERAGE", "挡拆防守"],
        tip: "先沟通再换防。换防会产生小防大的错位，需要队伍提前安排后续保护。",
        reads: [
          "内线顺下：小个队员及时卡住接球路线。",
          "持球人单打大个：内线保持距离，控制突破方向。",
          "进攻提前拆开：不要盲目换防，先确认是否形成掩护。",
        ],
        defenseLabel: "挡拆换防",
        defensePolicy: "manual",
        steps: [
          {
            title: "准备换防",
            description: "两人提前确认换防口令，避免同时扑向持球人。",
            defenseRead: "两人提前确认换防口令，避免同时扑向持球人。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 78,
                y: 43,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 71,
                y: 39,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "接近掩护",
            description: "5 号上提，X5 同步接近；X1 准备放掉原来的持球对位。",
            defenseRead: "5 号上提，X5 同步接近；X1 准备放掉原来的持球对位。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 59,
                y: 69,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 61,
                y: 61,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "交换对位",
            description: "X5 接管右侧持球人，X1 跟随 5 号顺下。",
            defenseRead: "X5 接管右侧持球人，X1 跟随 5 号顺下。",
            positions: [
              {
                x: 76,
                y: 46,
              },
              {
                x: 53,
                y: 34,
              },
            ],
            defenders: [
              {
                x: 52,
                y: 42,
              },
              {
                x: 70,
                y: 41,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "守住错位",
            description: "X1 保持在顺下者的篮筐方向，X5 控制持球人的突破。",
            defenseRead: "X1 保持在顺下者的篮筐方向，X5 控制持球人的突破。",
            positions: [
              {
                x: 80,
                y: 52,
              },
              {
                x: 50,
                y: 23,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 31,
              },
              {
                x: 74,
                y: 47,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "换防后稳定",
            description: "保持新的对位，不因球回撤就擅自换回。",
            defenseRead: "保持新的对位，不因球回撤就擅自换回。",
            positions: [
              {
                x: 65,
                y: 73,
              },
              {
                x: 50,
                y: 23,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 31,
              },
              {
                x: 62,
                y: 66,
              },
            ],
            ball: 0,
            action: "move",
          },
        ],
      },
      {
        id: "def-hedge",
        name: "挡拆延误回收",
        en: "HEDGE & RECOVER",
        category: "挡拆防守",
        players: 2,
        offensePlayers: 2,
        side: "defense",
        isDefense: true,
        numbers: [1, 5],
        defenderNumbers: [1, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description: "X5 短暂上步延缓持球人，让 X1 追过掩护，再回到内线对位。",
        usage: "比赛通用 · 局部防守配合",
        tags: ["防守", "HEDGE & RECOVER", "挡拆防守"],
        tip: "延误与夹击不同：目标是短暂阻止加速，而不是两个人一直追球。",
        reads: [
          "持球人绕大圈：X1 趁机恢复防守。",
          "掩护者快速顺下：X5 尽快回收，弱侧按安排补位。",
          "持球人分球：停止追球，及时回原对位。",
        ],
        defenseLabel: "挡拆延误回收",
        defensePolicy: "manual",
        steps: [
          {
            title: "两人对位",
            description: "X1 防持球人，X5 注意掩护者上提。",
            defenseRead: "X1 防持球人，X5 注意掩护者上提。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 78,
                y: 43,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 71,
                y: 39,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "内线准备上步",
            description: "5 号上提掩护，X5 朝持球人的突破出口移动。",
            defenseRead: "5 号上提掩护，X5 朝持球人的突破出口移动。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 59,
                y: 69,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 65,
                y: 61,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "短暂延误",
            description: "X5 暂时阻挡突破方向，X1 从掩护后追过。",
            defenseRead: "X5 暂时阻挡突破方向，X1 从掩护后追过。",
            positions: [
              {
                x: 74,
                y: 61,
              },
              {
                x: 50,
                y: 48,
              },
            ],
            defenders: [
              {
                x: 61,
                y: 67,
              },
              {
                x: 68,
                y: 55,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "内线回收",
            description: "X1 重新接管持球人，X5 回到顺下者附近。",
            defenseRead: "X1 重新接管持球人，X5 回到顺下者附近。",
            positions: [
              {
                x: 77,
                y: 46,
              },
              {
                x: 50,
                y: 30,
              },
            ],
            defenders: [
              {
                x: 70,
                y: 42,
              },
              {
                x: 56,
                y: 37,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "恢复原对位",
            description: "延误结束，X1 与 X5 各自保持原来的防守任务。",
            defenseRead: "延误结束，X1 与 X5 各自保持原来的防守任务。",
            positions: [
              {
                x: 83,
                y: 53,
              },
              {
                x: 50,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 77,
                y: 48,
              },
              {
                x: 53,
                y: 30,
              },
            ],
            ball: 0,
            action: "move",
          },
        ],
      },
      {
        id: "def-blitz",
        name: "挡拆夹击轮转",
        en: "BLITZ & ROTATE",
        category: "挡拆防守",
        players: 3,
        offensePlayers: 3,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 5],
        defenderNumbers: [1, 2, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "X1 与 X5 夹击持球人，弱侧 X2 临时接管顺下，再随传球恢复对位。",
        usage: "比赛通用 · 局部防守配合",
        tags: ["防守", "BLITZ & ROTATE", "挡拆防守"],
        tip: "两人夹击一定会放出其他进攻点，第三人的补位和全队沟通非常关键。",
        reads: [
          "传给短顺下：弱侧协防者先阻止攻筐。",
          "传到底角：协防者回位，内线重新接管顺下。",
          "持球人拆开夹击：及时撤回防守，不继续盲目追球。",
        ],
        defenseLabel: "挡拆夹击轮转",
        defensePolicy: "manual",
        steps: [
          {
            title: "准备夹击",
            description: "X1 防球，X5 对位掩护者，X2 站在弱侧准备补位。",
            defenseRead: "X1 防球，X5 对位掩护者，X2 站在弱侧准备补位。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 17,
                y: 23,
              },
              {
                x: 65,
                y: 47,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 25,
                y: 29,
              },
              {
                x: 59,
                y: 42,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "掩护出口包夹",
            description: "X1 和 X5 朝右侧持球人形成夹击，X2 向顺下路线收缩。",
            defenseRead: "X1 和 X5 朝右侧持球人形成夹击，X2 向顺下路线收缩。",
            positions: [
              {
                x: 76,
                y: 57,
              },
              {
                x: 17,
                y: 23,
              },
              {
                x: 54,
                y: 44,
              },
            ],
            defenders: [
              {
                x: 71,
                y: 63,
              },
              {
                x: 43,
                y: 30,
              },
              {
                x: 80,
                y: 50,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "补短顺下",
            description:
              "5 号接到短顺下传球，X2 先保护篮筐，两名夹击者准备回收。",
            defenseRead:
              "5 号接到短顺下传球，X2 先保护篮筐，两名夹击者准备回收。",
            positions: [
              {
                x: 76,
                y: 57,
              },
              {
                x: 17,
                y: 23,
              },
              {
                x: 50,
                y: 40,
              },
            ],
            defenders: [
              {
                x: 70,
                y: 62,
              },
              {
                x: 49,
                y: 31,
              },
              {
                x: 70,
                y: 48,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "分球后回位",
            description: "球分给弱侧 2 号，X2 扑防，X5 回到 5 号身边。",
            defenseRead: "球分给弱侧 2 号，X2 扑防，X5 回到 5 号身边。",
            positions: [
              {
                x: 76,
                y: 57,
              },
              {
                x: 17,
                y: 23,
              },
              {
                x: 50,
                y: 30,
              },
            ],
            defenders: [
              {
                x: 71,
                y: 51,
              },
              {
                x: 24,
                y: 29,
              },
              {
                x: 55,
                y: 35,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "撤夹恢复",
            description: "夹击没有形成抢断也要及时恢复站位，不能留下篮下空位。",
            defenseRead: "夹击没有形成抢断也要及时恢复站位，不能留下篮下空位。",
            positions: [
              {
                x: 50,
                y: 76,
              },
              {
                x: 17,
                y: 23,
              },
              {
                x: 50,
                y: 30,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 24,
                y: 29,
              },
              {
                x: 55,
                y: 35,
              },
            ],
            ball: 0,
            action: "pass",
          },
        ],
      },
      {
        id: "def-ice",
        name: "侧翼 ICE 防守",
        en: "ICE / NO MIDDLE",
        category: "挡拆防守",
        players: 3,
        offensePlayers: 3,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 5],
        defenderNumbers: [1, 2, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "X1 站在持球人的中路一侧，迫使其走底线；X5 在低位保护，X2 补顺下后回位。",
        usage: "比赛通用 · 局部防守配合",
        tags: ["防守", "ICE / NO MIDDLE", "挡拆防守"],
        tip: "ICE 主要用于侧翼挡拆，不能机械套用到所有弧顶挡拆。",
        reads: [
          "持球人走底线：内线延缓，外线从侧后追防。",
          "掩护者顺下：弱侧按安排短暂补位。",
          "进攻跳传弱侧：及时回位扑防，避免放空底角。",
        ],
        defenseLabel: "侧翼 ICE 防守",
        defensePolicy: "manual",
        steps: [
          {
            title: "侧翼对位",
            description:
              "1 号右侧持球，X1 站在中路方向；X5 守低位，X2 看弱侧。",
            defenseRead:
              "1 号右侧持球，X1 站在中路方向；X5 守低位，X2 看弱侧。",
            positions: [
              {
                x: 83,
                y: 56,
              },
              {
                x: 17,
                y: 24,
              },
              {
                x: 64,
                y: 52,
              },
            ],
            defenders: [
              {
                x: 77,
                y: 50,
              },
              {
                x: 24,
                y: 30,
              },
              {
                x: 64,
                y: 41,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "不让走中路",
            description: "5 号接近掩护，X1 继续封住左侧中路出口。",
            defenseRead: "5 号接近掩护，X1 继续封住左侧中路出口。",
            positions: [
              {
                x: 83,
                y: 56,
              },
              {
                x: 17,
                y: 24,
              },
              {
                x: 73,
                y: 60,
              },
            ],
            defenders: [
              {
                x: 75,
                y: 52,
              },
              {
                x: 24,
                y: 30,
              },
              {
                x: 67,
                y: 38,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "底线延缓",
            description: "1 号走向底线，X5 上前延缓，X2 补顺下的 5 号。",
            defenseRead: "1 号走向底线，X5 上前延缓，X2 补顺下的 5 号。",
            positions: [
              {
                x: 86,
                y: 34,
              },
              {
                x: 17,
                y: 24,
              },
              {
                x: 50,
                y: 28,
              },
            ],
            defenders: [
              {
                x: 81,
                y: 40,
              },
              {
                x: 43,
                y: 26,
              },
              {
                x: 77,
                y: 28,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "弱侧回位",
            description: "球传到左底角，X2 回位扑防，X5 重新接管顺下。",
            defenseRead: "球传到左底角，X2 回位扑防，X5 重新接管顺下。",
            positions: [
              {
                x: 86,
                y: 34,
              },
              {
                x: 17,
                y: 24,
              },
              {
                x: 50,
                y: 23,
              },
            ],
            defenders: [
              {
                x: 80,
                y: 40,
              },
              {
                x: 24,
                y: 29,
              },
              {
                x: 55,
                y: 29,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "保持防守平衡",
            description: "恢复各自职责，等待下一次转移。",
            defenseRead: "恢复各自职责，等待下一次转移。",
            positions: [
              {
                x: 83,
                y: 56,
              },
              {
                x: 17,
                y: 24,
              },
              {
                x: 50,
                y: 28,
              },
            ],
            defenders: [
              {
                x: 77,
                y: 50,
              },
              {
                x: 24,
                y: 29,
              },
              {
                x: 55,
                y: 35,
              },
            ],
            ball: 1,
            action: "move",
          },
        ],
      },
      {
        id: "def-top-lock",
        name: "无球封锁与补切",
        en: "TOP LOCK & HELP",
        category: "盯人防守",
        players: 3,
        offensePlayers: 3,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 5],
        defenderNumbers: [1, 2, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "X2 抢占射手向上绕掩护的路线，X5 保护其反向背切，随后共同恢复对位。",
        usage: "比赛通用 · 局部防守配合",
        tags: ["防守", "TOP LOCK & HELP", "盯人防守"],
        tip: "封上侧会让出背切空间，必须提前安排内线保护，不能只靠外线单人追防。",
        reads: [
          "射手向上兜出：先封住接球路线。",
          "射手改背切：内线保护，外线迅速回追。",
          "进攻换掩护方向：根据队伍口令调整，不固守一个方向。",
        ],
        defenseLabel: "无球封锁与补切",
        defensePolicy: "manual",
        steps: [
          {
            title: "识别射手路线",
            description: "2 号在右底角，5 号准备下掩护，X2 抢占射手上侧。",
            defenseRead: "2 号在右底角，5 号准备下掩护，X2 抢占射手上侧。",
            positions: [
              {
                x: 75,
                y: 70,
              },
              {
                x: 85,
                y: 24,
              },
              {
                x: 68,
                y: 42,
              },
            ],
            defenders: [
              {
                x: 70,
                y: 64,
              },
              {
                x: 83,
                y: 40,
              },
              {
                x: 61,
                y: 36,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "封上提接球",
            description: "X2 保持在射手向上接球的路线，X5 注意背切。",
            defenseRead: "X2 保持在射手向上接球的路线，X5 注意背切。",
            positions: [
              {
                x: 75,
                y: 70,
              },
              {
                x: 85,
                y: 38,
              },
              {
                x: 71,
                y: 43,
              },
            ],
            defenders: [
              {
                x: 70,
                y: 64,
              },
              {
                x: 83,
                y: 49,
              },
              {
                x: 60,
                y: 35,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "内线补背切",
            description: "2 号改为背切，X5 先保护篮下，X2 从后方回追。",
            defenseRead: "2 号改为背切，X5 先保护篮下，X2 从后方回追。",
            positions: [
              {
                x: 75,
                y: 70,
              },
              {
                x: 55,
                y: 24,
              },
              {
                x: 71,
                y: 43,
              },
            ],
            defenders: [
              {
                x: 70,
                y: 64,
              },
              {
                x: 68,
                y: 31,
              },
              {
                x: 50,
                y: 19,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "追防接回对位",
            description: "X2 接回切入的 2 号，X5 回到原来的内线对位。",
            defenseRead: "X2 接回切入的 2 号，X5 回到原来的内线对位。",
            positions: [
              {
                x: 75,
                y: 70,
              },
              {
                x: 60,
                y: 25,
              },
              {
                x: 64,
                y: 39,
              },
            ],
            defenders: [
              {
                x: 70,
                y: 64,
              },
              {
                x: 56,
                y: 31,
              },
              {
                x: 68,
                y: 34,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "重建无球防守",
            description: "射手退出禁区后重新建立接球路线防守。",
            defenseRead: "射手退出禁区后重新建立接球路线防守。",
            positions: [
              {
                x: 75,
                y: 70,
              },
              {
                x: 84,
                y: 52,
              },
              {
                x: 50,
                y: 33,
              },
            ],
            defenders: [
              {
                x: 70,
                y: 64,
              },
              {
                x: 78,
                y: 47,
              },
              {
                x: 54,
                y: 27,
              },
            ],
            ball: 0,
            action: "move",
          },
        ],
      },
      {
        id: "def-zone23",
        name: "2–3 区域联防",
        en: "2-3 ZONE",
        category: "区域联防",
        players: 5,
        offensePlayers: 5,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 3, 4, 5],
        defenderNumbers: [1, 2, 3, 4, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "两人守上线，三人保护底线与篮筐，随球转移到侧翼、底角和高位进行轮转。",
        usage: "比赛通用 · 团队防守",
        tags: ["防守", "2-3 ZONE", "区域联防"],
        tip: "联防按区域协作而不是各追一个人；高位与短角是需要重点沟通的空隙。 NBA 联防需注意防守三秒，不能长期留在禁区而不积极防守对手。演示时长不代表比赛计时。",
        reads: [
          "球到侧翼：近侧上线接管，底线提前移动。",
          "球到底角：近侧底线接管，中间防守保护篮筐。",
          "球到高位：中间防守上提，其他人补住身后。",
        ],
        defenseLabel: "2–3 区域联防",
        defensePolicy: "manual",
        steps: [
          {
            title: "两上三下落位",
            description: "X1/X2 在上线，X3/X4/X5 沿底线保护禁区。",
            defenseRead: "X1/X2 在上线，X3/X4/X5 沿底线保护禁区。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 43,
              },
            ],
            defenders: [
              {
                x: 34,
                y: 62,
              },
              {
                x: 66,
                y: 62,
              },
              {
                x: 25,
                y: 28,
              },
              {
                x: 50,
                y: 24,
              },
              {
                x: 75,
                y: 28,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "侧翼接管",
            description: "3 号接球，X2 扑防侧翼，X5 准备底角，弱侧向中路收缩。",
            defenseRead: "3 号接球，X2 扑防侧翼，X5 准备底角，弱侧向中路收缩。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 43,
              },
            ],
            defenders: [
              {
                x: 53,
                y: 58,
              },
              {
                x: 76,
                y: 54,
              },
              {
                x: 35,
                y: 26,
              },
              {
                x: 55,
                y: 24,
              },
              {
                x: 76,
                y: 30,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "底角轮转",
            description: "4 号底角接球，X5 上前防球，X4 向强侧保护篮下。",
            defenseRead: "4 号底角接球，X5 上前防球，X4 向强侧保护篮下。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 43,
              },
            ],
            defenders: [
              {
                x: 56,
                y: 57,
              },
              {
                x: 76,
                y: 40,
              },
              {
                x: 43,
                y: 24,
              },
              {
                x: 65,
                y: 23,
              },
              {
                x: 81,
                y: 23,
              },
            ],
            ball: 3,
            action: "pass",
          },
          {
            title: "高位补防",
            description: "球传到 5 号高位，X4 上提，其余队员补住禁区两侧。",
            defenseRead: "球传到 5 号高位，X4 上提，其余队员补住禁区两侧。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 43,
              },
            ],
            defenders: [
              {
                x: 38,
                y: 49,
              },
              {
                x: 62,
                y: 49,
              },
              {
                x: 28,
                y: 24,
              },
              {
                x: 50,
                y: 35,
              },
              {
                x: 76,
                y: 24,
              },
            ],
            ball: 4,
            action: "pass",
          },
          {
            title: "重新保护区域",
            description: "球回到侧翼，X2 再接管，X4 回到篮筐附近。",
            defenseRead: "球回到侧翼，X2 再接管，X4 回到篮筐附近。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 43,
              },
            ],
            defenders: [
              {
                x: 53,
                y: 58,
              },
              {
                x: 76,
                y: 50,
              },
              {
                x: 35,
                y: 26,
              },
              {
                x: 50,
                y: 26,
              },
              {
                x: 76,
                y: 30,
              },
            ],
            ball: 2,
            action: "pass",
          },
        ],
      },
      {
        id: "def-zone32",
        name: "3–2 区域联防",
        en: "3-2 ZONE",
        category: "区域联防",
        players: 5,
        offensePlayers: 5,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 3, 4, 5],
        defenderNumbers: [1, 2, 3, 4, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "三人覆盖外线，两人保护低位；底角出现球时，近侧底线接管，其他人补位。",
        usage: "比赛通用 · 团队防守",
        tags: ["防守", "3-2 ZONE", "区域联防"],
        tip: "3–2 更容易覆盖外线，但底角和短角需要底线队员及时轮转。 NBA 联防需注意防守三秒，不能长期留在禁区而不积极防守对手。演示时长不代表比赛计时。",
        reads: [
          "外线传球：近侧外线接管。",
          "底角接球：近侧底线扑防，另一底线护筐。",
          "高位/短角接球：及时沟通补位，避免两人同时离开篮下。",
        ],
        defenseLabel: "3–2 区域联防",
        defensePolicy: "manual",
        steps: [
          {
            title: "三上两下落位",
            description: "X1/X2/X3 覆盖外线，X4/X5 保护两侧低位。",
            defenseRead: "X1/X2/X3 覆盖外线，X4/X5 保护两侧低位。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 42,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 64,
              },
              {
                x: 27,
                y: 56,
              },
              {
                x: 73,
                y: 56,
              },
              {
                x: 34,
                y: 26,
              },
              {
                x: 66,
                y: 26,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "外线转移",
            description: "3 号接球，X3 扑防，X1/X2 向球侧移动。",
            defenseRead: "3 号接球，X3 扑防，X1/X2 向球侧移动。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 42,
              },
            ],
            defenders: [
              {
                x: 57,
                y: 62,
              },
              {
                x: 43,
                y: 52,
              },
              {
                x: 77,
                y: 50,
              },
              {
                x: 44,
                y: 25,
              },
              {
                x: 70,
                y: 27,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "底角接管",
            description: "球到底角，X5 防球，X4 护筐，X3 沉下守侧翼回传。",
            defenseRead: "球到底角，X5 防球，X4 护筐，X3 沉下守侧翼回传。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 42,
              },
            ],
            defenders: [
              {
                x: 57,
                y: 62,
              },
              {
                x: 43,
                y: 52,
              },
              {
                x: 75,
                y: 39,
              },
              {
                x: 50,
                y: 25,
              },
              {
                x: 81,
                y: 23,
              },
            ],
            ball: 3,
            action: "pass",
          },
          {
            title: "短角保护",
            description:
              "5 号向短角接球，X4 保住篮筐方向，X5 继续压缩持球空间。",
            defenseRead:
              "5 号向短角接球，X4 保住篮筐方向，X5 继续压缩持球空间。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 64,
                y: 22,
              },
            ],
            defenders: [
              {
                x: 57,
                y: 61,
              },
              {
                x: 43,
                y: 50,
              },
              {
                x: 75,
                y: 39,
              },
              {
                x: 52,
                y: 19,
              },
              {
                x: 71,
                y: 26,
              },
            ],
            ball: 4,
            action: "pass",
          },
          {
            title: "回到三上两下",
            description: "球回弧顶，外线重新接管，两个底线队员回原区域。",
            defenseRead: "球回弧顶，外线重新接管，两个底线队员回原区域。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 42,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 65,
              },
              {
                x: 27,
                y: 56,
              },
              {
                x: 73,
                y: 56,
              },
              {
                x: 34,
                y: 26,
              },
              {
                x: 66,
                y: 26,
              },
            ],
            ball: 0,
            action: "pass",
          },
        ],
      },
      {
        id: "def-zone131",
        name: "1–3–1 区域联防",
        en: "1-3-1 ZONE",
        category: "区域联防",
        players: 5,
        offensePlayers: 5,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 3, 4, 5],
        defenderNumbers: [1, 2, 3, 4, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "一人守上线、三人横向覆盖中间、一人沿底线移动，利用边线形成压迫和轮转。",
        usage: "比赛通用 · 团队防守",
        tags: ["防守", "1-3-1 ZONE", "区域联防"],
        tip: "底线单人移动距离很大，弱侧补位必须及时；不是任何底角球都要夹击。 NBA 联防需注意防守三秒，不能长期留在禁区而不积极防守对手。演示时长不代表比赛计时。",
        reads: [
          "侧翼接球：近侧横线队员防球，其余人收缩。",
          "底角接球：底线队员接管，近侧队友视口令压迫。",
          "球跳传另一侧：全队快速换边，先护筐再扑防。",
        ],
        defenseLabel: "1–3–1 区域联防",
        defensePolicy: "manual",
        steps: [
          {
            title: "一三一站位",
            description: "X1 守上线，X2/X3/X4 站横线，X5 沿底线保护。",
            defenseRead: "X1 守上线，X2/X3/X4 站横线，X5 沿底线保护。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 38,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 67,
              },
              {
                x: 25,
                y: 46,
              },
              {
                x: 50,
                y: 43,
              },
              {
                x: 75,
                y: 46,
              },
              {
                x: 50,
                y: 24,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "球侧横线接管",
            description: "3 号侧翼持球，X4 防球，X3/X5 向右侧补位。",
            defenseRead: "3 号侧翼持球，X4 防球，X3/X5 向右侧补位。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 38,
              },
            ],
            defenders: [
              {
                x: 62,
                y: 62,
              },
              {
                x: 40,
                y: 42,
              },
              {
                x: 65,
                y: 40,
              },
              {
                x: 77,
                y: 51,
              },
              {
                x: 65,
                y: 23,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "底角压迫",
            description: "X5 接管底角球，X4 从侧翼压缩空间，X3 保护篮下。",
            defenseRead: "X5 接管底角球，X4 从侧翼压缩空间，X3 保护篮下。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 38,
              },
            ],
            defenders: [
              {
                x: 53,
                y: 54,
              },
              {
                x: 37,
                y: 34,
              },
              {
                x: 62,
                y: 22,
              },
              {
                x: 83,
                y: 32,
              },
              {
                x: 81,
                y: 24,
              },
            ],
            ball: 3,
            action: "pass",
          },
          {
            title: "跳传后换边",
            description: "球跳传到 2 号，X2 扑防，X5 沿底线移动回弱侧。",
            defenseRead: "球跳传到 2 号，X2 扑防，X5 沿底线移动回弱侧。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 38,
              },
            ],
            defenders: [
              {
                x: 40,
                y: 62,
              },
              {
                x: 23,
                y: 50,
              },
              {
                x: 50,
                y: 43,
              },
              {
                x: 61,
                y: 42,
              },
              {
                x: 34,
                y: 24,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "保持整体阵型",
            description: "避免只追球，把横线和底线的保护关系重新建立起来。",
            defenseRead: "避免只追球，把横线和底线的保护关系重新建立起来。",
            positions: [
              {
                x: 50,
                y: 77,
              },
              {
                x: 17,
                y: 55,
              },
              {
                x: 83,
                y: 55,
              },
              {
                x: 87,
                y: 20,
              },
              {
                x: 50,
                y: 38,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 67,
              },
              {
                x: 23,
                y: 50,
              },
              {
                x: 50,
                y: 43,
              },
              {
                x: 75,
                y: 46,
              },
              {
                x: 34,
                y: 24,
              },
            ],
            ball: 1,
            action: "move",
          },
        ],
      },
      {
        id: "def-press221",
        name: "2–2–1 全场区域紧逼",
        en: "2-2-1 PRESS",
        category: "全场压迫",
        players: 5,
        offensePlayers: 5,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 3, 4, 5],
        defenderNumbers: [1, 2, 3, 4, 5],
        full: true,
        courtRequirement: "full",
        difficulty: "进阶",
        duration: 16,
        description:
          "前两人压迫接球，中间两人准备边线夹击，最后一人保护篮筐和长传。",
        usage: "比赛通用 · 全场防守",
        tags: ["防守", "2-2-1 PRESS", "全场压迫"],
        tip: "夹击的目标是让进攻停球或改变路线。后两线不能跟着前线一起扑球。",
        reads: [
          "后场球到边线：前线与近侧中线压迫。",
          "中路接到球：中线先延缓，前线尽快回追。",
          "长传越过防线：最后一人先保护篮下，其他人回撤。",
        ],
        defenseLabel: "2–2–1 全场区域紧逼",
        defensePolicy: "manual",
        steps: [
          {
            title: "建立三道防线",
            description: "前线 X1/X2，中线 X3/X4，最后 X5 保护篮筐。",
            defenseRead: "前线 X1/X2，中线 X3/X4，最后 X5 保护篮筐。",
            positions: [
              {
                x: 50,
                y: 88,
              },
              {
                x: 18,
                y: 79,
              },
              {
                x: 82,
                y: 79,
              },
              {
                x: 20,
                y: 45,
              },
              {
                x: 80,
                y: 45,
              },
            ],
            defenders: [
              {
                x: 34,
                y: 82,
              },
              {
                x: 66,
                y: 82,
              },
              {
                x: 32,
                y: 59,
              },
              {
                x: 68,
                y: 59,
              },
              {
                x: 50,
                y: 26,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "球到边线",
            description: "3 号后场接球，X2 防球，X4 上前准备压迫。",
            defenseRead: "3 号后场接球，X2 防球，X4 上前准备压迫。",
            positions: [
              {
                x: 50,
                y: 88,
              },
              {
                x: 18,
                y: 79,
              },
              {
                x: 85,
                y: 78,
              },
              {
                x: 20,
                y: 45,
              },
              {
                x: 80,
                y: 45,
              },
            ],
            defenders: [
              {
                x: 52,
                y: 80,
              },
              {
                x: 79,
                y: 74,
              },
              {
                x: 42,
                y: 58,
              },
              {
                x: 83,
                y: 65,
              },
              {
                x: 50,
                y: 26,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "近侧夹击",
            description: "球沿边线推进，X2/X4 压缩空间，X1 封回传，X3 守中路。",
            defenseRead: "球沿边线推进，X2/X4 压缩空间，X1 封回传，X3 守中路。",
            positions: [
              {
                x: 50,
                y: 86,
              },
              {
                x: 18,
                y: 80,
              },
              {
                x: 87,
                y: 67,
              },
              {
                x: 20,
                y: 44,
              },
              {
                x: 75,
                y: 45,
              },
            ],
            defenders: [
              {
                x: 55,
                y: 75,
              },
              {
                x: 82,
                y: 72,
              },
              {
                x: 52,
                y: 53,
              },
              {
                x: 83,
                y: 60,
              },
              {
                x: 50,
                y: 27,
              },
            ],
            ball: 2,
            action: "move",
          },
          {
            title: "回传后换边",
            description: "进攻回传到 2 号，X1 接管，其他人恢复三道防线。",
            defenseRead: "进攻回传到 2 号，X1 接管，其他人恢复三道防线。",
            positions: [
              {
                x: 50,
                y: 86,
              },
              {
                x: 25,
                y: 81,
              },
              {
                x: 82,
                y: 70,
              },
              {
                x: 20,
                y: 44,
              },
              {
                x: 75,
                y: 45,
              },
            ],
            defenders: [
              {
                x: 31,
                y: 74,
              },
              {
                x: 66,
                y: 74,
              },
              {
                x: 42,
                y: 58,
              },
              {
                x: 65,
                y: 58,
              },
              {
                x: 50,
                y: 26,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "保持延缓",
            description: "让进攻在后场重新组织，同时保留最后一道篮筐保护。",
            defenseRead: "让进攻在后场重新组织，同时保留最后一道篮筐保护。",
            positions: [
              {
                x: 50,
                y: 87,
              },
              {
                x: 25,
                y: 83,
              },
              {
                x: 82,
                y: 76,
              },
              {
                x: 20,
                y: 45,
              },
              {
                x: 80,
                y: 45,
              },
            ],
            defenders: [
              {
                x: 31,
                y: 77,
              },
              {
                x: 66,
                y: 77,
              },
              {
                x: 34,
                y: 59,
              },
              {
                x: 65,
                y: 59,
              },
              {
                x: 50,
                y: 26,
              },
            ],
            ball: 1,
            action: "move",
          },
        ],
      },
      {
        id: "def-press1211",
        name: "1–2–1–1 全场压迫",
        en: "1-2-1-1 PRESS",
        category: "全场压迫",
        players: 5,
        offensePlayers: 5,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 3, 4, 5],
        defenderNumbers: [1, 2, 3, 4, 5],
        full: true,
        courtRequirement: "full",
        difficulty: "进阶",
        duration: 16,
        description:
          "最前一人引导持球方向，两翼准备夹击，中线封传球，最后一人防长传和护筐。",
        usage: "比赛通用 · 全场防守",
        tags: ["防守", "1-2-1-1 PRESS", "全场压迫"],
        tip: "一旦进攻穿过夹击，要立即撤回站位；不能把夹击当成唯一目标。",
        reads: [
          "球到后场边线：前锋与近侧翼形成压迫。",
          "中路被接到：中线延缓，其余队员撤夹回位。",
          "长传出现：最后防守先守篮下，不冒险上抢。",
        ],
        defenseLabel: "1–2–1–1 全场压迫",
        defensePolicy: "manual",
        steps: [
          {
            title: "一二一一落位",
            description:
              "X1 负责最前方，X2/X3 两翼，X4 守中线，X5 保护最后方。",
            defenseRead:
              "X1 负责最前方，X2/X3 两翼，X4 守中线，X5 保护最后方。",
            positions: [
              {
                x: 50,
                y: 90,
              },
              {
                x: 18,
                y: 78,
              },
              {
                x: 82,
                y: 78,
              },
              {
                x: 20,
                y: 47,
              },
              {
                x: 76,
                y: 47,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 83,
              },
              {
                x: 25,
                y: 69,
              },
              {
                x: 75,
                y: 69,
              },
              {
                x: 50,
                y: 48,
              },
              {
                x: 50,
                y: 25,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "引导球向边线",
            description: "3 号接球，X1 向右追防，X3 准备压迫，X2 封中路回传。",
            defenseRead: "3 号接球，X1 向右追防，X3 准备压迫，X2 封中路回传。",
            positions: [
              {
                x: 50,
                y: 88,
              },
              {
                x: 18,
                y: 78,
              },
              {
                x: 84,
                y: 74,
              },
              {
                x: 20,
                y: 47,
              },
              {
                x: 76,
                y: 47,
              },
            ],
            defenders: [
              {
                x: 73,
                y: 78,
              },
              {
                x: 52,
                y: 70,
              },
              {
                x: 77,
                y: 67,
              },
              {
                x: 54,
                y: 48,
              },
              {
                x: 50,
                y: 25,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "边线夹击",
            description: "X1/X3 压缩持球空间，X4 守中路，X5 继续护筐。",
            defenseRead: "X1/X3 压缩持球空间，X4 守中路，X5 继续护筐。",
            positions: [
              {
                x: 50,
                y: 85,
              },
              {
                x: 18,
                y: 76,
              },
              {
                x: 87,
                y: 63,
              },
              {
                x: 20,
                y: 45,
              },
              {
                x: 55,
                y: 49,
              },
            ],
            defenders: [
              {
                x: 83,
                y: 69,
              },
              {
                x: 54,
                y: 65,
              },
              {
                x: 82,
                y: 57,
              },
              {
                x: 58,
                y: 44,
              },
              {
                x: 50,
                y: 25,
              },
            ],
            ball: 2,
            action: "move",
          },
          {
            title: "中路接球时撤夹",
            description: "5 号接到中路球，X4 先延缓，其他队员及时回收。",
            defenseRead: "5 号接到中路球，X4 先延缓，其他队员及时回收。",
            positions: [
              {
                x: 50,
                y: 83,
              },
              {
                x: 18,
                y: 75,
              },
              {
                x: 82,
                y: 62,
              },
              {
                x: 20,
                y: 44,
              },
              {
                x: 55,
                y: 55,
              },
            ],
            defenders: [
              {
                x: 69,
                y: 63,
              },
              {
                x: 46,
                y: 58,
              },
              {
                x: 72,
                y: 52,
              },
              {
                x: 55,
                y: 48,
              },
              {
                x: 50,
                y: 25,
              },
            ],
            ball: 4,
            action: "pass",
          },
          {
            title: "重新形成防线",
            description: "球回后场后恢复阵型，不能继续无序追球。",
            defenseRead: "球回后场后恢复阵型，不能继续无序追球。",
            positions: [
              {
                x: 50,
                y: 85,
              },
              {
                x: 18,
                y: 76,
              },
              {
                x: 82,
                y: 76,
              },
              {
                x: 20,
                y: 44,
              },
              {
                x: 76,
                y: 44,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 78,
              },
              {
                x: 25,
                y: 65,
              },
              {
                x: 75,
                y: 65,
              },
              {
                x: 50,
                y: 45,
              },
              {
                x: 50,
                y: 24,
              },
            ],
            ball: 0,
            action: "pass",
          },
        ],
      },
      {
        id: "def-full-man",
        name: "全场盯人延缓",
        en: "FULL COURT MAN",
        category: "全场压迫",
        players: 5,
        offensePlayers: 5,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 3, 4, 5],
        defenderNumbers: [1, 2, 3, 4, 5],
        full: true,
        courtRequirement: "full",
        difficulty: "进阶",
        duration: 16,
        description:
          "每人跟住自己的对位，控制推进方向和接球线路，随后回到半场团队防守。",
        usage: "比赛通用 · 全场防守",
        tags: ["防守", "FULL COURT MAN", "全场压迫"],
        tip: "施压不等于伸手抢球。被突破后优先回追，不让过度压迫变成篮下人数劣势。",
        reads: [
          "持球人推进：保持在其与目标篮筐之间。",
          "传球后：新的有球防守接管，其他人跟住对位。",
          "进攻越过压力：回到半场保护，不继续盲目追抢。",
        ],
        defenseLabel: "全场盯人延缓",
        defensePolicy: "manual",
        steps: [
          {
            title: "后场对位",
            description: "五名防守各自对位，X1 延缓持球人，其余人守接球路线。",
            defenseRead: "五名防守各自对位，X1 延缓持球人，其余人守接球路线。",
            positions: [
              {
                x: 50,
                y: 87,
              },
              {
                x: 18,
                y: 75,
              },
              {
                x: 82,
                y: 75,
              },
              {
                x: 24,
                y: 46,
              },
              {
                x: 76,
                y: 40,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 80,
              },
              {
                x: 25,
                y: 70,
              },
              {
                x: 75,
                y: 70,
              },
              {
                x: 30,
                y: 42,
              },
              {
                x: 70,
                y: 35,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "侧翼接管推进",
            description: "3 号接球，X3 防球，X1 回到中路保持对位。",
            defenseRead: "3 号接球，X3 防球，X1 回到中路保持对位。",
            positions: [
              {
                x: 50,
                y: 85,
              },
              {
                x: 18,
                y: 73,
              },
              {
                x: 85,
                y: 72,
              },
              {
                x: 24,
                y: 45,
              },
              {
                x: 76,
                y: 40,
              },
            ],
            defenders: [
              {
                x: 57,
                y: 78,
              },
              {
                x: 27,
                y: 68,
              },
              {
                x: 79,
                y: 66,
              },
              {
                x: 30,
                y: 40,
              },
              {
                x: 70,
                y: 34,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "延缓中场推进",
            description: "X3 控制推进方向，X4 提前保护内侧，其他人继续回追。",
            defenseRead: "X3 控制推进方向，X4 提前保护内侧，其他人继续回追。",
            positions: [
              {
                x: 50,
                y: 75,
              },
              {
                x: 18,
                y: 59,
              },
              {
                x: 82,
                y: 53,
              },
              {
                x: 24,
                y: 35,
              },
              {
                x: 67,
                y: 32,
              },
            ],
            defenders: [
              {
                x: 56,
                y: 68,
              },
              {
                x: 26,
                y: 53,
              },
              {
                x: 76,
                y: 47,
              },
              {
                x: 52,
                y: 39,
              },
              {
                x: 62,
                y: 26,
              },
            ],
            ball: 2,
            action: "move",
          },
          {
            title: "回到半场",
            description: "5 号中路接球，X5 防球，X4 回到自己的低位对手。",
            defenseRead: "5 号中路接球，X5 防球，X4 回到自己的低位对手。",
            positions: [
              {
                x: 50,
                y: 72,
              },
              {
                x: 18,
                y: 55,
              },
              {
                x: 83,
                y: 51,
              },
              {
                x: 24,
                y: 27,
              },
              {
                x: 55,
                y: 39,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 64,
              },
              {
                x: 26,
                y: 49,
              },
              {
                x: 75,
                y: 46,
              },
              {
                x: 30,
                y: 30,
              },
              {
                x: 50,
                y: 32,
              },
            ],
            ball: 4,
            action: "pass",
          },
          {
            title: "建立半场关系",
            description: "转为半场盯人，重新形成有球防守与弱侧保护。",
            defenseRead: "转为半场盯人，重新形成有球防守与弱侧保护。",
            positions: [
              {
                x: 50,
                y: 44,
              },
              {
                x: 17,
                y: 32,
              },
              {
                x: 83,
                y: 32,
              },
              {
                x: 24,
                y: 18,
              },
              {
                x: 50,
                y: 23,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 38,
              },
              {
                x: 25,
                y: 29,
              },
              {
                x: 75,
                y: 29,
              },
              {
                x: 33,
                y: 16,
              },
              {
                x: 56,
                y: 16,
              },
            ],
            ball: 0,
            action: "pass",
          },
        ],
      },
      {
        id: "def-retreat",
        name: "二防三退防轮转",
        en: "2 VS 3 TRANSITION",
        category: "退防",
        players: 2,
        offensePlayers: 3,
        side: "defense",
        isDefense: true,
        numbers: [1, 2, 3],
        defenderNumbers: [1, 5],
        full: false,
        courtRequirement: "either",
        difficulty: "进阶",
        duration: 16,
        description:
          "人数劣势时先形成一前一后：一人延缓持球，另一人护筐，球转移后交换职责。",
        usage: "比赛通用 · 局部防守配合",
        tags: ["防守", "2 VS 3 TRANSITION", "退防"],
        tip: "不要两个人一起扑球。目标是先护住篮下并争取追防队友回来的时间。",
        reads: [
          "球在中路：前方延缓，后方护筐。",
          "球分到一侧：前方防球，后方兼顾篮筐和弱侧。",
          "球转到另一侧：两人根据位置交换前后职责。",
        ],
        defenseLabel: "二防三退防轮转",
        defensePolicy: "manual",
        steps: [
          {
            title: "一前一后退防",
            description: "三人快攻推进，X1 在前方延缓，X5 在后方保护篮筐。",
            defenseRead: "三人快攻推进，X1 在前方延缓，X5 在后方保护篮筐。",
            positions: [
              {
                x: 50,
                y: 87,
              },
              {
                x: 15,
                y: 72,
              },
              {
                x: 85,
                y: 72,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 56,
              },
              {
                x: 50,
                y: 24,
              },
            ],
            ball: 0,
            action: "move",
          },
          {
            title: "侧翼防球",
            description: "球传到 2 号，X1 接管持球，X5 看篮筐和弱侧 3 号。",
            defenseRead: "球传到 2 号，X1 接管持球，X5 看篮筐和弱侧 3 号。",
            positions: [
              {
                x: 50,
                y: 68,
              },
              {
                x: 18,
                y: 51,
              },
              {
                x: 81,
                y: 35,
              },
            ],
            defenders: [
              {
                x: 25,
                y: 46,
              },
              {
                x: 51,
                y: 22,
              },
            ],
            ball: 1,
            action: "pass",
          },
          {
            title: "换边交换职责",
            description: "球转到右侧，X5 上步防球，X1 回到篮筐附近。",
            defenseRead: "球转到右侧，X5 上步防球，X1 回到篮筐附近。",
            positions: [
              {
                x: 50,
                y: 65,
              },
              {
                x: 18,
                y: 45,
              },
              {
                x: 81,
                y: 30,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 20,
              },
              {
                x: 73,
                y: 23,
              },
            ],
            ball: 2,
            action: "pass",
          },
          {
            title: "回传后再平衡",
            description: "进攻回传中路，X1 再次延缓，X5 退回保护篮筐。",
            defenseRead: "进攻回传中路，X1 再次延缓，X5 退回保护篮筐。",
            positions: [
              {
                x: 50,
                y: 67,
              },
              {
                x: 18,
                y: 44,
              },
              {
                x: 81,
                y: 35,
              },
            ],
            defenders: [
              {
                x: 45,
                y: 55,
              },
              {
                x: 50,
                y: 24,
              },
            ],
            ball: 0,
            action: "pass",
          },
          {
            title: "争取回防时间",
            description: "继续一前一后保护，而不是冒险追求立即抢断。",
            defenseRead: "继续一前一后保护，而不是冒险追求立即抢断。",
            positions: [
              {
                x: 50,
                y: 70,
              },
              {
                x: 18,
                y: 47,
              },
              {
                x: 81,
                y: 47,
              },
            ],
            defenders: [
              {
                x: 50,
                y: 58,
              },
              {
                x: 50,
                y: 24,
              },
            ],
            ball: 0,
            action: "move",
          },
        ],
      },
    ],
  );
  api.defenseCategories = [
    "全部",
    "盯人防守",
    "挡拆防守",
    "协防轮转",
    "区域联防",
    "全场压迫",
    "退防",
  ];
  api.allCategories = [
    ...new Set([...api.categories, ...api.defenseCategories]),
  ];
  api.offenseCount = plays.filter((play) => play.side === "offense").length;
  api.defenseCount = plays.filter((play) => play.side === "defense").length;

  if (typeof module !== "undefined") module.exports = api;
  if (typeof window !== "undefined") window.CourtData = api;
})(typeof window !== "undefined" ? window : this);
