(() => {
  const widget = document.querySelector("[data-daily-decoration]");
  const doodleImage = document.querySelector("[data-doodle-image]");
  if (!widget || !doodleImage) return;

  const timeZone = "Asia/Shanghai";
  const root = document.documentElement;
  const icon = widget.querySelector("[data-decoration-icon]");
  const kicker = widget.querySelector("[data-decoration-kicker]");
  const title = widget.querySelector("[data-decoration-title]");
  const meta = widget.querySelector("[data-decoration-meta]");
  const now = new Date();
  const localFormatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  });
  const localParts = Object.fromEntries(
    localFormatter.formatToParts(now).map(({ type, value }) => [type, value])
  );
  const year = Number(localParts.year);
  const month = Number(localParts.month);
  const day = Number(localParts.day);
  const hour = Number(localParts.hour);
  const dayDate = new Date(Date.UTC(year, month - 1, day, 12));
  const dayNumber = Math.floor(Date.UTC(year, month - 1, day) / 86400000);
  const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const dateKeyFromDate = (date) => {
    const dateYear = date.getUTCFullYear();
    const dateMonth = String(date.getUTCMonth() + 1).padStart(2, "0");
    const dateDay = String(date.getUTCDate()).padStart(2, "0");
    return `${dateYear}-${dateMonth}-${dateDay}`;
  };

  const getNthWeekday = (dateMonth, weekday, occurrence) => {
    const firstWeekday = new Date(Date.UTC(year, dateMonth - 1, 1, 12)).getUTCDay();
    return 1 + ((weekday - firstWeekday + 7) % 7) + (occurrence - 1) * 7;
  };

  const eventList = [];
  const addEvent = (event) => {
    eventList.push(event);
  };

  const fixedEvents = [
    [1, 1, "元旦", "🎆", "新一年的第一天", 90, "#f2a05a"],
    [2, 14, "情人节", "💝", "把一点甜蜜留给今天", 70, "#f18478"],
    [3, 8, "国际妇女节", "🌷", "致敬每一份力量与温柔", 80, "#e7898f"],
    [3, 12, "中国植树节", "🌱", "为春天种下一点绿色", 75, "#a9c875"],
    [3, 17, "圣帕特里克节", "☘️", "今天营地多一点幸运", 60, "#80bc79"],
    [4, 1, "愚人节", "🤡", "允许今天有一点小玩笑", 55, "#e6bd68"],
    [4, 22, "世界地球日", "🌍", "给这颗蓝色星球一点关心", 75, "#77b8c2"],
    [4, 23, "世界读书日", "📚", "翻开一本书，点亮一段旅程", 65, "#b8a2dc"],
    [5, 1, "国际劳动节", "🧰", "向认真生活的人致意", 75, "#f2a05a"],
    [5, 4, "中国青年节", "🚩", "愿好奇与勇气一直在线", 70, "#e87958"],
    [5, 12, "国际护士节", "🩺", "感谢每一份守护", 60, "#8bc4c1"],
    [6, 1, "国际儿童节", "🪁", "把世界留一点给想象力", 75, "#f0ca6c"],
    [6, 5, "世界环境日", "🌿", "照看自然，也照看未来", 70, "#86b96b"],
    [9, 8, "国际扫盲日", "✏️", "每一个新知都值得庆祝", 55, "#d5b66d"],
    [9, 10, "中国教师节", "🍎", "谢谢那些点亮道路的人", 75, "#e7898f"],
    [9, 21, "国际和平日", "🕊️", "愿安宁落在每一个角落", 65, "#9cbce0"],
    [10, 1, "中国国庆日", "🎇", "今天为家国与团圆点灯", 95, "#ee8052"],
    [10, 4, "世界动物日", "🐾", "给小动物一个温柔的拥抱", 60, "#d5ad79"],
    [10, 5, "世界教师日", "📖", "向传递知识的人致意", 55, "#b8a2dc"],
    [10, 31, "万圣节", "🎃", "今晚营地有一点神秘", 85, "#f28a45"],
    [11, 1, "亡灵节", "💀", "用色彩记住爱与思念", 60, "#e68c5c"],
    [11, 2, "亡灵节", "🌼", "把思念摆成一束花", 60, "#e6bd68"],
    [11, 11, "光棍节", "✨", "一个人的营地也很热闹", 70, "#dfaa76"],
    [12, 1, "世界艾滋病日", "🎗️", "多一点理解与关怀", 55, "#d86e6e"],
    [12, 10, "世界人权日", "🕯️", "尊重与尊严属于每一个人", 60, "#e0bf79"],
    [12, 24, "平安夜", "🕯️", "让营火陪你等一个温暖夜晚", 80, "#83b4a1"],
    [12, 25, "圣诞节", "🎄", "愿今天有礼物，也有团聚", 90, "#76ae76"],
    [12, 26, "节礼日", "🎁", "把节日的温暖继续分享", 55, "#e3bf72"],
    [12, 31, "跨年夜", "🎇", "为这一年的故事收个尾", 85, "#f2a05a"],
  ];

  for (const [eventMonth, eventDay, name, emoji, description, priority, accent] of fixedEvents) {
    if (month === eventMonth && day === eventDay) {
      addEvent({ name, emoji, description, priority, accent, kind: "holiday" });
    }
  }

  const dateForMonth = (dateMonth, dateDay) =>
    new Date(Date.UTC(year, dateMonth - 1, dateDay, 12));

  const easterSunday = (targetYear) => {
    const a = targetYear % 19;
    const b = Math.floor(targetYear / 100);
    const c = targetYear % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const monthNumber = Math.floor((h + l - 7 * m + 114) / 31);
    const dayNumberOfMonth = ((h + l - 7 * m + 114) % 31) + 1;
    return dateForMonth(monthNumber, dayNumberOfMonth);
  };

  const easter = easterSunday(year);
  const easterKey = dateKeyFromDate(easter);
  if (dateKey === dateKeyFromDate(new Date(easter.getTime() - 2 * 86400000))) {
    addEvent({ name: "耶稣受难日", emoji: "🕊️", description: "复活节前的纪念日", priority: 65, accent: "#b8a2dc", kind: "holiday" });
  }
  if (dateKey === dateKeyFromDate(new Date(easter.getTime() - 46 * 86400000))) {
    addEvent({ name: "圣灰星期三", emoji: "🕯️", description: "复活节前的宁静时刻", priority: 50, accent: "#b8a2dc", kind: "holiday" });
  }
  if (dateKey === easterKey) {
    addEvent({ name: "复活节", emoji: "🐣", description: "春天与新生的节日", priority: 85, accent: "#e6bd68", kind: "holiday" });
  }

  const recurringEvents = [
    [5, 0, 2, "母亲节", "💐", "把感谢说给重要的人听", 75, "#e7898f"],
    [6, 0, 3, "父亲节", "🧢", "记得给家人一个拥抱", 75, "#80a4c5"],
    [11, 4, 4, "感恩节", "🦃", "为值得珍惜的人与事道谢", 75, "#d99562"],
  ];

  for (const [eventMonth, weekday, occurrence, name, emoji, description, priority, accent] of recurringEvents) {
    if (month === eventMonth && day === getNthWeekday(eventMonth, weekday, occurrence)) {
      addEvent({ name, emoji, description, priority, accent, kind: "holiday" });
    }
  }

  if (month === 11 && day === getNthWeekday(11, 4, 4) + 1) {
    addEvent({ name: "黑色星期五", emoji: "🛍️", description: "感恩节后的购物日", priority: 45, accent: "#d99562", kind: "holiday" });
  }

  const solarTerms = [
    ["小寒", "☃️", "寒意渐深，记得添一件衣裳"],
    ["大寒", "❄️", "一年中最冷的时节，围着营火取暖"],
    ["立春", "🌱", "春天启程，种下新的念头"],
    ["雨水", "🌧️", "春雨落下，万物慢慢苏醒"],
    ["惊蛰", "🐛", "春雷唤醒大地，出门听听自然"],
    ["春分", "🌷", "昼夜平分，春意正好"],
    ["清明", "🪷", "踏青时节，记得照看思念"],
    ["谷雨", "🌦️", "春雨润物，适合播种期待"],
    ["立夏", "🍃", "夏天开场，准备好新的冒险"],
    ["小满", "🌾", "万物渐满，留一点空间给期待"],
    ["芒种", "🌱", "忙着播种，也别忘了照料自己"],
    ["夏至", "☀️", "白昼最长，适合出门探险"],
    ["小暑", "🪭", "暑气初来，给自己一阵凉风"],
    ["大暑", "🌞", "盛夏正浓，记得补水休息"],
    ["立秋", "🍂", "秋天启程，听风换了方向"],
    ["处暑", "🍃", "暑气渐退，夜风开始清凉"],
    ["白露", "💧", "露水微凉，看看清晨的草叶"],
    ["秋分", "🍁", "昼夜平分，收藏一片秋色"],
    ["寒露", "🌫️", "寒意渐起，添衣也添一盏灯"],
    ["霜降", "🧊", "秋深霜降，营火正合时宜"],
    ["立冬", "🧣", "冬天开场，准备好热茶与故事"],
    ["小雪", "🌨️", "初雪将至，听听冬天的脚步"],
    ["大雪", "❄️", "雪意渐浓，留一串脚印回家"],
    ["冬至", "🥟", "围炉团圆，记得吃点热乎的"],
  ];

  const solarLongitude = (timestamp) => {
    const julianDay = timestamp / 86400000 + 2440587.5;
    const centuries = (julianDay - 2451545) / 36525;
    const meanLongitude = (280.46646 + centuries * (36000.76983 + 0.0003032 * centuries)) % 360;
    const meanAnomaly = (357.52911 + centuries * (35999.05029 - 0.0001537 * centuries)) * (Math.PI / 180);
    const equationOfCenter =
      Math.sin(meanAnomaly) * (1.914602 - centuries * (0.004817 + 0.000014 * centuries)) +
      Math.sin(2 * meanAnomaly) * (0.019993 - 0.000101 * centuries) +
      Math.sin(3 * meanAnomaly) * 0.000289;
    const omega = (125.04 - 1934.136 * centuries) * (Math.PI / 180);
    const apparentLongitude = meanLongitude + equationOfCenter - 0.00569 - 0.00478 * Math.sin(omega);
    return (apparentLongitude % 360 + 360) % 360;
  };

  const solarTermDate = (targetLongitude, startTime, endTime) => {
    let low = startTime;
    let high = endTime;
    const target = targetLongitude % 360;
    for (let iteration = 0; iteration < 40; iteration += 1) {
      const midpoint = (low + high) / 2;
      const angle = solarLongitude(midpoint);
      const difference = (angle - target + 540) % 360 - 180;
      if (difference >= 0) high = midpoint;
      else low = midpoint;
    }
    return (low + high) / 2;
  };

  const solarTermDateFormatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const solarTermDateKey = (timestamp) => {
    const parts = Object.fromEntries(
      solarTermDateFormatter.formatToParts(new Date(timestamp)).map(({ type, value }) => [type, value])
    );
    return `${parts.year}-${parts.month}-${parts.day}`;
  };

  let nextTerm = 0;
  let previousTime = Date.UTC(year, 0, 1) - 86400000;
  let previousRawLongitude = solarLongitude(previousTime);
  let previousLongitude = previousRawLongitude;
  const solarTermEnd = Date.UTC(year + 1, 0, 2);
  for (let currentTime = previousTime + 6 * 3600000; currentTime <= solarTermEnd; currentTime += 6 * 3600000) {
    const currentRawLongitude = solarLongitude(currentTime);
    const currentLongitude = previousLongitude + (currentRawLongitude - previousRawLongitude + 360) % 360;
    while (nextTerm < solarTerms.length && 285 + nextTerm * 15 <= currentLongitude) {
      const termTime = solarTermDate(285 + nextTerm * 15, previousTime, currentTime);
      if (solarTermDateKey(termTime) === dateKey) {
        const [name, emoji, description] = solarTerms[nextTerm];
        addEvent({ name, emoji, description, priority: 72, accent: "#83b4a1", kind: "solar-term" });
      }
      nextTerm += 1;
    }
    previousTime = currentTime;
    previousRawLongitude = currentRawLongitude;
    previousLongitude = currentLongitude;
  }

  const calendarParts = (locale, calendar) => {
    const formatter = new Intl.DateTimeFormat(locale, {
      timeZone,
      month: "numeric",
      day: "numeric",
    });
    if (formatter.resolvedOptions().calendar !== calendar) return null;
    return Object.fromEntries(
      formatter.formatToParts(dayDate).map(({ type, value }) => [type, value])
    );
  };

  const chineseDate = calendarParts("en-u-ca-chinese", "chinese");
  if (chineseDate) {
    const lunarMonth = Number.parseInt(chineseDate.month, 10);
    const lunarDay = Number(chineseDate.day);
    const isLeapMonth = /bis/i.test(chineseDate.month);
    const nextLunarDate = Object.fromEntries(
      new Intl.DateTimeFormat("en-u-ca-chinese", {
        timeZone,
        month: "numeric",
        day: "numeric",
      }).formatToParts(new Date(dayDate.getTime() + 86400000)).map(({ type, value }) => [type, value])
    );

    if (!isLeapMonth) {
      const chineseEvents = [
        [1, 1, "春节", "🧧", "农历新年，营地换上新装", 100, "#e76d50"],
        [1, 15, "元宵节", "🏮", "灯火映夜，团圆在身边", 90, "#f2a05a"],
        [2, 2, "龙抬头", "🐉", "春回大地，万物抬头", 65, "#80bc79"],
        [5, 5, "端午节", "🐲", "粽叶飘香，也别忘了休息", 90, "#80bc79"],
        [7, 7, "七夕", "💌", "把心意写成一封小小的信", 80, "#e7898f"],
        [7, 15, "中元节", "🪷", "以一盏灯寄托思念", 60, "#b8a2dc"],
        [8, 15, "中秋节", "🌕", "今晚的月亮属于团圆", 95, "#e6bd68"],
        [9, 9, "重阳节", "🍂", "登高望远，问候长辈", 70, "#d99562"],
        [12, 8, "腊八节", "🥣", "一碗热粥，开启年末时光", 65, "#d99562"],
        [12, 23, "北方小年", "🧨", "扫尘备年，迎接新春", 65, "#e76d50"],
        [12, 24, "南方小年", "🧨", "扫尘备年，迎接新春", 65, "#e76d50"],
      ];

      for (const [eventMonth, eventDay, name, emoji, description, priority, accent] of chineseEvents) {
        if (lunarMonth === eventMonth && lunarDay === eventDay) {
          addEvent({ name, emoji, description, priority, accent, kind: "lunar" });
        }
      }
    }

    if (nextLunarDate.month === "1" && nextLunarDate.day === "1") {
      addEvent({ name: "除夕", emoji: "🧨", description: "围炉守岁，准备迎接新年", priority: 98, accent: "#e76d50", kind: "lunar" });
    }
  }

  const islamicDate = calendarParts("en-u-ca-islamic-umalqura", "islamic-umalqura");
  if (islamicDate) {
    const islamicMonth = Number.parseInt(islamicDate.month, 10);
    const islamicDay = Number(islamicDate.day);
    const islamicEvents = [
      [9, 1, "斋月开始", "🌙", "进入斋月，愿平安与祝福相伴", 72, "#83b4a1"],
      [10, 1, "开斋节", "🌙", "斋月结束，欢庆团聚", 88, "#83b4a1"],
      [12, 10, "古尔邦节", "🐑", "分享与团聚的节日", 82, "#80bc79"],
    ];
    for (const [eventMonth, eventDay, name, emoji, description, priority, accent] of islamicEvents) {
      if (islamicMonth === eventMonth && islamicDay === eventDay) {
        addEvent({ name, emoji, description, priority, accent, kind: "holiday" });
      }
    }
  }

  const hebrewDate = calendarParts("en-u-ca-hebrew", "hebrew");
  if (hebrewDate) {
    const hebrewMonth = hebrewDate.month.toLowerCase();
    const hebrewDay = Number(hebrewDate.day);
    if ((hebrewMonth === "tishri" || hebrewMonth === "tishrei") && hebrewDay === 1) {
      addEvent({ name: "犹太新年", emoji: "🍎", description: "愿新的一年甜美平安", priority: 76, accent: "#e6bd68", kind: "holiday" });
    }
    if ((hebrewMonth === "tishri" || hebrewMonth === "tishrei") && hebrewDay === 10) {
      addEvent({ name: "赎罪日", emoji: "🕯️", description: "静心回望与祝愿", priority: 74, accent: "#b8a2dc", kind: "holiday" });
    }
    if (hebrewMonth === "kislev" && hebrewDay === 25) {
      addEvent({ name: "光明节", emoji: "🕎", description: "点亮节日的第一盏灯", priority: 74, accent: "#80a4c5", kind: "holiday" });
    }
  }

  const seasons = [
    { id: "spring", label: "春季", months: [3, 4, 5], accent: "#a9c875" },
    { id: "summer", label: "夏季", months: [6, 7, 8], accent: "#f2a05a" },
    { id: "autumn", label: "秋季", months: [9, 10, 11], accent: "#d99562" },
    { id: "winter", label: "冬季", months: [12, 1, 2], accent: "#80a4c5" },
  ];
  const season = seasons.find((item) => item.months.includes(month));
  const timePeriod = hour < 5
    ? "深夜"
    : hour < 10
      ? "清晨"
      : hour < 17
        ? "白昼"
        : hour < 20
          ? "黄昏"
          : "夜晚";

  const everydayDecorations = {
    spring: [
      ["🌸", "樱花巡游", "风里有春天的信号"],
      ["🌱", "新芽观察", "给新的念头一点空间"],
      ["🦋", "蝴蝶来访", "今天适合慢慢散步"],
      ["☔", "春雨日记", "听雨落在帐篷顶上"],
    ],
    summer: [
      ["🍉", "西瓜补给站", "为夏日探险补充能量"],
      ["🌊", "海风来信", "把烦恼交给风带走"],
      ["🪲", "萤火巡游", "晚一点也没关系"],
      ["☀️", "晴空探索", "抬头看看今天的天空"],
    ],
    autumn: [
      ["🍂", "落叶寻路", "沿着金色小径走走"],
      ["🌰", "栗子补给", "收集秋天的好味道"],
      ["🌕", "月光露营", "今晚适合抬头看月亮"],
      ["🍁", "枫叶邮局", "给远方寄一张明信片"],
    ],
    winter: [
      ["❄️", "雪夜营火", "围着火光说说话"],
      ["☕", "热可可时间", "慢下来就是今天的任务"],
      ["🌲", "松林巡逻", "冬天也有安静的绿意"],
      ["✨", "星空守夜", "把一个愿望交给星星"],
    ],
  };

  const artworkByEvent = {
    元旦: "fireworks",
    情人节: "heart",
    国际妇女节: "spring",
    中国植树节: "spring",
    圣帕特里克节: "spring",
    世界地球日: "earth",
    世界读书日: "book",
    国际劳动节: "harvest",
    中国青年节: "kite",
    国际护士节: "spring",
    国际儿童节: "kite",
    世界环境日: "earth",
    国际扫盲日: "book",
    中国教师节: "book",
    国际和平日: "peace",
    中国国庆日: "fireworks",
    世界动物日: "spring",
    世界教师日: "book",
    万圣节: "pumpkin",
    亡灵节: "marigold",
    光棍节: "fireworks",
    世界艾滋病日: "ribbon",
    世界人权日: "peace",
    平安夜: "christmas-tree",
    圣诞节: "christmas-tree",
    节礼日: "christmas-tree",
    跨年夜: "fireworks",
    复活节: "easter",
    春节: "lanterns",
    除夕: "lanterns",
    元宵节: "lanterns",
    北方小年: "lanterns",
    南方小年: "lanterns",
    端午节: "dragon-boat",
    七夕: "heart",
    中秋节: "moon-rabbit",
    清明: "kite",
    感恩节: "harvest",
    斋月开始: "crescent",
    开斋节: "crescent",
    古尔邦节: "crescent",
    犹太新年: "apple",
    赎罪日: "candle",
    光明节: "menorah",
  };

  const artworkByEmoji = {
    "🎆": "fireworks",
    "🎇": "fireworks",
    "💝": "heart",
    "💌": "heart",
    "🌷": "spring",
    "🌱": "spring",
    "☘️": "spring",
    "🤡": "kite",
    "🌍": "earth",
    "📚": "book",
    "🧰": "harvest",
    "🚩": "kite",
    "🩺": "ribbon",
    "🪁": "kite",
    "🌿": "earth",
    "✏️": "book",
    "🍎": "apple",
    "🕊️": "peace",
    "🐾": "spring",
    "📖": "book",
    "🎃": "pumpkin",
    "💀": "marigold",
    "🌼": "marigold",
    "🎗️": "ribbon",
    "🕯️": "candle",
    "🎄": "christmas-tree",
    "🎁": "christmas-tree",
    "🐣": "easter",
    "🧧": "lanterns",
    "🏮": "lanterns",
    "🐉": "dragon-boat",
    "🐲": "dragon-boat",
    "🪷": "marigold",
    "🌕": "moon-rabbit",
    "🍂": "autumn",
    "🍁": "autumn",
    "🥣": "harvest",
    "🧨": "lanterns",
    "🌙": "crescent",
    "🐑": "crescent",
    "🕎": "menorah",
    "❄️": "winter",
    "☃️": "winter",
  };

  let selectedEvent;
  if (eventList.length > 0) {
    const topPriority = Math.max(...eventList.map((event) => event.priority));
    const strongestEvents = eventList.filter((event) => event.priority === topPriority);
    selectedEvent = strongestEvents[dayNumber % strongestEvents.length];
    kicker.textContent = `今日节日 · ${season.label} · ${timePeriod}`;
  } else {
    const options = everydayDecorations[season.id];
    const [emoji, name, description] = options[dayNumber % options.length];
    selectedEvent = { emoji, name, description, accent: season.accent, kind: "daily" };
    kicker.textContent = `${season.label}营地 · ${timePeriod}`;
  }

  icon.textContent = "✦";
  title.textContent = selectedEvent.name;
  meta.textContent = selectedEvent.description;
  const artwork = artworkByEvent[selectedEvent.name] ||
    (selectedEvent.kind === "daily" ? season.id : artworkByEmoji[selectedEvent.emoji] || season.id);
  doodleImage.src = `${doodleImage.dataset.doodleBase}${artwork}.svg`;
  doodleImage.dataset.artwork = artwork;
  widget.setAttribute(
    "aria-label",
    `${kicker.textContent}：${selectedEvent.name}。${selectedEvent.description}`
  );
  widget.style.setProperty("--doodle-accent", selectedEvent.accent || season.accent);
  widget.dataset.kind = selectedEvent.kind;
  root.dataset.season = season.id;
  root.dataset.timePeriod = timePeriod;
  widget.dataset.date = dateKey;
})();
