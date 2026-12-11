(() => {
  const widget = document.querySelector("[data-daily-decoration]");
  const doodleImage = document.querySelector("[data-doodle-image]");
  const secondaryDoodleImage = document.querySelector("[data-secondary-doodle-image]");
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
  const addFestivalDay = (festival, dayIndex) => {
    const decoration = festival.days[dayIndex];
    if (!decoration) return;
    addEvent({
      ...decoration,
      priority: festival.priority,
      accent: festival.accent,
      kind: "festival-window",
      periodLabel: `${festival.label} · 第${dayIndex + 1}/${festival.days.length}天`,
      festivalDay: dayIndex + 1,
      festivalDuration: festival.days.length,
    });
  };
  const addFestivalRange = (festival, firstDayNumber) =>
    addFestivalDay(festival, dayNumber - firstDayNumber);
  const ordinalFor = (dateYear, dateMonth, dateDay) =>
    Math.floor(Date.UTC(dateYear, dateMonth - 1, dateDay) / 86400000);
  const ordinalFromDateKey = (key) =>
    key ? Math.floor(Date.parse(`${key}T00:00:00Z`) / 86400000) : Number.NaN;

  const springFestival = {
    label: "春节",
    priority: 140,
    accent: "#e76d50",
    days: [
      { name: "春节 · 除夕守岁", artwork: "firecrackers", description: "围炉守岁，等新年的第一声问候" },
      { name: "春节 · 初一纳福", artwork: "lanterns", description: "新岁启封，愿今天有好兆头" },
      { name: "春节 · 初二团圆", artwork: "red-envelope", description: "把祝福和思念带去亲友家" },
      { name: "春节 · 初三春游", artwork: "kite", description: "到户外走走，接住春天的风" },
      { name: "春节 · 初四迎福", artwork: "fortune-knot", description: "把好运打个结，留在身边" },
      { name: "春节 · 初五迎财", artwork: "dumplings", description: "咬开饺子，迎接新一年的丰盛" },
      { name: "春节 · 初六开市", artwork: "tangerine", description: "带着好彩头，慢慢恢复日常" },
      { name: "春节 · 初七人日", artwork: "lion-dance", description: "祝每一个认真生活的人生日快乐" },
      { name: "春节 · 初八开年", artwork: "spring-couplet", description: "把新的愿望写下来，贴进生活里" },
      { name: "春节 · 初九春行", artwork: "plum-blossom", description: "循着梅香走一小段春日山路" },
      { name: "春节 · 初十花开", artwork: "spring", description: "新芽舒展，新的计划也慢慢发芽" },
      { name: "春节 · 十一小聚", artwork: "family-dinner", description: "再和喜欢的人坐下来吃顿饭" },
      { name: "春节 · 十二甜年", artwork: "rice-cake", description: "留一点甜，给忙碌的新一年" },
      { name: "春节 · 十三备灯", artwork: "fireworks", description: "把灯点亮，元宵的脚步近了" },
      { name: "春节 · 十四望月", artwork: "moon-rabbit", description: "月亮渐圆，团圆的心意也渐满" },
      { name: "元宵节 · 灯火团圆", artwork: "dragon-dance", description: "灯火映着笑脸，为新春画上圆满句点" },
    ],
  };
  const nationalWeek = {
    label: "国庆假期",
    priority: 135,
    accent: "#ee8052",
    days: [
      { name: "国庆 · 山河同庆", artwork: "flag", description: "为今天的山河与团圆点亮一束光" },
      { name: "国庆 · 烟火之夜", artwork: "fireworks", description: "抬头看看夜空里的祝福" },
      { name: "国庆 · 远方来信", artwork: "kite", description: "把脚步交给一条没走过的路" },
      { name: "国庆 · 秋日丰收", artwork: "harvest", description: "收藏秋天，也收藏一路的风景" },
      { name: "国庆 · 绿色家园", artwork: "earth", description: "给熟悉的土地一点温柔" },
      { name: "国庆 · 书与远方", artwork: "book", description: "让故事陪你去更远的地方" },
      { name: "国庆 · 平安归营", artwork: "peace", description: "旅途收尾，平安回到自己的小窝" },
    ],
  };
  const laborWeek = {
    label: "劳动节假期",
    priority: 125,
    accent: "#d99562",
    days: [
      { name: "劳动节 · 认真生活", artwork: "harvest", description: "向每一份踏实的付出致意" },
      { name: "劳动节 · 放松一下", artwork: "kite", description: "今天也可以什么都不赶" },
      { name: "劳动节 · 灵感补给", artwork: "book", description: "给喜欢的事留一段完整时间" },
      { name: "劳动节 · 绿色散步", artwork: "earth", description: "去户外呼吸一点新鲜空气" },
      { name: "劳动节 · 春日收尾", artwork: "spring", description: "把假期的好心情装进行囊" },
    ],
  };
  const qingmingBreak = {
    label: "清明时节",
    priority: 122,
    accent: "#83b4a1",
    days: [
      { name: "清明时节 · 踏青", artwork: "kite", description: "趁春光正好，去郊外走一走" },
      { name: "清明 · 追思与新生", artwork: "spring", description: "记住来处，也看看正在生长的春天" },
      { name: "清明时节 · 春归", artwork: "earth", description: "带着安静的心情回到日常" },
    ],
  };
  const dragonBoatBreak = {
    label: "端午假期",
    priority: 130,
    accent: "#80bc79",
    days: [
      { name: "端午假期 · 龙舟竞渡", artwork: "river-race", description: "听鼓声起，和夏天一起出发" },
      { name: "端午节 · 粽叶飘香", artwork: "zongzi", description: "拆开粽叶，也拆一份家乡的味道" },
      { name: "端午假期 · 水上清风", artwork: "dragon-boat", description: "把假期的清凉留到最后一天" },
    ],
  };
  const midAutumnBreak = {
    label: "中秋假期",
    priority: 132,
    accent: "#e6bd68",
    days: [
      { name: "中秋假期 · 灯影", artwork: "lanterns", description: "把一盏灯留给晚归的人" },
      { name: "中秋节 · 月下团圆", artwork: "moon-rabbit", description: "月亮升起来，团圆就在身边" },
      { name: "中秋假期 · 桂香", artwork: "harvest", description: "带着月饼香和好心情慢慢返程" },
    ],
  };
  const newYearBreak = {
    label: "新年假期",
    priority: 132,
    accent: "#f2a05a",
    days: [
      { name: "跨年夜 · 倒数时刻", artwork: "fireworks", description: "为走过的日子，也为新的愿望举杯" },
      { name: "元旦 · 新篇开始", artwork: "book", description: "翻开新一页，按自己的节奏书写" },
      { name: "新年假期 · 慢慢启程", artwork: "kite", description: "带着轻松的心情走向新一年" },
    ],
  };
  const christmasBreak = {
    label: "圣诞假期",
    priority: 130,
    accent: "#83b4a1",
    days: [
      { name: "平安夜 · 营火微光", artwork: "candle", description: "留一盏灯，等平安与好消息" },
      { name: "圣诞节 · 林间来信", artwork: "christmas-tree", description: "愿今天有礼物，也有团聚" },
      { name: "节礼日 · 分享温暖", artwork: "gift", description: "把节日收到的温柔继续传出去" },
    ],
  };
  const easterBreak = {
    label: "复活节周末",
    priority: 130,
    accent: "#e6bd68",
    days: [
      { name: "复活节周末 · 静心", artwork: "candle", description: "在春日里留一段安静的时间" },
      { name: "复活节周末 · 彩蛋", artwork: "easter", description: "找找藏在草地里的小惊喜" },
      { name: "复活节 · 新芽", artwork: "spring", description: "庆祝新生，也庆祝重新出发" },
      { name: "复活节周末 · 春游", artwork: "kite", description: "把假期最后一天交给春风" },
    ],
  };
  const thanksgivingBreak = {
    label: "感恩节假期",
    priority: 125,
    accent: "#d99562",
    days: [
      { name: "感恩节 · 丰收餐桌", artwork: "harvest", description: "为食物、家人和陪伴道一声谢" },
      { name: "感恩节假期 · 甜蜜", artwork: "apple", description: "把感谢说给重要的人听" },
      { name: "感恩节假期 · 分享", artwork: "heart", description: "把多出来的一份温暖分给别人" },
      { name: "感恩节假期 · 归途", artwork: "earth", description: "收好回忆，平安回到日常" },
    ],
  };
  const dayOfTheDeadBreak = {
    label: "亡灵节",
    priority: 125,
    accent: "#e68c5c",
    days: [
      { name: "亡灵节 · 花径", artwork: "marigold", description: "以鲜花记住爱与思念" },
      { name: "亡灵节 · 灯火", artwork: "candle", description: "让思念在温暖的灯光里停留" },
    ],
  };
  const eidAlFitrBreak = {
    label: "开斋节",
    priority: 135,
    accent: "#83b4a1",
    days: [
      { name: "开斋节 · 月光团圆", artwork: "crescent", description: "斋月结束，和家人共享喜悦" },
      { name: "开斋节 · 灯火相聚", artwork: "lanterns", description: "把祝福送给身边与远方的人" },
      { name: "开斋节 · 分享喜悦", artwork: "harvest", description: "分享一餐，也分享节日的好心情" },
    ],
  };
  const eidAlAdhaBreak = {
    label: "古尔邦节",
    priority: 135,
    accent: "#80bc79",
    days: [
      { name: "古尔邦节 · 团聚", artwork: "crescent", description: "愿团聚与祝福常伴" },
      { name: "古尔邦节 · 分享", artwork: "harvest", description: "把善意与食物分享给更多人" },
      { name: "古尔邦节 · 关怀", artwork: "heart", description: "记得问候亲友，也照顾自己" },
      { name: "古尔邦节 · 平安", artwork: "peace", description: "愿平安伴随每一段归途" },
    ],
  };
  const roshHashanahBreak = {
    label: "犹太新年",
    priority: 125,
    accent: "#e6bd68",
    days: [
      { name: "犹太新年 · 甜蜜开篇", artwork: "apple", description: "愿新的一年甜美平安" },
      { name: "犹太新年 · 祝福延续", artwork: "harvest", description: "把美好的愿望带进新一年" },
    ],
  };
  const createRamadanDoodle = (dayNumberOfMonth) => {
    const lanternColors = ["#E88962", "#F2BC70", "#83B4C1", "#A9C875"];
    const lanternColor = lanternColors[(dayNumberOfMonth - 1) % lanternColors.length];
    const stars = Array.from({ length: 2 + dayNumberOfMonth % 4 }, (_, index) => {
      const x = 12 + ((dayNumberOfMonth * 17 + index * 23) % 72);
      const y = 10 + ((dayNumberOfMonth * 11 + index * 19) % 72);
      return `<path d="M${x} ${y - 3}l1.5 2.5 2.5 1-2.5 1-1.5 2.5-1.5-2.5-2.5-1 2.5-1L${x} ${y - 3}Z" fill="#F4E7BC"/>`;
    }).join("");
    const lanternX = 64 + (dayNumberOfMonth % 2) * 12;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">
      <path d="M50 12c-7 7-10 15-10 24 0 17 12 31 29 34-6 7-15 11-25 11-21 0-37-16-37-37S23 7 44 7c2 0 4 1 6 5Z" fill="#F2BC70" stroke="#304238" stroke-width="3" stroke-linejoin="round"/>
      ${stars}
      <path d="M${lanternX} 14v12" stroke="#304238" stroke-width="3" stroke-linecap="round"/>
      <path d="M${lanternX - 7} 26h14l3 5v19l-3 5h-14l-3-5V31l3-5Z" fill="${lanternColor}" stroke="#304238" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${lanternX - 8} 34h17m-17 10h17M${lanternX} 55v10l-5 5m5-5 5 5" stroke="#F4E7BC" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  };
  const ramadanBreak = {
    label: "斋月",
    priority: 110,
    accent: "#83b4a1",
    days: Array.from({ length: 30 }, (_, index) => ({
      name: `斋月 · 第${index + 1}天`,
      description: `斋月第${index + 1}天，愿善意与宁静相伴`,
      doodleSvg: createRamadanDoodle(index + 1),
    })),
  };
  const createHanukkahDoodle = (night) => {
    const candleXs = [14, 23, 32, 41, 50, 59, 68, 77];
    const candles = candleXs.map((x, index) => {
      const lit = index < night;
      const flame = lit
        ? `<path d="M${x} 25c-6 7-4 12 0 14 5-4 6-8 0-14Z" fill="#F2BC70" stroke="#304238" stroke-width="2"/>`
        : "";
      return `<path d="M${x} 43v22" stroke="#304238" stroke-width="3" stroke-linecap="round"/>${flame}`;
    }).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none">
      <path d="M48 43v27m-33 0h66m-58 0V58c0-7 5-11 11-11h14m-25 11c0-7 5-11 11-11m25 11c0-7-5-11-11-11H34m47 11c0-7-5-11-11-11H53" stroke="#304238" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M39 78h18" stroke="#D87945" stroke-width="4" stroke-linecap="round"/>
      ${candles}
      <path d="M48 18c-5 6-4 10 0 12 4-3 5-7 0-12Z" fill="#E88962" stroke="#304238" stroke-width="2"/>
      <path d="m19 24 2 4 4 1-4 2-2 4-2-4-4-2 4-1 2-4Z" fill="#F4E7BC"/>
    </svg>`;
  };
  const hanukkahBreak = {
    label: "光明节",
    priority: 128,
    accent: "#80a4c5",
    days: Array.from({ length: 8 }, (_, index) => ({
      name: `光明节 · 第${index + 1}夜`,
      description: `点亮第${index + 1}夜的灯火`,
      doodleSvg: createHanukkahDoodle(index + 1),
    })),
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

  if (month === 12 && day === 31) addFestivalDay(newYearBreak, 0);
  if (month === 1 && day <= 2) addFestivalDay(newYearBreak, day);
  if (month === 5 && day <= laborWeek.days.length) addFestivalDay(laborWeek, day - 1);
  if (month === 10 && day <= nationalWeek.days.length) addFestivalDay(nationalWeek, day - 1);
  if (month === 12 && day >= 24 && day <= 26) addFestivalDay(christmasBreak, day - 24);
  if (month === 11 && day >= 1 && day <= 2) addFestivalDay(dayOfTheDeadBreak, day - 1);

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
  const easterDayNumber = Math.floor(easter.getTime() / 86400000);
  addFestivalRange(easterBreak, easterDayNumber - 2);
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

  const thanksgivingDay = getNthWeekday(11, 4, 4);
  addFestivalRange(thanksgivingBreak, ordinalFor(year, 11, thanksgivingDay));

  if (month === 11 && day === thanksgivingDay + 1) {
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
  const solarTermDates = new Map();
  for (let currentTime = previousTime + 6 * 3600000; currentTime <= solarTermEnd; currentTime += 6 * 3600000) {
    const currentRawLongitude = solarLongitude(currentTime);
    const currentLongitude = previousLongitude + (currentRawLongitude - previousRawLongitude + 360) % 360;
    while (nextTerm < solarTerms.length && 285 + nextTerm * 15 <= currentLongitude) {
      const termTime = solarTermDate(285 + nextTerm * 15, previousTime, currentTime);
      const termName = solarTerms[nextTerm][0];
      const termDateKey = solarTermDateKey(termTime);
      solarTermDates.set(termName, termDateKey);
      if (termDateKey === dateKey) {
        const [name, emoji, description] = solarTerms[nextTerm];
        addEvent({ name, emoji, description, priority: 72, accent: "#83b4a1", kind: "solar-term" });
      }
      nextTerm += 1;
    }
    previousTime = currentTime;
    previousRawLongitude = currentRawLongitude;
    previousLongitude = currentLongitude;
  }

  const qingmingDayNumber = ordinalFromDateKey(solarTermDates.get("清明"));
  if (Number.isFinite(qingmingDayNumber)) {
    addFestivalRange(qingmingBreak, qingmingDayNumber - 1);
  }

  const calendarParts = (locale, calendar, monthStyle = "numeric", date = dayDate) => {
    const formatter = new Intl.DateTimeFormat(locale, {
      timeZone,
      month: monthStyle,
      day: "numeric",
    });
    if (formatter.resolvedOptions().calendar !== calendar) return null;
    return Object.fromEntries(
      formatter.formatToParts(date).map(({ type, value }) => [type, value])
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

      if (lunarMonth === 1 && lunarDay <= 15) {
        addFestivalDay(springFestival, lunarDay);
      } else if (lunarMonth === 12 && nextLunarDate.month === "1" && nextLunarDate.day === "1") {
        addFestivalDay(springFestival, 0);
      }

      if (lunarMonth === 5 && lunarDay >= 4 && lunarDay <= 6) {
        addFestivalDay(dragonBoatBreak, lunarDay - 4);
      }
      if (lunarMonth === 8 && lunarDay >= 14 && lunarDay <= 16) {
        addFestivalDay(midAutumnBreak, lunarDay - 14);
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
    if (islamicMonth === 9 && islamicDay >= 1 && islamicDay <= ramadanBreak.days.length) {
      addFestivalDay(ramadanBreak, islamicDay - 1);
    }
    if (islamicMonth === 10 && islamicDay >= 1 && islamicDay <= eidAlFitrBreak.days.length) {
      addFestivalDay(eidAlFitrBreak, islamicDay - 1);
    }
    if (islamicMonth === 12 && islamicDay >= 10 && islamicDay <= 13) {
      addFestivalDay(eidAlAdhaBreak, islamicDay - 10);
    }
  }

  const hebrewDate = calendarParts("en-u-ca-hebrew", "hebrew", "long");
  if (hebrewDate) {
    const hebrewMonth = hebrewDate.month.toLowerCase();
    const hebrewDay = Number(hebrewDate.day);
    if ((hebrewMonth === "tishri" || hebrewMonth === "tishrei") && hebrewDay >= 1 && hebrewDay <= 2) {
      addFestivalDay(roshHashanahBreak, hebrewDay - 1);
    }
    if ((hebrewMonth === "tishri" || hebrewMonth === "tishrei") && hebrewDay === 10) {
      addEvent({ name: "赎罪日", emoji: "🕯️", description: "静心回望与祝愿", priority: 74, accent: "#b8a2dc", kind: "holiday" });
    }
    for (let dayOffset = 0; dayOffset < hanukkahBreak.days.length; dayOffset += 1) {
      const startDate = new Date(dayDate.getTime() - dayOffset * 86400000);
      const startParts = calendarParts("en-u-ca-hebrew", "hebrew", "long", startDate);
      const startMonth = startParts?.month.toLowerCase();
      if ((startMonth === "kislev" || startMonth === "chislev") && Number(startParts.day) === 25) {
        addFestivalDay(hanukkahBreak, dayOffset);
        break;
      }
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
  let secondaryEvent;
  if (eventList.length > 0) {
    const topPriority = Math.max(...eventList.map((event) => event.priority));
    const strongestEvents = eventList.filter((event) => event.priority === topPriority);
    selectedEvent = strongestEvents[dayNumber % strongestEvents.length];
    const festivalPeriods = eventList
      .filter((event) => event.kind === "festival-window" && event !== selectedEvent)
      .sort((first, second) => second.priority - first.priority);
    secondaryEvent = festivalPeriods[0];
    const periodLabels = [selectedEvent.periodLabel, secondaryEvent?.periodLabel].filter(Boolean);
    kicker.textContent = `今日节日${periodLabels.length ? ` · ${periodLabels.join(" + ")}` : ""} · ${season.label} · ${timePeriod}`;
  } else {
    const options = everydayDecorations[season.id];
    const [emoji, name, description] = options[dayNumber % options.length];
    selectedEvent = { emoji, name, description, accent: season.accent, kind: "daily" };
    kicker.textContent = `${season.label}营地 · ${timePeriod}`;
  }

  icon.textContent = "✦";
  title.textContent = selectedEvent.name;
  meta.textContent = [selectedEvent.description, secondaryEvent?.description].filter(Boolean).join(" · ");
  const setDoodle = (image, event) => {
    const artwork = event.artwork || artworkByEvent[event.name] ||
      (event.kind === "daily" ? season.id : artworkByEmoji[event.emoji] || season.id);
    image.src = event.doodleSvg
      ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(event.doodleSvg)}`
      : `${image.dataset.doodleBase}${artwork}.svg`;
    image.dataset.artwork = artwork;
    return artwork;
  };
  setDoodle(doodleImage, selectedEvent);
  if (secondaryDoodleImage) {
    secondaryDoodleImage.hidden = !secondaryEvent;
    if (secondaryEvent) {
      setDoodle(secondaryDoodleImage, secondaryEvent);
      widget.dataset.secondaryPeriodLabel = secondaryEvent.periodLabel || "";
    } else {
      delete widget.dataset.secondaryPeriodLabel;
    }
  }
  if (selectedEvent.periodLabel) {
    widget.dataset.periodLabel = selectedEvent.periodLabel;
  }
  widget.setAttribute(
    "aria-label",
    `${kicker.textContent}：${selectedEvent.name}。${meta.textContent}`
  );
  widget.style.setProperty("--doodle-accent", selectedEvent.accent || season.accent);
  widget.dataset.kind = selectedEvent.kind;
  root.dataset.season = season.id;
  root.dataset.timePeriod = timePeriod;
  widget.dataset.date = dateKey;
})();
