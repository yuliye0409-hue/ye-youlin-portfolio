// EMOTIAN KEYCAPS — Native Interactive IP Case Study for Yuli Studio
// Matches Yuli Studio's Swiss-gallery light aesthetic, pill filters, segmented controls,
// native toast announcements, and native fullscreen #image-dialog lightbox.

const BASE = 'assets/work/emotian-keycaps';

const CHARACTERS = [
  { id:'esc', code:'NO.01', keyLabel:'ESC', cnName:'咔粒', enName:'KALi', role:'18:00 准点撤退官', quote:'“今天先演到这，明天再演情绪稳定”', waveType:'smile', waveName:'18:00 微笑舒缓波', freq:'FREQ: 06:00 PM', heightMm:'85.0 mm', bodyColor:'#EFECE4', ledColor:'#3CE8D2', btnColor:'#E86F2C', s1Outfit:'咖啡师 Barista', char2dImg:`${BASE}/char-01-esc.png`, s1WhiteImg:`${BASE}/s1-01-esc-white.jpg`, s1SceneImg:`${BASE}/s1-01-esc-scene.png`, desc:'温润奶油白机身搭配发光薄荷青 LED 双眼，是所有打工人的下班护身符。轻按即刻切换「下班模式」，专治加班焦虑与无意义内耗。' },
  { id:'ctrl', code:'NO.02', keyLabel:'CTRL', cnName:'阿控', enName:'KONG', role:'早C续命控场王', quote:'“冰美式续命，表面冷静，内心已崩99次”', waveType:'square', waveName:'0 BUG 精准方波', freq:'FREQ: 100% SYNC', heightMm:'94.0 mm', bodyColor:'#B8F2E6', ledColor:'#4DA6FF', btnColor:'#2B7DE9', s1Outfit:'学院西装 Preppy', char2dImg:`${BASE}/char-02-ctrl.png`, s1WhiteImg:`${BASE}/s1-02-ctrl-white.jpg`, s1SceneImg:`${BASE}/s1-02-ctrl-scene.jpg`, desc:'头顶自带情绪信号天线与像素眼镜屏，永远保持理性方波节奏。Ctrl+C / Ctrl+V 是他的职场生存哲学，咖啡因是他的唯一电源。' },
  { id:'enter', code:'NO.03', keyLabel:'ENTER', cnName:'大壮', enName:'ZHUANG', role:'满血确认干饭人', quote:'“收到！好的！马上改！（其实还没动）”', waveType:'pulse', waveName:'元气冲刺脉搏波', freq:'FREQ: 140 BPM', heightMm:'85.0 mm', bodyColor:'#FFD6BA', ledColor:'#FFD23F', btnColor:'#FF4D4F', s1Outfit:'星级大厨 Chef', char2dImg:`${BASE}/char-03-enter.png`, s1WhiteImg:`${BASE}/s1-04-enter-white.jpg`, s1SceneImg:`${BASE}/s1-04-enter-scene.jpg`, desc:'温暖蜜桃橘机身配上永远元气满满的 ^ ^ 笑眼，140 BPM 的强心电脉搏波代表极速执行力——以及中午 11:55 抢第一批外卖的热情。' },
  { id:'del', code:'NO.04', keyLabel:'DEL', cnName:'碎碎', enName:'SUI', role:'职场大饼粉碎机', quote:'“与其精神内耗自己，不如一键外耗别人”', waveType:'zigzag', waveName:'粉碎内耗锯齿波', freq:'FREQ: RESET ALL', heightMm:'91.0 mm', bodyColor:'#DCD0FF', ledColor:'#FF5C93', btnColor:'#8C52FF', s1Outfit:'条纹毛绒 Cozy', char2dImg:`${BASE}/char-04-del.png`, s1WhiteImg:`${BASE}/s1-03-del-white.jpg`, s1SceneImg:`${BASE}/s1-03-del-scene.jpg`, desc:'香芋紫微恶魔角轮廓与犀利洋红锯齿波形，专职粉碎临时加需求、无休止画饼与无效周报，是工位上最具态度的解压开关。' },
  { id:'space', code:'NO.05', keyLabel:'SPACE', cnName:'梦梦', enName:'MENG', role:'带薪放空摸鱼家', quote:'“身体在工位，灵魂早已飞去阿勒泰”', waveType:'sine', waveName:'带薪放空慢正弦', freq:'FREQ: 0.5 HZ ZEN', heightMm:'84.0 mm', bodyColor:'#FAF8F5', ledColor:'#B388FF', btnColor:'#A6B0BE', s1Outfit:'云朵睡衣 Cloud', char2dImg:`${BASE}/char-05-space.png`, s1WhiteImg:`${BASE}/s1-06-space-white.jpg`, s1SceneImg:`${BASE}/s1-06-space-scene.jpg`, desc:'云朵白配色与 0.5Hz 舒缓慢正弦波，提醒高强度运转的大脑随时按一下 SPACE 留白五分钟，合理合法给情绪充个慢电。' },
  { id:'shift', code:'NO.06', keyLabel:'SHIFT', cnName:'闪闪', enName:'SHAN', role:'降噪耳机音乐控', quote:'“戴上降噪耳机，全世界都与我无关 ♪”', waveType:'eq', waveName:'耳机音乐均衡波', freq:'FREQ: LO-FI ON', heightMm:'85.0 mm', bodyColor:'#FFD6E7', ledColor:'#FF85B3', btnColor:'#FADB14', s1Outfit:'法式探店 Chic', char2dImg:`${BASE}/char-06-shift.png`, s1WhiteImg:`${BASE}/s1-05-shift-white.jpg`, s1SceneImg:`${BASE}/s1-05-shift-scene.jpg`, desc:'樱花粉圆润机身搭配跃动的四段音乐均衡器声波，一键把枯燥通勤与格子间切换成 Lo-Fi BGM 漫游现场。' }
];

