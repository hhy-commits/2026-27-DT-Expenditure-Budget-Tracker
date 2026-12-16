(function () {
  "use strict";

  const STORAGE_KEY_ITEMS = "dt_2627_expenditures_v1";
  const STORAGE_KEY_BUDGETS = "dt_2627_budget_caps_v1";
  const STORAGE_KEY_AI_KEY = "dt_2627_gemini_key_v1";
  const STORAGE_KEY_AI_MODEL = "dt_2627_gemini_model_v1";

  const DEFAULT_CATEGORIES = [
    "2026/27 DT society",
    "2026/27 DT recurrent grant",
    "2026/27 DT Budget for after renovation",
    "HKscience Fair"
  ];

  // All 34 verified records from 2627 DT Online Purchase (1).pdf
  // Total CNY = 10,869.69 | Total HKD = 12,953.65
  const INITIAL_EXPENDITURES = [
    // Batch 1 (Pages 1-2) - 2026/27 DT society (2026-10-11)
    { id: "pdf-01", pdfOrder: 1, page: 1, status: "paid", date: "2026-10-11", category: "2026/27 DT society", shop: "深圳市利佳盛科技有限公司", itemEn: "RGB LED Matrix Pixel Screen (8x32cm, 12V)", itemZh: "RGB像素屏led矩阵屏幻彩可编程 (8*32cm-电压12V) x1", qty: 1, cny: 91.50, rate: 1.184307, hkd: 109.45, orderNo: "3316937593061117164", notes: "PDF p.1" },
    { id: "pdf-02", pdfOrder: 2, page: 1, status: "paid", date: "2026-10-11", category: "2026/27 DT society", shop: "pixdou企业店", itemEn: "Flexible LED Display Screen (Green, Bluetooth+USB+Battery)", itemZh: "工厂直销LED显示屏柔性屏手卷屏 (室内:绿色软屏+蓝牙+USB+电池) x1", qty: 1, cny: 69.51, rate: 1.184307, hkd: 83.14, orderNo: "3316937593061143992", notes: "PDF p.1" },
    { id: "pdf-03", pdfOrder: 3, page: 1, status: "paid", date: "2026-10-11", category: "2026/27 DT society", shop: "声能达电声厂家", itemEn: "3525 Internal Magnetic Speaker (3020 Cavity, 4Ω 3W, 2.0 Wire)", itemZh: "3525内磁喇叭 (3020腔体-4欧3瓦; 2.0端子线) x2", qty: 2, cny: 7.92, rate: 1.184307, hkd: 9.47, orderNo: "3316937593061153174", notes: "PDF p.1" },
    { id: "pdf-04", pdfOrder: 4, page: 2, status: "paid", date: "2026-10-11", category: "2026/27 DT society", shop: "艾尔赛电子", itemEn: "PAM8403 Dual-Channel Audio Amplifier Module", itemZh: "PAM8403 双声道功放模块 x2", qty: 2, cny: 16.99, rate: 1.184307, hkd: 20.32, orderNo: "3316937593061162356", notes: "PDF p.2" },
    { id: "pdf-05", pdfOrder: 5, page: 2, status: "paid", date: "2026-10-11", category: "2026/27 DT society", shop: "腾信开发板", itemEn: "ESP32 UWB DW1000 Ultra Wideband Development Board", itemZh: "现货 ESP32 UWB dw1000 (Ultra Wideband) ESP32UWB x4", qty: 4, cny: 1564.45, rate: 1.184307, hkd: 1871.33, orderNo: "3316937593061199183", notes: "PDF p.2" },

    // Batch 2 (Page 3) - 2026/27 DT society (2026-10-08)
    { id: "pdf-06", pdfOrder: 6, page: 3, status: "paid", date: "2026-10-08", category: "2026/27 DT society", shop: "军恒旗舰店", itemEn: "Self-Generating Oxygen Fire/Smoke Escape Respirator Mask (30-min)", itemZh: "自生氧气防毒面罩防火防烟面具 (唐安化学氧/高端防护30分钟 盒装) x2", qty: 2, cny: 286.00, rate: 1.182884, hkd: 341.68, orderNo: "3316456203334007599", notes: "PDF p.3" },

    // Batch 3 (Pages 4-5) - 2026/27 DT recurrent grant (2026-10-10)
    { id: "pdf-07", pdfOrder: 7, page: 4, status: "paid", date: "2026-10-10", category: "2026/27 DT recurrent grant", shop: "小手拆拆维修工具店", itemEn: "Anti-Static ESD Mat with Wrist Strap & Grounding Wire (50x35cm)", itemZh: "防静电台垫带接地线 (50*35cm配手环+接地线) x3", qty: 3, cny: 96.58, rate: 1.184307, hkd: 115.52, orderNo: "3316934893028025963", notes: "PDF p.4" },
    { id: "pdf-08", pdfOrder: 8, page: 4, status: "paid", date: "2026-10-10", category: "2026/27 DT recurrent grant", shop: "模神动漫模型", itemEn: "A4 Model Making Cutting Mat (Grey)", itemZh: "高达模型制作工具专用切割垫 (模神灰色A4) x20", qty: 20, cny: 175.67, rate: 1.184307, hkd: 210.13, orderNo: "3316934893028052791", notes: "PDF p.4" },
    { id: "pdf-09", pdfOrder: 9, page: 4, status: "paid", date: "2026-10-10", category: "2026/27 DT recurrent grant", shop: "中山咯麦隆轨道灯饰厂", itemEn: "Linear LED Track Light (60W Warm Light Spotlight, Black)", itemZh: "长条轨道灯led散光直播间补光灯 (黑壳60w暖光 聚光款) x15", qty: 15, cny: 984.93, rate: 1.184307, hkd: 1178.12, orderNo: "3316934893028061973", notes: "PDF p.4" },
    { id: "pdf-10", pdfOrder: 10, page: 5, status: "paid", date: "2026-10-10", category: "2026/27 DT recurrent grant", shop: "尚佳商业设备", itemEn: "Three-Tier Rolling Utility Cart (Green)", itemZh: "手推车轻奢北欧ins风咖啡厅推车 (三层简约推车 绿) x1", qty: 1, cny: 330.49, rate: 1.184307, hkd: 395.32, orderNo: "3316934893028071155", notes: "PDF p.5" },
    { id: "pdf-11", pdfOrder: 11, page: 5, status: "paid", date: "2026-10-10", category: "2026/27 DT recurrent grant", shop: "固特钢旗舰店", itemEn: "Hardware Tool Rack Pegboard Accessory Sets (Set 3 & Set 4)", itemZh: "五金工具架物料整理展示架 (配件套装三 x1; 配件套装四 x1 [不含工具架])", qty: 2, cny: 456.34, rate: 1.184307, hkd: 545.85, orderNo: "2026101023001155901435428416", notes: "PDF p.5" },
    { id: "pdf-12", pdfOrder: 12, page: 5, status: "paid", date: "2026-10-10", category: "2026/27 DT recurrent grant", shop: "德力西电气易德邦专卖店", itemEn: "Pneumatic Air Blow Gun (270mm) & Cast Steel Bench Vise (Type 80)", itemZh: "德力西电气吹尘枪 (加长270mm) x1; 台虎钳工业级 ([80型]铸钢桌虎钳) x2", qty: 3, cny: 171.77, rate: 1.184307, hkd: 205.46, orderNo: "3316934893028153174", notes: "PDF p.5" },

    // Batch 4 (Page 6) - 2026/27 DT recurrent grant (2026-10-10)
    { id: "pdf-13", pdfOrder: 13, page: 6, status: "paid", date: "2026-10-10", category: "2026/27 DT recurrent grant", shop: "简家洞洞板", itemEn: "Thickened Square-Hole Metal Pegboard (1000x500x1.0mm)", itemZh: "加厚方孔洞洞板金属五金工具架 (方孔1000*500*厚1.0mm) x10", qty: 10, cny: 601.00, rate: 1.183500, hkd: 713.34, orderNo: "3316934929036117164", notes: "PDF p.6" },

    // Batch 5 (Pages 7-9) - 2026/27 DT Budget for after renovation (2026-10-27)
    { id: "pdf-14", pdfOrder: 14, page: 7, status: "paid", date: "2026-10-27", category: "2026/27 DT Budget for after renovation", shop: "深圳市裕誉微电子", itemEn: "M2-M5 Screw Assortment Kit (220pcs)", itemZh: "220PCS M2 M2.5 M3 M4 M5 螺丝套装 x1", qty: 1, cny: 21.00, rate: 1.188497, hkd: 24.88, orderNo: "3316544582142117164", notes: "PDF p.7" },
    { id: "pdf-15", pdfOrder: 15, page: 7, status: "paid", date: "2026-10-27", category: "2026/27 DT Budget for after renovation", shop: "深圳市裕誉微电子", itemEn: "Countersunk Cross Screw Set (500pcs M2/M2.5/M3)", itemZh: "500PCS M2 M2.5 M3 十字沉头螺丝套装 x1", qty: 1, cny: 10.00, rate: 1.188497, hkd: 11.85, orderNo: "3316544582142107982", notes: "PDF p.7" },
    { id: "pdf-16", pdfOrder: 16, page: 7, status: "paid", date: "2026-10-27", category: "2026/27 DT Budget for after renovation", shop: "品格灯饰", itemEn: "LED Track Spotlight Set (Remote + Linear Track Lights)", itemZh: "2.4G无极调光遥控器 x1; 长条轨道灯(黑壳106cm-65W暖光) x2; 智能轨道灯(黑色5*110CM-65W) x1", qty: 4, cny: 281.20, rate: 1.188497, hkd: 333.17, orderNo: "3316544582142016781", notes: "PDF p.7" },
    { id: "pdf-17", pdfOrder: 17, page: 8, status: "paid", date: "2026-10-27", category: "2026/27 DT Budget for after renovation", shop: "娅奴旗舰店", itemEn: "Zinc Alloy Door Stopper (Brushed Silver with Holder)", itemZh: "门挡阻门器防风门塞 (【升级款-带收纳盒】锌合金移动门塞-拉丝银) x8", qty: 8, cny: 101.60, rate: 1.188497, hkd: 120.38, orderNo: "3316544582142143992", notes: "PDF p.8" },
    { id: "pdf-18", pdfOrder: 18, page: 8, status: "paid", date: "2026-10-27", category: "2026/27 DT Budget for after renovation", shop: "螺母植入机", itemEn: "Heat-Set Insert Press Machine (80W Digital, M2-M8)", itemZh: "热熔螺母植入机铜螺母热压机DIY 3D打印 (数显款80W 全套配齐M2-M8) x1", qty: 1, cny: 179.00, rate: 1.188497, hkd: 212.08, orderNo: "3316544582142071155", notes: "PDF p.8" },
    { id: "pdf-19", pdfOrder: 19, page: 8, status: "paid", date: "2026-10-27", category: "2026/27 DT Budget for after renovation", shop: "德佟打印旗舰店", itemEn: "Thermal Label Maker Printer (57mm P1 + 1 White Roll)", itemZh: "德佟家用透明标签打印机 (【57mm宽度大尺寸】P1+送1卷白色标签) x1", qty: 1, cny: 57.10, rate: 1.188497, hkd: 67.66, orderNo: "3316544582142007599", notes: "PDF p.8" },

    // Batch 6 (Page 10) - 2026/27 DT Budget for after renovation (2026-11-05)
    { id: "pdf-20", pdfOrder: 20, page: 10, status: "paid", date: "2026-11-05", category: "2026/27 DT Budget for after renovation", shop: "西钦旗舰店", itemEn: "Acrylic Push Pull Door Sign (6x6cm Black & White Pair)", itemZh: "亚克力创意玻璃门推拉门贴标示 (A款 黑白【推拉一对】;6x6cm) x4", qty: 4, cny: 12.64, rate: 1.188750, hkd: 14.01, orderNo: "3316563158040016781", notes: "PDF p.10" },
    { id: "pdf-21", pdfOrder: 21, page: 10, status: "paid", date: "2026-11-05", category: "2026/27 DT Budget for after renovation", shop: "闪小震五金旗舰店", itemEn: "No-Drill Sliding Glass Cabinet Lock (407B Keyed Alike, White)", itemZh: "玻璃柜台锁推拉展示柜卡锁免打孔 (【白色】407B单门锁【通开钥匙】) x4", qty: 4, cny: 42.11, rate: 1.188750, hkd: 46.67, orderNo: "3316563158040007599", notes: "PDF p.10" },

    // Batch 7 (Page 11) - 2026/27 DT Budget for after renovation (2026-11-06)
    { id: "pdf-22", pdfOrder: 22, page: 11, status: "paid", date: "2026-11-06", category: "2026/27 DT Budget for after renovation", shop: "尚佳商业设备", itemEn: "Three-Tier Rolling Utility Cart with Drawer (White)", itemZh: "手推车轻奢北欧ins风推车 (三层单抽推车 白) x1", qty: 1, cny: 452.41, rate: 1.187780, hkd: 533.55, orderNo: "3317175588039052791", notes: "PDF p.11" },
    { id: "pdf-23", pdfOrder: 23, page: 11, status: "paid", date: "2026-11-06", category: "2026/27 DT Budget for after renovation", shop: "洛特摩旗舰店", itemEn: "Waterproof Canvas Work Apron (Grey, 2 Styles)", itemZh: "挂脖围裙帆布防水灰色 (【挂脖调节】JJ-210 x1; 【金属挂扣】FM-181 x1)", qty: 2, cny: 44.89, rate: 1.187780, hkd: 52.94, orderNo: "3317175588039007599", notes: "PDF p.11" },

    // Batch 8 (Pages 12-13) - 2026/27 DT Budget for after renovation (2026-11-06)
    { id: "pdf-24", pdfOrder: 24, page: 12, status: "paid", date: "2026-11-06", category: "2026/27 DT Budget for after renovation", shop: "简家洞洞板", itemEn: "Pegboard Storage Bin Set (Medium Blue Bins + Mounting Clips)", itemZh: "方孔洞洞板挂钩工具架物料盒 (零件盒挂片 x10; 蓝色中号物料盒 x10)", qty: 20, cny: 59.50, rate: 1.187780, hkd: 71.38, orderNo: "3317175840071025963", notes: "PDF p.12" },
    { id: "pdf-25", pdfOrder: 25, page: 12, status: "paid", date: "2026-11-06", category: "2026/27 DT Budget for after renovation", shop: "创卓悦工厂品牌店", itemEn: "Wall-Mounted First Aid Box (Medium B6818 Empty Cabinet)", itemZh: "药箱壁挂式工厂医药箱 (B6818中号无锁无提手 空箱) x2", qty: 2, cny: 77.28, rate: 1.187780, hkd: 92.71, orderNo: "3317175840071117164", notes: "PDF p.12" },
    { id: "pdf-26", pdfOrder: 26, page: 12, status: "paid", date: "2026-11-06", category: "2026/27 DT Budget for after renovation", shop: "YT洞洞板配件", itemEn: "Square-Hole Pegboard Storage Box (10x10mm White Combo)", itemZh: "适用于10*10mm方孔洞洞板储物盒收纳架 (白色组合款【两种各一半组合】) x2", qty: 2, cny: 29.01, rate: 1.187780, hkd: 34.80, orderNo: "3317175840071071155", notes: "PDF p.12" },
    { id: "pdf-27", pdfOrder: 27, page: 13, status: "paid", date: "2026-11-06", category: "2026/27 DT Budget for after renovation", shop: "BBC数码科技", itemEn: "Tablet Overhead Camera Stand (Refraction Lens + Metal Stand)", itemZh: "美术宝网课折射镜头平板手机支架 (折射镜头1+桌面金属支架) x1", qty: 1, cny: 60.90, rate: 1.187780, hkd: 73.06, orderNo: "3317175840071107982", notes: "PDF p.13" },

    // Batch 9 (Page 14) - 2026/27 DT Budget for after renovation (2026-11-10)
    { id: "pdf-28", pdfOrder: 28, page: 14, status: "paid", date: "2026-11-10", category: "2026/27 DT Budget for after renovation", shop: "大力星", itemEn: "Negative Pressure Spray Booth (80cm Wide, Space Grey)", itemZh: "大力星加大负压风箱喷涂喷漆工作台 (深空款-灰色80CM宽) x1", qty: 1, cny: 1795.00, rate: 1.188300, hkd: 2144.15, orderNo: "3316587998011253557", notes: "PDF p.14" },
    { id: "pdf-29", pdfOrder: 29, page: 14, status: "paid", date: "2026-11-10", category: "2026/27 DT Budget for after renovation", shop: "卓猫电竞", itemEn: "Electric Standing Computer Desk (90x70cm Black + Monitor Arm)", itemZh: "电动升降桌家用小户型电脑桌 (黑色基础款+显示器支臂; 90*70) x1", qty: 1, cny: 1404.00, rate: 1.188300, hkd: 1677.10, orderNo: "3316587998011244375", notes: "PDF p.14" },
    { id: "pdf-30", pdfOrder: 30, page: 14, status: "paid", date: "2026-11-10", category: "2026/27 DT Budget for after renovation", shop: "十一一家具", itemEn: "Corner L-Shaped Study Desk (Left-Turn White Top + Black Legs)", itemZh: "简易台式电脑桌拐角学习书桌 (左转角白色生态板桌面+黑腿) x1", qty: 1, cny: 364.30, rate: 1.188300, hkd: 435.16, orderNo: "3316587998011235193", notes: "PDF p.14" },

    // Batch 10 (Pages 16-17) - 2026/27 DT society (2026-11-06)
    { id: "pdf-31", pdfOrder: 31, page: 16, status: "paid", date: "2026-11-06", category: "2026/27 DT society", shop: "钢与铝材料店", itemEn: "Flat Copper Busbar Strips (T2 Copper 500mm: 2x8mm, 2x6mm, 2x4mm)", itemZh: "T2紫铜排扁排导电条500mm (厚2*宽8mm x4; 厚2*宽6mm x4; 厚2*宽4mm x5)", qty: 13, cny: 271.29, rate: 1.187780, hkd: 321.52, orderNo: "3317175192051061973", notes: "PDF p.16" },
    { id: "pdf-32", pdfOrder: 32, page: 16, status: "paid", date: "2026-11-06", category: "2026/27 DT society", shop: "艾模士旗舰店", itemEn: "Adhesive Sanding Sponge Assortment (1500#, 2000#, Protective Coat Set)", itemZh: "高达拼装工具模型打磨背胶海绵砂纸 (1500# x5; 2000# x5; 素组保护漆套装 x5)", qty: 15, cny: 334.98, rate: 1.187780, hkd: 397.00, orderNo: "3317175192051007599", notes: "PDF p.16" },
    { id: "pdf-33", pdfOrder: 33, page: 17, status: "paid", date: "2026-11-06", category: "2026/27 DT society", shop: "维创梦工厂", itemEn: "ESP32 Development Expansion Board Kit (WiFi + Bluetooth 2-in-1)", itemZh: "ESP32开发板+扩展板 无线WiFi+蓝牙2合1 x3", qty: 3, cny: 90.03, rate: 1.187780, hkd: 106.70, orderNo: "3317175192051143992", notes: "PDF p.17" },

    // Batch 11 (Page 17) - 2026/27 DT society (2026-11-06)
    { id: "pdf-34", pdfOrder: 34, page: 17, status: "paid", date: "2026-11-06", category: "2026/27 DT society", shop: "旋转工坊跨境店", itemEn: "Spinning Top Winder Ripcord Set & Burst Spinning Top Battle Set", itemZh: "爆旋陀螺通用拉条X世代(O型5色) x4; 爆裂陀螺BX-P3款A套餐九件套 x1", qty: 5, cny: 328.30, rate: 1.187780, hkd: 383.75, orderNo: "3316998577056025963", notes: "PDF p.17" }
  ];

  // Application State
  let items = loadItems();
  let budgetCaps = loadBudgets();
  let filterState = {
    search: "",
    status: "all",
    category: "all",
    sort: "date-desc"
  };

  function loadItems() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ITEMS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn("Could not read saved items:", e);
    }
    return JSON.parse(JSON.stringify(INITIAL_EXPENDITURES));
  }

  function saveItems() {
    localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));
  }

  function loadBudgets() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_BUDGETS);
      if (raw) return JSON.parse(raw) || {};
    } catch (e) {
      console.warn("Could not read saved budgets:", e);
    }
    return {};
  }

  function saveBudgets() {
    localStorage.setItem(STORAGE_KEY_BUDGETS, JSON.stringify(budgetCaps));
  }

  // Formatting helpers
  function fmtNum(val) {
    const n = Number(val) || 0;
    return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtHkd(val) {
    return "HK$ " + fmtNum(val);
  }

  function fmtCny(val) {
    return "¥" + fmtNum(val);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getAllCategories() {
    const set = new Set(DEFAULT_CATEGORIES);
    items.forEach((it) => {
      if (it.category) set.add(it.category);
    });
    Object.keys(budgetCaps).forEach((k) => {
      if (budgetCaps[k] > 0) set.add(k);
    });
    return Array.from(set);
  }

  function getAllShops() {
    const set = new Set();
    items.forEach((it) => {
      if (it.shop) set.add(it.shop);
    });
    return Array.from(set).sort();
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  // Render everything
  function render() {
    renderKPIs();
    renderCategoryCards();
    populateCategoryFilterDropdown();
    renderTable();
  }

  function renderKPIs() {
    let paidHkd = 0, paidCny = 0, paidCount = 0;
    let upcomingHkd = 0, upcomingCny = 0, upcomingCount = 0;

    items.forEach((it) => {
      const h = Number(it.hkd) || 0;
      const c = Number(it.cny) || 0;
      if (it.status === "paid") {
        paidHkd += h;
        paidCny += c;
        paidCount++;
      } else {
        upcomingHkd += h;
        upcomingCny += c;
        upcomingCount++;
      }
    });

    const totalHkd = paidHkd + upcomingHkd;
    const totalCny = paidCny + upcomingCny;

    document.getElementById("kpiPaidHkd").textContent = fmtHkd(paidHkd);
    document.getElementById("kpiPaidCny").textContent = fmtCny(paidCny);
    document.getElementById("kpiPaidCount").textContent = paidCount;

    document.getElementById("kpiUpcomingHkd").textContent = fmtHkd(upcomingHkd);
    document.getElementById("kpiUpcomingCny").textContent = fmtCny(upcomingCny);
    document.getElementById("kpiUpcomingCount").textContent = upcomingCount;

    document.getElementById("kpiTotalHkd").textContent = fmtHkd(totalHkd);
    document.getElementById("kpiTotalCny").textContent = fmtCny(totalCny);
    document.getElementById("kpiTotalCount").textContent = items.length;

    const cats = getAllCategories();
    let totalAllocated = 0;
    let cappedCategories = 0;
    let spentInCapped = 0;
    cats.forEach((cat) => {
      const cap = Number(budgetCaps[cat]) || 0;
      if (cap > 0) {
        totalAllocated += cap;
        cappedCategories++;
        items.forEach((it) => {
          if (it.category === cat) spentInCapped += Number(it.hkd) || 0;
        });
      }
    });

    const remEl = document.getElementById("kpiRemainingHkd");
    const remMeta = document.getElementById("kpiRemainingMeta");
    if (cappedCategories === 0) {
      remEl.textContent = "Not Set";
      remEl.classList.remove("over-budget");
      remMeta.textContent = 'Click "Budget Limits" to set caps';
    } else {
      const remaining = totalAllocated - spentInCapped;
      remEl.textContent = (remaining < 0 ? "-" : "") + fmtHkd(Math.abs(remaining));
      remEl.classList.toggle("over-budget", remaining < 0);
      remMeta.textContent = `Out of ${fmtHkd(totalAllocated)} allocated (${cappedCategories} ${cappedCategories === 1 ? "budget" : "budgets"})`;
    }
  }

  function renderCategoryCards() {
    const grid = document.getElementById("categoryGrid");
    const cats = getAllCategories();
    grid.innerHTML = "";

    cats.forEach((cat) => {
      const catItems = items.filter((it) => it.category === cat);
      let paidHkd = 0, upcomingHkd = 0, totalCny = 0;
      catItems.forEach((it) => {
        const h = Number(it.hkd) || 0;
        totalCny += Number(it.cny) || 0;
        if (it.status === "paid") paidHkd += h;
        else upcomingHkd += h;
      });
      const totalHkd = paidHkd + upcomingHkd;
      const cap = Number(budgetCaps[cat]) || 0;
      const isSelected = filterState.category === cat;

      let capHtml = "";
      if (cap > 0) {
        const paidPct = Math.min(100, (paidHkd / cap) * 100);
        const upPct = Math.min(100 - paidPct, (upcomingHkd / cap) * 100);
        const rem = cap - totalHkd;
        capHtml = `
          <div class="progress-track">
            <div class="progress-paid" style="width:${paidPct.toFixed(1)}%"></div>
            <div class="progress-upcoming" style="width:${upPct.toFixed(1)}%"></div>
          </div>
          <div class="budget-cap-line">
            <span>Budget: ${fmtHkd(cap)}</span>
            <span class="${rem < 0 ? "over-budget" : ""}">${rem < 0 ? "Over by " + fmtHkd(Math.abs(rem)) : "Left: " + fmtHkd(rem)}</span>
          </div>
        `;
      }

      const card = document.createElement("div");
      card.className = "cat-card" + (isSelected ? " selected" : "");
      card.innerHTML = `
        <div class="cat-card-header">
          <div class="cat-title">${escapeHtml(cat)}</div>
          <div class="cat-count">${catItems.length} ${catItems.length === 1 ? "item" : "items"}</div>
        </div>
        <div class="cat-amounts">
          <div class="cat-hkd">${fmtHkd(totalHkd)}</div>
          <div class="cat-cny">${totalCny > 0 ? fmtCny(totalCny) : "Direct HKD"}</div>
        </div>
        <div class="cat-subrow">
          <span class="paid-dot">&#9679; Paid: ${fmtHkd(paidHkd)}</span>
          <span class="upcoming-dot">&#9679; Upcoming/Pending: ${fmtHkd(upcomingHkd)}</span>
        </div>
        ${capHtml}
      `;
      card.addEventListener("click", () => {
        filterState.category = filterState.category === cat ? "all" : cat;
        document.getElementById("categoryFilter").value = filterState.category;
        renderCategoryCards();
        renderTable();
      });
      grid.appendChild(card);
    });
  }

  function populateCategoryFilterDropdown() {
    const sel = document.getElementById("categoryFilter");
    const cats = getAllCategories();
    const current = filterState.category;
    sel.innerHTML = '<option value="all">All Budget Categories</option>';
    cats.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      sel.appendChild(opt);
    });
    sel.value = cats.includes(current) ? current : "all";
  }

  function getFilteredAndSortedItems() {
    const q = filterState.search.trim().toLowerCase();
    const filtered = items.filter((it) => {
      if (filterState.status !== "all" && it.status !== filterState.status) return false;
      if (filterState.category !== "all" && it.category !== filterState.category) return false;
      if (q) {
        const hay = [
          it.shop,
          it.itemEn,
          it.itemZh,
          it.category,
          it.orderNo,
          it.notes,
          it.date
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      switch (filterState.sort) {
        case "date-asc":
          return (a.date || "").localeCompare(b.date || "") || (a.pdfOrder || 9999) - (b.pdfOrder || 9999);
        case "pdf-asc":
          return (a.pdfOrder || 9999) - (b.pdfOrder || 9999) || (b.date || "").localeCompare(a.date || "");
        case "hkd-desc":
          return (Number(b.hkd) || 0) - (Number(a.hkd) || 0);
        case "hkd-asc":
          return (Number(a.hkd) || 0) - (Number(b.hkd) || 0);
        case "date-desc":
        default: {
          // Put upcoming/pending with newer or equal dates naturally ordered by date desc
          const cmp = (b.date || "").localeCompare(a.date || "");
          if (cmp !== 0) return cmp;
          return (a.pdfOrder || 0) - (b.pdfOrder || 0);
        }
      }
    });
    return filtered;
  }

  function statusBadgeHtml(status) {
    if (status === "paid") return '<span class="badge badge-paid">&#10003; Paid</span>';
    if (status === "pending") return '<span class="badge badge-pending">&#8987; Pending</span>';
    return '<span class="badge badge-upcoming">&#9733; Upcoming</span>';
  }

  function renderTable() {
    const list = getFilteredAndSortedItems();
    const tbody = document.getElementById("tableBody");
    const tfoot = document.getElementById("tableFoot");

    const hasFilters = filterState.search !== "" || filterState.status !== "all" || filterState.category !== "all";
    document.getElementById("btnClearFilters").classList.toggle("hidden", !hasFilters);

    let sumQty = 0, sumCny = 0, sumHkd = 0;
    list.forEach((it) => {
      sumQty += Number(it.qty) || 0;
      sumCny += Number(it.cny) || 0;
      sumHkd += Number(it.hkd) || 0;
    });

    document.getElementById("filteredSummaryText").textContent =
      `Showing ${list.length} of ${items.length} expenditures — Filtered Subtotal: ${fmtHkd(sumHkd)}` +
      (sumCny > 0 ? ` (${fmtCny(sumCny)})` : "");

    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:34px;color:#64748b;">No matching expenditures found. Click <strong>"+ Add Expenditure"</strong> to add an upcoming or updated item.</td></tr>`;
      tfoot.innerHTML = "";
      return;
    }

    tbody.innerHTML = list.map((it) => {
      const cnyDisplay = Number(it.cny) > 0 ? fmtCny(it.cny) : '<span style="color:#94a3b8;">—</span>';
      const refParts = [];
      if (it.orderNo) refParts.push(`Ref: ${escapeHtml(it.orderNo)}`);
      if (it.page) refParts.push(`PDF p.${escapeHtml(it.page)}`);

      const markPaidBtn = it.status !== "paid"
        ? `<button type="button" class="action-btn mark-paid" data-action="mark-paid" data-id="${escapeHtml(it.id)}" title="Mark as Paid">&#10003; Paid</button>`
        : "";

      return `
        <tr class="${it.status !== "paid" ? "row-upcoming" : ""}">
          <td>${statusBadgeHtml(it.status)}</td>
          <td style="white-space:nowrap;">${escapeHtml(it.date)}</td>
          <td><span class="cat-tag">${escapeHtml(it.category)}</span></td>
          <td>
            <div style="font-weight:600;">${escapeHtml(it.shop)}</div>
            ${refParts.length ? `<div class="meta-ref">${refParts.join(" &bull; ")}</div>` : ""}
          </td>
          <td>
            <div class="item-en">${escapeHtml(it.itemEn)}</div>
            ${it.itemZh ? `<div class="item-zh">${escapeHtml(it.itemZh)}</div>` : ""}
            ${it.notes && !String(it.notes).startsWith("PDF p.") ? `<div class="item-note">${escapeHtml(it.notes)}</div>` : ""}
          </td>
          <td class="num">${Number(it.qty) || 1}</td>
          <td class="num">${cnyDisplay}</td>
          <td class="num" style="font-weight:700;">${fmtHkd(it.hkd)}</td>
          <td>
            <div class="row-actions">
              ${markPaidBtn}
              <button type="button" class="action-btn" data-action="edit" data-id="${escapeHtml(it.id)}">Edit</button>
              <button type="button" class="action-btn delete" data-action="delete" data-id="${escapeHtml(it.id)}">Del</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    tfoot.innerHTML = `
      <tr>
        <td colspan="5">Filtered Total (${list.length} records)</td>
        <td class="num">${sumQty}</td>
        <td class="num">${sumCny > 0 ? fmtCny(sumCny) : "—"}</td>
        <td class="num">${fmtHkd(sumHkd)}</td>
        <td></td>
      </tr>
    `;
  }

  // --- Add / Edit Modal Logic ---
  const expModal = document.getElementById("expModal");
  const expForm = document.getElementById("expForm");
  const fieldCategorySelect = document.getElementById("fieldCategorySelect");
  const fieldCategoryCustom = document.getElementById("fieldCategoryCustom");
  const fieldCurrencyMode = document.getElementById("fieldCurrencyMode");
  const cnyCalcGroup = document.getElementById("cnyCalcGroup");
  const fieldCny = document.getElementById("fieldCny");
  const fieldRate = document.getElementById("fieldRate");
  const fieldAddFee = document.getElementById("fieldAddFee");
  const fieldHkd = document.getElementById("fieldHkd");

  function populateModalOptions(selectedCat) {
    const cats = getAllCategories();
    fieldCategorySelect.innerHTML = "";
    cats.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      fieldCategorySelect.appendChild(opt);
    });
    const newOpt = document.createElement("option");
    newOpt.value = "__custom__";
    newOpt.textContent = "+ New Budget Category...";
    fieldCategorySelect.appendChild(newOpt);

    if (selectedCat && cats.includes(selectedCat)) {
      fieldCategorySelect.value = selectedCat;
      fieldCategoryCustom.classList.add("hidden");
      fieldCategoryCustom.required = false;
    } else if (selectedCat) {
      fieldCategorySelect.value = "__custom__";
      fieldCategoryCustom.value = selectedCat;
      fieldCategoryCustom.classList.remove("hidden");
      fieldCategoryCustom.required = true;
    } else {
      fieldCategorySelect.value = filterState.category !== "all" ? filterState.category : cats[0];
      fieldCategoryCustom.classList.add("hidden");
      fieldCategoryCustom.required = false;
    }

    const datalist = document.getElementById("shopSuggestions");
    datalist.innerHTML = getAllShops().map((s) => `<option value="${escapeHtml(s)}"></option>`).join("");
  }

  fieldCategorySelect.addEventListener("change", () => {
    const isCustom = fieldCategorySelect.value === "__custom__";
    fieldCategoryCustom.classList.toggle("hidden", !isCustom);
    fieldCategoryCustom.required = isCustom;
    if (isCustom) fieldCategoryCustom.focus();
  });

  fieldCurrencyMode.addEventListener("change", () => {
    const isCny = fieldCurrencyMode.value === "cny";
    cnyCalcGroup.classList.toggle("hidden", !isCny);
    if (!isCny) {
      fieldCny.value = "";
    } else {
      autoComputeHkd();
    }
  });

  function autoComputeHkd() {
    if (fieldCurrencyMode.value !== "cny") return;
    const cnyVal = parseFloat(fieldCny.value);
    const rateVal = parseFloat(fieldRate.value);
    if (!isNaN(cnyVal) && cnyVal >= 0 && !isNaN(rateVal) && rateVal > 0) {
      let hkd = cnyVal * rateVal;
      if (fieldAddFee.checked) hkd *= 1.01;
      fieldHkd.value = hkd.toFixed(2);
    }
  }

  fieldCny.addEventListener("input", autoComputeHkd);
  fieldRate.addEventListener("input", autoComputeHkd);
  fieldAddFee.addEventListener("change", autoComputeHkd);

  function openAddModal() {
    document.getElementById("modalTitle").textContent = "Add Updated or Upcoming Expenditure";
    document.getElementById("fieldId").value = "";
    document.getElementById("fieldStatus").value = "upcoming";
    document.getElementById("fieldDate").value = new Date().toISOString().slice(0, 10);
    populateModalOptions();
    document.getElementById("fieldShop").value = "";
    document.getElementById("fieldItemEn").value = "";
    document.getElementById("fieldItemZh").value = "";
    document.getElementById("fieldQty").value = 1;
    fieldCurrencyMode.value = "cny";
    cnyCalcGroup.classList.remove("hidden");
    fieldCny.value = "";
    fieldRate.value = "1.188000";
    fieldAddFee.checked = true;
    fieldHkd.value = "";
    document.getElementById("fieldOrderNo").value = "";
    document.getElementById("fieldNotes").value = "";
    document.getElementById("autofillStatusText").textContent =
      "Have a PDF quotation or receipt? Auto-fill the fields below or type manually.";
    expModal.classList.remove("hidden");
    document.getElementById("fieldItemEn").focus();
  }

  function openEditModal(id) {
    const it = items.find((x) => x.id === id);
    if (!it) return;
    document.getElementById("modalTitle").textContent = "Edit Expenditure";
    document.getElementById("fieldId").value = it.id;
    document.getElementById("fieldStatus").value = it.status || "paid";
    document.getElementById("fieldDate").value = it.date || new Date().toISOString().slice(0, 10);
    populateModalOptions(it.category);
    document.getElementById("fieldShop").value = it.shop || "";
    document.getElementById("fieldItemEn").value = it.itemEn || "";
    document.getElementById("fieldItemZh").value = it.itemZh || "";
    document.getElementById("fieldQty").value = it.qty || 1;

    const hasCny = Number(it.cny) > 0;
    fieldCurrencyMode.value = hasCny ? "cny" : "hkd";
    cnyCalcGroup.classList.toggle("hidden", !hasCny);
    fieldCny.value = hasCny ? Number(it.cny).toFixed(2) : "";
    fieldRate.value = it.rate ? Number(it.rate).toFixed(6) : "1.188000";
    fieldAddFee.checked = true;
    fieldHkd.value = Number(it.hkd || 0).toFixed(2);
    document.getElementById("fieldOrderNo").value = it.orderNo || "";
    document.getElementById("fieldNotes").value = it.notes || "";
    expModal.classList.remove("hidden");
  }

  function closeExpModal() {
    expModal.classList.add("hidden");
  }

  expForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("fieldId").value;
    const category = fieldCategorySelect.value === "__custom__"
      ? fieldCategoryCustom.value.trim()
      : fieldCategorySelect.value;

    if (!category) {
      alert("Please enter a budget category.");
      return;
    }

    const isCny = fieldCurrencyMode.value === "cny";
    const record = {
      id: id || "exp-" + Date.now(),
      status: document.getElementById("fieldStatus").value,
      date: document.getElementById("fieldDate").value,
      category: category,
      shop: document.getElementById("fieldShop").value.trim(),
      itemEn: document.getElementById("fieldItemEn").value.trim(),
      itemZh: document.getElementById("fieldItemZh").value.trim(),
      qty: Math.max(1, parseInt(document.getElementById("fieldQty").value, 10) || 1),
      cny: isCny ? parseFloat(fieldCny.value) || 0 : 0,
      rate: isCny ? parseFloat(fieldRate.value) || 0 : 0,
      hkd: parseFloat(fieldHkd.value) || 0,
      orderNo: document.getElementById("fieldOrderNo").value.trim(),
      notes: document.getElementById("fieldNotes").value.trim()
    };

    if (id) {
      const idx = items.findIndex((x) => x.id === id);
      if (idx !== -1) {
        record.pdfOrder = items[idx].pdfOrder;
        record.page = items[idx].page;
        items[idx] = record;
      }
      showToast("Expenditure updated");
    } else {
      items.unshift(record);
      showToast("New expenditure added");
    }

    saveItems();
    closeExpModal();
    render();
  });

  // --- Budget Limits Modal ---
  const budgetModal = document.getElementById("budgetModal");
  const budgetForm = document.getElementById("budgetForm");

  function openBudgetModal() {
    const container = document.getElementById("budgetInputsContainer");
    const cats = getAllCategories();
    container.innerHTML = cats.map((cat) => {
      const val = budgetCaps[cat] ? Number(budgetCaps[cat]) : "";
      return `
        <div class="form-group">
          <label>${escapeHtml(cat)} (HKD $)</label>
          <input type="number" min="0" step="0.01" data-budget-cat="${escapeHtml(cat)}" value="${val}" placeholder="No limit set" />
        </div>
      `;
    }).join("");
    budgetModal.classList.remove("hidden");
  }

  function closeBudgetModal() {
    budgetModal.classList.add("hidden");
  }

  budgetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = budgetForm.querySelectorAll("input[data-budget-cat]");
    const nextCaps = {};
    inputs.forEach((inp) => {
      const cat = inp.getAttribute("data-budget-cat");
      const v = parseFloat(inp.value);
      if (!isNaN(v) && v > 0) nextCaps[cat] = v;
    });
    budgetCaps = nextCaps;
    saveBudgets();
    closeBudgetModal();
    render();
    showToast("Budget limits saved");
  });

  // --- Pure-JS Genuine .xlsx Workbook Generator (Zero External Dependencies) ---
  const CRC_TABLE = (function () {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    }
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function buildZipStore(files) {
    // files: array of { name: string, data: Uint8Array }
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    files.forEach((f) => {
      const nameBytes = enc.encode(f.name);
      const data = f.data;
      const crc = crc32(data);

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8 flag
      lv.setUint16(8, 0, true); // store (no compression)
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      localParts.push(localHeader, data);
      centralParts.push(centralHeader);
      offset += localHeader.length + data.length;
    });

    let centralSize = 0;
    centralParts.forEach((p) => { centralSize += p.length; });

    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
  }

  function xmlEsc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function colName(idx) {
    let res = "";
    let n = idx;
    while (n > 0) {
      const rem = (n - 1) % 26;
      res = String.fromCharCode(65 + rem) + res;
      n = Math.floor((n - 1) / 26);
    }
    return res;
  }

  function buildSheetXml(colWidths, rows, freezeTop) {
    let xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
    if (freezeTop) {
      xml += '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>';
    }
    xml += '<sheetFormatPr defaultRowHeight="20"/><cols>';
    colWidths.forEach((w, i) => {
      xml += `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`;
    });
    xml += '</cols><sheetData>';
    rows.forEach((r, rIdx) => {
      const rNum = rIdx + 1;
      xml += `<row r="${rNum}" ht="24" customHeight="1">`;
      r.forEach((cell, cIdx) => {
        if (!cell) return;
        const ref = colName(cIdx + 1) + rNum;
        const sAttr = cell.s != null ? ` s="${cell.s}"` : "";
        if (cell.f) {
          xml += `<c r="${ref}"${sAttr}><f>${xmlEsc(cell.f)}</f><v>${cell.v}</v></c>`;
        } else if (cell.t === "n") {
          xml += `<c r="${ref}"${sAttr}><v>${Number(cell.v) || 0}</v></c>`;
        } else {
          xml += `<c r="${ref}"${sAttr} t="inlineStr"><is><t>${xmlEsc(cell.v)}</t></is></c>`;
        }
      });
      xml += '</row>';
    });
    xml += '</sheetData></worksheet>';
    return xml;
  }

  function exportToExcel() {
    const enc = new TextEncoder();
    const sorted = [...items].sort((a, b) => (a.date || "").localeCompare(b.date || "") || (a.pdfOrder || 9999) - (b.pdfOrder || 9999));

    // Sheet 1: All Expenditures
    const s1Rows = [[
      { v: "No.", s: 1 },
      { v: "Status", s: 1 },
      { v: "Date", s: 1 },
      { v: "Budget Category", s: 1 },
      { v: "Shop / Supplier", s: 1 },
      { v: "Item (English)", s: 1 },
      { v: "Chinese Name / Spec", s: 1 },
      { v: "Qty", s: 1 },
      { v: "Cost (CNY ¥)", s: 1 },
      { v: "Cost (HKD $)", s: 1 },
      { v: "Order / Ref No.", s: 1 },
      { v: "Notes", s: 1 }
    ]];

    let totQty = 0, totCny = 0, totHkd = 0;
    sorted.forEach((it, idx) => {
      const statusLabel = it.status === "paid" ? "Paid" : (it.status === "pending" ? "Pending" : "Upcoming");
      totQty += Number(it.qty) || 0;
      totCny += Number(it.cny) || 0;
      totHkd += Number(it.hkd) || 0;
      s1Rows.push([
        { v: idx + 1, t: "n", s: 3 },
        { v: statusLabel, s: 3 },
        { v: it.date || "", s: 3 },
        { v: it.category || "", s: 2 },
        { v: it.shop || "", s: 2 },
        { v: it.itemEn || "", s: 2 },
        { v: it.itemZh || "", s: 2 },
        { v: Number(it.qty) || 1, t: "n", s: 4 },
        { v: Number((Number(it.cny) || 0).toFixed(2)), t: "n", s: 5 },
        { v: Number((Number(it.hkd) || 0).toFixed(2)), t: "n", s: 5 },
        { v: it.orderNo || "", s: 2 },
        { v: it.notes || "", s: 2 }
      ]);
    });

    const lastDataRow = sorted.length + 1;
    if (sorted.length > 0) {
      s1Rows.push([
        { v: "", s: 6 },
        { v: "TOTAL", s: 6 },
        { v: "", s: 6 },
        { v: "", s: 6 },
        { v: "", s: 6 },
        { v: "", s: 6 },
        { v: "", s: 6 },
        { f: `SUM(H2:H${lastDataRow})`, v: totQty, s: 7 },
        { f: `SUM(I2:I${lastDataRow})`, v: Number(totCny.toFixed(2)), s: 8 },
        { f: `SUM(J2:J${lastDataRow})`, v: Number(totHkd.toFixed(2)), s: 8 },
        { v: "", s: 6 },
        { v: "", s: 6 }
      ]);
    }

    // Sheet 2: Category Summary
    const cats = getAllCategories();
    const s2Rows = [[
      { v: "Budget Category", s: 1 },
      { v: "Paid Orders", s: 1 },
      { v: "Paid (HKD $)", s: 1 },
      { v: "Upcoming / Pending Items", s: 1 },
      { v: "Upcoming / Pending (HKD $)", s: 1 },
      { v: "Projected Total (HKD $)", s: 1 },
      { v: "Budget Limit (HKD $)", s: 1 },
      { v: "Remaining Budget (HKD $)", s: 1 }
    ]];

    cats.forEach((cat) => {
      const cItems = items.filter((x) => x.category === cat);
      let pCnt = 0, pHkd = 0, uCnt = 0, uHkd = 0;
      cItems.forEach((x) => {
        if (x.status === "paid") { pCnt++; pHkd += Number(x.hkd) || 0; }
        else { uCnt++; uHkd += Number(x.hkd) || 0; }
      });
      const cap = Number(budgetCaps[cat]) || 0;
      s2Rows.push([
        { v: cat, s: 2 },
        { v: pCnt, t: "n", s: 4 },
        { v: Number(pHkd.toFixed(2)), t: "n", s: 5 },
        { v: uCnt, t: "n", s: 4 },
        { v: Number(uHkd.toFixed(2)), t: "n", s: 5 },
        { v: Number((pHkd + uHkd).toFixed(2)), t: "n", s: 5 },
        cap > 0 ? { v: Number(cap.toFixed(2)), t: "n", s: 5 } : { v: "Uncapped", s: 3 },
        cap > 0 ? { v: Number((cap - pHkd - uHkd).toFixed(2)), t: "n", s: 5 } : { v: "—", s: 3 }
      ]);
    });

    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="2">
    <numFmt numFmtId="164" formatCode="#,##0"/>
    <numFmt numFmtId="165" formatCode="#,##0.00"/>
  </numFmts>
  <fonts count="3">
    <font><sz val="10"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF000000"/><name val="Calibri"/></font>
  </fonts>
  <fills count="4">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1E40AF"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDBEAFE"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="9">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="164" fontId="2" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="2" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
  </cellXfs>
</styleSheet>`;

    const files = [
      {
        name: "[Content_Types].xml",
        data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`)
      },
      {
        name: "_rels/.rels",
        data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`)
      },
      {
        name: "xl/workbook.xml",
        data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="All Expenditures" sheetId="1" r:id="rId1"/>
    <sheet name="Budget Summary" sheetId="2" r:id="rId2"/>
  </sheets>
</workbook>`)
      },
      {
        name: "xl/_rels/workbook.xml.rels",
        data: enc.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`)
      },
      { name: "xl/styles.xml", data: enc.encode(stylesXml) },
      { name: "xl/worksheets/sheet1.xml", data: enc.encode(buildSheetXml([6, 12, 13, 34, 24, 44, 48, 8, 15, 15, 22, 24], s1Rows, true)) },
      { name: "xl/worksheets/sheet2.xml", data: enc.encode(buildSheetXml([36, 14, 16, 22, 22, 20, 18, 22], s2Rows, true)) }
    ];

    const blob = buildZipStore(files);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `2627_DT_Expenditures_${new Date().toISOString().slice(0, 10)}.xlsx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded updated Excel (.xlsx) report");
  }

  // --- 100% Client-Side PDF.js & Tesseract.js Parsing (Works on GitHub Pages & Offline) ---
  if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
  }

  let detectedCandidates = [];
  let currentPreviewUrl = null;

  function detectCategoryFromText(text) {
    const t = String(text || "").toLowerCase();
    if (t.includes("hkscience") || t.includes("science fair")) return "HKscience Fair";
    if (t.includes("after renovation") || t.includes("renovation")) return "2026/27 DT Budget for after renovation";
    if (t.includes("recurrent grant") || t.includes("recurrent")) return "2026/27 DT recurrent grant";
    if (t.includes("dt society") || t.includes("society")) return "2026/27 DT society";
    return DEFAULT_CATEGORIES[0];
  }

  function parseReceiptTextClient(text, sourceLabel, pageNum, forcedCat) {
    const raw = String(text || "").trim();
    if (!raw) return [];
    const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const cat = forcedCat || detectCategoryFromText(raw);

    // 1. Check AlipayHK Transaction Receipt (tolerant of Tesseract CJK spacing like "訂 單 詳 情")
    const compactRaw = raw.replace(/([\u4e00-\u9fff])\s+(?=[\u4e00-\u9fff])/g, "$1");
    const compactLines = compactRaw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

    if (/淘寶交易|淘宝交易|訂單金額|商戶訂單號|1\s*CNY\s*=/.test(compactRaw)) {
      const mPaid = compactRaw.match(/[-—–~]\s*HKD\s*([0-9,]+\.[0-9]{1,2})/i);
      const mOrdAmt = compactRaw.match(/HKD\s*([0-9,]+\.[0-9]{1,2})\s*[\(（]\s*CNY\s*([0-9,]+\.[0-9]{1,2})/i);
      const mDisc = compactRaw.match(/(?:AlipayHK[^\n]*減[^\n]*|優惠[^\n]*?)\s+HKD\s*([0-9,]+\.[0-9]{1,2})/i);
      const mFee = compactRaw.match(/(?:手續費|手续费)\s+HKD\s*([0-9,]+\.[0-9]{1,2})/i);
      const mRate = compactRaw.match(/1\s*CNY\s*=\s*([0-9]+\.[0-9]+)\s*HKD/i);
      const mDt = compactRaw.match(/(\d{2})\/(\d{2})\/(\d{2})\s+\d{2}:\d{2}/);
      const mIso = compactRaw.match(/(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})/);

      let dateStr = new Date().toISOString().slice(0, 10);
      if (mDt) dateStr = `20${mDt[3]}-${mDt[2]}-${mDt[1]}`;
      else if (mIso) dateStr = `${mIso[1]}-${String(mIso[2]).padStart(2, "0")}-${String(mIso[3]).padStart(2, "0")}`;

      let shop = "";
      for (let i = 0; i < compactLines.length; i++) {
        if (/訂單詳情|订单详情/.test(compactLines[i])) {
          let val = compactLines[i].replace(/^.*?(?:訂單詳情|订单详情)\s*[:：]?\s*/, "").trim();
          if (!val && i + 1 < compactLines.length) val = compactLines[i + 1];
          shop = val.replace(/\s*與其他.*$/, "").replace(/\s*[\(（]如適用[\)）].*$/, "").trim();
          break;
        }
      }

      const mMerch = compactRaw.match(/(?:商戶訂單號|商户订单号)\s*[:：]?\s*(T200P)?([A-Z0-9]{12,30})/i);
      const orderNo = mMerch ? mMerch[2].trim() : "";

      const itemLines = [];
      let inNotes = false;
      for (const ln of compactLines) {
        if (/備註|备注/.test(ln)) {
          inNotes = true;
          const rest = ln.replace(/^.*?(?:備註|备注)\s*[:：]?\s*/, "").trim();
          if (rest) itemLines.push(rest);
          continue;
        }
        if (inNotes) {
          if (/對此訂單|对此订单|聯繫客服|联系客服/.test(ln)) break;
          itemLines.push(ln);
        }
      }
      const itemSpec = itemLines.join(" ").trim();
      const mQty = itemSpec.match(/[x×]\s*(\d{1,3})\b/i);
      const qty = mQty ? Math.max(1, parseInt(mQty[1], 10)) : 1;

      const cny = mOrdAmt ? parseFloat(mOrdAmt[2].replace(/,/g, "")) || 0 : 0;
      const ordHkd = mOrdAmt ? parseFloat(mOrdAmt[1].replace(/,/g, "")) || 0 : 0;
      const discHkd = mDisc ? parseFloat(mDisc[1].replace(/,/g, "")) || 0 : 0;
      const feeHkd = mFee ? parseFloat(mFee[1].replace(/,/g, "")) || 0 : 0;
      const rate = mRate ? parseFloat(mRate[1]) || 1.188 : 1.188;
      const hkd = mPaid
        ? parseFloat(mPaid[1].replace(/,/g, "")) || 0
        : (ordHkd > 0 ? Math.max(0, ordHkd - discHkd + feeHkd) : 0);

      return [{
        page: pageNum,
        _isAlipayReceipt: true,
        status: "paid",
        date: dateStr,
        category: cat,
        shop: shop || "Taobao / AlipayHK",
        itemEn: itemSpec || (shop ? `Taobao Order ${shop}` : "AlipayHK Purchase"),
        itemZh: itemSpec,
        qty,
        cny: Number(cny.toFixed(2)),
        rate,
        hkd: Number(hkd.toFixed(2)),
        orderNo,
        notes: sourceLabel ? `AlipayHK (${sourceLabel})` : "AlipayHK receipt"
      }];
    }

    // 2. Check Taobao / Tmall Order Screenshot Text
    if (/实付款|實付款|商品总价|订单信息|订单编号|付款时间|进店逛逛/.test(raw)) {
      const mPayDate = raw.match(/付款[时時][间間]\s*(20\d{2}-\d{2}-\d{2})/) || raw.match(/(20\d{2}-\d{2}-\d{2})\s+\d{2}:\d{2}/);
      const dateStr = mPayDate ? mPayDate[1] : new Date().toISOString().slice(0, 10);
      const mOrd = raw.match(/订单(?:信息|编号)[^\d]*(\d{15,24})/) || raw.match(/支付宝交易号[^\d]*(\d{18,30})/);
      const orderNo = mOrd ? mOrd[1] : "";

      const mPayHkd = raw.match(/[实實]付款\s*HKD\s*([0-9,]+\.?[0-9]*)/i);
      const mPayCny = raw.match(/[实實]付款\s*[¥￥]\s*([0-9,]+\.?[0-9]*)/);
      const mGoods = raw.match(/商品总价[^\d¥￥]*[¥￥]?\s*([0-9,]+\.?[0-9]*)/);
      const cny = mPayCny ? parseFloat(mPayCny[1].replace(/,/g, "")) || 0 : (mGoods ? parseFloat(mGoods[1].replace(/,/g, "")) || 0 : 0);
      const hkd = mPayHkd ? parseFloat(mPayHkd[1].replace(/,/g, "")) || 0 : Number((cny * 1.188 * 1.01).toFixed(2));

      let shop = "";
      for (const ln of lines) {
        if (ln.includes("进店逛逛")) {
          shop = ln.split("进店逛逛")[0].replace(/^(?:天猫|淘宝|企)\s*/, "").replace(/>+$/, "").trim();
          break;
        }
      }
      const skipRe = /已签收|已簽收|领采购|商品总价|运费|海外运费|实付款|价格明细|订单信息|订单编号|支付方式|收货信息|支付宝|创建时间|付款时间|发货时间|成交时间|加入购物车|申请售后|退货宝|包邮到港/;
      const itemLines = [];
      let qty = 0;
      for (const ln of lines) {
        for (const mq of ln.matchAll(/(?:^|\s)[x×](\d{1,3})(?:\s|$)/gi)) {
          qty += parseInt(mq[1], 10);
        }
        if (skipRe.test(ln) || (shop && ln.includes(shop)) || /^[¥￥]?\s*[0-9.]+\s*(?:[x×]\d+)?$/i.test(ln)) continue;
        if (ln.length >= 4 && !/^\d{15,}$/.test(ln)) itemLines.push(ln);
      }

      return [{
        page: pageNum,
        status: "paid",
        date: dateStr,
        category: cat,
        shop: shop || "Taobao / Tmall Shop",
        itemEn: itemLines[0] || "Taobao Purchase",
        itemZh: itemLines.slice(0, 3).join("; "),
        qty: qty > 0 ? qty : 1,
        cny: Number(cny.toFixed(2)),
        rate: 1.188,
        hkd: Number(hkd.toFixed(2)),
        orderNo,
        notes: sourceLabel ? `Taobao (${sourceLabel})` : "Taobao order"
      }];
    }

    // 3. Check Cost-Sheet Tabular Rows (Tab/pipe/multi-space separated with Date + costs)
    const sheetRows = [];
    for (const ln of lines) {
      const mDate = ln.match(/\b(20\d{2}[-/]\d{1,2}[-/]\d{1,2})\b/);
      if (!mDate) continue;
      if (/subtotal|grand total|budget category|shop \/ supplier/i.test(ln)) continue;
      const nums = [...ln.matchAll(/(?:HK\$|HKD|CNY|RMB|¥|￥)?\s*([0-9,]+\.[0-9]{2})\b/gi)].map((m) => parseFloat(m[1].replace(/,/g, "")));
      if (nums.length === 0) continue;

      const dParts = mDate[1].replace(/\//g, "-").split("-");
      const dateStr = `${dParts[0]}-${dParts[1].padStart(2, "0")}-${dParts[2].padStart(2, "0")}`;
      const hkdVal = nums[nums.length - 1];
      const cnyVal = nums.length >= 2 ? nums[nums.length - 2] : 0;

      let rest = ln.replace(mDate[0], "").replace(/(?:HK\$|HKD|CNY|RMB|¥|￥)?\s*[0-9,]+\.[0-9]{2}/gi, "").trim();
      let qty = 1;
      const mQ = rest.match(/\b(\d{1,3})\s*$/);
      if (mQ) {
        qty = Math.max(1, parseInt(mQ[1], 10));
        rest = rest.slice(0, mQ.index).trim();
      }
      const segs = rest.split(/\t|\||\s{2,}/).map((s) => s.trim()).filter(Boolean);
      const rowCat = forcedCat || detectCategoryFromText(ln);
      const shop = segs.length >= 2 ? segs[0] : "Supplier";
      const item = segs.length >= 2 ? segs.slice(1).join(" - ") : (segs[0] || "Cost Sheet Item");

      sheetRows.push({
        page: pageNum,
        status: /upcoming|planned|quote/i.test(ln) ? "upcoming" : "paid",
        date: dateStr,
        category: rowCat,
        shop,
        itemEn: item,
        itemZh: "",
        qty,
        cny: Number(cnyVal.toFixed(2)),
        rate: cnyVal > 0 ? 1.188 : 0,
        hkd: Number(hkdVal.toFixed(2)),
        orderNo: "",
        notes: sourceLabel ? `Cost sheet: ${sourceLabel}` : "Cost sheet"
      });
    }
    if (sheetRows.length >= 1) return sheetRows;

    // 4. General HK Supplier Quotation / Invoice Parser
    const today = new Date().toISOString().slice(0, 10);
    const monthsMap = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
    let dateStr = today;
    const mIso = compactRaw.match(/(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})/);
    const mDmy = compactRaw.match(/\b(\d{1,2})[/-](\d{1,2})[/-](20\d{2})\b/);
    const mMon = compactRaw.match(/\b(\d{1,2})[\s\-/](Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[\s\-/](20\d{2}|\d{2})\b/i);
    if (mIso) {
      dateStr = `${mIso[1]}-${String(mIso[2]).padStart(2, "0")}-${String(mIso[3]).padStart(2, "0")}`;
    } else if (mDmy) {
      dateStr = `${mDmy[3]}-${String(mDmy[2]).padStart(2, "0")}-${String(mDmy[1]).padStart(2, "0")}`;
    } else if (mMon) {
      const mm = monthsMap[mMon[2].slice(0, 3).toLowerCase()];
      const yr = mMon[3].length === 2 ? `20${mMon[3]}` : mMon[3];
      dateStr = `${yr}-${String(mm).padStart(2, "0")}-${String(mMon[1]).padStart(2, "0")}`;
    }

    // Supplier / Shop: prefer clean English company entity (Co. Ltd., Limited) if present, else Chinese company line
    const corpEnLine = compactLines.find((ln) =>
      /(?:co\.?\s*ltd\.?|limited|inc\.?|corporation)/i.test(ln) &&
      !/^(?:for and on behalf|confirmed|authorized|to\s*[:：])/i.test(ln)
    );
    const corpLine = corpEnLine || compactLines.find((ln) =>
      /(?:printing|engineering|technology|company|有限公司|公司)/i.test(ln) &&
      !/^(?:for and on behalf|confirmed|authorized|to\s*[:：])/i.test(ln)
    );
    const mSup = compactRaw.match(/(?:Supplier|Vendor|Merchant|Seller|Company|商戶|供应商)\s*[:：]\s*(.+)/i);
    let shop = corpLine ? corpLine.replace(/^(?:Supplier|Company)\s*[:：]\s*/i, "").trim().slice(0, 70) : "";
    if (!shop && mSup) shop = mSup[1].trim().slice(0, 70);
    if (!shop) shop = compactLines[0].slice(0, 50);

    const mRef = compactRaw.match(/(?:Invoice|Quotation|Quote|Order|Receipt|PO|Ref|單號|单号)[ \t]*(?:No\.?|#)?[ \t]*[:：]?[ \t]*([A-Z0-9][A-Z0-9\-/]*\d[A-Z0-9\-/]*)/i);
    const orderNo = mRef ? mRef[1].trim() : "";

    const mQtyExplicit = compactRaw.match(/(?:Qty|Quantity|數量|数量)\s*[:：]?\s*(\d{1,6})/i);
    const mQtyUnit = compactRaw.match(/\b(\d{1,6})\s*(?:pcs|pc|sets?|copies|units?|個|件|份|本|張|套)\b/i);
    const qty = mQtyExplicit
      ? Math.max(1, parseInt(mQtyExplicit[1], 10))
      : (mQtyUnit ? Math.max(1, parseInt(mQtyUnit[1], 10)) : 1);

    const mTotHkd = compactRaw.match(/(?:Grand\s*Total|Total\s*Amount|Amount\s*Due|Net\s*Total|Total|Price|價錢|價格|金額|總計|总计|合計|合计)[^\n\d]{0,25}(?:HK[$S]|HKD)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i);
    const mTotCny = compactRaw.match(/(?:Grand\s*Total|Total\s*Amount|Amount\s*Due|Net\s*Total|Total|Price|價錢|價格|金額|總計|总计|合計|合计)[^\n\d]{0,25}(?:CNY|RMB|¥|￥)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i);
    const allHkd = [...compactRaw.matchAll(/(?:HK[$S]|HKD)\s*([0-9,]+(?:\.[0-9]{1,2})?)/gi)].map((m) => parseFloat(m[1].replace(/,/g, "")) || 0);
    const allCny = [...compactRaw.matchAll(/(?:CNY|RMB|¥|￥)\s*([0-9,]+(?:\.[0-9]{1,2})?)/gi)].map((m) => parseFloat(m[1].replace(/,/g, "")) || 0);

    const hkd = mTotHkd ? parseFloat(mTotHkd[1].replace(/,/g, "")) || 0 : (allHkd.length ? Math.max(...allHkd) : 0);
    const cny = mTotCny ? parseFloat(mTotCny[1].replace(/,/g, "")) || 0 : (allCny.length ? Math.max(...allCny) : 0);

    // Item Name: prefer "Re :" / "Subject :" / "Item :" if present, then collect specs (Size/Pages/Colour/Paper/Binding)
    const mRe = compactRaw.match(/(?:^|\n)\s*(?:Re|Subject|Project|Item|Description|Product|項目|主題)\s*[:：]\s*(.+)/i);
    const specLines = compactLines.filter((ln) =>
      /^(?:Size|Pages|Colour|Color|Paper|Binding|Proof|Material|Spec|Specification)\s*[:：]/i.test(ln)
    ).map((ln) => ln.replace(/\s+/g, " ").trim());

    const itemCandidates = compactLines.filter((ln) =>
      ln !== shop &&
      !ln.includes(shop) &&
      !/^(?:invoice|quotation|quote|receipt|date|total|grand total|amount|subtotal|price|to|attn|from|tel|fax|moblie|mobile|phone|email|address|rm\s|room\s|delivery|payment|paymant|for and on behalf|confirmed|authorized|supplier|vendor|merchant|seller|company|budget|qty|quantity)\b/i.test(ln)
    ).map((ln) => ln.replace(/^(?:Re|Subject|Item|Description|Product|Specification|Spec)\s*[:：]\s*/i, "").trim()).filter((ln) => ln.length >= 4);

    if (hkd === 0 && cny === 0 && compactLines.length < 2) return [];

    const itemEn = mRe ? mRe[1].trim().slice(0, 90) : (itemCandidates[0] || "Imported Expenditure").slice(0, 90);
    const itemZh = specLines.length > 0
      ? specLines.slice(0, 4).join(" | ").slice(0, 140)
      : itemCandidates.slice(1, 3).join("; ").slice(0, 120);

    return [{
      page: pageNum,
      status: /quotation|quote|proforma|estimate|报价|報價/i.test(compactRaw) ? "upcoming" : (/receipt|paid|收据|收據/i.test(compactRaw) ? "paid" : "pending"),
      date: dateStr,
      category: cat,
      shop,
      itemEn,
      itemZh,
      qty,
      cny: Number(cny.toFixed(2)),
      rate: cny > 0 ? 1.188 : 0,
      hkd: hkd > 0 ? Number(hkd.toFixed(2)) : (cny > 0 ? Number((cny * 1.188 * 1.01).toFixed(2)) : 0),
      orderNo,
      notes: sourceLabel || "Imported from PDF"
    }];
  }

  function groupPdfTextItemsIntoColumns(items) {
    if (!items || items.length === 0) return [];
    // Group by approximate X-columns when items sit side-by-side (e.g. multi-column screenshots)
    const positioned = items
      .filter((it) => it.str && it.str.trim())
      .map((it) => ({
        str: it.str.trim(),
        x: it.transform[4],
        y: it.transform[5]
      }));

    if (positioned.length === 0) return [];

    // Group into lines first (same y within 4pt)
    positioned.sort((a, b) => (Math.abs(b.y - a.y) > 4 ? b.y - a.y : a.x - b.x));
    const lines = [];
    let cur = [positioned[0]];
    for (let i = 1; i < positioned.length; i++) {
      if (Math.abs(positioned[i].y - cur[0].y) <= 4) {
        cur.push(positioned[i]);
      } else {
        cur.sort((a, b) => a.x - b.x);
        lines.push(cur.map((c) => c.str).join("  "));
        cur = [positioned[i]];
      }
    }
    cur.sort((a, b) => a.x - b.x);
    lines.push(cur.map((c) => c.str).join("  "));
    return lines.join("\n");
  }

  async function preprocessImageForOcr(source) {
    // Upscale low-res images (< 1600px wide) to 2x with grayscale contrast for much sharper OCR
    if (!(source instanceof File || source instanceof Blob)) return source;
    try {
      const bitmap = await createImageBitmap(source);
      const scale = bitmap.width < 1500 ? 2.0 : 1.0;
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.filter = "grayscale(100%) contrast(135%)";
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      return canvas;
    } catch (_) {
      return source;
    }
  }

  async function runTesseractOcr(source, onProgress) {
    if (!window.Tesseract) {
      throw new Error("Tesseract.js is still loading or blocked offline. You can paste receipt text below instead.");
    }
    const prepared = await preprocessImageForOcr(source);
    const res = await window.Tesseract.recognize(prepared, "chi_tra+chi_sim+eng", {
      workerPath: "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/worker.min.js",
      corePath: "https://cdn.jsdelivr.net/npm/tesseract.js-core@5/tesseract-core.wasm.js",
      workerBlobURL: true,
      logger: (m) => {
        if (!onProgress) return;
        if (m.status === "recognizing text" && typeof m.progress === "number") {
          onProgress(`Running OCR (${Math.round(m.progress * 100)}%)...`);
        } else if (m.status) {
          const pct = typeof m.progress === "number" ? ` (${Math.round(m.progress * 100)}%)` : "";
          onProgress(`OCR: ${m.status}${pct}...`);
        }
      }
    });
    return (res && res.data && res.data.text) ? res.data.text : "";
  }

  async function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = String(reader.result || "");
        const idx = res.indexOf(",");
        resolve(idx >= 0 ? res.slice(idx + 1) : res);
      };
      reader.onerror = () => reject(new Error("Could not read file for AI scan"));
      reader.readAsDataURL(file);
    });
  }

  function getAiConfig() {
    return {
      key: (localStorage.getItem(STORAGE_KEY_AI_KEY) || "").trim(),
      model: localStorage.getItem(STORAGE_KEY_AI_MODEL) || "gemini-2.5-flash"
    };
  }

  function updateAiStatusUi() {
    const { key, model } = getAiConfig();
    const navLabel = document.getElementById("aiNavLabel");
    const banner = document.getElementById("aiModeBanner");
    const modeText = document.getElementById("aiModeText");
    const btnOpen = document.getElementById("btnOpenAiFromUpload");
    if (key) {
      if (navLabel) navLabel.textContent = "AI Scan: Ready";
      if (banner) banner.classList.add("ai-active");
      if (modeText) modeText.innerHTML = `<strong>Gemini Vision AI (${escapeHtml(model)})</strong> active &mdash; works with any invoice, receipt, or quotation layout.`;
      if (btnOpen) btnOpen.textContent = "AI Settings";
    } else {
      if (navLabel) navLabel.textContent = "AI Scan: Off";
      if (banner) banner.classList.remove("ai-active");
      if (modeText) modeText.innerHTML = `Using <strong>Free Browser Parser (PDF.js + Tesseract.js)</strong>. For any invoice layout, enable Gemini Vision AI.`;
      if (btnOpen) btnOpen.textContent = "Configure Gemini AI Key";
    }
  }

  async function parseWithGeminiAI(file, apiKey, model, onProgress) {
    if (onProgress) onProgress(`Sending "${file.name}" to Gemini Vision AI (${model})...`);
    const base64Data = await fileToBase64(file);
    let mimeType = file.type;
    if (!mimeType) {
      if (/\.pdf$/i.test(file.name)) mimeType = "application/pdf";
      else if (/\.png$/i.test(file.name)) mimeType = "image/png";
      else if (/\.webp$/i.test(file.name)) mimeType = "image/webp";
      else mimeType = "image/jpeg";
    }

    const categoriesList = getAllCategories().join(", ");
    const promptText = [
      "Extract all purchase / expenditure / quotation line-item orders from this document (PDF or receipt/invoice image).",
      "Rules:",
      "- Return JSON matching the schema. If multiple orders exist on the page, return one object per shop order.",
      "- date: YYYY-MM-DD (convert formats like 8-Dec-26 or 08/12/26 to 2026-12-08).",
      `- category: pick the closest match from [${categoriesList}], defaulting to "${DEFAULT_CATEGORIES[0]}" if unclear.`,
      "- shop: Supplier / Company / Shop name (prefer the company name over a contact person).",
      "- itemEn: Concise item title / subject (e.g. from Re:, Item, Description, or product title).",
      "- itemZh: Original Chinese description or key specifications (Size, Pages, Colour, Specs), if any.",
      "- qty: Integer quantity (e.g. 1200 from 1200pcs, or sum of quantities in the order; default 1).",
      "- cny: Amount in CNY/RMB (0 if billed directly in HKD).",
      "- hkd: Final net amount in HKD (e.g. -HKD 1,312.85 -> 1312.85, HK$1,800.00 -> 1800.00). If only CNY is shown, estimate hkd = round(cny * 1.188 * 1.01, 2).",
      "- status: 'upcoming' for quotations/estimates/proforma, 'paid' for paid receipts/orders, 'pending' for unpaid invoices.",
      "- orderNo: Order No., Quotation No., or Invoice No. (strip leading T200P if present on AlipayHK merchant order no)."
    ].join("\n");

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const body = {
      contents: [{
        parts: [
          { inlineData: { mimeType, data: base64Data } },
          { text: promptText }
        ]
      }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            items: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  date: { type: "STRING" },
                  category: { type: "STRING" },
                  shop: { type: "STRING" },
                  itemEn: { type: "STRING" },
                  itemZh: { type: "STRING" },
                  qty: { type: "INTEGER" },
                  cny: { type: "NUMBER" },
                  hkd: { type: "NUMBER" },
                  status: { type: "STRING" },
                  orderNo: { type: "STRING" }
                },
                required: ["date", "category", "shop", "itemEn", "qty", "cny", "hkd", "status"]
              }
            }
          },
          required: ["items"]
        }
      }
    };

    const resp = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!resp.ok) {
      let errMsg = `Gemini API error (${resp.status})`;
      try {
        const errJson = await resp.json();
        if (errJson && errJson.error && errJson.error.message) errMsg = errJson.error.message;
      } catch (_) {}
      throw new Error(errMsg);
    }

    const data = await resp.json();
    const textOut = data && data.candidates && data.candidates[0] && data.candidates[0].content &&
      data.candidates[0].content.parts && data.candidates[0].content.parts[0] &&
      data.candidates[0].content.parts[0].text;
    if (!textOut) throw new Error("Gemini AI returned an empty response.");

    const parsed = JSON.parse(textOut);
    const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
    const normalized = rawItems.map((it) => ({
      page: 1,
      status: ["paid", "upcoming", "pending"].includes(it.status) ? it.status : "paid",
      date: /^\d{4}-\d{2}-\d{2}$/.test(it.date || "") ? it.date : new Date().toISOString().slice(0, 10),
      category: it.category || DEFAULT_CATEGORIES[0],
      shop: it.shop || "Supplier",
      itemEn: it.itemEn || "AI Detected Item",
      itemZh: it.itemZh || "",
      qty: Math.max(1, parseInt(it.qty, 10) || 1),
      cny: Number((Number(it.cny) || 0).toFixed(2)),
      rate: Number(it.cny) > 0 ? 1.188 : 0,
      hkd: Number((Number(it.hkd) || 0).toFixed(2)),
      orderNo: it.orderNo || "",
      notes: `Gemini AI (${file.name})`
    }));

    return { ok: true, filename: file.name, pageCount: 1, aiUsed: true, items: normalized };
  }

  async function parseUploadedFile(file, onProgress) {
    const { key, model } = getAiConfig();
    if (key) {
      try {
        return await parseWithGeminiAI(file, key, model, onProgress);
      } catch (aiErr) {
        showToast(`Gemini AI fallback: ${aiErr.message}`);
      }
    }

    const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
    const isImage = file.type.startsWith("image/") || /\.(png|jpe?g|webp|bmp)$/i.test(file.name);

    if (isImage) {
      if (onProgress) onProgress(`Running browser OCR on "${file.name}"...`);
      const text = await runTesseractOcr(file, onProgress);
      const items = parseReceiptTextClient(text, file.name, 1);
      items.forEach((it) => { delete it._isAlipayReceipt; });
      return { ok: true, filename: file.name, pageCount: 1, ocrUsed: true, items };
    }

    if (isPdf) {
      if (!window.pdfjsLib) {
        throw new Error("PDF.js is still loading or unavailable offline.");
      }
      if (onProgress) onProgress(`Reading PDF "${file.name}" with PDF.js...`);
      const buf = await file.arrayBuffer();
      const pdf = await window.pdfjsLib.getDocument({
        data: new Uint8Array(buf),
        disableWorker: true
      }).promise;
      const pageCount = Math.min(pdf.numPages, 40);
      const allItems = [];
      let lastCategory = "";
      let ocrUsed = false;

      for (let p = 1; p <= pageCount; p++) {
        if (onProgress) onProgress(`Parsing PDF page ${p} of ${pageCount}...`);
        const page = await pdf.getPage(p);
        const textContent = await page.getTextContent();
        let pageText = groupPdfTextItemsIntoColumns(textContent.items);

        // If the page is a scanned/screenshot PDF (little or no selectable text), render & OCR it with Tesseract.js
        const nonHeaderText = String(pageText || "").replace(/2026\/27.*$/gm, "").trim();
        if (nonHeaderText.length < 20 && window.Tesseract) {
          ocrUsed = true;
          const viewport = page.getViewport({ scale: 2.0 });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext("2d");
          await page.render({ canvasContext: ctx, viewport }).promise;
          const ocrText = await runTesseractOcr(canvas, (msg) => {
            if (onProgress) onProgress(`Page ${p}/${pageCount}: ${msg}`);
          });
          pageText = (pageText ? pageText + "\n" : "") + ocrText;
        }

        const cat = detectCategoryFromText(pageText);
        if (/after renovation|recurrent grant|dt society|hkscience|science fair/i.test(pageText)) {
          lastCategory = cat;
        }

        const pageItems = parseReceiptTextClient(pageText, `${file.name} p.${p}`, p, lastCategory || cat);
        pageItems.forEach((it) => {
          delete it._isAlipayReceipt;
          allItems.push(it);
        });
      }

      return { ok: true, filename: file.name, pageCount, ocrUsed, items: allItems };
    }

    throw new Error("Unsupported file type. Please upload a PDF, PNG, or JPG file.");
  }

  function fillManualFormWithDetected(det, sourceName) {
    document.getElementById("fieldStatus").value = det.status || "upcoming";
    if (det.date) document.getElementById("fieldDate").value = det.date;
    populateModalOptions(det.category || DEFAULT_CATEGORIES[0]);
    document.getElementById("fieldShop").value = det.shop || "";
    document.getElementById("fieldItemEn").value = det.itemEn || "";
    document.getElementById("fieldItemZh").value = det.itemZh || "";
    document.getElementById("fieldQty").value = det.qty || 1;

    const hasCny = Number(det.cny) > 0;
    fieldCurrencyMode.value = hasCny ? "cny" : "hkd";
    cnyCalcGroup.classList.toggle("hidden", !hasCny);
    fieldCny.value = hasCny ? Number(det.cny).toFixed(2) : "";
    fieldRate.value = det.rate ? Number(det.rate).toFixed(6) : "1.188000";
    fieldHkd.value = Number(det.hkd || 0).toFixed(2);
    document.getElementById("fieldOrderNo").value = det.orderNo || "";
    document.getElementById("fieldNotes").value = det.notes || (sourceName ? `From ${sourceName}` : "");
  }

  // Manual Form Auto-Fill Input
  document.getElementById("inputAutofillPdf").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;

    const statusSpan = document.getElementById("autofillStatusText");
    statusSpan.textContent = `Scanning "${file.name}"...`;
    try {
      const res = await parseUploadedFile(file, (msg) => {
        statusSpan.textContent = msg;
      });
      if (!res.items || res.items.length === 0) {
        statusSpan.textContent = `No fields detected from "${file.name}". Please fill in manually below.`;
        return;
      }
      if (res.items.length > 1) {
        // Multiple orders in this PDF -> switch smoothly to the multi-item review modal!
        closeExpModal();
        openPdfImportModalWithResults(res);
        return;
      }
      fillManualFormWithDetected(res.items[0], file.name);
      statusSpan.textContent = `Auto-filled from "${file.name}" — review or adjust any field below before saving.`;
      showToast("Fields auto-filled from PDF");
    } catch (err) {
      statusSpan.textContent = err.message || "Could not read PDF. You can continue entering manually.";
    }
  });

  // Smart PDF Import Modal Logic
  const pdfImportModal = document.getElementById("pdfImportModal");
  const pdfDropzone = document.getElementById("pdfDropzone");
  const inputPdfBatch = document.getElementById("inputPdfBatch");
  const pdfLoadingBox = document.getElementById("pdfLoadingBox");
  const pdfErrorBox = document.getElementById("pdfErrorBox");
  const pdfReviewSection = document.getElementById("pdfReviewSection");
  const detectedCardsList = document.getElementById("detectedCardsList");
  const btnConfirmImportPdf = document.getElementById("btnConfirmImportPdf");
  const chkSelectAllDetected = document.getElementById("chkSelectAllDetected");
  const bulkCategoryApply = document.getElementById("bulkCategoryApply");
  const bulkStatusApply = document.getElementById("bulkStatusApply");

  function showUploadedPreview(file) {
    const grid = document.querySelector(".upload-source-grid");
    const box = document.getElementById("uploadedPreviewBox");
    const imgEl = document.getElementById("uploadedImgPreview");
    const pdfBadge = document.getElementById("uploadedPdfBadge");
    document.getElementById("previewFileName").textContent = file.name;

    if (currentPreviewUrl) {
      URL.revokeObjectURL(currentPreviewUrl);
      currentPreviewUrl = null;
    }

    if (file.type.startsWith("image/") || /\.(png|jpe?g|webp)$/i.test(file.name)) {
      currentPreviewUrl = URL.createObjectURL(file);
      imgEl.src = currentPreviewUrl;
      imgEl.classList.remove("hidden");
      pdfBadge.classList.add("hidden");
    } else {
      imgEl.classList.add("hidden");
      pdfBadge.textContent = `PDF Document (${(file.size / 1024).toFixed(0)} KB)`;
      pdfBadge.classList.remove("hidden");
    }
    box.classList.remove("hidden");
    grid.classList.add("with-preview");
  }

  function clearUploadedPreview() {
    const grid = document.querySelector(".upload-source-grid");
    const box = document.getElementById("uploadedPreviewBox");
    if (currentPreviewUrl) {
      URL.revokeObjectURL(currentPreviewUrl);
      currentPreviewUrl = null;
    }
    box.classList.add("hidden");
    grid.classList.remove("with-preview");
  }

  function resetPdfModalState() {
    detectedCandidates = [];
    clearUploadedPreview();
    pdfLoadingBox.classList.add("hidden");
    pdfErrorBox.classList.add("hidden");
    pdfReviewSection.classList.add("hidden");
    detectedCardsList.innerHTML = "";
    btnConfirmImportPdf.disabled = true;
    btnConfirmImportPdf.textContent = "Add Selected Expenditures";
    inputPdfBatch.value = "";
    document.getElementById("pasteReceiptText").value = "";
  }

  function openPdfImportModal() {
    resetPdfModalState();
    pdfImportModal.classList.remove("hidden");
  }

  function closePdfImportModal() {
    pdfImportModal.classList.add("hidden");
  }

  function populateBulkCategoryDropdown() {
    const cats = getAllCategories();
    bulkCategoryApply.innerHTML = '<option value="">Set Category for All...</option>' +
      cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  }

  function updateImportButtonCount() {
    const selectedCount = detectedCandidates.filter((c) => c._checked).length;
    btnConfirmImportPdf.disabled = selectedCount === 0;
    btnConfirmImportPdf.textContent = selectedCount > 0
      ? `Add Selected (${selectedCount}) ${selectedCount === 1 ? "Expenditure" : "Expenditures"}`
      : "Select at least 1 item";
    chkSelectAllDetected.checked = detectedCandidates.length > 0 && selectedCount === detectedCandidates.length;
  }

  function renderDetectedCards() {
    const cats = getAllCategories();
    detectedCardsList.innerHTML = detectedCandidates.map((cand, idx) => {
      const catOptions = cats.map((c) =>
        `<option value="${escapeHtml(c)}" ${cand.category === c ? "selected" : ""}>${escapeHtml(c)}</option>`
      ).join("");

      return `
        <tr class="detected-card ${cand._checked ? "" : "unchecked"}" data-idx="${idx}">
          <td style="text-align:center; padding-top:10px;">
            <input type="checkbox" data-field="_checked" ${cand._checked ? "checked" : ""} />
          </td>
          <td>
            <input type="date" data-field="date" value="${escapeHtml(cand.date)}" />
          </td>
          <td>
            <select data-field="category">${catOptions}</select>
          </td>
          <td>
            <input type="text" data-field="shop" value="${escapeHtml(cand.shop)}" placeholder="Shop / Supplier" />
            ${cand._duplicate ? '<div class="dup-badge" style="margin-top:4px;display:inline-block;">Duplicate Order No.</div>' : ""}
          </td>
          <td>
            <input type="text" data-field="itemEn" value="${escapeHtml(cand.itemEn)}" placeholder="Item & Specification" />
            <input type="text" class="review-sub-input" data-field="itemZh" value="${escapeHtml(cand.itemZh)}" placeholder="Chinese name / spec (optional)" />
          </td>
          <td>
            <input type="number" min="1" step="1" data-field="qty" value="${Number(cand.qty) || 1}" />
          </td>
          <td>
            <input type="number" min="0" step="0.01" data-field="cny" value="${Number(cand.cny || 0).toFixed(2)}" />
          </td>
          <td>
            <input type="number" min="0" step="0.01" data-field="hkd" value="${Number(cand.hkd || 0).toFixed(2)}" />
          </td>
          <td>
            <select data-field="status">
              <option value="paid" ${cand.status === "paid" ? "selected" : ""}>Paid</option>
              <option value="upcoming" ${cand.status === "upcoming" ? "selected" : ""}>Upcoming</option>
              <option value="pending" ${cand.status === "pending" ? "selected" : ""}>Pending</option>
            </select>
            <input type="text" class="review-sub-input" data-field="orderNo" value="${escapeHtml(cand.orderNo)}" placeholder="Order No." />
          </td>
        </tr>
      `;
    }).join("");

    updateImportButtonCount();
  }

  function openPdfImportModalWithResults(res) {
    pdfImportModal.classList.remove("hidden");
    pdfLoadingBox.classList.add("hidden");
    pdfErrorBox.classList.add("hidden");
    populateBulkCategoryDropdown();

    const existingOrderNos = new Set(
      items.map((x) => (x.orderNo || "").trim()).filter((s) => s.length >= 5)
    );

    detectedCandidates = (res.items || []).map((it) => {
      const ord = (it.orderNo || "").trim();
      const isDup = ord.length >= 5 && existingOrderNos.has(ord);
      return Object.assign({}, it, {
        _duplicate: isDup,
        _checked: !isDup
      });
    });

    if (detectedCandidates.length === 0) {
      pdfReviewSection.classList.add("hidden");
      const extraOcrMsg = res.ocrError
        ? `<br><br><strong>Why:</strong> macOS Vision OCR reported <code>${escapeHtml(res.ocrError)}</code>. Launch the app via <strong>Start_DT_Tracker.command</strong> in Finder for full image/screenshot OCR, or paste the receipt text above.`
        : ` You can paste copied receipt text above, click <strong>+ Add Row</strong>, or use <strong>Switch to Manual Input</strong>.`;
      pdfErrorBox.innerHTML =
        `No expenditure items could be auto-detected from <strong>${escapeHtml(res.filename)}</strong>.${extraOcrMsg}`;
      pdfErrorBox.classList.remove("hidden");
      updateImportButtonCount();
      return;
    }

    document.getElementById("pdfDetectedHeading").textContent =
      `Detected ${detectedCandidates.length} ${detectedCandidates.length === 1 ? "expenditure" : "expenditures"} from "${res.filename}" (${res.pageCount || 1} ${(res.pageCount || 1) === 1 ? "page" : "pages"})`;
    pdfReviewSection.classList.remove("hidden");
    renderDetectedCards();
  }

  async function handlePdfBatchFile(file) {
    if (!file) return;
    showUploadedPreview(file);
    pdfErrorBox.classList.add("hidden");
    pdfReviewSection.classList.add("hidden");
    const loadingText = document.getElementById("pdfLoadingText");
    loadingText.textContent = `Scanning "${file.name}" and detecting Date, Budget Category, Shop, Item & Cost...`;
    pdfLoadingBox.classList.remove("hidden");
    btnConfirmImportPdf.disabled = true;

    try {
      const res = await parseUploadedFile(file, (msg) => {
        loadingText.textContent = msg;
      });
      openPdfImportModalWithResults(res);
    } catch (err) {
      pdfLoadingBox.classList.add("hidden");
      pdfErrorBox.textContent = err.message || "Error reading uploaded PDF.";
      pdfErrorBox.classList.remove("hidden");
    }
  }

  document.getElementById("btnClearUpload").addEventListener("click", () => {
    clearUploadedPreview();
    inputPdfBatch.value = "";
    inputPdfBatch.click();
  });

  document.getElementById("btnParsePastedText").addEventListener("click", () => {
    const txt = document.getElementById("pasteReceiptText").value;
    const parsed = parseReceiptTextClient(txt, "Pasted Receipt");
    openPdfImportModalWithResults({
      ok: true,
      filename: "Pasted Text",
      pageCount: 1,
      items: parsed
    });
  });

  document.getElementById("btnAddBlankDetectedRow").addEventListener("click", () => {
    detectedCandidates.push({
      status: "paid",
      date: new Date().toISOString().slice(0, 10),
      category: DEFAULT_CATEGORIES[0],
      shop: "",
      itemEn: "",
      itemZh: "",
      qty: 1,
      cny: 0,
      rate: 1.188,
      hkd: 0,
      orderNo: "",
      notes: "",
      _checked: true,
      _duplicate: false
    });
    pdfErrorBox.classList.add("hidden");
    pdfReviewSection.classList.remove("hidden");
    renderDetectedCards();
  });

  document.getElementById("btnUploadPdf").addEventListener("click", openPdfImportModal);
  document.getElementById("btnClosePdfModal").addEventListener("click", closePdfImportModal);
  document.getElementById("btnCancelPdfModal").addEventListener("click", closePdfImportModal);
  pdfImportModal.addEventListener("click", (e) => { if (e.target === pdfImportModal) closePdfImportModal(); });

  document.getElementById("btnSwitchToManual").addEventListener("click", () => {
    closePdfImportModal();
    openAddModal();
  });

  inputPdfBatch.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) handlePdfBatchFile(file);
  });

  pdfDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    pdfDropzone.classList.add("dragover");
  });
  pdfDropzone.addEventListener("dragleave", () => pdfDropzone.classList.remove("dragover"));
  pdfDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    pdfDropzone.classList.remove("dragover");
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) handlePdfBatchFile(file);
  });

  detectedCardsList.addEventListener("input", (e) => {
    const card = e.target.closest(".detected-card");
    if (!card) return;
    const idx = parseInt(card.getAttribute("data-idx"), 10);
    const field = e.target.getAttribute("data-field");
    if (isNaN(idx) || !field || !detectedCandidates[idx]) return;

    if (field === "_checked") {
      detectedCandidates[idx]._checked = e.target.checked;
      card.classList.toggle("unchecked", !e.target.checked);
      updateImportButtonCount();
      return;
    }

    if (field === "qty") {
      detectedCandidates[idx].qty = Math.max(1, parseInt(e.target.value, 10) || 1);
    } else if (field === "cny") {
      const cnyVal = parseFloat(e.target.value) || 0;
      detectedCandidates[idx].cny = cnyVal;
      const r = detectedCandidates[idx].rate || 1.188;
      if (cnyVal > 0) {
        const autoHkd = Number((cnyVal * r * 1.01).toFixed(2));
        detectedCandidates[idx].hkd = autoHkd;
        const hkdInput = card.querySelector('input[data-field="hkd"]');
        if (hkdInput) hkdInput.value = autoHkd.toFixed(2);
      }
    } else if (field === "hkd") {
      detectedCandidates[idx].hkd = parseFloat(e.target.value) || 0;
    } else {
      detectedCandidates[idx][field] = e.target.value;
    }
  });

  detectedCardsList.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-open-manual]");
    if (!btn) return;
    const idx = parseInt(btn.getAttribute("data-open-manual"), 10);
    const cand = detectedCandidates[idx];
    if (!cand) return;
    closePdfImportModal();
    openAddModal();
    fillManualFormWithDetected(cand);
    document.getElementById("autofillStatusText").textContent =
      "Pre-filled from uploaded PDF — feel free to edit any field manually and click Save Expenditure.";
  });

  chkSelectAllDetected.addEventListener("change", () => {
    const checked = chkSelectAllDetected.checked;
    detectedCandidates.forEach((c) => { c._checked = checked; });
    renderDetectedCards();
  });

  bulkCategoryApply.addEventListener("change", () => {
    const val = bulkCategoryApply.value;
    if (!val) return;
    detectedCandidates.forEach((c) => { if (c._checked) c.category = val; });
    bulkCategoryApply.value = "";
    renderDetectedCards();
  });

  bulkStatusApply.addEventListener("change", () => {
    const val = bulkStatusApply.value;
    if (!val) return;
    detectedCandidates.forEach((c) => { if (c._checked) c.status = val; });
    bulkStatusApply.value = "";
    renderDetectedCards();
  });

  btnConfirmImportPdf.addEventListener("click", () => {
    const selected = detectedCandidates.filter((c) => c._checked);
    if (selected.length === 0) return;

    const now = Date.now();
    const toInsert = selected.map((c, i) => ({
      id: `pdf-imp-${now}-${i}`,
      page: c.page || undefined,
      status: c.status || "paid",
      date: c.date || new Date().toISOString().slice(0, 10),
      category: c.category || DEFAULT_CATEGORIES[0],
      shop: (c.shop || "Unknown Supplier").trim(),
      itemEn: (c.itemEn || "Imported Item").trim(),
      itemZh: (c.itemZh || "").trim(),
      qty: Math.max(1, parseInt(c.qty, 10) || 1),
      cny: Number(c.cny) || 0,
      rate: Number(c.rate) || 0,
      hkd: Number(c.hkd) || 0,
      orderNo: (c.orderNo || "").trim(),
      notes: (c.notes || "").trim()
    }));

    items = [...toInsert, ...items];
    saveItems();
    closePdfImportModal();
    render();
    showToast(`Added ${toInsert.length} ${toInsert.length === 1 ? "expenditure" : "expenditures"} from PDF`);
  });

  // --- Event Listeners ---
  document.getElementById("btnAdd").addEventListener("click", openAddModal);
  document.getElementById("btnCloseModal").addEventListener("click", closeExpModal);
  document.getElementById("btnCancelModal").addEventListener("click", closeExpModal);
  expModal.addEventListener("click", (e) => { if (e.target === expModal) closeExpModal(); });

  document.getElementById("btnManageBudgets").addEventListener("click", openBudgetModal);
  document.getElementById("btnCloseBudgetModal").addEventListener("click", closeBudgetModal);
  document.getElementById("btnCancelBudget").addEventListener("click", closeBudgetModal);
  budgetModal.addEventListener("click", (e) => { if (e.target === budgetModal) closeBudgetModal(); });

  document.getElementById("btnExportExcel").addEventListener("click", exportToExcel);

  // Data Backup menu
  const btnDataMenu = document.getElementById("btnDataMenu");
  const dataMenuPopup = document.getElementById("dataMenuPopup");
  btnDataMenu.addEventListener("click", (e) => {
    e.stopPropagation();
    dataMenuPopup.classList.toggle("hidden");
  });
  document.addEventListener("click", () => dataMenuPopup.classList.add("hidden"));

  document.getElementById("btnExportJson").addEventListener("click", () => {
    const payload = { exportedAt: new Date().toISOString(), budgetCaps, items };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `2627_DT_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("JSON backup downloaded");
  });

  document.getElementById("inputImportJson").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (Array.isArray(parsed.items)) {
          items = parsed.items;
          if (parsed.budgetCaps) budgetCaps = parsed.budgetCaps;
          saveItems();
          saveBudgets();
          render();
          showToast(`Imported ${items.length} records`);
        } else {
          alert("Invalid backup JSON format.");
        }
      } catch (err) {
        alert("Could not parse JSON file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("btnResetData").addEventListener("click", () => {
    if (confirm("Reset all records back to the original 34 purchases from the PDF? Any custom added items will be cleared.")) {
      items = JSON.parse(JSON.stringify(INITIAL_EXPENDITURES));
      saveItems();
      render();
      showToast("Reset to original 34 PDF records");
    }
  });

  // Table Row Actions
  document.getElementById("tableBody").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    const id = btn.getAttribute("data-id");

    if (action === "edit") {
      openEditModal(id);
    } else if (action === "mark-paid") {
      const it = items.find((x) => x.id === id);
      if (it) {
        it.status = "paid";
        saveItems();
        render();
        showToast("Marked as Paid");
      }
    } else if (action === "delete") {
      const it = items.find((x) => x.id === id);
      if (it && confirm(`Delete "${it.itemEn}" (${fmtHkd(it.hkd)})?`)) {
        items = items.filter((x) => x.id !== id);
        saveItems();
        render();
        showToast("Record deleted");
      }
    }
  });

  // Filters
  document.getElementById("searchInput").addEventListener("input", (e) => {
    filterState.search = e.target.value;
    renderTable();
  });

  document.getElementById("statusPills").addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    document.querySelectorAll("#statusPills .pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    filterState.status = pill.getAttribute("data-status");
    renderTable();
  });

  document.getElementById("categoryFilter").addEventListener("change", (e) => {
    filterState.category = e.target.value;
    renderCategoryCards();
    renderTable();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    filterState.sort = e.target.value;
    renderTable();
  });

  document.getElementById("btnClearFilters").addEventListener("click", () => {
    filterState.search = "";
    filterState.status = "all";
    filterState.category = "all";
    document.getElementById("searchInput").value = "";
    document.getElementById("categoryFilter").value = "all";
    document.querySelectorAll("#statusPills .pill").forEach((p) => {
      p.classList.toggle("active", p.getAttribute("data-status") === "all");
    });
    renderCategoryCards();
    renderTable();
  });

  // --- Gemini AI Settings Modal Events ---
  const aiSettingsModal = document.getElementById("aiSettingsModal");
  function openAiSettingsModal() {
    const { key, model } = getAiConfig();
    document.getElementById("fieldGeminiKey").value = key;
    document.getElementById("fieldGeminiModel").value = model;
    aiSettingsModal.classList.remove("hidden");
  }
  function closeAiSettingsModal() {
    aiSettingsModal.classList.add("hidden");
  }

  document.getElementById("btnAiSettings").addEventListener("click", openAiSettingsModal);
  document.getElementById("btnOpenAiFromUpload").addEventListener("click", openAiSettingsModal);
  document.getElementById("btnCloseAiModal").addEventListener("click", closeAiSettingsModal);
  document.getElementById("btnCancelAiModal").addEventListener("click", closeAiSettingsModal);
  aiSettingsModal.addEventListener("click", (e) => { if (e.target === aiSettingsModal) closeAiSettingsModal(); });

  document.getElementById("btnClearAiKey").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY_AI_KEY);
    document.getElementById("fieldGeminiKey").value = "";
    updateAiStatusUi();
    closeAiSettingsModal();
    showToast("Gemini AI key cleared (using free browser OCR)");
  });

  document.getElementById("aiSettingsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const key = document.getElementById("fieldGeminiKey").value.trim();
    const model = document.getElementById("fieldGeminiModel").value;
    if (key) localStorage.setItem(STORAGE_KEY_AI_KEY, key);
    else localStorage.removeItem(STORAGE_KEY_AI_KEY);
    localStorage.setItem(STORAGE_KEY_AI_MODEL, model);
    updateAiStatusUi();
    closeAiSettingsModal();
    showToast(key ? "Gemini Vision AI enabled!" : "Saved (free browser OCR active)");
  });

  // Initial Render
  updateAiStatusUi();
  render();
})();
