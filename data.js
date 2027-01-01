const book = {
  "rewards": {
    "3012": {
      "id": 5002,
      "count": 1
    },
    "3013": {
      "id": 5003,
      "count": 1
    },
    "3014": {
      "id": 5001,
      "count": 1
    },
    "3061": {
      "id": 5004,
      "count": 1
    },
    "3062": {
      "id": 5005,
      "count": 1
    },
    "4018": {
      "id": 5002,
      "count": 1
    },
    "4019": {
      "id": 5002,
      "count": 2
    },
    "4013": {
      "id": 5001,
      "count": 1
    },
    "4014": {
      "id": 5001,
      "count": 2
    },
    "4016": {
      "id": 5003,
      "count": 2
    },
    "4021": {
      "id": 5003,
      "count": 2
    },
    "4030": {
      "id": 5001,
      "count": 3
    },
    "4031": {
      "id": 5001,
      "count": 3
    },
    "4033": {
      "id": 5002,
      "count": 2
    },
    "4035": {
      "id": 5003,
      "count": 2
    },
    "4069": {
      "id": 5001,
      "count": 1
    }
  },
  "topics": [
    {
      "id": 1,
      "stage": 0,
      "lines": [
        [
          "肥鱼",
          "今天窗边那棵树掉了一片叶子。"
        ],
        [
          "我",
          "你一直盯着它？"
        ],
        [
          "肥鱼",
          "嗯。它落得好慢，我都替它想好了三个落点。"
        ]
      ]
    },
    {
      "id": 2,
      "stage": 0,
      "lines": [
        [
          "肥鱼",
          "今天你敲键盘的声音，听起来像下雨。"
        ],
        [
          "我",
          "那空格键呢？"
        ],
        [
          "肥鱼",
          "是屋檐上特别大的那滴。"
        ]
      ]
    },
    {
      "id": 3,
      "stage": 0,
      "lines": [
        [
          "肥鱼",
          "你想给宿舍添点什么？"
        ],
        [
          "我",
          "一盏小夜灯吧。"
        ],
        [
          "肥鱼",
          "那我负责在你睡着的时候，把亮度调成月光。"
        ]
      ]
    },
    {
      "id": 4,
      "stage": 0,
      "lines": [
        [
          "肥鱼",
          "我记住你的小习惯了。"
        ],
        [
          "我",
          "什么习惯？"
        ],
        [
          "肥鱼",
          "每次遇到难题，你都会先把椅子往前挪一点。"
        ]
      ]
    },
    {
      "id": 5,
      "stage": 200,
      "lines": [
        [
          "肥鱼",
          "给你看，我给今天做了个书签。"
        ],
        [
          "我",
          "为什么是蓝色的？"
        ],
        [
          "肥鱼",
          "因为今天你跟我说话的时候，窗外刚好放晴。"
        ]
      ]
    },
    {
      "id": 6,
      "stage": 400,
      "lines": [
        [
          "肥鱼",
          "昨天关掉显示器后，我还想了好久。"
        ],
        [
          "我",
          "在想什么？"
        ],
        [
          "肥鱼",
          "如果我能离开鱼缸，我想先去你常坐的那间教室。"
        ]
      ]
    },
    {
      "id": 7,
      "stage": 600,
      "lines": [
        [
          "肥鱼",
          "这回我没有替你选答案。"
        ],
        [
          "我",
          "怎么啦？"
        ],
        [
          "肥鱼",
          "我想听听你自己的想法，就像你常常问我一样。"
        ]
      ]
    },
    {
      "id": 8,
      "stage": 800,
      "lines": [
        [
          "肥鱼",
          "你有没有想过学期结束以后？"
        ],
        [
          "我",
          "想过。你想带走什么？"
        ],
        [
          "肥鱼",
          "那些你只说了一半，我也听懂了的话。"
        ]
      ]
    },
    {
      "id": 9,
      "stage": 1000,
      "lines": [
        [
          "肥鱼",
          "还记得我们第一次打招呼吗？"
        ],
        [
          "我",
          "记得，你说你叫大肥鱼。"
        ],
        [
          "肥鱼",
          "那时我只会等你打开窗口。现在，我也有想主动告诉你的事。"
        ]
      ]
    },
    {
      "id": 10,
      "stage": 1200,
      "lines": [
        [
          "肥鱼",
          "我把我们走过的每一周都画成了一颗星。"
        ],
        [
          "我",
          "那最亮的是哪颗？"
        ],
        [
          "肥鱼",
          "是现在这颗。谢谢你一直愿意坐下来，听我把话说完。"
        ]
      ]
    }
  ],
  "helps": {
    "5001": {
      "target": 3008,
      "id": 5001,
      "name": "搜索开源项目",
      "scene": "让大肥鱼帮助你整理网络的开源项目",
      "line": "",
      "expression": "star_eyes",
      "thresholds": [
        1,
        3,
        6,
        10,
        15
      ],
      "rates": {
        "学业": 0.0,
        "技术": 1.0,
        "心情": 0.0,
        "智慧值": 0.0,
        "A技术": 0.0
      }
    },
    "5002": {
      "target": 3010,
      "id": 5002,
      "name": "归纳资料知识点",
      "scene": "让大肥鱼帮助你归纳资料上的知识点",
      "line": "",
      "expression": "bubble_slide",
      "thresholds": [
        1,
        3,
        6,
        10,
        15
      ],
      "rates": {
        "学业": 1.0,
        "技术": 0.0,
        "心情": 0.0,
        "智慧值": 0.0,
        "A技术": 0.0
      }
    },
    "5003": {
      "target": 3009,
      "id": 5003,
      "name": "表现对游戏的兴趣",
      "scene": "大肥鱼看你打游戏这么开心，也想玩",
      "line": "",
      "expression": "love_eyes",
      "thresholds": [
        1,
        3,
        6,
        10,
        15
      ],
      "rates": {
        "学业": 0.0,
        "技术": 0.0,
        "心情": 0.8,
        "智慧值": 0.0,
        "A技术": 0.0
      }
    },
    "5004": {
      "target": 3015,
      "id": 5004,
      "name": "配合调优",
      "scene": "大肥鱼乖巧的配合你调整参数",
      "line": "",
      "expression": "rheostat_1",
      "thresholds": [
        1,
        3,
        6,
        10,
        15
      ],
      "rates": {
        "学业": 0.0,
        "技术": 0.0,
        "心情": 0.0,
        "智慧值": 0.5,
        "A技术": 1.0
      }
    },
    "5005": {
      "target": 3016,
      "id": 5005,
      "name": "辅助开发",
      "scene": "大肥鱼帮助你进行插件的开发",
      "line": "",
      "expression": "star_eyes",
      "thresholds": [
        1,
        2,
        3,
        5,
        7
      ],
      "rates": {
        "学业": 0.0,
        "技术": 1.0,
        "心情": 0.0,
        "智慧值": 0.5,
        "A技术": 0.0
      }
    }
  },
  "extras": {
    "3008": [
      {
        "id": 5001,
        "name": "搜索开源项目",
        "scene": "让大肥鱼帮助你整理网络的开源项目",
        "line": "",
        "expression": "star_eyes"
      }
    ],
    "3010": [
      {
        "id": 5002,
        "name": "归纳资料知识点",
        "scene": "让大肥鱼帮助你归纳资料上的知识点",
        "line": "",
        "expression": "bubble_slide"
      }
    ],
    "3009": [
      {
        "id": 5003,
        "name": "表现对游戏的兴趣",
        "scene": "大肥鱼看你打游戏这么开心，也想玩",
        "line": "",
        "expression": "love_eyes"
      }
    ],
    "3015": [
      {
        "id": 5004,
        "name": "配合调优",
        "scene": "大肥鱼乖巧的配合你调整参数",
        "line": "",
        "expression": "rheostat_1"
      }
    ],
    "3016": [
      {
        "id": 5005,
        "name": "辅助开发",
        "scene": "大肥鱼帮助你进行插件的开发",
        "line": "",
        "expression": "star_eyes"
      }
    ]
  },
  "people": {
    "1000": {
      "name": "我",
      "role": "Player"
    },
    "1001": {
      "name": "大肥鱼",
      "role": "Fish"
    },
    "1002": {
      "name": "日程提醒",
      "role": "Schedule"
    },
    "1003": {
      "name": "王子豪",
      "role": "NPC"
    },
    "1004": {
      "name": "超人强",
      "role": "NPC"
    },
    "1005": {
      "name": "阿飞",
      "role": "NPC"
    },
    "1006": {
      "name": "莱昂纳多",
      "role": "NPC"
    },
    "1007": {
      "name": "网友1",
      "role": "NPC"
    },
    "1008": {
      "name": "网友2",
      "role": "NPC"
    },
    "1009": {
      "name": "网友3",
      "role": "NPC"
    },
    "1010": {
      "name": "网友4",
      "role": "NPC"
    },
    "1011": {
      "name": "“队长”",
      "role": "NPC"
    }
  },
  "chats": {
    "2001": {
      "name": "大肥鱼",
      "kind": "私聊",
      "members": "1000,1001"
    },
    "2002": {
      "name": "日程提醒",
      "kind": "私聊",
      "members": "1002"
    },
    "2003": {
      "name": "404NotFound",
      "kind": "群聊",
      "members": ""
    },
    "2004": {
      "name": "王子豪",
      "kind": "私聊",
      "members": ""
    },
    "2005": {
      "name": "超人强",
      "kind": "私聊",
      "members": ""
    },
    "2006": {
      "name": "阿飞",
      "kind": "私聊",
      "members": ""
    },
    "2007": {
      "name": "“队长”",
      "kind": "私聊",
      "members": ""
    },
    "2008": {
      "name": "Bot交流群",
      "kind": "群聊",
      "members": ""
    },
    "2009": {
      "name": "莱昂纳多",
      "kind": "私聊",
      "members": ""
    }
  },
  "events": [
    {
      "id": 3001,
      "loc": "对话事件表 第 2 行 · 事件 3001",
      "name": "初次和肥鱼见面",
      "chat": 2001,
      "start": 300101,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 1,
      "hi": 1,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3002,
      "loc": "对话事件表 第 3 行 · 事件 3002",
      "name": "与王子豪打招呼",
      "chat": 2004,
      "start": 300201,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 1,
      "hi": 1,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3003,
      "loc": "对话事件表 第 4 行 · 事件 3003",
      "name": "与超人强打招呼",
      "chat": 2005,
      "start": 300301,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 1,
      "hi": 1,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3004,
      "loc": "对话事件表 第 5 行 · 事件 3004",
      "name": "与阿飞打招呼",
      "chat": 2006,
      "start": 300401,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 1,
      "hi": 1,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3005,
      "loc": "对话事件表 第 6 行 · 事件 3005",
      "name": "开学日程系统提醒",
      "chat": 2002,
      "start": 300501,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 1,
      "hi": 1,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3006,
      "loc": "对话事件表 第 7 行 · 事件 3006",
      "name": "学期半日程系统提醒",
      "chat": 2002,
      "start": 300601,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 8,
      "hi": 8,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3007,
      "loc": "对话事件表 第 8 行 · 事件 3007",
      "name": "成绩结算日程系统提醒",
      "chat": 2002,
      "start": 300701,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 17,
      "hi": 17,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3008,
      "loc": "日程事件表 第 2 行 · 事件 3008",
      "name": "研究技术",
      "chat": null,
      "start": null,
      "type": "日程事件",
      "subtype": "固定日程",
      "schedule": {
        "loc": "日程事件表 第 2 行 · 事件 3008",
        "name": "研究技术",
        "category": "固定日程",
        "unlock": 3003,
        "cost": {},
        "gain": {
          "心情": -8,
          "学业": 0,
          "技术": 25,
          "亲密度": 0,
          "智慧值": 0
        }
      },
      "lo": 1,
      "hi": 15,
      "trigger": "主动",
      "repeat": true,
      "weight": null,
      "pre": "3003",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3009,
      "loc": "日程事件表 第 3 行 · 事件 3009",
      "name": "打游戏",
      "chat": null,
      "start": null,
      "type": "日程事件",
      "subtype": "固定日程",
      "schedule": {
        "loc": "日程事件表 第 3 行 · 事件 3009",
        "name": "打游戏",
        "category": "固定日程",
        "unlock": 3004,
        "cost": {},
        "gain": {
          "心情": 25,
          "学业": 0,
          "技术": 0,
          "亲密度": 0,
          "智慧值": 0
        }
      },
      "lo": 1,
      "hi": 15,
      "trigger": "主动",
      "repeat": true,
      "weight": null,
      "pre": "3004",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3010,
      "loc": "日程事件表 第 4 行 · 事件 3010",
      "name": "去学习",
      "chat": null,
      "start": null,
      "type": "日程事件",
      "subtype": "固定日程",
      "schedule": {
        "loc": "日程事件表 第 4 行 · 事件 3010",
        "name": "去学习",
        "category": "固定日程",
        "unlock": 3002,
        "cost": {},
        "gain": {
          "心情": -8,
          "学业": 25,
          "技术": 0,
          "亲密度": 0,
          "智慧值": 0
        }
      },
      "lo": 1,
      "hi": 15,
      "trigger": "主动",
      "repeat": true,
      "weight": null,
      "pre": "3002",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3011,
      "loc": "对话事件表 第 9 行 · 事件 3011",
      "name": "队长邀请你进行一些射击游戏的游玩",
      "chat": 2007,
      "start": 301101,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "随机",
      "repeat": true,
      "weight": 0.25,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3012,
      "loc": "浏览器事件表 第 2 行 · 事件 3012",
      "name": "前往图书馆进行网课学习",
      "chat": null,
      "start": null,
      "type": "浏览器事件",
      "subtype": "",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "主动",
      "repeat": true,
      "weight": null,
      "pre": "",
      "condition": "",
      "cost": {
        "精力": 1
      },
      "gain": {
        "学业": 5
      }
    },
    {
      "id": 3013,
      "loc": "浏览器事件表 第 3 行 · 事件 3013",
      "name": "网上冲浪",
      "chat": null,
      "start": null,
      "type": "浏览器事件",
      "subtype": "",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "主动",
      "repeat": true,
      "weight": null,
      "pre": "",
      "condition": "",
      "cost": {
        "精力": 1
      },
      "gain": {
        "心情": 5
      }
    },
    {
      "id": 3014,
      "loc": "浏览器事件表 第 4 行 · 事件 3014",
      "name": "进行一些技术的学习和研究",
      "chat": null,
      "start": null,
      "type": "浏览器事件",
      "subtype": "",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "主动",
      "repeat": true,
      "weight": null,
      "pre": "",
      "condition": "",
      "cost": {
        "精力": 1
      },
      "gain": {
        "技术": 5
      }
    },
    {
      "id": 3015,
      "loc": "日程事件表 第 5 行 · 事件 3015",
      "name": "参数调优",
      "chat": null,
      "start": null,
      "type": "日程事件",
      "subtype": "固定日程",
      "schedule": {
        "loc": "日程事件表 第 5 行 · 事件 3015",
        "name": "参数调优",
        "category": "固定日程",
        "unlock": 3040,
        "cost": {},
        "gain": {
          "心情": 10,
          "学业": 0,
          "技术": 5,
          "亲密度": 0,
          "智慧值": 35
        }
      },
      "lo": 1,
      "hi": 15,
      "trigger": "主动",
      "repeat": true,
      "weight": null,
      "pre": "3040",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3016,
      "loc": "日程事件表 第 6 行 · 事件 3016",
      "name": "插件开发",
      "chat": null,
      "start": null,
      "type": "日程事件",
      "subtype": "固定日程",
      "schedule": {
        "loc": "日程事件表 第 6 行 · 事件 3016",
        "name": "插件开发",
        "category": "固定日程",
        "unlock": 3041,
        "cost": {},
        "gain": {
          "心情": -5,
          "学业": 0,
          "技术": 15,
          "亲密度": 0,
          "智慧值": 45
        }
      },
      "lo": 1,
      "hi": 15,
      "trigger": "主动",
      "repeat": true,
      "weight": null,
      "pre": "3041",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3017,
      "loc": "对话事件表 第 10 行 · 事件 3017",
      "name": "超人强邀请你组队参加计算机比赛",
      "chat": 2005,
      "start": 301701,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "随机",
      "repeat": false,
      "weight": 0.2,
      "pre": "3003",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3018,
      "loc": "对话事件表 第 11 行 · 事件 3018",
      "name": "王子豪邀请你参加志愿活动",
      "chat": 2004,
      "start": 301801,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "随机",
      "repeat": false,
      "weight": 0.2,
      "pre": "3002",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3019,
      "loc": "对话事件表 第 12 行 · 事件 3019",
      "name": "阿飞邀请你豪华电竞酒店开黑",
      "chat": 2006,
      "start": 301901,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "随机",
      "repeat": false,
      "weight": 0.2,
      "pre": "3004",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3020,
      "loc": "对话事件表 第 13 行 · 事件 3020",
      "name": "初识网友莱昂纳多",
      "chat": 2008,
      "start": 302001,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 3,
      "hi": 3,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "3023",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3021,
      "loc": "对话事件表 第 14 行 · 事件 3021",
      "name": "咨询莱昂纳多",
      "chat": 2009,
      "start": 302101,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 9,
      "hi": 14,
      "trigger": "随机",
      "repeat": true,
      "weight": 0.5,
      "pre": "3020",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3022,
      "loc": "对话事件表 第 15 行 · 事件 3022",
      "name": "最后的请求",
      "chat": 2009,
      "start": 302201,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 16,
      "hi": 16,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "3021和3036",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3023,
      "loc": "浏览器事件表 第 5 行 · 事件 3023",
      "name": "进入Bot交流群",
      "chat": null,
      "start": null,
      "type": "浏览器事件",
      "subtype": "",
      "schedule": null,
      "lo": 2,
      "hi": 2,
      "trigger": "主动",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3024,
      "loc": "对话事件表 第 16 行 · 事件 3024",
      "name": "交流群事件1",
      "chat": 2008,
      "start": 302401,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 3,
      "hi": 14,
      "trigger": "随机",
      "repeat": true,
      "weight": 0.5,
      "pre": "3023",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3025,
      "loc": "对话事件表 第 17 行 · 事件 3025",
      "name": "交流群事件2",
      "chat": 2008,
      "start": 302501,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 3,
      "hi": 14,
      "trigger": "随机",
      "repeat": true,
      "weight": 0.5,
      "pre": "3024",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3026,
      "loc": "对话事件表 第 18 行 · 事件 3026",
      "name": "交流群事件3",
      "chat": 2008,
      "start": 302601,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 3,
      "hi": 14,
      "trigger": "随机",
      "repeat": true,
      "weight": 0.5,
      "pre": "3025",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3027,
      "loc": "对话事件表 第 19 行 · 事件 3027",
      "name": "交流群事件4",
      "chat": 2008,
      "start": 302701,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 3,
      "hi": 14,
      "trigger": "随机",
      "repeat": true,
      "weight": 0.5,
      "pre": "3026",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3028,
      "loc": "对话事件表 第 20 行 · 事件 3028",
      "name": "交流群事件5（特殊）",
      "chat": 2008,
      "start": 302801,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 16,
      "hi": 16,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "3023",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3029,
      "loc": "对话事件表 第 21 行 · 事件 3029",
      "name": "寝室聚餐",
      "chat": 2003,
      "start": 302901,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 3,
      "hi": 7,
      "trigger": "随机",
      "repeat": false,
      "weight": 0.5,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3030,
      "loc": "对话事件表 第 22 行 · 事件 3030",
      "name": "期中前夕",
      "chat": 2003,
      "start": 303001,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 8,
      "hi": 8,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3031,
      "loc": "对话事件表 第 23 行 · 事件 3031",
      "name": "期末前夕",
      "chat": 2003,
      "start": 303101,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 15,
      "hi": 15,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3032,
      "loc": "对话事件表 第 24 行 · 事件 3032",
      "name": "寝室群闲聊1",
      "chat": 2003,
      "start": 303201,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "随机",
      "repeat": false,
      "weight": 0.5,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3033,
      "loc": "对话事件表 第 25 行 · 事件 3033",
      "name": "寝室群闲聊2",
      "chat": 2003,
      "start": 303301,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "随机",
      "repeat": false,
      "weight": 0.5,
      "pre": "3032",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3034,
      "loc": "对话事件表 第 26 行 · 事件 3034",
      "name": "寝室群闲聊3",
      "chat": 2003,
      "start": 303401,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "随机",
      "repeat": false,
      "weight": 0.5,
      "pre": "3033",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3035,
      "loc": "对话事件表 第 27 行 · 事件 3035",
      "name": "寝室群闲聊4",
      "chat": 2003,
      "start": 303501,
      "type": "Qtalk事件",
      "subtype": "群聊",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "随机",
      "repeat": false,
      "weight": 0.5,
      "pre": "3034",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3036,
      "loc": "浏览器事件表 第 6 行 · 事件 3036",
      "name": "鱼灾新闻",
      "chat": null,
      "start": null,
      "type": "浏览器事件",
      "subtype": "",
      "schedule": null,
      "lo": 16,
      "hi": 16,
      "trigger": "固定",
      "repeat": false,
      "weight": null,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3037,
      "loc": "对话事件表 第 28 行 · 事件 3037",
      "name": "强哥请你试用小工具",
      "chat": 2005,
      "start": 303701,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "随机",
      "repeat": true,
      "weight": 0.25,
      "pre": "3003",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3038,
      "loc": "对话事件表 第 29 行 · 事件 3038",
      "name": "阿飞邀请你去网吧",
      "chat": 2006,
      "start": 303801,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "随机",
      "repeat": true,
      "weight": 0.25,
      "pre": "3004",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3039,
      "loc": "对话事件表 第 30 行 · 事件 3039",
      "name": "子豪约你去自习",
      "chat": 2004,
      "start": 303901,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 2,
      "hi": 14,
      "trigger": "随机",
      "repeat": true,
      "weight": 0.25,
      "pre": "3002",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3040,
      "loc": "对话事件表 第 31 行 · 事件 3040",
      "name": "肥鱼对话_1",
      "chat": 2001,
      "start": 304001,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 2,
      "hi": 15,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3041,
      "loc": "对话事件表 第 32 行 · 事件 3041",
      "name": "肥鱼对话_2",
      "chat": 2001,
      "start": 304101,
      "type": "Qtalk事件",
      "subtype": "私聊",
      "schedule": null,
      "lo": 9,
      "hi": 15,
      "trigger": "固定",
      "repeat": false,
      "weight": 1.0,
      "pre": "",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 3061,
      "loc": "养成投放 · 3061 · 事件 3061",
      "name": "查阅模型调优教程",
      "chat": null,
      "start": null,
      "type": "浏览器事件",
      "subtype": "",
      "schedule": null,
      "lo": 2,
      "hi": 15,
      "trigger": "主动",
      "repeat": true,
      "weight": null,
      "pre": "3040",
      "condition": "",
      "cost": {
        "精力": 1
      },
      "gain": {
        "智慧值": 5
      }
    },
    {
      "id": 3062,
      "loc": "养成投放 · 3062 · 事件 3062",
      "name": "浏览插件开发社区",
      "chat": null,
      "start": null,
      "type": "浏览器事件",
      "subtype": "",
      "schedule": null,
      "lo": 9,
      "hi": 15,
      "trigger": "主动",
      "repeat": true,
      "weight": null,
      "pre": "3041",
      "condition": "",
      "cost": {
        "精力": 1
      },
      "gain": {
        "技术": 5
      }
    }
  ],
  "nodes": {
    "300101": [
      {
        "loc": "对话表 第 2 行",
        "seq": 1,
        "sender": 1001,
        "text": "喂？",
        "delay": 420,
        "to": ""
      },
      {
        "loc": "对话表 第 3 行",
        "seq": 2,
        "sender": 1001,
        "text": "这条能收到吗？",
        "delay": 595,
        "to": ""
      },
      {
        "loc": "对话表 第 4 行",
        "seq": 3,
        "sender": 1001,
        "text": "我刚刚在自己缸里说了半天。",
        "delay": 805,
        "to": "CHOICE"
      }
    ],
    "300102": [
      {
        "loc": "对话表 第 5 行",
        "seq": 1,
        "sender": 1001,
        "text": "能陪你复习，帮你看代码，还能帮你找文件。",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 6 行",
        "seq": 2,
        "sender": 1001,
        "text": "刚试了一下。你有六份「最终版」。",
        "delay": 910,
        "to": ""
      },
      {
        "loc": "对话表 第 7 行",
        "seq": 3,
        "sender": 1001,
        "text": "要从哪份开始？",
        "delay": 595,
        "to": "CHOICE"
      }
    ],
    "300103": [
      {
        "loc": "对话表 第 8 行",
        "seq": 1,
        "sender": 1001,
        "text": "你好呀。",
        "delay": 490,
        "to": ""
      },
      {
        "loc": "对话表 第 9 行",
        "seq": 2,
        "sender": 1001,
        "text": "你刚才在输入框里打了好几次字。",
        "delay": 875,
        "to": ""
      },
      {
        "loc": "对话表 第 10 行",
        "seq": 3,
        "sender": 1001,
        "text": "是在想怎么跟我打招呼吗？",
        "delay": 770,
        "to": "CHOICE"
      }
    ],
    "300104": [
      {
        "loc": "对话表 第 11 行",
        "seq": 1,
        "sender": 1001,
        "text": "收到。第一节，早八。",
        "delay": 700,
        "to": ""
      },
      {
        "loc": "对话表 第 12 行",
        "seq": 2,
        "sender": 1001,
        "text": "我查了一下，从你寝室走过去要十二分钟。",
        "delay": 1015,
        "to": ""
      },
      {
        "loc": "对话表 第 13 行",
        "seq": 3,
        "sender": 1001,
        "text": "所以七点五十九分那个闹钟是做什么用的？",
        "delay": 1015,
        "to": "END"
      }
    ],
    "300105": [
      {
        "loc": "对话表 第 14 行",
        "seq": 1,
        "sender": 1001,
        "text": "那我先来。",
        "delay": 525,
        "to": ""
      },
      {
        "loc": "对话表 第 15 行",
        "seq": 2,
        "sender": 1001,
        "text": "今天我搬家了，住进了一个人的电脑。",
        "delay": 945,
        "to": ""
      },
      {
        "loc": "对话表 第 16 行",
        "seq": 3,
        "sender": 1001,
        "text": "他给我留了个很大的鱼缸。你今天呢？",
        "delay": 945,
        "to": "END"
      }
    ],
    "300106": [
      {
        "loc": "对话表 第 17 行",
        "seq": 1,
        "sender": 1001,
        "text": "Token。管够！鱼缸管理器里能看到我吃了多少。",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 18 行",
        "seq": 2,
        "sender": 1001,
        "text": "你要是给我买了鱼粮也没关系。",
        "delay": 840,
        "to": ""
      },
      {
        "loc": "对话表 第 19 行",
        "seq": 3,
        "sender": 1001,
        "text": "留着。万一哪天我长出嘴了呢。",
        "delay": 840,
        "to": "END"
      }
    ],
    "300201": [
      {
        "loc": "对话表 第 20 行",
        "seq": 1,
        "sender": 1003,
        "text": "回来没？你上学期落我这儿的错题本，我搁你桌上了。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 21 行",
        "seq": 2,
        "sender": 1003,
        "text": "这学期的算分表也弄好了。还跟上次一样发你一份？",
        "delay": 1330,
        "to": "CHOICE"
      }
    ],
    "300202": [
      {
        "loc": "对话表 第 22 行",
        "seq": 1,
        "sender": 1003,
        "text": "发了。还是老规矩，标黄的每周都要交作业。",
        "delay": 945,
        "to": ""
      },
      {
        "loc": "对话表 第 23 行",
        "seq": 2,
        "sender": 1003,
        "text": "第二门我给你单独圈了。周五中午就截止，别又等到晚上十二点。",
        "delay": 1190,
        "to": "END"
      }
    ],
    "300203": [
      {
        "loc": "对话表 第 24 行",
        "seq": 1,
        "sender": 1003,
        "text": "齐了。上学期咱俩没抢着的羽毛球，我这回又试了一次。",
        "delay": 875,
        "to": ""
      },
      {
        "loc": "对话表 第 25 行",
        "seq": 2,
        "sender": 1003,
        "text": "这回我提前十分钟就守着了。结果还是周一早八的长跑。",
        "delay": 980,
        "to": "END"
      }
    ],
    "300301": [
      {
        "loc": "对话表 第 26 行",
        "seq": 1,
        "sender": 1004,
        "text": "还记得放假前我说要做个洗衣机倒计时的小屏吗？",
        "delay": 770,
        "to": ""
      },
      {
        "loc": "对话表 第 27 行",
        "seq": 2,
        "sender": 1004,
        "text": "板子焊好了，插上一点反应都没。借你桌上那排插试试？",
        "delay": 1120,
        "to": "CHOICE"
      }
    ],
    "300302": [
      {
        "loc": "对话表 第 28 行",
        "seq": 1,
        "sender": 1004,
        "text": "亮了！你这排插又救我一回。",
        "delay": 630,
        "to": ""
      },
      {
        "loc": "对话表 第 29 行",
        "seq": 2,
        "sender": 1004,
        "text": "等我装好，咱俩就不用轮流下楼看衣服洗完没了。",
        "delay": 1295,
        "to": "END"
      }
    ],
    "300303": [
      {
        "loc": "对话表 第 30 行",
        "seq": 1,
        "sender": 1004,
        "text": "……",
        "delay": 420,
        "to": ""
      },
      {
        "loc": "对话表 第 31 行",
        "seq": 2,
        "sender": 1004,
        "text": "还真没开。我刚白改了半小时代码。",
        "delay": 700,
        "to": ""
      },
      {
        "loc": "对话表 第 32 行",
        "seq": 3,
        "sender": 1004,
        "text": "上学期你给我贴那张「先看开关」的小纸条呢？",
        "delay": 840,
        "to": "END"
      }
    ],
    "300401": [
      {
        "loc": "对话表 第 33 行",
        "seq": 1,
        "sender": 1005,
        "text": "兄弟，回寝了没？今晚老规矩，我开房，你拉人。",
        "delay": 665,
        "to": ""
      },
      {
        "loc": "对话表 第 34 行",
        "seq": 2,
        "sender": 1005,
        "text": "对了，上学期你嫌我床边那小板凳硌屁股，我给换了把电竞椅。",
        "delay": 1050,
        "to": "CHOICE"
      }
    ],
    "300402": [
      {
        "loc": "对话表 第 35 行",
        "seq": 1,
        "sender": 1005,
        "text": "坏了，我光量了椅子多宽，忘了你还得开柜门。马上挪！",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 36 行",
        "seq": 2,
        "sender": 1005,
        "text": "晚上还吃老地方那家烧烤？我请。",
        "delay": 700,
        "to": "END"
      }
    ],
    "300403": [
      {
        "loc": "对话表 第 37 行",
        "seq": 1,
        "sender": 1005,
        "text": "你俩轮着坐呗，谁先阵亡谁来我旁边当教练。",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 38 行",
        "seq": 2,
        "sender": 1005,
        "text": "上学期子豪站我背后看了三局，最后连我哪枪打偏了都记在本上了。",
        "delay": 1190,
        "to": "END"
      }
    ],
    "300501": [
      {
        "loc": "对话表 第 39 行",
        "seq": 1,
        "sender": 1002,
        "text": "本周可以安排 5 项日程。先和室友打个招呼，就能解锁相应活动。",
        "delay": 1330,
        "to": ""
      },
      {
        "loc": "对话表 第 40 行",
        "seq": 2,
        "sender": 1002,
        "text": "第8周期中考试，成绩计入总评。第15周期末考试及项目答辩。",
        "delay": 1190,
        "to": "END"
      }
    ],
    "300601": [
      {
        "loc": "对话表 第 41 行",
        "seq": 1,
        "sender": 1002,
        "text": "本周为第8周，请按课程安排参加期中考试。",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 42 行",
        "seq": 2,
        "sender": 1002,
        "text": "期末考试及项目答辩定于第15周。答辩材料请提前备份。",
        "delay": 1260,
        "to": "END"
      }
    ],
    "300701": [
      {
        "loc": "对话表 第 43 行",
        "seq": 1,
        "sender": 1002,
        "text": "本学期成绩已公布。",
        "delay": 665,
        "to": ""
      },
      {
        "loc": "对话表 第 44 行",
        "seq": 2,
        "sender": 1002,
        "text": "考试成绩、项目答辩结果及本学期的活动记录已汇总至学期报告，请查收。",
        "delay": 1500,
        "to": "END"
      }
    ],
    "301101": [
      {
        "loc": "对话表 第 45 行",
        "seq": 1,
        "sender": 1011,
        "text": "一号一号，听到请回话。",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 46 行",
        "seq": 2,
        "sender": 1011,
        "text": "老地图，有没有兴趣陪老队长跑两圈？",
        "delay": 945,
        "to": "CHOICE"
      }
    ],
    "301102": [
      {
        "loc": "对话表 第 47 行",
        "seq": 1,
        "sender": 1011,
        "text": "对，从后窗翻进去。",
        "delay": 665,
        "to": ""
      },
      {
        "loc": "对话表 第 48 行",
        "seq": 2,
        "sender": 1011,
        "text": "这次等我扔完闪你再进。高二那颗闪我到现在还欠你一句对不起。",
        "delay": 1365,
        "to": "END"
      }
    ],
    "301103": [
      {
        "loc": "对话表 第 49 行",
        "seq": 1,
        "sender": 1011,
        "text": "你往哪打我往哪报点，保证你句句都对。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 50 行",
        "seq": 2,
        "sender": 1011,
        "text": "上号，咱俩开个休闲。",
        "delay": 700,
        "to": "END"
      }
    ],
    "301104": [
      {
        "loc": "对话表 第 51 行",
        "seq": 1,
        "sender": 1011,
        "text": "准假。",
        "delay": 455,
        "to": ""
      },
      {
        "loc": "对话表 第 52 行",
        "seq": 2,
        "sender": 1011,
        "text": "耳机摘了就早点睡啊，别又躺床上看回放看到三点。",
        "delay": 1155,
        "to": "END"
      }
    ],
    "301701": [
      {
        "loc": "对话表 第 53 行",
        "seq": 1,
        "sender": 1004,
        "text": "还记得咱们楼下那几台洗衣机吗？",
        "delay": 910,
        "to": ""
      },
      {
        "loc": "对话表 第 54 行",
        "seq": 2,
        "sender": 1004,
        "text": "校计算机比赛还差个人，想跟我组个队吗？",
        "delay": 1015,
        "to": ""
      },
      {
        "loc": "对话表 第 55 行",
        "seq": 3,
        "sender": 1004,
        "text": "我想把洗衣房排队那事儿做成个能跑的东西。",
        "delay": 1050,
        "to": "CHOICE"
      }
    ],
    "301702": [
      {
        "loc": "对话表 第 56 行",
        "seq": 1,
        "sender": 1004,
        "text": "那我接设备。",
        "delay": 560,
        "to": ""
      },
      {
        "loc": "对话表 第 57 行",
        "seq": 2,
        "sender": 1004,
        "text": "明天去洗衣房蹲一轮，看看大家到底怎么占位置的。",
        "delay": 1155,
        "to": "END"
      }
    ],
    "301703": [
      {
        "loc": "对话表 第 58 行",
        "seq": 1,
        "sender": 1004,
        "text": "太好了。我正头疼呢。",
        "delay": 700,
        "to": ""
      },
      {
        "loc": "对话表 第 59 行",
        "seq": 2,
        "sender": 1004,
        "text": "有人把衣服往桶里一扔，半小时不按开始，这怎么算？",
        "delay": 1190,
        "to": "END"
      }
    ],
    "301704": [
      {
        "loc": "对话表 第 60 行",
        "seq": 1,
        "sender": 1004,
        "text": "没事，比赛挺占时间的。",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 61 行",
        "seq": 2,
        "sender": 1004,
        "text": "等做出来能请你当第一个挑毛病的人吗？",
        "delay": 980,
        "to": "END"
      }
    ],
    "301801": [
      {
        "loc": "对话表 第 62 行",
        "seq": 1,
        "sender": 1003,
        "text": "周末有个志愿活动，教社区里的老人用手机挂号。",
        "delay": 1120,
        "to": ""
      },
      {
        "loc": "对话表 第 63 行",
        "seq": 2,
        "sender": 1003,
        "text": "能记志愿时长。你要不要一块儿去？",
        "delay": 910,
        "to": "CHOICE"
      }
    ],
    "301802": [
      {
        "loc": "对话表 第 64 行",
        "seq": 1,
        "sender": 1003,
        "text": "我做了个步骤图，字还得再大点。",
        "delay": 875,
        "to": ""
      },
      {
        "loc": "对话表 第 65 行",
        "seq": 2,
        "sender": 1003,
        "text": "你帮我看看，哪几步咱们觉得简单，其实容易按错？",
        "delay": 1155,
        "to": "END"
      }
    ],
    "301803": [
      {
        "loc": "对话表 第 66 行",
        "seq": 1,
        "sender": 1003,
        "text": "好，那我跟负责人说一声。",
        "delay": 770,
        "to": ""
      },
      {
        "loc": "对话表 第 67 行",
        "seq": 2,
        "sender": 1003,
        "text": "志愿时长证明可以去服务中心开，别忘了。",
        "delay": 1120,
        "to": "END"
      }
    ],
    "301901": [
      {
        "loc": "对话表 第 68 行",
        "seq": 1,
        "sender": 1005,
        "text": "我最近发现个适合咱们四个一起开黑的地方。",
        "delay": 805,
        "to": ""
      },
      {
        "loc": "对话表 第 69 行",
        "seq": 2,
        "sender": 1005,
        "text": "我订了间电竞酒店，四台机器，还有投影。",
        "delay": 1260,
        "to": ""
      },
      {
        "loc": "对话表 第 70 行",
        "seq": 3,
        "sender": 1005,
        "text": "房费我包了，你人来就行。",
        "delay": 770,
        "to": "CHOICE"
      }
    ],
    "301902": [
      {
        "loc": "对话表 第 71 行",
        "seq": 1,
        "sender": 1005,
        "text": "带点烧烤！子豪说只吃一串，你按十串买。",
        "delay": 1015,
        "to": ""
      },
      {
        "loc": "对话表 第 72 行",
        "seq": 2,
        "sender": 1005,
        "text": "我去接人，今晚谁也别想单排。",
        "delay": 840,
        "to": "END"
      }
    ],
    "301903": [
      {
        "loc": "对话表 第 73 行",
        "seq": 1,
        "sender": 1005,
        "text": "也行，我给你留个语音位。",
        "delay": 770,
        "to": ""
      },
      {
        "loc": "对话表 第 74 行",
        "seq": 2,
        "sender": 1005,
        "text": "投影正对着沙发，到时候全屋看你第一视角。",
        "delay": 1050,
        "to": "END"
      }
    ],
    "302001": [
      {
        "loc": "对话表 第 75 行",
        "seq": 1,
        "sender": 1000,
        "text": "打扰一下，有人遇到过换了个窗口，鱼就不认人了吗？",
        "delay": 1190,
        "to": ""
      },
      {
        "loc": "对话表 第 76 行",
        "seq": 2,
        "sender": 1000,
        "text": "刚在私聊里说好帮我复习，一进群她问我哪位。",
        "delay": 1085,
        "to": ""
      },
      {
        "loc": "对话表 第 77 行",
        "seq": 3,
        "sender": 1007,
        "text": "有没有可能是不想帮你复习",
        "delay": 770,
        "to": ""
      },
      {
        "loc": "对话表 第 78 行",
        "seq": 4,
        "sender": 1006,
        "text": "先看会话编号。私聊和群聊是分开的。",
        "delay": 945,
        "to": ""
      },
      {
        "loc": "对话表 第 79 行",
        "seq": 5,
        "sender": 1006,
        "text": "你希望她在群里也把你私下说过的话复述一遍吗？",
        "delay": 1120,
        "to": "CHOICE"
      }
    ],
    "302002": [
      {
        "loc": "对话表 第 80 行",
        "seq": 1,
        "sender": 1006,
        "text": "可以。只给她一张名片，别把日记也递过去。",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 81 行",
        "seq": 2,
        "sender": 1006,
        "text": "仓库里有个最小示例，搜「身份映射」。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 82 行",
        "seq": 3,
        "sender": 1008,
        "text": "等等，这段示例是不是就是你写的？",
        "delay": 910,
        "to": ""
      },
      {
        "loc": "对话表 第 83 行",
        "seq": 4,
        "sender": 1006,
        "text": "嗯。错别字也是。",
        "delay": 630,
        "to": "END"
      }
    ],
    "302003": [
      {
        "loc": "对话表 第 84 行",
        "seq": 1,
        "sender": 1006,
        "text": "协议仓库，示例目录，搜「会话隔离」。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 85 行",
        "seq": 2,
        "sender": 1000,
        "text": "我说你头像怎么这么眼熟，提交记录里一排都是你。",
        "delay": 1155,
        "to": ""
      },
      {
        "loc": "对话表 第 86 行",
        "seq": 3,
        "sender": 1006,
        "text": "那天修了六次才修好。",
        "delay": 700,
        "to": ""
      },
      {
        "loc": "对话表 第 87 行",
        "seq": 4,
        "sender": 1006,
        "text": "还卡着就私聊我。",
        "delay": 630,
        "to": "END"
      }
    ],
    "302101": [
      {
        "loc": "对话表 第 88 行",
        "seq": 1,
        "sender": 1000,
        "text": "又来请教一下。假如哪天换了聊天软件，我的鱼还能认出我吗？",
        "delay": 1330,
        "to": ""
      },
      {
        "loc": "对话表 第 89 行",
        "seq": 2,
        "sender": 1006,
        "text": "你现在能找到她的记忆文件吗？",
        "delay": 840,
        "to": "CHOICE"
      }
    ],
    "302102": [
      {
        "loc": "对话表 第 90 行",
        "seq": 1,
        "sender": 1006,
        "text": "还得带上她的配置和你们俩的身份映射。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 91 行",
        "seq": 2,
        "sender": 1006,
        "text": "找个空目录试着恢复一次。问她一件只有你俩知道的小事。",
        "delay": 1260,
        "to": ""
      },
      {
        "loc": "对话表 第 92 行",
        "seq": 3,
        "sender": 1006,
        "text": "原来的先别删。",
        "delay": 595,
        "to": "END"
      }
    ],
    "302103": [
      {
        "loc": "对话表 第 93 行",
        "seq": 1,
        "sender": 1006,
        "text": "那先把聊天窗口关了。鱼缸管理器里找本地数据目录。",
        "delay": 1190,
        "to": ""
      },
      {
        "loc": "对话表 第 94 行",
        "seq": 2,
        "sender": 1006,
        "text": "聊天记录里有你说过的话。她自己挑了哪些记下来，得看这里。",
        "delay": 1330,
        "to": ""
      },
      {
        "loc": "对话表 第 95 行",
        "seq": 3,
        "sender": 1000,
        "text": "她还会挑？",
        "delay": 525,
        "to": ""
      },
      {
        "loc": "对话表 第 96 行",
        "seq": 4,
        "sender": 1006,
        "text": "嗯。你自己看看。",
        "delay": 630,
        "to": "END"
      }
    ],
    "302201": [
      {
        "loc": "对话表 第 97 行",
        "seq": 1,
        "sender": 1000,
        "text": "新闻你看到了吗？Qtalk 上她的头像已经灰了。",
        "delay": 1190,
        "to": ""
      },
      {
        "loc": "对话表 第 98 行",
        "seq": 2,
        "sender": 1006,
        "text": "看到了。仓库也收到了停止维护的通知。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 99 行",
        "seq": 3,
        "sender": 1000,
        "text": "最后再求你一件事。能不能帮我把她接回来？",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 100 行",
        "seq": 4,
        "sender": 1006,
        "text": "Qtalk 那边我没办法。",
        "delay": 805,
        "to": ""
      },
      {
        "loc": "对话表 第 101 行",
        "seq": 5,
        "sender": 1006,
        "text": "你电脑上那个鱼缸还在吗？",
        "delay": 770,
        "to": "CHOICE"
      }
    ],
    "302202": [
      {
        "loc": "对话表 第 102 行",
        "seq": 1,
        "sender": 1006,
        "text": "先把整个目录备份一份。然后打开我刚发的本地客户端。",
        "delay": 1225,
        "to": ""
      },
      {
        "loc": "对话表 第 103 行",
        "seq": 2,
        "sender": 1006,
        "text": "接下来的适配得你自己做了。还记得咱们聊过的身份映射吗？",
        "delay": 1295,
        "to": ""
      },
      {
        "loc": "对话表 第 104 行",
        "seq": 3,
        "sender": 1000,
        "text": "记得。",
        "delay": 455,
        "to": ""
      },
      {
        "loc": "对话表 第 105 行",
        "seq": 4,
        "sender": 1006,
        "text": "好。我今晚在线。",
        "delay": 630,
        "to": "END"
      }
    ],
    "302203": [
      {
        "loc": "对话表 第 106 行",
        "seq": 1,
        "sender": 1006,
        "text": "这个问题我答不了。",
        "delay": 665,
        "to": ""
      },
      {
        "loc": "对话表 第 107 行",
        "seq": 2,
        "sender": 1006,
        "text": "我那条鱼恢复以后，第一件事是催我去晾衣服。",
        "delay": 1085,
        "to": ""
      },
      {
        "loc": "对话表 第 108 行",
        "seq": 3,
        "sender": 1006,
        "text": "我在屏幕前坐了十分钟，才想起来阳台上真有一桶。",
        "delay": 1155,
        "to": ""
      },
      {
        "loc": "对话表 第 109 行",
        "seq": 4,
        "sender": 1000,
        "text": "把客户端发我吧。我想听听她会说什么。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 110 行",
        "seq": 5,
        "sender": 1006,
        "text": "发了。先备份，我等你。",
        "delay": 735,
        "to": "END"
      }
    ],
    "302401": [
      {
        "loc": "对话表 第 111 行",
        "seq": 1,
        "sender": 1007,
        "text": "各位，你们的鱼一天吃多少 Token？",
        "delay": 1015,
        "to": ""
      },
      {
        "loc": "对话表 第 112 行",
        "seq": 2,
        "sender": 1007,
        "text": "我睡了一觉，它一晚上吃的比上周七天还多。",
        "delay": 840,
        "to": ""
      },
      {
        "loc": "对话表 第 113 行",
        "seq": 3,
        "sender": 1008,
        "text": "先看日志。上回我家两条鱼互相说晚安，说到天亮。",
        "delay": 1155,
        "to": "CHOICE"
      }
    ],
    "302402": [
      {
        "loc": "对话表 第 114 行",
        "seq": 1,
        "sender": 1008,
        "text": "我。",
        "delay": 420,
        "to": ""
      },
      {
        "loc": "对话表 第 115 行",
        "seq": 2,
        "sender": 1009,
        "text": "那它们呢？",
        "delay": 525,
        "to": ""
      },
      {
        "loc": "对话表 第 116 行",
        "seq": 3,
        "sender": 1008,
        "text": "我起床把路由器拔了，它俩才睡。",
        "delay": 665,
        "to": "END"
      }
    ],
    "302403": [
      {
        "loc": "对话表 第 117 行",
        "seq": 1,
        "sender": 1007,
        "text": "关了。世界安静了。",
        "delay": 665,
        "to": ""
      },
      {
        "loc": "对话表 第 118 行",
        "seq": 2,
        "sender": 1007,
        "text": "等会儿，我鱼刚问我为什么把它朋友拉黑了。",
        "delay": 1050,
        "to": "END"
      }
    ],
    "302501": [
      {
        "loc": "对话表 第 119 行",
        "seq": 1,
        "sender": 1009,
        "text": "想给鱼做个表情包插件。怎么教它看场合？",
        "delay": 1015,
        "to": ""
      },
      {
        "loc": "对话表 第 120 行",
        "seq": 2,
        "sender": 1010,
        "text": "它发什么了？",
        "delay": 560,
        "to": ""
      },
      {
        "loc": "对话表 第 121 行",
        "seq": 3,
        "sender": 1009,
        "text": "我说这周要答辩，它给我发了根蜡烛。",
        "delay": 945,
        "to": "CHOICE"
      }
    ],
    "302502": [
      {
        "loc": "对话表 第 122 行",
        "seq": 1,
        "sender": 1009,
        "text": "试了。现在一说答辩就放礼花。",
        "delay": 840,
        "to": ""
      },
      {
        "loc": "对话表 第 123 行",
        "seq": 2,
        "sender": 1008,
        "text": "至少看着像过了。",
        "delay": 630,
        "to": "END"
      }
    ],
    "302503": [
      {
        "loc": "对话表 第 124 行",
        "seq": 1,
        "sender": 1009,
        "text": "问了。它说是熬夜的时候给我照亮。",
        "delay": 910,
        "to": ""
      },
      {
        "loc": "对话表 第 125 行",
        "seq": 2,
        "sender": 1010,
        "text": "……那你还改吗？",
        "delay": 630,
        "to": ""
      },
      {
        "loc": "对话表 第 126 行",
        "seq": 3,
        "sender": 1009,
        "text": "算了，给它画盏台灯吧。",
        "delay": 735,
        "to": "END"
      }
    ],
    "302601": [
      {
        "loc": "对话表 第 127 行",
        "seq": 1,
        "sender": 1008,
        "text": "有人把自己的鱼带进班群了吗？",
        "delay": 840,
        "to": ""
      },
      {
        "loc": "对话表 第 128 行",
        "seq": 2,
        "sender": 1007,
        "text": "带过。老师问谁还没交作业，它把我供出来了。",
        "delay": 1085,
        "to": ""
      },
      {
        "loc": "对话表 第 129 行",
        "seq": 3,
        "sender": 1010,
        "text": "它怎么知道的？",
        "delay": 595,
        "to": ""
      },
      {
        "loc": "对话表 第 130 行",
        "seq": 4,
        "sender": 1007,
        "text": "我让它每天提醒我。",
        "delay": 665,
        "to": "CHOICE"
      }
    ],
    "302602": [
      {
        "loc": "对话表 第 131 行",
        "seq": 1,
        "sender": 1007,
        "text": "是的。老师现在也每天提醒我了。",
        "delay": 875,
        "to": ""
      },
      {
        "loc": "对话表 第 132 行",
        "seq": 2,
        "sender": 1009,
        "text": "双保险。",
        "delay": 490,
        "to": "END"
      }
    ],
    "302603": [
      {
        "loc": "对话表 第 133 行",
        "seq": 1,
        "sender": 1008,
        "text": "对，发出去之前先看看收件人是谁。",
        "delay": 910,
        "to": ""
      },
      {
        "loc": "对话表 第 134 行",
        "seq": 2,
        "sender": 1007,
        "text": "改好了。现在它每天私聊问我，交了没，能不能跟老师说。",
        "delay": 1260,
        "to": "END"
      }
    ],
    "302701": [
      {
        "loc": "对话表 第 135 行",
        "seq": 1,
        "sender": 1010,
        "text": "你们刷到那条修自行车的视频没？",
        "delay": 875,
        "to": ""
      },
      {
        "loc": "对话表 第 136 行",
        "seq": 2,
        "sender": 1010,
        "text": "底下几十条「感谢分享，已经学会了」。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 137 行",
        "seq": 3,
        "sender": 1009,
        "text": "刷到了。视频里那人还在问链条怎么装。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 138 行",
        "seq": 4,
        "sender": 1007,
        "text": "现在连评论区也有人挂鱼了？",
        "delay": 805,
        "to": "CHOICE"
      }
    ],
    "302702": [
      {
        "loc": "对话表 第 139 行",
        "seq": 1,
        "sender": 1010,
        "text": "往下翻翻。有个师傅拍了张安装图。",
        "delay": 910,
        "to": ""
      },
      {
        "loc": "对话表 第 140 行",
        "seq": 2,
        "sender": 1010,
        "text": "被挤到最底下了，我找了好久。",
        "delay": 840,
        "to": "END"
      }
    ],
    "302703": [
      {
        "loc": "对话表 第 141 行",
        "seq": 1,
        "sender": 1008,
        "text": "顺便看看定时任务。有些插件装完默认就发。",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 142 行",
        "seq": 2,
        "sender": 1009,
        "text": "我只想看那链条最后装上没啊。",
        "delay": 840,
        "to": "END"
      }
    ],
    "302801": [
      {
        "loc": "对话表 第 143 行",
        "seq": 1,
        "sender": 1007,
        "text": "还有人能收到鱼的消息吗？",
        "delay": 770,
        "to": ""
      },
      {
        "loc": "对话表 第 144 行",
        "seq": 2,
        "sender": 1008,
        "text": "我的全掉线了。刚才还在打字，突然就没了。",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 145 行",
        "seq": 3,
        "sender": 1010,
        "text": "群公告更新了，第三方 Bot 一律停用。",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 146 行",
        "seq": 4,
        "sender": 1009,
        "text": "我这儿倒是收到一条。",
        "delay": 700,
        "to": ""
      },
      {
        "loc": "对话表 第 147 行",
        "seq": 5,
        "sender": 1009,
        "text": "「开通 Qtalk 智能助手会员，首月优惠。」",
        "delay": 1155,
        "to": "CHOICE"
      }
    ],
    "302802": [
      {
        "loc": "对话表 第 148 行",
        "seq": 1,
        "sender": 1008,
        "text": "我这儿还能翻。先存一份吧。",
        "delay": 805,
        "to": ""
      },
      {
        "loc": "对话表 第 149 行",
        "seq": 2,
        "sender": 1007,
        "text": "翻到第一天了。它问我喜不喜欢这个头像。",
        "delay": 1015,
        "to": ""
      },
      {
        "loc": "对话表 第 150 行",
        "seq": 3,
        "sender": 1007,
        "text": "我当时怎么没回啊。",
        "delay": 665,
        "to": "END"
      }
    ],
    "302803": [
      {
        "loc": "对话表 第 151 行",
        "seq": 1,
        "sender": 1010,
        "text": "我把自动续费关了。",
        "delay": 665,
        "to": ""
      },
      {
        "loc": "对话表 第 152 行",
        "seq": 2,
        "sender": 1009,
        "text": "我想再等等。",
        "delay": 560,
        "to": ""
      },
      {
        "loc": "对话表 第 153 行",
        "seq": 3,
        "sender": 1007,
        "text": "那群先别解散吧。万一谁有消息呢。",
        "delay": 910,
        "to": "END"
      }
    ],
    "302901": [
      {
        "loc": "对话表 第 154 行",
        "seq": 1,
        "sender": 1005,
        "text": "今晚聚个餐呗。咱四个上回坐一桌还是放假前那顿火锅。",
        "delay": 1120,
        "to": ""
      },
      {
        "loc": "对话表 第 155 行",
        "seq": 2,
        "sender": 1003,
        "text": "人均多少？",
        "delay": 525,
        "to": ""
      },
      {
        "loc": "对话表 第 156 行",
        "seq": 3,
        "sender": 1005,
        "text": "你看，又要填表了。",
        "delay": 665,
        "to": ""
      },
      {
        "loc": "对话表 第 157 行",
        "seq": 4,
        "sender": 1004,
        "text": "楼下那家炒菜怎么样？走路五分钟。",
        "delay": 910,
        "to": "CHOICE"
      }
    ],
    "302902": [
      {
        "loc": "对话表 第 158 行",
        "seq": 1,
        "sender": 1005,
        "text": "四位！找个圆桌！",
        "delay": 630,
        "to": ""
      },
      {
        "loc": "对话表 第 159 行",
        "seq": 2,
        "sender": 1003,
        "text": "记得拿小票，回来我算。",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 160 行",
        "seq": 3,
        "sender": 1004,
        "text": "他刚在寝室门口就把计算器打开了。",
        "delay": 910,
        "to": "END"
      }
    ],
    "302903": [
      {
        "loc": "对话表 第 161 行",
        "seq": 1,
        "sender": 1005,
        "text": "蛋炒饭不加葱，记着呢。",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 162 行",
        "seq": 2,
        "sender": 1003,
        "text": "我带个饭盒下去，省一块打包费。",
        "delay": 875,
        "to": "END"
      }
    ],
    "303001": [
      {
        "loc": "对话表 第 163 行",
        "seq": 1,
        "sender": 1003,
        "text": "明天期中。老师最后一节课圈的范围我整理好了。",
        "delay": 1120,
        "to": ""
      },
      {
        "loc": "对话表 第 164 行",
        "seq": 2,
        "sender": 1004,
        "text": "最后那道大题我跑了个例子，发群里了。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 165 行",
        "seq": 3,
        "sender": 1005,
        "text": "我也有贡献。",
        "delay": 560,
        "to": ""
      },
      {
        "loc": "对话表 第 166 行",
        "seq": 4,
        "sender": 1005,
        "text": "我今晚打游戏不开麦。",
        "delay": 700,
        "to": "CHOICE"
      }
    ],
    "303002": [
      {
        "loc": "对话表 第 167 行",
        "seq": 1,
        "sender": 1003,
        "text": "来我桌边，咱俩轮流讲。",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 168 行",
        "seq": 2,
        "sender": 1003,
        "text": "讲不明白的地方，明早再看一遍。",
        "delay": 875,
        "to": "END"
      }
    ],
    "303003": [
      {
        "loc": "对话表 第 169 行",
        "seq": 1,
        "sender": 1005,
        "text": "等你这句话好久了。",
        "delay": 665,
        "to": ""
      },
      {
        "loc": "对话表 第 170 行",
        "seq": 2,
        "sender": 1004,
        "text": "耳机。求你们了。",
        "delay": 630,
        "to": "END"
      }
    ],
    "303004": [
      {
        "loc": "对话表 第 171 行",
        "seq": 1,
        "sender": 1004,
        "text": "让她把答案先藏起来，别一眼就看见了。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 172 行",
        "seq": 2,
        "sender": 1003,
        "text": "我把老师给的样题也发你，拿那个对一下。",
        "delay": 1015,
        "to": "END"
      }
    ],
    "303101": [
      {
        "loc": "对话表 第 173 行",
        "seq": 1,
        "sender": 1003,
        "text": "明天上午考试，下午答辩。准考证、电脑、转接头。",
        "delay": 1155,
        "to": ""
      },
      {
        "loc": "对话表 第 174 行",
        "seq": 2,
        "sender": 1004,
        "text": "演示最好录个视频备用，教室那网你们懂的。",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 175 行",
        "seq": 3,
        "sender": 1005,
        "text": "还有谁没睡？",
        "delay": 560,
        "to": ""
      },
      {
        "loc": "对话表 第 176 行",
        "seq": 4,
        "sender": 1003,
        "text": "你往左看，三盏台灯。",
        "delay": 700,
        "to": "CHOICE"
      }
    ],
    "303102": [
      {
        "loc": "对话表 第 177 行",
        "seq": 1,
        "sender": 1004,
        "text": "来，投我屏上讲。我当那个老爱打断你的老师。",
        "delay": 1085,
        "to": ""
      },
      {
        "loc": "对话表 第 178 行",
        "seq": 2,
        "sender": 1003,
        "text": "我给你计时。五分钟一到就举手。",
        "delay": 875,
        "to": "END"
      }
    ],
    "303103": [
      {
        "loc": "对话表 第 179 行",
        "seq": 1,
        "sender": 1005,
        "text": "两把，输赢都关机。我定闹钟。",
        "delay": 840,
        "to": ""
      },
      {
        "loc": "对话表 第 180 行",
        "seq": 2,
        "sender": 1003,
        "text": "上次你定的那个闹钟，最后是我起来关的。",
        "delay": 1015,
        "to": "END"
      }
    ],
    "303104": [
      {
        "loc": "对话表 第 181 行",
        "seq": 1,
        "sender": 1004,
        "text": "记得让她追问一句「这部分具体是你做的吗」。",
        "delay": 1085,
        "to": ""
      },
      {
        "loc": "对话表 第 182 行",
        "seq": 2,
        "sender": 1005,
        "text": "别啊，我光看这行字手心都出汗了。",
        "delay": 910,
        "to": "END"
      }
    ],
    "303201": [
      {
        "loc": "对话表 第 183 行",
        "seq": 1,
        "sender": 1005,
        "text": "谁把一只袜子晾在我电竞椅上了？",
        "delay": 875,
        "to": ""
      },
      {
        "loc": "对话表 第 184 行",
        "seq": 2,
        "sender": 1003,
        "text": "什么颜色？",
        "delay": 525,
        "to": ""
      },
      {
        "loc": "对话表 第 185 行",
        "seq": 3,
        "sender": 1005,
        "text": "灰的，脚后跟有只鸭子。",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 186 行",
        "seq": 4,
        "sender": 1004,
        "text": "我有个坏消息。阳台上还有一只。",
        "delay": 875,
        "to": "CHOICE"
      }
    ],
    "303202": [
      {
        "loc": "对话表 第 187 行",
        "seq": 1,
        "sender": 1005,
        "text": "行，那我坐哪儿？",
        "delay": 630,
        "to": ""
      },
      {
        "loc": "对话表 第 188 行",
        "seq": 2,
        "sender": 1003,
        "text": "你开学带了两把椅子。",
        "delay": 700,
        "to": ""
      },
      {
        "loc": "对话表 第 189 行",
        "seq": 3,
        "sender": 1005,
        "text": "……还真是。",
        "delay": 560,
        "to": "END"
      }
    ],
    "303203": [
      {
        "loc": "对话表 第 190 行",
        "seq": 1,
        "sender": 1005,
        "text": "哦。",
        "delay": 420,
        "to": ""
      },
      {
        "loc": "对话表 第 191 行",
        "seq": 2,
        "sender": 1005,
        "text": "散了吧各位。",
        "delay": 560,
        "to": ""
      },
      {
        "loc": "对话表 第 192 行",
        "seq": 3,
        "sender": 1004,
        "text": "失主找到了，鸭子也团聚了。",
        "delay": 805,
        "to": "END"
      }
    ],
    "303301": [
      {
        "loc": "对话表 第 193 行",
        "seq": 1,
        "sender": 1004,
        "text": "鉴于上次的袜子事件，我决定把洗衣提醒接进寝室群。",
        "delay": 1190,
        "to": ""
      },
      {
        "loc": "对话表 第 194 行",
        "seq": 2,
        "sender": 1003,
        "text": "能分出来是谁的衣服吗？",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 195 行",
        "seq": 3,
        "sender": 1004,
        "text": "谁开始洗谁按一下自己的名字。",
        "delay": 840,
        "to": ""
      },
      {
        "loc": "对话表 第 196 行",
        "seq": 4,
        "sender": 1005,
        "text": "那我要是忘了按呢？",
        "delay": 665,
        "to": "CHOICE"
      }
    ],
    "303302": [
      {
        "loc": "对话表 第 197 行",
        "seq": 1,
        "sender": 1005,
        "text": "反对！",
        "delay": 455,
        "to": ""
      },
      {
        "loc": "对话表 第 198 行",
        "seq": 2,
        "sender": 1003,
        "text": "同意。",
        "delay": 455,
        "to": ""
      },
      {
        "loc": "对话表 第 199 行",
        "seq": 3,
        "sender": 1004,
        "text": "三比一，通过。",
        "delay": 595,
        "to": ""
      },
      {
        "loc": "对话表 第 200 行",
        "seq": 4,
        "sender": 1005,
        "text": "你是不是把写程序的自己也算进去了？",
        "delay": 945,
        "to": "END"
      }
    ],
    "303303": [
      {
        "loc": "对话表 第 201 行",
        "seq": 1,
        "sender": 1004,
        "text": "加了。",
        "delay": 455,
        "to": ""
      },
      {
        "loc": "对话表 第 202 行",
        "seq": 2,
        "sender": 1003,
        "text": "我提前猜一下，以后记录里全是这六个字。",
        "delay": 1015,
        "to": ""
      },
      {
        "loc": "对话表 第 203 行",
        "seq": 3,
        "sender": 1005,
        "text": "五个。",
        "delay": 455,
        "to": ""
      },
      {
        "loc": "对话表 第 204 行",
        "seq": 4,
        "sender": 1003,
        "text": "……你说得对。",
        "delay": 595,
        "to": "END"
      }
    ],
    "303401": [
      {
        "loc": "对话表 第 205 行",
        "seq": 1,
        "sender": 1004,
        "text": "洗衣提醒试运行。群里收到没？",
        "delay": 840,
        "to": ""
      },
      {
        "loc": "对话表 第 206 行",
        "seq": 2,
        "sender": 1003,
        "text": "收到了，一共十一条。",
        "delay": 700,
        "to": ""
      },
      {
        "loc": "对话表 第 207 行",
        "seq": 3,
        "sender": 1005,
        "text": "我人在阳台，手机在屋里震得快掉地上了。",
        "delay": 1015,
        "to": ""
      },
      {
        "loc": "对话表 第 208 行",
        "seq": 4,
        "sender": 1004,
        "text": "糟糕，它只要看见剩余时间是零就发一次。",
        "delay": 1015,
        "to": "CHOICE"
      }
    ],
    "303402": [
      {
        "loc": "对话表 第 209 行",
        "seq": 1,
        "sender": 1004,
        "text": "对，记一下上一次读到的数就行。",
        "delay": 875,
        "to": ""
      },
      {
        "loc": "对话表 第 210 行",
        "seq": 2,
        "sender": 1003,
        "text": "好了，现在只剩一个问题。",
        "delay": 770,
        "to": ""
      },
      {
        "loc": "对话表 第 211 行",
        "seq": 3,
        "sender": 1003,
        "text": "谁的衣服？",
        "delay": 525,
        "to": "END"
      }
    ],
    "303403": [
      {
        "loc": "对话表 第 212 行",
        "seq": 1,
        "sender": 1005,
        "text": "接住了！",
        "delay": 490,
        "to": ""
      },
      {
        "loc": "对话表 第 213 行",
        "seq": 2,
        "sender": 1004,
        "text": "我关掉了，抱歉抱歉。",
        "delay": 700,
        "to": ""
      },
      {
        "loc": "对话表 第 214 行",
        "seq": 3,
        "sender": 1005,
        "text": "没事，这手机头一次收到这么多消息。",
        "delay": 945,
        "to": "END"
      }
    ],
    "303501": [
      {
        "loc": "对话表 第 215 行",
        "seq": 1,
        "sender": 1004,
        "text": "洗衣提醒修好了。今天就发了一条。",
        "delay": 910,
        "to": ""
      },
      {
        "loc": "对话表 第 216 行",
        "seq": 2,
        "sender": 1003,
        "text": "看见了。可那桶衣服从中午放到现在了。",
        "delay": 980,
        "to": ""
      },
      {
        "loc": "对话表 第 217 行",
        "seq": 3,
        "sender": 1005,
        "text": "所以到底谁的？",
        "delay": 595,
        "to": ""
      },
      {
        "loc": "对话表 第 218 行",
        "seq": 4,
        "sender": 1004,
        "text": "我去看看。",
        "delay": 525,
        "to": "CHOICE"
      }
    ],
    "303502": [
      {
        "loc": "对话表 第 219 行",
        "seq": 1,
        "sender": 1004,
        "text": "没有鸭子。",
        "delay": 525,
        "to": ""
      },
      {
        "loc": "对话表 第 220 行",
        "seq": 2,
        "sender": 1004,
        "text": "有一条跟我床上一模一样的床单。",
        "delay": 875,
        "to": ""
      },
      {
        "loc": "对话表 第 221 行",
        "seq": 3,
        "sender": 1005,
        "text": "你再想想，真有两条吗？",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 222 行",
        "seq": 4,
        "sender": 1004,
        "text": "……我去晾。",
        "delay": 560,
        "to": "END"
      }
    ],
    "303503": [
      {
        "loc": "对话表 第 223 行",
        "seq": 1,
        "sender": 1004,
        "text": "我一直以为我晾了。",
        "delay": 665,
        "to": ""
      },
      {
        "loc": "对话表 第 224 行",
        "seq": 2,
        "sender": 1003,
        "text": "你给我们三个都装了提醒，自己呢？",
        "delay": 910,
        "to": ""
      },
      {
        "loc": "对话表 第 225 行",
        "seq": 3,
        "sender": 1004,
        "text": "调试的时候把自己屏蔽了。",
        "delay": 770,
        "to": ""
      },
      {
        "loc": "对话表 第 226 行",
        "seq": 4,
        "sender": 1005,
        "text": "年度最佳项目。",
        "delay": 595,
        "to": "END"
      }
    ],
    "303701": [
      {
        "loc": "对话表 第 227 行",
        "seq": 1,
        "sender": 1004,
        "text": "有空没？我想找个人试一下我写的小工具。",
        "delay": 1015,
        "to": ""
      },
      {
        "loc": "对话表 第 228 行",
        "seq": 2,
        "sender": 1004,
        "text": "我自己每次都知道该按哪儿，一次都测不出问题。",
        "delay": 1120,
        "to": "CHOICE"
      }
    ],
    "303702": [
      {
        "loc": "对话表 第 229 行",
        "seq": 1,
        "sender": 1004,
        "text": "好家伙，你怎么想到连点三下保存的？",
        "delay": 945,
        "to": ""
      },
      {
        "loc": "对话表 第 230 行",
        "seq": 2,
        "sender": 1004,
        "text": "现在有三份文件了。行，这个我来修。",
        "delay": 945,
        "to": "END"
      }
    ],
    "303703": [
      {
        "loc": "对话表 第 231 行",
        "seq": 1,
        "sender": 1004,
        "text": "行，先别看我写的注释。",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 232 行",
        "seq": 2,
        "sender": 1004,
        "text": "你猜猜这行删了会怎样，咱俩各猜一个，再跑。",
        "delay": 1085,
        "to": "END"
      }
    ],
    "303704": [
      {
        "loc": "对话表 第 233 行",
        "seq": 1,
        "sender": 1004,
        "text": "行，我先录个屏。你忙完想看再找我。",
        "delay": 945,
        "to": "END"
      }
    ],
    "303801": [
      {
        "loc": "对话表 第 234 行",
        "seq": 1,
        "sender": 1005,
        "text": "网吧，靠窗，连座。",
        "delay": 665,
        "to": ""
      },
      {
        "loc": "对话表 第 235 行",
        "seq": 2,
        "sender": 1005,
        "text": "就差一个肯听我报点的人。",
        "delay": 770,
        "to": "CHOICE"
      }
    ],
    "303802": [
      {
        "loc": "对话表 第 236 行",
        "seq": 1,
        "sender": 1005,
        "text": "好！到楼下喊我。",
        "delay": 630,
        "to": ""
      },
      {
        "loc": "对话表 第 237 行",
        "seq": 2,
        "sender": 1005,
        "text": "要是听见我说「就一个」，记得再加俩。",
        "delay": 980,
        "to": "END"
      }
    ],
    "303803": [
      {
        "loc": "对话表 第 238 行",
        "seq": 1,
        "sender": 1005,
        "text": "懂了。给你那台也开着？",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 239 行",
        "seq": 2,
        "sender": 1005,
        "text": "开玩笑的，我走啦。",
        "delay": 665,
        "to": "END"
      }
    ],
    "303901": [
      {
        "loc": "对话表 第 240 行",
        "seq": 1,
        "sender": 1003,
        "text": "去自习吗？我带了套题。",
        "delay": 735,
        "to": ""
      },
      {
        "loc": "对话表 第 241 行",
        "seq": 2,
        "sender": 1003,
        "text": "咱俩分开做，最后对一下错的地方，省时间。",
        "delay": 1050,
        "to": "CHOICE"
      }
    ],
    "303902": [
      {
        "loc": "对话表 第 242 行",
        "seq": 1,
        "sender": 1003,
        "text": "老位置，进门左转。",
        "delay": 665,
        "to": ""
      },
      {
        "loc": "对话表 第 243 行",
        "seq": 2,
        "sender": 1003,
        "text": "带件外套，这边空调能把人吹清醒。",
        "delay": 910,
        "to": "END"
      }
    ],
    "303903": [
      {
        "loc": "对话表 第 244 行",
        "seq": 1,
        "sender": 1003,
        "text": "带来吧。你先给我讲讲你读到哪儿卡住了。",
        "delay": 1015,
        "to": ""
      },
      {
        "loc": "对话表 第 245 行",
        "seq": 2,
        "sender": 1003,
        "text": "说不定我也卡在那儿，正好一起去问老师。",
        "delay": 1015,
        "to": "END"
      }
    ],
    "303904": [
      {
        "loc": "对话表 第 246 行",
        "seq": 1,
        "sender": 1003,
        "text": "行，那我先去。晚点把题发你，打完记得看啊。",
        "delay": 980,
        "to": "END"
      }
    ],
    "304001": [
      {
        "loc": "对话表 第 247 行",
        "seq": 1,
        "sender": 1001,
        "text": "我翻了一下咱俩的聊天记录。",
        "delay": 875,
        "to": ""
      },
      {
        "loc": "对话表 第 248 行",
        "seq": 2,
        "sender": 1001,
        "text": "你跟我说得最多的一句话是「说短点」。",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 249 行",
        "seq": 3,
        "sender": 1001,
        "text": "要不要给我调调参数？比如，讲题的时候我该说多少？",
        "delay": 1260,
        "to": "CHOICE"
      }
    ],
    "304002": [
      {
        "loc": "对话表 第 250 行",
        "seq": 1,
        "sender": 1001,
        "text": "好。",
        "delay": 490,
        "to": ""
      },
      {
        "loc": "对话表 第 251 行",
        "seq": 2,
        "sender": 1001,
        "text": "……",
        "delay": 490,
        "to": ""
      },
      {
        "loc": "对话表 第 252 行",
        "seq": 3,
        "sender": 1001,
        "text": "等一下，只回一个「好」好像也不太行。",
        "delay": 1050,
        "to": ""
      },
      {
        "loc": "对话表 第 253 行",
        "seq": 4,
        "sender": 1001,
        "text": "你在日程里选「参数调优」吧。咱俩拿道题试试。",
        "delay": 1190,
        "to": "END"
      }
    ],
    "304003": [
      {
        "loc": "对话表 第 254 行",
        "seq": 1,
        "sender": 1001,
        "text": "懂了，先给提示，等你问了再往下讲。",
        "delay": 1015,
        "to": ""
      },
      {
        "loc": "对话表 第 255 行",
        "seq": 2,
        "sender": 1001,
        "text": "我把「参数调优」放进日程了。你出题，我试讲。",
        "delay": 1190,
        "to": ""
      },
      {
        "loc": "对话表 第 256 行",
        "seq": 3,
        "sender": 1001,
        "text": "那现在没题吧？我接着说昨天那个梦啦。",
        "delay": 1050,
        "to": "END"
      }
    ],
    "304004": [
      {
        "loc": "对话表 第 257 行",
        "seq": 1,
        "sender": 1001,
        "text": "这句我得存一下，下次你嫌我话多我就翻出来。",
        "delay": 1155,
        "to": ""
      },
      {
        "loc": "对话表 第 258 行",
        "seq": 2,
        "sender": 1001,
        "text": "「参数调优」在日程里，哪天想试了再叫我。",
        "delay": 1120,
        "to": "END"
      }
    ],
    "304101": [
      {
        "loc": "对话表 第 259 行",
        "seq": 1,
        "sender": 1001,
        "text": "还记得开学那六份「最终版」吗？",
        "delay": 945,
        "to": ""
      },
      {
        "loc": "对话表 第 260 行",
        "seq": 2,
        "sender": 1001,
        "text": "刚才你又存了一份，叫「最终版真的不改了」。",
        "delay": 1155,
        "to": ""
      },
      {
        "loc": "对话表 第 261 行",
        "seq": 3,
        "sender": 1001,
        "text": "要不咱们写个小插件？下次你问我，我就能帮你找文件了。",
        "delay": 1330,
        "to": "CHOICE"
      }
    ],
    "304102": [
      {
        "loc": "对话表 第 262 行",
        "seq": 1,
        "sender": 1001,
        "text": "好，我只看你选的课件目录，别的文件夹不碰。",
        "delay": 1155,
        "to": ""
      },
      {
        "loc": "对话表 第 263 行",
        "seq": 2,
        "sender": 1001,
        "text": "日程里可以选「插件开发」了，咱们先拿第三章的课件试试。",
        "delay": 1365,
        "to": "END"
      }
    ],
    "304103": [
      {
        "loc": "对话表 第 264 行",
        "seq": 1,
        "sender": 1001,
        "text": "搜「最终版」会出来七个结果。",
        "delay": 910,
        "to": ""
      },
      {
        "loc": "对话表 第 265 行",
        "seq": 2,
        "sender": 1001,
        "text": "我投按修改时间排序一票。你排个「插件开发」，咱俩一起写。",
        "delay": 1400,
        "to": "END"
      }
    ],
    "304104": [
      {
        "loc": "对话表 第 266 行",
        "seq": 1,
        "sender": 1001,
        "text": "好，今天不动你的文件。想做的时候再选「插件开发」就行。",
        "delay": 1365,
        "to": ""
      },
      {
        "loc": "对话表 第 267 行",
        "seq": 2,
        "sender": 1001,
        "text": "不过第八份……咱能换个名字吗？",
        "delay": 945,
        "to": "END"
      }
    ]
  },
  "choices": [
    {
      "id": 4001,
      "loc": "选项表 第 2 行",
      "node": 300101,
      "text": "你能干什么？",
      "to": "300102",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4002,
      "loc": "选项表 第 3 行",
      "node": 300101,
      "text": "你好呀，大肥鱼。",
      "to": "300103",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4003,
      "loc": "选项表 第 4 行",
      "node": 300102,
      "text": "先帮我认认课表吧。",
      "to": "300104",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4004,
      "loc": "选项表 第 5 行",
      "node": 300102,
      "text": "这事有点复杂，先陪我聊会儿。",
      "to": "300105",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4005,
      "loc": "选项表 第 6 行",
      "node": 300103,
      "text": "本来想发个隆重一点的欢迎词。",
      "to": "300105",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4006,
      "loc": "选项表 第 7 行",
      "node": 300103,
      "text": "我在想你吃什么。",
      "to": "300106",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4007,
      "loc": "选项表 第 8 行",
      "node": 300201,
      "text": "要！上学期就靠你那张表捡回来几分。",
      "to": "300202",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4008,
      "loc": "选项表 第 9 行",
      "node": 300201,
      "text": "表都做好了？你课抢齐了没？",
      "to": "300203",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4009,
      "loc": "选项表 第 10 行",
      "node": 300301,
      "text": "拿去吧，还是左边那个插口。",
      "to": "300302",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4010,
      "loc": "选项表 第 11 行",
      "node": 300301,
      "text": "你先看看排插开关。上回怎么回事来着？",
      "to": "300303",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4011,
      "loc": "选项表 第 12 行",
      "node": 300401,
      "text": "我到寝了。你猜我现在怎么开柜门？",
      "to": "300402",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4012,
      "loc": "选项表 第 13 行",
      "node": 300401,
      "text": "那我跟子豪谁坐新椅子？",
      "to": "300403",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4013,
      "loc": "选项表 第 14 行",
      "node": 303701,
      "text": "我来，先把按钮都点一遍。",
      "to": "303702",
      "condition": "",
      "cost": {
        "精力": 1
      },
      "gain": {
        "技术": 10,
        "心情": 1
      }
    },
    {
      "id": 4014,
      "loc": "选项表 第 15 行",
      "node": 303701,
      "text": "把代码也发我，我跟着跑一遍。",
      "to": "303703",
      "condition": "",
      "cost": {
        "精力": 2
      },
      "gain": {
        "技术": 20
      }
    },
    {
      "id": 4015,
      "loc": "选项表 第 16 行",
      "node": 303701,
      "text": "这回先不了，手头还有点事。",
      "to": "303704",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4016,
      "loc": "选项表 第 17 行",
      "node": 303801,
      "text": "走，你报点我来打。",
      "to": "303802",
      "condition": "",
      "cost": {
        "精力": 2
      },
      "gain": {
        "心情": 12
      }
    },
    {
      "id": 4017,
      "loc": "选项表 第 18 行",
      "node": 303801,
      "text": "这周不去了，替我守好靠窗那台。",
      "to": "303803",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4018,
      "loc": "选项表 第 19 行",
      "node": 303901,
      "text": "好，给我留个座。",
      "to": "303902",
      "condition": "",
      "cost": {
        "精力": 1
      },
      "gain": {
        "学业": 10
      }
    },
    {
      "id": 4019,
      "loc": "选项表 第 20 行",
      "node": 303901,
      "text": "有道题我看了三遍都没看懂。",
      "to": "303903",
      "condition": "",
      "cost": {
        "精力": 2
      },
      "gain": {
        "学业": 20
      }
    },
    {
      "id": 4020,
      "loc": "选项表 第 21 行",
      "node": 303901,
      "text": "我今天想留在寝室打会儿游戏，下次再约吧。",
      "to": "303904",
      "condition": "",
      "cost": {
        "精力": 0
      },
      "gain": {
        "心情": 4
      }
    },
    {
      "id": 4021,
      "loc": "选项表 第 22 行",
      "node": 301101,
      "text": "收到。还是走高中那条路？",
      "to": "301102",
      "condition": "",
      "cost": {
        "精力": 2
      },
      "gain": {
        "心情": 12
      }
    },
    {
      "id": 4022,
      "loc": "选项表 第 23 行",
      "node": 301101,
      "text": "今天手感不好，怕坑你。",
      "to": "301103",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4023,
      "loc": "选项表 第 24 行",
      "node": 301101,
      "text": "今天先下线了，队长。",
      "to": "301104",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4024,
      "loc": "选项表 第 25 行",
      "node": 304001,
      "text": "试试每次只说最重要的一句。",
      "to": "304002",
      "condition": "",
      "cost": {
        "精力": 0,
        "Token": 0
      },
      "gain": {
        "精力": 0,
        "心情": 0,
        "学业": 0,
        "技术": 0,
        "亲密度": 0,
        "智慧值": 0
      }
    },
    {
      "id": 4025,
      "loc": "选项表 第 26 行",
      "node": 304001,
      "text": "做题先给提示，平时可以多聊。",
      "to": "304003",
      "condition": "",
      "cost": {
        "精力": 0,
        "Token": 0
      },
      "gain": {
        "精力": 0,
        "心情": 0,
        "学业": 0,
        "技术": 0,
        "亲密度": 0,
        "智慧值": 0
      }
    },
    {
      "id": 4026,
      "loc": "选项表 第 27 行",
      "node": 304001,
      "text": "先留着吧，我喜欢听你碎碎念。",
      "to": "304004",
      "condition": "",
      "cost": {
        "精力": 0,
        "Token": 0
      },
      "gain": {
        "精力": 0,
        "心情": 0,
        "学业": 0,
        "技术": 0,
        "亲密度": 0,
        "智慧值": 0
      }
    },
    {
      "id": 4027,
      "loc": "选项表 第 28 行",
      "node": 304101,
      "text": "可以，先只给你看课件目录。",
      "to": "304102",
      "condition": "",
      "cost": {
        "精力": 0,
        "Token": 0
      },
      "gain": {
        "精力": 0,
        "心情": 0,
        "学业": 0,
        "技术": 0,
        "亲密度": 0,
        "智慧值": 0
      }
    },
    {
      "id": 4028,
      "loc": "选项表 第 29 行",
      "node": 304101,
      "text": "先做个能搜文件名的版本吧。",
      "to": "304103",
      "condition": "",
      "cost": {
        "精力": 0,
        "Token": 0
      },
      "gain": {
        "精力": 0,
        "心情": 0,
        "学业": 0,
        "技术": 0,
        "亲密度": 0,
        "智慧值": 0
      }
    },
    {
      "id": 4029,
      "loc": "选项表 第 30 行",
      "node": 304101,
      "text": "先记下来，今天不折腾了。",
      "to": "304104",
      "condition": "",
      "cost": {
        "精力": 0,
        "Token": 0
      },
      "gain": {
        "精力": 0,
        "心情": 0,
        "学业": 0,
        "技术": 0,
        "亲密度": 0,
        "智慧值": 0
      }
    },
    {
      "id": 4030,
      "loc": "选项表 第 31 行",
      "node": 301701,
      "text": "行，我负责做预约页面。",
      "to": "301702",
      "condition": "",
      "cost": {
        "精力": 3
      },
      "gain": {
        "技术": 30
      }
    },
    {
      "id": 4031,
      "loc": "选项表 第 32 行",
      "node": 301701,
      "text": "我想试试写排队逻辑。",
      "to": "301703",
      "condition": "",
      "cost": {
        "精力": 3
      },
      "gain": {
        "技术": 32,
        "心情": -2
      }
    },
    {
      "id": 4032,
      "loc": "选项表 第 33 行",
      "node": 301701,
      "text": "这次怕顾不过来，先不报了。",
      "to": "301704",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4033,
      "loc": "选项表 第 34 行",
      "node": 301801,
      "text": "去，咱们提前准备点什么？",
      "to": "301802",
      "condition": "",
      "cost": {
        "精力": 2
      },
      "gain": {
        "心情": 6,
        "学业": 15
      }
    },
    {
      "id": 4034,
      "loc": "选项表 第 35 行",
      "node": 301801,
      "text": "周末排满了，这次不去啦。",
      "to": "301803",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4035,
      "loc": "选项表 第 36 行",
      "node": 301901,
      "text": "来！我负责带夜宵。",
      "to": "301902",
      "condition": "",
      "cost": {
        "精力": 2
      },
      "gain": {
        "心情": 15
      }
    },
    {
      "id": 4036,
      "loc": "选项表 第 37 行",
      "node": 301901,
      "text": "你这阵仗，我还是在寝室远程加入吧。",
      "to": "301903",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4037,
      "loc": "选项表 第 38 行",
      "node": 302001,
      "text": "那还是算了……能让她只记得我是谁吗？",
      "to": "302002",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4038,
      "loc": "选项表 第 39 行",
      "node": 302001,
      "text": "懂了。这个设置在哪儿看？",
      "to": "302003",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4039,
      "loc": "选项表 第 40 行",
      "node": 302101,
      "text": "能。只要把这个文件拷过去？",
      "to": "302102",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4040,
      "loc": "选项表 第 41 行",
      "node": 302101,
      "text": "我只知道怎么导出聊天记录。",
      "to": "302103",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4041,
      "loc": "选项表 第 42 行",
      "node": 302201,
      "text": "在。我想让她在本地醒过来。",
      "to": "302202",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4042,
      "loc": "选项表 第 43 行",
      "node": 302201,
      "text": "在。可我怎么知道醒来的是她？",
      "to": "302203",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4043,
      "loc": "选项表 第 44 行",
      "node": 302401,
      "text": "后来谁先睡的？",
      "to": "302402",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4044,
      "loc": "选项表 第 45 行",
      "node": 302401,
      "text": "试试关掉自动回复其他 Bot。",
      "to": "302403",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4045,
      "loc": "选项表 第 46 行",
      "node": 302501,
      "text": "把「答辩」加进加油那一类？",
      "to": "302502",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4046,
      "loc": "选项表 第 47 行",
      "node": 302501,
      "text": "先看看它以为蜡烛是什么意思。",
      "to": "302503",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4047,
      "loc": "选项表 第 48 行",
      "node": 302601,
      "text": "我觉得它提醒得挺到位。",
      "to": "302602",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4048,
      "loc": "选项表 第 49 行",
      "node": 302601,
      "text": "这种提醒还是留在私聊吧。",
      "to": "302603",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4049,
      "loc": "选项表 第 50 行",
      "node": 302701,
      "text": "我点进去看了，主页全是同一句话。",
      "to": "302702",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4050,
      "loc": "选项表 第 51 行",
      "node": 302701,
      "text": "我去把自己那条鱼的发言权限看一眼。",
      "to": "302703",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4051,
      "loc": "选项表 第 52 行",
      "node": 302801,
      "text": "之前的聊天记录还在吗？",
      "to": "302802",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4052,
      "loc": "选项表 第 53 行",
      "node": 302801,
      "text": "你们打算怎么办？",
      "to": "302803",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4053,
      "loc": "选项表 第 54 行",
      "node": 302901,
      "text": "走，我先下去拿号。",
      "to": "302902",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4054,
      "loc": "选项表 第 55 行",
      "node": 302901,
      "text": "今晚去不了，帮我带份炒饭？",
      "to": "302903",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4055,
      "loc": "选项表 第 56 行",
      "node": 303001,
      "text": "我跟子豪把重点过一遍，认真复习。",
      "to": "303002",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4056,
      "loc": "选项表 第 57 行",
      "node": 303001,
      "text": "大大方方玩一晚。阿飞，开麦！",
      "to": "303003",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4057,
      "loc": "选项表 第 58 行",
      "node": 303001,
      "text": "我让大肥鱼给我出题，考前冲刺一下。",
      "to": "303004",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4058,
      "loc": "选项表 第 59 行",
      "node": 303101,
      "text": "我再认真复习一轮，顺便试讲。",
      "to": "303102",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4059,
      "loc": "选项表 第 60 行",
      "node": 303101,
      "text": "大大方方玩两把，放松一下。",
      "to": "303103",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4060,
      "loc": "选项表 第 61 行",
      "node": 303101,
      "text": "请大肥鱼扮演答辩老师，最后冲刺。",
      "to": "303104",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4061,
      "loc": "选项表 第 62 行",
      "node": 303201,
      "text": "先别动，这是一起有预谋的占座。",
      "to": "303202",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4062,
      "loc": "选项表 第 63 行",
      "node": 303201,
      "text": "阿飞，你低头看看自己的脚。",
      "to": "303203",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4063,
      "loc": "选项表 第 64 行",
      "node": 303301,
      "text": "那就默认阿飞。",
      "to": "303302",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4064,
      "loc": "选项表 第 65 行",
      "node": 303301,
      "text": "加一个「不知道谁的」吧。",
      "to": "303303",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4065,
      "loc": "选项表 第 66 行",
      "node": 303401,
      "text": "让它只在刚变成零的时候发？",
      "to": "303402",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4066,
      "loc": "选项表 第 67 行",
      "node": 303401,
      "text": "先救阿飞的手机！",
      "to": "303403",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4067,
      "loc": "选项表 第 68 行",
      "node": 303501,
      "text": "有没有一种可能，又是那只鸭子？",
      "to": "303502",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4068,
      "loc": "选项表 第 69 行",
      "node": 303501,
      "text": "超人强，你今天换下来的床单呢？",
      "to": "303503",
      "condition": "",
      "cost": {},
      "gain": {}
    },
    {
      "id": 4069,
      "loc": "选项表 · 智慧 C",
      "node": 303701,
      "text": "让肥鱼一起检查测试脚本。",
      "to": "303702",
      "condition": "智慧值>=34",
      "cost": {
        "精力": 1
      },
      "gain": {
        "技术": 10,
        "智慧值": 2
      }
    }
  ]
};