const SEASONS = [
  { id:'s1', tag:'SEASON 01', short:'慢享日常', title:'S1 · 慢享时光与职场日常', sub:'首发主力盲盒系列 · 配无字纯享场景身份卡 + 纯白底 3D 模型', secName:'ESC 咔粒 · 焦糖金箔水晶版', figures:[
    { code:'NO.01', name:'ESC 咔粒', outfit:'咖啡师', img:`${BASE}/s1-01-esc-white.jpg`, scene:`${BASE}/s1-01-esc-scene.png`, ratio:'1:6' },
    { code:'NO.02', name:'CTRL 阿控', outfit:'学院西装', img:`${BASE}/s1-02-ctrl-white.jpg`, scene:`${BASE}/s1-02-ctrl-scene.jpg`, ratio:'1:6' },
    { code:'NO.03', name:'DEL 碎碎', outfit:'条纹毛绒', img:`${BASE}/s1-03-del-white.jpg`, scene:`${BASE}/s1-03-del-scene.jpg`, ratio:'1:6' },
    { code:'NO.04', name:'ENTER 大壮', outfit:'星级大厨', img:`${BASE}/s1-04-enter-white.jpg`, scene:`${BASE}/s1-04-enter-scene.jpg`, ratio:'1:6' },
    { code:'NO.05', name:'SHIFT 闪闪', outfit:'法式探店', img:`${BASE}/s1-05-shift-white.jpg`, scene:`${BASE}/s1-05-shift-scene.jpg`, ratio:'1:6' },
    { code:'NO.06', name:'SPACE 梦梦', outfit:'云朵睡衣', img:`${BASE}/s1-06-space-white.jpg`, scene:`${BASE}/s1-06-space-scene.jpg`, ratio:'1:6' },
    { code:'★ SECRET', name:'ESC 咔粒', outfit:'焦糖金箔水晶版', img:`${BASE}/s1-07-secret-white.jpg`, scene:`${BASE}/s1-07-secret-scene.png`, ratio:'1:72', isSecret:true }
  ]},
  { id:'s2', tag:'SEASON 02', short:'户外露营', title:'S2 · 户外露营松弛系列', sub:'逃离格子间山野主题 · 隐藏款采用半透极光冰晶折射工艺', secName:'ENTER 大壮 · 极光冰晶版', figures:[
    { code:'NO.01', name:'ESC 咔粒', outfit:'露营探险家', img:`${BASE}/s2-01-esc.jpg`, ratio:'1:6' },
    { code:'NO.02', name:'CTRL 阿控', outfit:'薄荷运动夹克', img:`${BASE}/s2-02-ctrl.jpg`, ratio:'1:6' },
    { code:'NO.03', name:'DEL 碎碎', outfit:'机能马甲', img:`${BASE}/s2-03-del.jpg`, ratio:'1:6' },
    { code:'NO.04', name:'ENTER 大壮', outfit:'工装背带', img:`${BASE}/s2-04-enter.jpg`, ratio:'1:6' },
    { code:'NO.05', name:'SHIFT 闪闪', outfit:'糖果果冻', img:`${BASE}/s2-05-shift.jpg`, ratio:'1:6' },
    { code:'NO.06', name:'SPACE 梦梦', outfit:'柔雾浴袍', img:`${BASE}/s2-06-space.jpg`, ratio:'1:6' },
    { code:'★ SECRET', name:'ENTER 大壮', outfit:'极光冰晶版', img:`${BASE}/s2-07-secret.jpg`, ratio:'1:72', isSecret:true }
  ]},
  { id:'s3', tag:'SEASON 03', short:'赛博霓虹', title:'S3 · 赛博霓虹潮酷系列', sub:'暗夜霓虹与 Y2K 街头主题 · 隐藏款采用镜面液态银电镀工艺', secName:'SHIFT 闪闪 · 液态银电镀版', figures:[
    { code:'NO.01', name:'ESC 咔粒', outfit:'雨天斗篷', img:`${BASE}/s3-01-esc.jpg`, ratio:'1:6' },
    { code:'NO.02', name:'CTRL 阿控', outfit:'极客白大褂', img:`${BASE}/s3-02-ctrl.jpg`, ratio:'1:6' },
    { code:'NO.03', name:'DEL 碎碎', outfit:'叛逆牛仔', img:`${BASE}/s3-03-del.jpg`, ratio:'1:6' },
    { code:'NO.04', name:'ENTER 大壮', outfit:'复古棒球服', img:`${BASE}/s3-04-enter.jpg`, ratio:'1:6' },
    { code:'NO.05', name:'SHIFT 闪闪', outfit:'Y2K 打歌服', img:`${BASE}/s3-05-shift.jpg`, ratio:'1:6' },
    { code:'NO.06', name:'SPACE 梦梦', outfit:'摇粒绒睡衣', img:`${BASE}/s3-06-space.jpg`, ratio:'1:6' },
    { code:'★ SECRET', name:'SHIFT 闪闪', outfit:'液态银电镀版', img:`${BASE}/s3-07-secret.jpg`, ratio:'1:72', isSecret:true }
  ]},
  { id:'s4', tag:'SEASON 04', short:'星夜冬日', title:'S4 · 星夜冬日幻想系列', sub:'冬日暖绒与梦境星月主题 · 隐藏款采用星云紫晶珠光渐变工艺', secName:'SPACE 梦梦 · 星云紫晶版', figures:[
    { code:'NO.01', name:'ESC 咔粒', outfit:'冬日暖绒外套', img:`${BASE}/s4-01-esc.jpg`, ratio:'1:6' },
    { code:'NO.02', name:'CTRL 阿控', outfit:'休闲斜挎卫衣', img:`${BASE}/s4-02-ctrl.jpg`, ratio:'1:6' },
    { code:'NO.03', name:'DEL 碎碎', outfit:'恶魔披风', img:`${BASE}/s4-03-del.jpg`, ratio:'1:6' },
    { code:'NO.04', name:'ENTER 大壮', outfit:'健身背心', img:`${BASE}/s4-04-enter.jpg`, ratio:'1:6' },
    { code:'NO.05', name:'SHIFT 闪闪', outfit:'黑胶圆包卫衣', img:`${BASE}/s4-05-shift.jpg`, ratio:'1:6' },
    { code:'NO.06', name:'SPACE 梦梦', outfit:'星月披肩', img:`${BASE}/s4-06-space.jpg`, ratio:'1:6' },
    { code:'★ SECRET', name:'SPACE 梦梦', outfit:'星云紫晶版', img:`${BASE}/s4-07-secret.jpg`, ratio:'1:72', isSecret:true }
  ]}
];

const SWATCHES = [
  { name:'KLEIN BLUE', cn:'品牌克莱因蓝', hex:'#0038C6', bg:'#0038C6', rgb:'0 / 56 / 198', cmyk:'C100 M78 Y0 K0', pms:'PMS 286 C', dark:false, ac:'#E8FF2A' },
  { name:'OBSIDIAN', cn:'暗黑硬件黑', hex:'#0B0E14', bg:'#0B0E14', rgb:'11 / 14 / 20', cmyk:'C75 M68 Y65 K90', pms:'PMS Black 6 C', dark:false, ac:'#3CE8D2' },
  { name:'ACID VOLT', cn:'酸性电光黄', hex:'#E8FF2A', bg:'#E8FF2A', rgb:'232 / 255 / 42', cmyk:'C14 M0 Y92 K0', pms:'PMS 388 C', dark:true, ac:'#0038C6' },
  { name:'LED CYAN', cn:'情绪脉冲青', hex:'#3CE8D2', bg:'#3CE8D2', rgb:'60 / 232 / 210', cmyk:'C62 M0 Y30 K0', pms:'PMS 3255 C', dark:true, ac:'#0B0E14' }
];

const MOCKUPS = [
  { no:'01', title:'盲盒彩盒 + 85mm 3D 咖啡师手办', sub:'BLIND BOX & VINYL FIGURE', cat:'核心包装', img:`${BASE}/mockup-01-blindbox.png`, spec:'72×72×110mm · 350g白卡覆哑膜 + E-WAVE 局部光油UV' },
  { no:'02', title:'双款潮酷磁吸 iPhone 16 Pro 手机壳', sub:'MAGSAFE PHONE CASES', cat:'3C 周边', img:`${BASE}/mockup-02-cases.png`, spec:'71.5×149.6mm · 磨砂 PC + 立体浮雕 UV' },
  { no:'03', title:'12oz 通勤显眼包纯棉帆布袋', sub:'COMMUTE CANVAS TOTES', cat:'时尚通勤', img:`${BASE}/mockup-03-totes.png`, spec:'360×400mm · 12oz纯棉四专色丝网印' },
  { no:'04', title:'早 C 续命咖啡联名杯套 + 模切贴纸', sub:'COFFEE COLLAB & STICKERS', cat:'跨界联名', img:`${BASE}/mockup-04-coffee-stickers.png`, spec:'16oz 瓦楞隔热杯套 + A5 防水哑面贴纸' },
  { no:'05', title:'S1 6 入端盒展示箱 + 身份卡 + 脉冲胶带', sub:'6-PACK DISPLAY & TAPE', cat:'货架陈列', img:`${BASE}/mockup-05-display-box.png`, spec:'222×150×116mm 异形端盒 + 黑金烫印身份卡' },
  { no:'06', title:'「EMOTIAN CLUB」线下快闪补给站空间', sub:'OFFLINE POP-UP STORE', cat:'空间体验', img:`${BASE}/mockup-06-popup.png`, spec:'1.5m 发光可按压 ESC 装置 + 霓虹脉搏盲盒墙' }
];

const SOCIALS = [
  { tag:'XHS 01 · 周五露营逃离', char:'ESC 咔粒', wave:'smile', color:'#3CE8D2', title:'周五 18:00\n一键逃离工位', sub:'把 PPT 留给下周一，把晚风留给自己', tags:'#班味清零计划 #逃离格子间', img:`${BASE}/social-01-esc-camping.jpg` },
  { tag:'XHS 02 · 赛博拒绝内耗', char:'DEL 碎碎', wave:'zigzag', color:'#FF5C93', title:'拒绝精神内耗\n需求一键粉碎', sub:'不合理的大饼？交给 DEL 碎碎原地清零', tags:'#拒绝画饼 #职场护身符', img:`${BASE}/social-02-del-cyber.jpg` },
  { tag:'XHS 03 · 周末法式松弛', char:'SHIFT 闪闪', wave:'eq', color:'#FF85B3', title:'戴上降噪耳机\n切换松弛频道', sub:'周末拒绝工作消息，专心喝完这杯澳白 ♪', tags:'#周末探店 #松弛感天花板', img:`${BASE}/social-03-shift-cafe.jpg` },
  { tag:'XHS 04 · 深夜治愈慢充', char:'SPACE 梦梦', wave:'sine', color:'#B388FF', title:'允许自己放空\n电量慢充中…', sub:'今天已经很棒了，按下 SPACE 给灵魂留点白', tags:'#允许一切发生 #晚安地球', img:`${BASE}/social-04-space-moon.jpg` }
];

const LOGO_THEMES = {
  klein: { label:'克莱因蓝主态', bg:'#0038C6', frame:'#FFFFFF', wave:'#3CE8D2', wmMain:'#FFFFFF', wmAcc:'#E8FF2A', sub:'#BFDBFE', glow:true },
  dark:  { label:'暗黑科技发光态', bg:'#080B10', frame:'#FFFFFF', wave:'#3CE8D2', wmMain:'#FFFFFF', wmAcc:'#3CE8D2', sub:'#3CE8D2', glow:true },
  mono:  { label:'100%K 单色压凹态', bg:'#FFFFFF', frame:'#111318', wave:'#111318', wmMain:'#111318', wmAcc:'#111318', sub:'#475569', glow:false },
  volt:  { label:'酸性荧光潮玩态', bg:'#E8FF2A', frame:'#111318', wave:'#0038C6', wmMain:'#111318', wmAcc:'#0038C6', sub:'#111318', glow:false }
};

function svgEWave(size, frameCol, waveCol, waveType = 'pulse', animated = true, glow = true) {
  const paths = {
    smile: 'M 35 51 Q 54 63 72 51 H 88',
    square: 'M 35 56 H 46 V 42 H 60 V 58 H 74 V 50 H 88',
    pulse: 'M 35 52 H 44 L 51 37 L 60 66 L 68 48 L 74 52 H 88',
    zigzag: 'M 35 52 L 43 40 L 52 62 L 61 40 L 70 62 L 78 52 H 88',
    sine: 'M 35 52 C 47 36, 61 68, 75 52 H 88'
  };
  const p = paths[waveType] || paths.pulse;
  const inner = waveType === 'eq'
    ? `<line x1="38" y1="44" x2="38" y2="60" stroke="${waveCol}" stroke-width="5.8" stroke-linecap="round" class="${animated ? 'ip-led-breathe' : ''}"/>
       <line x1="49" y1="36" x2="49" y2="68" stroke="${waveCol}" stroke-width="5.8" stroke-linecap="round"/>
       <line x1="60" y1="42" x2="60" y2="62" stroke="${waveCol}" stroke-width="5.8" stroke-linecap="round" class="${animated ? 'ip-led-breathe' : ''}"/>
       <line x1="71" y1="47" x2="71" y2="57" stroke="${waveCol}" stroke-width="5.8" stroke-linecap="round"/>
       <line x1="82" y1="52" x2="89" y2="52" stroke="${waveCol}" stroke-width="5.8" stroke-linecap="round"/>`
    : `${glow ? `<path d="${p}" stroke="${waveCol}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" opacity="0.22"/>` : ''}
       <path d="${p}" stroke="${waveCol}" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round" opacity="${animated ? 0.45 : 1}"/>
       ${animated ? `<path d="${p}" stroke="${waveCol}" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round" class="ip-signal-sweep"/>` : ''}`;
  return `<svg width="${size}" height="${size}" style="width:${size}px;height:${size}px" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M 73 19 H 33 C 23 19 19 25 18 35 L 14 68 C 13 78 19 84 29 84 H 73 C 81 84 85 79 85 73" stroke="${frameCol}" stroke-width="10.8" stroke-linecap="round" stroke-linejoin="round"/>
    ${inner}
    ${glow ? `<circle cx="81" cy="19" r="9.2" fill="${waveCol}" class="${animated ? 'ip-led-breathe' : ''}" opacity="0.24"/>` : ''}
    <circle cx="81" cy="19" r="6.6" fill="${waveCol}"/>
  </svg>`;
}

function svgWordmark(w, mainCol, accCol) {
  const h = Math.round((w * 58) / 424);
  return `<svg width="${w}" height="${h}" style="width:${w}px;max-width:100%;height:auto" viewBox="0 0 424 58" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="EMOTIAN">
    <path d="M 64 11 H 32 C 25 11 22 15 22 21 V 37 C 22 43 25 47 32 47 H 64" stroke="${mainCol}" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 39 29 H 44 L 48 21 L 53 37 L 57 29 H 64" stroke="${accCol}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 86 47 V 16 C 86 11 90 10 94 14 L 108 31 L 122 14 C 126 10 130 11 130 16 V 47" stroke="${mainCol}" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 161 11 H 183 C 189 11 192 15 193 21 L 196 37 C 197 43 193 47 186 47 H 158 C 151 47 147 43 148 37 L 151 21 C 152 15 155 11 161 11 Z" stroke="${mainCol}" stroke-width="7.2" stroke-linejoin="round"/>
    <path d="M 214 11 H 250 M 232 11 V 47" stroke="${mainCol}" stroke-width="7.2" stroke-linecap="round"/>
    <path d="M 270 23 V 47" stroke="${mainCol}" stroke-width="7.2" stroke-linecap="round"/>
    <circle cx="270" cy="11.5" r="4.8" fill="${accCol}"/>
    <path d="M 292 47 L 308 14 C 310 10 314 10 316 14 L 332 47" stroke="${mainCol}" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 304 36 H 320" stroke="${mainCol}" stroke-width="6.4" stroke-linecap="round"/>
    <path d="M 354 47 V 15 C 354 11 358 10 361 14 L 391 44 C 394 48 398 47 398 43 V 11" stroke="${mainCol}" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function svgHorizon(col) {
  return `<svg viewBox="0 0 1800 38" style="width:100%;height:30px;display:block" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <path d="M 0 19 H 820 L 844 4 L 874 34 L 900 12 L 914 19 H 1800" stroke="${col}" stroke-width="2" opacity="0.28" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 0 19 H 820 L 844 4 L 874 34 L 900 12 L 914 19 H 1800" stroke="${col}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" class="ip-horizon-flow"/>
    <circle cx="914" cy="19" r="5" fill="${col}" class="ip-led-breathe"/>
    <circle cx="914" cy="19" r="3.2" fill="#141414"/>
  </svg>`;
}

export function IpCaseStudyContent() {
  return `
  <div class="ip-case" data-ip-case>
    <!-- Hero Hardware Specimen Stage -->
    <div class="ip-hero-stage">
      <div class="ip-hero-copy">
        <div>
          <div class="ip-hero-brand">
            <div class="ip-hero-icon-frame" data-ip-hero-icon></div>
            <div>${svgWordmark(220, '#FFFFFF', '#E8FF2A')}</div>
          </div>
          <p class="ip-hero-lead" style="margin-top:22px">专治「班味」的桌面情绪嘴替</p>
          <p class="ip-hero-sub">从底层角色基因推导至 3D 潮玩盲盒、E-WAVE 脉冲超级符号系统与全渠道实体落地的原创 IP 品牌全案。将年轻上班族无处安放的职场情绪，转译为可触摸、可发光、可解压的物理桌面硬件伙伴。</p>
        </div>

        <div class="ip-signal-bar">
          <div class="ip-signal-label">
            <span class="ip-signal-dot" data-ip-signal-dot></span>
            <span>LIVE E-WAVE SIGNAL · 点击键帽实时切换全案脉冲频率与角色光效</span>
          </div>
          <div class="ip-pill-row" data-ip-hero-pills></div>
        </div>

        <div class="ip-meta-strip">
          <div><span>BRAND / IP</span><strong>EMOTIAN KEYCAPS 情绪键帽</strong></div>
          <div><span>DISCIPLINE</span><strong>IP 全案 / 品牌 VI / 3D 潮玩</strong></div>
          <div><span>盲盒矩阵</span><strong>4 季 28 款（含 4 款 1:72 隐藏）</strong></div>
          <div><span>实物延展</span><strong>1:1 刀模 · 7 组全生态样机</strong></div>
        </div>
      </div>

      <button type="button" class="ip-hero-visual" data-ip-zoom="${BASE}/hero-neon-split.jpg" data-ip-title="EMOTIAN KEYCAPS · 六大情绪键帽角色霓虹视觉">
        <img src="${BASE}/hero-neon-split.jpg" alt="EMOTIAN KEYCAPS 六大角色霓虹视觉" loading="eager" decoding="async">
        <span class="ip-zoom-badge">放大查看 ＋</span>
      </button>
    </div>

    <!-- 01 · BRAND INSIGHT -->
    <section class="ip-section">
      <div class="ip-section-top">
        <span>01 / PROJECT BACKGROUND &amp; EMOTIONAL INSIGHT</span>
        <span>品牌策略与底层洞察</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>当工位成为年轻人的第二座孤岛，<br>需要一颗替你发声的物理按键。</h2>
          <p>跳出传统卡通摆件的甜腻范式，以「机械键帽工业造型 × 像素 LED 情绪屏」为核心载体，打造天生适配客制化桌面与 3C 硬件美学的原创 IP。</p>
        </div>
      </div>
      <div class="ip-insight-grid">
        <div class="ip-pillars">
          <article class="ip-pillar-card">
            <span class="ip-pillar-num">PILLAR 01</span>
            <div>
              <h3>情绪实体化嘴替</h3>
              <p>将 ESC 撤退、CTRL 控场、ENTER 确认、DEL 粉碎内耗、SPACE 带薪放空、SHIFT 降噪切换 6 种高频键盘指令，转译为精准职场情绪人格。</p>
            </div>
          </article>
          <article class="ip-pillar-card">
            <span class="ip-pillar-num">PILLAR 02</span>
            <div>
              <h3>智能硬件美学基因</h3>
              <p>融合 0.55 磨砂软触 PVC 与 IOR 1.49 黑色亚克力发光电子屏质感，拒绝廉价塑料感，自然融入现代年轻人的工位桌面与咖啡时光。</p>
            </div>
          </article>
          <article class="ip-pillar-card">
            <span class="ip-pillar-num">PILLAR 03</span>
            <div>
              <h3>高复用 E-WAVE 超级符号引擎</h3>
              <p>以「E-WAVE 脉冲E键」串联品牌标识、6 角色专属波形、包装丝带、磁吸手机壳与快闪灯墙，建立极低认知成本的视觉记忆锚点。</p>
            </div>
          </article>
        </div>

        <button type="button" class="ip-figure-card" data-ip-zoom="${BASE}/scene-esc-desk.jpg" data-ip-title="ESC 咔粒 · 桌面情绪陪伴场景">
          <div class="ip-figure-media">
            <img src="${BASE}/scene-esc-desk.jpg" alt="ESC 咔粒桌面陪伴场景" loading="eager" decoding="async">
            <span class="ip-zoom-badge">放大查看 ＋</span>
          </div>
          <div class="ip-caption-bar">
            <strong>PRESS TO FEEL · 按下键帽，切换今日精神状态</strong>
            <span>¥69 单抽 / ¥399 整端</span>
          </div>
        </button>
      </div>
    </section>

    <!-- 02 · INTERACTIVE 6-CHARACTER CONSOLE -->
    <section class="ip-section">
      <div class="ip-section-top">
        <span>02 / INTERACTIVE 6-CHARACTER CONSOLE &amp; STRUCTURAL DNA</span>
        <span>交互式 6 角色情绪中枢台</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>六大情绪键帽人格与三视图基因</h2>
          <p>切换下方任意角色胶囊，实时体验其专属 E-WAVE 动态波形、LED 发光色值、2D 原画与 3D 实体形态。</p>
        </div>
        <div class="ip-filter-group" data-ip-char-pills role="group" aria-label="选择角色"></div>
      </div>

      <div class="ip-console-card" data-ip-console-stage></div>

      <div class="ip-blueprint-panel">
        <div class="ip-blueprint-grid-box">
          <div class="ip-blueprint-top">
            <span>85.0mm STANDARD THREE-VIEW BLUEPRINT</span>
            <span>SCALE 1:1 // PVC + ACRYLIC</span>
          </div>
          <div class="ip-three-views">
            <figure><img src="${BASE}/char-01-esc.png" alt="ESC 正视图" loading="lazy"><figcaption>FRONT · W 52mm</figcaption></figure>
            <figure><img src="${BASE}/char-01-esc-side.png" alt="ESC 侧视图" loading="lazy"><figcaption>SIDE · D 44mm</figcaption></figure>
            <figure><img src="${BASE}/char-01-esc-back.png" alt="ESC 背视图" loading="lazy"><figcaption>BACK · W 52mm</figcaption></figure>
          </div>
        </div>
        <div class="ip-dna-list">
          <div class="ip-dna-item"><strong>01 梯形键帽头</strong><span>上窄下宽 8° 机械键帽斜坡 + R12 亲和圆角，自带强品类识别度。</span></div>
          <div class="ip-dna-item"><strong>02 发光 LED 屏</strong><span>内嵌圆角黑色亚克力面板（IOR 1.49），支持 50+ 种像素表情切换。</span></div>
          <div class="ip-dna-item"><strong>03 模具身高体系</strong><span>标准身高 84–94mm（ESC 85mm / DEL 91mm / CTRL 94mm 含天线）。</span></div>
          <div class="ip-dna-item"><strong>04 磨砂软触工艺</strong><span>机身 0.55 磨砂 PVC 喷漆，配局部亮油 UV 刻字与独立胸口按键。</span></div>
        </div>
      </div>
    </section>

    <!-- 03 · INTERACTIVE LOGO LAB -->
    <section class="ip-section">
      <div class="ip-section-top">
        <span>03 / BRAND VISUAL IDENTITY · E-WAVE LOGO LAB &amp; 1X GRID</span>
        <span>标志视觉规范与交互实验室</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>E-WAVE 脉冲E键 × Pulse-Echo 定制字标</h2>
          <p>切换 4 种官方底色介质或开启 1X 制图网格，即时校验标志的安全净空与等线比例。</p>
        </div>
        <div class="ip-filter-group" data-ip-logo-controls></div>
      </div>

      <div class="ip-logo-lab-grid">
        <div class="ip-logo-stage" data-ip-logo-stage></div>
        <div class="ip-anatomy-panel">
          <div class="ip-anatomy-box">
            <div class="ip-anatomy-row"><span class="ip-anatomy-idx">01</span><div><strong>机械键帽微梯形「E」外框</strong><p>融合机械键帽侧面梯形坡度与品牌首字母 E，圆管等线转角精密而亲和。</p></div></div>
            <div class="ip-anatomy-row"><span class="ip-anatomy-idx">02</span><div><strong>穿透式情绪脉冲中枢</strong><p>将无形情绪抽象为向右延展的心电脉搏，可随 6 大角色动态切换专属波形。</p></div></div>
            <div class="ip-anatomy-row"><span class="ip-anatomy-idx">03</span><div><strong>右上角智能 LED 状态点</strong><p>呼应 IP 角色头顶发光状态灯，一点点亮智能桌面硬件的科技锚点。</p></div></div>
            <div class="ip-anatomy-row"><span class="ip-anatomy-idx">04</span><div><strong>Pulse-Echo 定制专有字标</strong><p>字母 E 中横嵌入微缩脉搏、O 化作梯形键帽、I 顶置 LED 圆点，图形文字 100% 同源。</p></div></div>
          </div>
          <div class="ip-minsize-row">
            <div class="ip-minsize-card"><span>CLEARSPACE</span><strong>四周 ≥ 1X</strong></div>
            <div class="ip-minsize-card"><span>MIN PRINT</span><strong>≥ 18mm / 8mm</strong></div>
            <div class="ip-minsize-card"><span>MIN DIGITAL</span><strong>≥ 72px / 20px</strong></div>
          </div>
        </div>
      </div>
    </section>

    <!-- 04 · CHROMATICS & SUPER SYMBOL -->
    <section class="ip-section">
      <div class="ip-section-top">
        <span>04 / CHROMATIC SYSTEM &amp; E-WAVE SUPER SYMBOL MATRIX</span>
        <span>点击色卡一键复制 HEX · 点击符号联动全页</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>双轨品牌色板 × 六角色超级符号矩阵</h2>
          <p>克莱因蓝、暗黑硬件黑、酸性电光黄与情绪脉冲青组成高辨识度主色系，配合 6 种角色动态波形无限延展。</p>
        </div>
      </div>
      <div class="ip-swatches" data-ip-swatches></div>
      <div class="ip-symbol-matrix" data-ip-symbol-matrix></div>
      <div class="ip-ribbon-banner" aria-hidden="true">
        <div class="ip-ribbon-track">${Array.from({ length: 8 }).map(() =>
          `<span class="ip-ribbon-item"><span>EMOTIAN KEYCAPS</span><svg width="52" height="18" style="width:52px;height:18px" viewBox="0 0 64 22" fill="none"><path d="M 2 11 H 16 L 23 2 L 32 20 L 40 7 L 45 11 H 62" stroke="#141414" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>PRESS TO FEEL</span><span>// 18:00 ESCAPE</span></span>`
        ).join('')}</div>
      </div>
    </section>

    <!-- 05 · 4-SEASON 28-FIGURE BLIND BOX VAULT -->
    <section class="ip-section">
      <div class="ip-section-top">
        <span>05 / 4-SEASON 28-FIGURE BLIND BOX VAULT</span>
        <span>四季 28 款盲盒交互陈列馆</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>4 季 28 款（含 4 款 1:72 工艺隐藏）</h2>
          <p>切换主题季浏览全部 24 款常规与 4 款半透水晶 / 镜面电镀隐藏手办；点击任意角色可全屏放大检视细节。</p>
        </div>
        <div class="ip-filter-group" data-ip-season-tabs></div>
      </div>
      <div class="ip-season-bar" data-ip-season-bar></div>
      <div class="ip-vault-grid" data-ip-vault-grid></div>
    </section>

    <!-- 06 · INDUSTRIAL PACKAGING DIELINES -->
    <section class="ip-section">
      <div class="ip-section-top">
        <span>06 / INDUSTRIAL PACKAGING DIELINES &amp; BOM SPECS</span>
        <span>1:1 矢量刀模与身份卡工艺</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>从 1:1 矢量刀模到实体量产交付</h2>
          <p>完整规划裁切线、压痕折线、+3mm 出血线与 350g 白卡覆哑膜局部光油 UV 印刷工艺标准。</p>
        </div>
      </div>
      <div class="ip-dieline-grid">
        <button type="button" class="ip-figure-card" data-ip-zoom="${BASE}/dieline-single-box.png" data-ip-title="单抽盲盒全展开 1:1 矢量刀模（72×72×110mm）">
          <div class="ip-figure-media">
            <img src="${BASE}/dieline-single-box.png" alt="单抽盲盒 1:1 矢量刀模" loading="lazy" decoding="async">
            <span class="ip-zoom-badge">放大查看 ＋</span>
          </div>
          <div class="ip-caption-bar"><strong>单抽盲盒全展开刀模 · 303×288mm</strong><span>72×72×110mm · +3mm 出血</span></div>
        </button>
        <div>
          <button type="button" class="ip-figure-card" data-ip-zoom="${BASE}/mockup-05-display-box.png" data-ip-title="S1 6入端盒展示箱、双身份卡与脉冲胶带实拍">
            <div class="ip-figure-media">
              <img src="${BASE}/mockup-05-display-box.png" alt="6入端盒展示箱实物" loading="lazy" decoding="async">
              <span class="ip-zoom-badge">放大查看 ＋</span>
            </div>
            <div class="ip-caption-bar"><strong>Blueprint → Reality · 6 入端盒实拍</strong><span>222×150×116mm</span></div>
          </button>
          <div class="ip-idcards-box">
            <div class="ip-console-code">COLLECTIBLE ID CARDS (55×85mm R5) &amp; BOM</div>
            <div class="ip-idcards-pair">
              <button type="button" class="ip-figure-card" data-ip-zoom="${BASE}/id-card-regular.png" data-ip-title="常规款身份卡（55×85mm R5）">
                <img src="${BASE}/id-card-regular.png" alt="常规身份卡" loading="lazy">
                <span class="ip-zoom-badge">放大 ＋</span>
              </button>
              <button type="button" class="ip-figure-card" data-ip-zoom="${BASE}/id-card-secret.png" data-ip-title="1:72 隐藏款黑金烫印身份卡（55×85mm R5）">
                <img src="${BASE}/id-card-secret.png" alt="隐藏款身份卡" loading="lazy">
                <span class="ip-zoom-badge">放大 ＋</span>
              </button>
            </div>
            <div class="ip-bom-grid">
              <div class="ip-bom-cell"><strong>单抽彩盒</strong><span>72×72×110mm · 350g白卡哑膜+UV</span></div>
              <div class="ip-bom-cell"><strong>6 入端盒</strong><span>222×150×116mm · E瓦楞+异形顶牌</span></div>
              <div class="ip-bom-cell"><strong>双身份卡</strong><span>55×85mm R5 · 常规白卡 / 隐藏烫金</span></div>
              <div class="ip-bom-cell"><strong>手机壳 UV</strong><span>71.5×149.6mm · MagSafe 开孔校准</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 07 · PHYSICAL REALIZATION GALLERY -->
    <section class="ip-section">
      <div class="ip-section-top">
        <span>07 / PHYSICAL REALIZATION · COMMERCIAL MERCH &amp; SPACE</span>
        <span>全生态 7 组实物样机大片</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>真实世界落地：从桌面盲盒到线下快闪空间</h2>
          <p>全线触点 100% 统一贯彻 E-WAVE 脉冲E键品牌视觉体系，点击任意大片进入全屏原尺寸检视。</p>
        </div>
      </div>
      <div class="ip-mockup-hero">
        <button type="button" class="ip-figure-card" data-ip-zoom="${BASE}/mockup-07-unified-hero.png" data-ip-title="EMOTIAN KEYCAPS S1 · 全套实物周边统一场景大合集">
          <div class="ip-figure-media">
            <img src="${BASE}/mockup-07-unified-hero.png" alt="全套实物周边全家福" loading="lazy" decoding="async">
            <span class="ip-zoom-badge">放大查看 ＋</span>
          </div>
          <div class="ip-caption-bar"><strong>HERO SHOT · 全套实物统一场景全家福</strong><span>盲盒 / 手机壳 / 帆布袋 / 咖啡杯套 / 贴纸 / 立牌</span></div>
        </button>
      </div>
      <div class="ip-mockup-grid">
        ${MOCKUPS.map(m => `
          <button type="button" class="ip-figure-card ip-mockup-card" data-ip-zoom="${m.img}" data-ip-title="${m.no} · ${m.title}">
            <div class="ip-figure-media">
              <img src="${m.img}" alt="${m.title}" loading="lazy" decoding="async">
              <span class="ip-mockup-cat">${m.cat}</span>
              <span class="ip-zoom-badge">放大查看 ＋</span>
            </div>
            <div class="ip-caption-bar">
              <div><strong>${m.no} · ${m.title}</strong></div>
            </div>
          </button>
        `).join('')}
      </div>
    </section>

    <!-- 08 · OMNICHANNEL CAMPAIGN -->
    <section class="ip-section">
      <div class="ip-section-top">
        <span>08 / OMNICHANNEL CAMPAIGN · XIAOHONGSHU 3:4 POSTERS</span>
        <span>社媒传播海报矩阵</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>小红书 3:4 氛围海报矩阵</h2>
          <p>结合 3D 职场生活大片与 E-WAVE 角色徽标，打造高共鸣、高辨识度的社媒传播内容流。</p>
        </div>
      </div>
      <div class="ip-social-grid">
        ${SOCIALS.map(p => `
          <button type="button" class="ip-social-card" data-ip-zoom="${p.img}" data-ip-title="${p.tag} · ${p.title.replace('\n', ' ')}">
            <img src="${p.img}" alt="${p.title}" loading="lazy" decoding="async">
            <div class="ip-social-scrim"></div>
            <div class="ip-social-top">
              <span class="ip-social-tag" style="color:${p.color};border-color:${p.color}66">${p.tag}</span>
              ${svgEWave(28, '#FFFFFF', p.color, p.wave, true, false)}
            </div>
            <div class="ip-social-bottom">
              <div class="ip-social-title">${p.title}</div>
              <div class="ip-social-sub">${p.sub}</div>
              <div class="ip-social-hash" style="color:${p.color}">${p.tags}</div>
            </div>
            <span class="ip-zoom-badge">放大查看 ＋</span>
          </button>
        `).join('')}
      </div>

      <div class="ip-closing-pulse">
        <div data-ip-closing-horizon></div>
        <p>PRESS [ESC] TO LEAVE WORK &nbsp;//&nbsp; PRESS [EMOTIAN] TO FEEL</p>
      </div>
    </section>
  </div>`;
}

export function mountIpCaseStudy(root, { announce, openGallery } = {}) {
  const host = root.querySelector('[data-ip-case]');
  if (!host) return () => {};

  const state = {
    charIdx: 0,
    charView: '3d-scene',
    logoSurf: 'klein',
    showGrid: false,
    seasonId: 's1',
    s1View: 'scene'
  };

  function renderHeroAndCharacter() {
    const c = CHARACTERS[state.charIdx];

    const heroIcon = host.querySelector('[data-ip-hero-icon]');
    if (heroIcon) {
      heroIcon.style.borderColor = `${c.ledColor}66`;
      heroIcon.style.boxShadow = `0 0 28px ${c.ledColor}26`;
      heroIcon.innerHTML = svgEWave(44, '#FFFFFF', c.ledColor, c.waveType, true, true);
    }

    const sigDot = host.querySelector('[data-ip-signal-dot]');
    if (sigDot) sigDot.style.backgroundColor = c.ledColor;

    const heroPills = host.querySelector('[data-ip-hero-pills]');
    if (heroPills) {
      heroPills.innerHTML = CHARACTERS.map((ch, idx) =>
        `<button type="button" class="ip-dark-pill ${idx === state.charIdx ? 'is-active' : ''}" data-ip-set-char="${idx}" style="${idx === state.charIdx ? `background:${ch.ledColor};border-color:${ch.ledColor}` : ''}">[${ch.keyLabel}] ${ch.cnName}</button>`
      ).join('');
    }

    const charPills = host.querySelector('[data-ip-char-pills]');
    if (charPills) {
      charPills.innerHTML = CHARACTERS.map((ch, idx) =>
        `<button type="button" class="ip-pill-btn ${idx === state.charIdx ? 'is-active' : ''}" data-ip-set-char="${idx}" aria-pressed="${idx === state.charIdx}"><span class="ip-pill-dot" style="background:${ch.ledColor}"></span><span>${ch.keyLabel} · ${ch.cnName}</span></button>`
      ).join('');
    }

    const stage = host.querySelector('[data-ip-console-stage]');
    if (stage) {
      const imgSrc = state.charView === '3d-scene' ? c.s1SceneImg : state.charView === '3d-white' ? c.s1WhiteImg : c.char2dImg;
      const isScene = state.charView === '3d-scene';
      stage.innerHTML = `
        <div>
          <div class="ip-console-toolbar">
            <span class="ip-console-code">${c.code} // ${c.freq}</span>
            <div class="ip-segment" role="group" aria-label="角色视图模式">
              ${[['3d-scene', '3D 场景'], ['3d-white', '3D 白底'], ['2d-vector', '2D 原画']].map(([id, lbl]) =>
                `<button type="button" class="${state.charView === id ? 'is-active' : ''}" data-ip-char-view="${id}" aria-pressed="${state.charView === id}">${lbl}</button>`
              ).join('')}
            </div>
          </div>
          <button type="button" class="ip-console-viewport ${isScene ? 'is-dark' : ''}" data-ip-zoom="${imgSrc}" data-ip-title="${c.keyLabel} · ${c.cnName}（${c.s1Outfit}）">
            <img src="${imgSrc}" alt="${c.keyLabel} ${c.cnName}" class="${isScene ? 'is-cover' : 'is-contain ip-float'}">
            <span class="ip-char-tag" style="background:${c.ledColor}">${c.keyLabel} · ${c.s1Outfit}</span>
            <span class="ip-zoom-badge">放大查看 ＋</span>
          </button>
        </div>
        <div>
          <div class="ip-char-header">
            <div class="ip-char-ewave-box" style="border-color:${c.ledColor}66;box-shadow:0 0 28px ${c.ledColor}24">
              ${svgEWave(56, '#FFFFFF', c.ledColor, c.waveType, true, true)}
            </div>
            <div>
              <div class="ip-char-wave-label">LIVE SUPER SYMBOL · ${c.waveName}</div>
              <h3 class="ip-char-name">${c.keyLabel} · ${c.cnName}<span>${c.enName}</span></h3>
              <div class="ip-char-role">${c.role}</div>
            </div>
          </div>
          <div class="ip-char-quote">
            <strong>${c.quote}</strong>
            <p>${c.desc}</p>
          </div>
          <div class="ip-spec-grid">
            <div class="ip-spec-cell"><span>FIGURE HEIGHT</span><strong>${c.heightMm}</strong></div>
            <div class="ip-spec-cell"><span>BODY PVC</span><strong><i class="ip-swatch-dot" style="background:${c.bodyColor}"></i>${c.bodyColor}</strong></div>
            <div class="ip-spec-cell"><span>LED EMISSION</span><strong><i class="ip-swatch-dot" style="background:${c.ledColor}"></i>${c.ledColor}</strong></div>
            <div class="ip-spec-cell"><span>CHEST BUTTON</span><strong><i class="ip-swatch-dot" style="background:${c.btnColor}"></i>${c.btnColor}</strong></div>
          </div>
        </div>`;
    }

    const matrix = host.querySelector('[data-ip-symbol-matrix]');
    if (matrix) {
      matrix.innerHTML = CHARACTERS.map((ch, idx) =>
        `<button type="button" class="ip-symbol-card" data-ip-set-char="${idx}" style="${idx === state.charIdx ? `border-color:${ch.ledColor};box-shadow:0 0 22px ${ch.ledColor}2e` : ''}">
          ${svgEWave(62, '#FFFFFF', ch.ledColor, ch.waveType, true, true)}
          <strong>${ch.keyLabel} ${ch.cnName}</strong>
          <span style="color:${ch.ledColor}">${ch.waveName}</span>
        </button>`
      ).join('');
    }

    const horizon = host.querySelector('[data-ip-closing-horizon]');
    if (horizon) horizon.innerHTML = svgHorizon(c.ledColor);
  }

  function renderLogoLab() {
    const controls = host.querySelector('[data-ip-logo-controls]');
    if (controls) {
      controls.innerHTML = Object.entries(LOGO_THEMES).map(([k, t]) =>
        `<button type="button" class="ip-pill-btn ${state.logoSurf === k ? 'is-active' : ''}" data-ip-logo-surf="${k}" aria-pressed="${state.logoSurf === k}">${t.label}</button>`
      ).join('') + `<button type="button" class="ip-pill-btn ${state.showGrid ? 'is-active' : ''}" data-ip-toggle-grid aria-pressed="${state.showGrid}" style="${state.showGrid ? 'border-color:#ec4899;color:#be185d' : ''}">${state.showGrid ? '1X 制图网格：开' : '⊞ 1X 制图网格'}</button>`;
    }

    const th = LOGO_THEMES[state.logoSurf];
    const stage = host.querySelector('[data-ip-logo-stage]');
    if (stage) {
      stage.style.backgroundColor = th.bg;
      stage.innerHTML = `
        ${state.showGrid ? `<div class="ip-logo-grid-overlay"><div class="ip-logo-grid-lines"></div><div class="ip-logo-clearspace"><span class="is-tl">1X CLEARSPACE</span><span class="is-br">1X = 2×LED Ø</span></div></div>` : ''}
        <div class="ip-logo-inner">
          ${svgEWave(122, th.frame, th.wave, 'pulse', true, th.glow)}
          ${svgWordmark(300, th.wmMain, th.wmAcc)}
          <div class="ip-logo-cn" style="color:${th.sub}">KEYCAPS · 情绪键帽</div>
        </div>`;
    }
  }

  function renderSwatches() {
    const box = host.querySelector('[data-ip-swatches]');
    if (!box) return;
    box.innerHTML = SWATCHES.map(sw =>
      `<button type="button" class="ip-swatch-card" data-ip-copy-hex="${sw.hex}" style="background:${sw.bg};color:${sw.dark ? '#0B0E14' : '#FFFFFF'}">
        <div>
          <div class="ip-swatch-top"><span style="color:${sw.ac}">${sw.name}</span><span>复制 ↗</span></div>
          <div class="ip-swatch-cn">${sw.cn}</div>
        </div>
        <div>
          <div class="ip-swatch-hex">${sw.hex}</div>
          <div class="ip-swatch-meta">RGB ${sw.rgb}<br>${sw.cmyk}<br>${sw.pms}</div>
        </div>
      </button>`
    ).join('');
  }

  function renderVault() {
    const cur = SEASONS.find(s => s.id === state.seasonId) || SEASONS[0];
    const tabs = host.querySelector('[data-ip-season-tabs]');
    if (tabs) {
      tabs.innerHTML = SEASONS.map(s =>
        `<button type="button" class="ip-pill-btn ${s.id === state.seasonId ? 'is-active' : ''}" data-ip-season="${s.id}" aria-pressed="${s.id === state.seasonId}">${s.tag} · ${s.short}</button>`
      ).join('');
    }

    const bar = host.querySelector('[data-ip-season-bar]');
    if (bar) {
      bar.innerHTML = `
        <div>
          <strong>${cur.title}</strong>
          <p>${cur.sub} · ★ 本季隐藏款：${cur.secName} (1:72)</p>
        </div>
        ${cur.id === 's1' ? `<div class="ip-segment" role="group" aria-label="S1 视图切换">
          <button type="button" class="${state.s1View === 'scene' ? 'is-active' : ''}" data-ip-s1-view="scene" aria-pressed="${state.s1View === 'scene'}">纯享场景海报</button>
          <button type="button" class="${state.s1View === 'white' ? 'is-active' : ''}" data-ip-s1-view="white" aria-pressed="${state.s1View === 'white'}">纯白底 3D 手办</button>
        </div>` : ''}`;
    }

    const grid = host.querySelector('[data-ip-vault-grid]');
    if (grid) {
      grid.innerHTML = cur.figures.map(f => {
        const isScene = cur.id === 's1' && state.s1View === 'scene' && Boolean(f.scene);
        const src = isScene ? f.scene : f.img;
        return `<button type="button" class="ip-vault-card ${f.isSecret ? 'is-secret' : ''}" data-ip-zoom="${src}" data-ip-title="${cur.tag} · ${f.name}（${f.outfit}）">
          <div class="ip-vault-top"><span>${f.code}</span><span>${f.ratio}</span></div>
          <div class="ip-vault-thumb ${isScene ? 'is-scene' : ''}">
            <img src="${src}" alt="${f.name} ${f.outfit}" class="${isScene ? 'is-cover' : 'is-contain'}" loading="lazy" decoding="async">
          </div>
          <div class="ip-vault-name">${f.name}</div>
          <div class="ip-vault-outfit">${f.isSecret ? '✦ ' : ''}${f.outfit}</div>
          <span class="ip-zoom-badge">放大 ＋</span>
        </button>`;
      }).join('');
    }
  }

  function handleClick(event) {
    const charBtn = event.target.closest('[data-ip-set-char]');
    if (charBtn) {
      state.charIdx = Number(charBtn.dataset.ipSetChar);
      renderHeroAndCharacter();
      return;
    }
    const viewBtn = event.target.closest('[data-ip-char-view]');
    if (viewBtn) {
      state.charView = viewBtn.dataset.ipCharView;
      renderHeroAndCharacter();
      return;
    }
    const surfBtn = event.target.closest('[data-ip-logo-surf]');
    if (surfBtn) {
      state.logoSurf = surfBtn.dataset.ipLogoSurf;
      renderLogoLab();
      return;
    }
    if (event.target.closest('[data-ip-toggle-grid]')) {
      state.showGrid = !state.showGrid;
      renderLogoLab();
      return;
    }
    const seasonBtn = event.target.closest('[data-ip-season]');
    if (seasonBtn) {
      state.seasonId = seasonBtn.dataset.ipSeason;
      renderVault();
      return;
    }
    const s1Btn = event.target.closest('[data-ip-s1-view]');
    if (s1Btn) {
      state.s1View = s1Btn.dataset.ipS1View;
      renderVault();
      return;
    }
    const copyBtn = event.target.closest('[data-ip-copy-hex]');
    if (copyBtn) {
      const hex = copyBtn.dataset.ipCopyHex;
      navigator.clipboard?.writeText(hex).catch(() => {});
      announce?.(`色值已复制：${hex}`);
      return;
    }
    const zoomBtn = event.target.closest('[data-ip-zoom]');
    if (zoomBtn && openGallery) {
      const allZooms = [...host.querySelectorAll('[data-ip-zoom]')];
      const items = [];
      const seen = new Set();
      let startIdx = 0;
      const targetSrc = zoomBtn.dataset.ipZoom;
      for (const el of allZooms) {
        const src = el.dataset.ipZoom;
        if (!src || seen.has(src)) continue;
        seen.add(src);
        if (src === targetSrc) startIdx = items.length;
        items.push({ src, title: el.dataset.ipTitle || 'EMOTIAN KEYCAPS' });
      }
      openGallery(items, startIdx, zoomBtn);
    }
  }

  host.addEventListener('click', handleClick);
  renderHeroAndCharacter();
  renderLogoLab();
  renderSwatches();
  renderVault();

  return () => host.removeEventListener('click', handleClick);
}
