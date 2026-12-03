// EMOTIAN KEYCAPS · Interactive IP Brand Case Study
// 100% grounded in Figma section 502:9 (Emotian Keycaps) & EMOTIAN_KEYCAPS_PORTFOLIO_CASE_STUDY_2026
// Zero commercial blind-box pricing; every interaction operates on real 502:9 design assets.

const BASE = 'assets/work/emotian-keycaps';
const TURN = `${BASE}/turn`;
const SHEETS = `${BASE}/sheets`;
const ACTIONS_DIR = `${BASE}/actions`;

const TURN_ANGLES = [
  { key: 'front', deg: '0°', label: '正面' },
  { key: 'front-left', deg: '45°', label: '前左 3/4' },
  { key: 'profile', deg: '90°', label: '纯侧面' },
  { key: 'back-left', deg: '135°', label: '后左 3/4' },
  { key: 'back', deg: '180°', label: '背面' },
  { key: 'front-right', deg: '315°', label: '前右 3/4' }
];

// Exact 50 real Figma expression names per character (300 total, 5 cols × 10 rows in sheets/expr-{id}.webp)
const EXPR_LABELS = {
  esc: ["01 基准待机","02 一键撤退","03 社恐流汗","04 暗中观察·左","05 暗中观察·右","06 冷静无语","07 沉默省略号","08 礼貌微笑","09 轻度开心","10 淡定眨眼","11 冷静怀疑","12 满头问号","13 轻微震惊","14 警报触发","15 下班倒计时","16 开会放空","17 电量告急","18 一键关机","19 休眠待机","20 开启静音","21 思考加载中","22 信息过载","23 灵魂出窍","24 叹气放手","25 社恐脸红","26 缩进角落","27 冷静认可","28 礼貌拒绝","29 屏蔽外界","30 社恐结界","31 淡淡失落","32 强忍泪水","33 微微烦躁","34 死亡凝视","35 灵机一动","36 难得心动","37 默默比心","38 续命咖啡","39 佛系禅定","40 信号断开","41 ESC 原教旨","42 婉拒三连","43 尴尬石化","44 好奇歪头","45 暗自得意","46 认真倾听","47 紧急跑路","48 彻底放空","49 准点下线","50 礼貌致谢"],
  ctrl: ["01 基准控场","02 眼镜反光","03 极速敲码","04 复制粘贴","05 紧急撤回","06 随时保存","07 深度专注","08 发现Bug","09 系统报错","10 校验通过","11 极客开心","12 机智眨眼","13 扫视左侧","14 扫视右侧","15 抬头推演","16 逻辑质疑","17 数据分析","18 运算加载","19 超频运算","20 理性心动","21 被夸害羞","22 眼镜滑落","23 内存过热","24 蓝屏宕机","25 通宵困倦","26 挂机小憩","27 咖啡续航","28 提出疑问","29 安全警告","30 严格把关","31 强迫症犯了","32 精算ROI","33 进度拉满","34 精准检索","35 尽在掌握","36 数据丢失","37 编译失败哭","38 怒改需求","39 逻辑无语","40 顿悟算法","41 云端同步","42 锁定权限","43 效率满格","44 赶DDL流汗","45 上线成功","46 命令行模式","47 查阅文档","48 全场扫描","49 逻辑满分","50 CTRL 原教旨"],
  enter: ["01 基准开心","02 哈哈大笑","03 超级兴奋","04 元气眨眼","05 一键确认","06 热血冲刺","07 干饭真香","08 暖心比心","09 开心害羞","10 亮晶晶眼","11 回车执行","12 哇塞惊喜","13 骄傲拍胸","14 收到保证","15 感动落泪","16 委屈瘪嘴","17 嚎啕大哭","18 努力搬砖","19 斗志燃起来","20 热血急眼","21 憨憨挠头","22 累到转圈","23 跑完喘气","24 呼呼大睡","25 早安元气","26 张手抱抱","27 撒花庆祝","28 干杯碰杯","29 大吃一惊","30 尴尬挠头","31 坚定眼神","32 好奇凑近","33 吃饱满足","34 饿扁了","35 诚恳道歉","36 拜托拜托","37 墨镜大哥","38 开心哼歌","39 能量满格","40 调皮吐舌","41 累趴倒地","42 满眼期待","43 被夸害羞","44 紧张搓手","45 大赞支持","46 热情打招呼","47 温暖安慰","48 憨憨发呆","49 完美收工","50 ENTER 原教旨"],
  del: ["01 基准傲娇","02 邪魅一笑","03 一键清空","04 彻底炸毛","05 嘴硬脸红","06 高冷哼气","07 翻白眼","08 嫌弃吐槽","09 恶作剧得逞","10 小恶魔放电","11 露虎牙坏笑","12 斜眼鄙视","13 傲娇破防","14 勉强比心","15 病娇心动","16 雷霆暴击","17 拉黑警告","18 吃瓜看戏","19 怀疑人生","20 委屈嘴硬","21 怒火中烧","22 极其无聊","23 嘘·保密","24 吐舌挑衅","25 气到晕厥","26 暗中盯梢","27 毁灭吧","28 趁火打劫","29 抓包心虚","30 傲娇得意","31 起床气","32 深夜emo","33 绝不妥协","34 勉强答应","35 难得真香","36 咬你一口","37 阴阳怪气","38 吃瓜警报","39 酷妹墨镜","40 吓你一跳","41 心碎嘴硬","42 星号粉碎","43 懒得理你","44 密谋计划","45 鼓掌捧杀","46 死亡射线","47 害羞逃跑","48 猫系傲娇","49 慢走不送","50 DEL 原教旨"],
  space: ["01 基准安睡","02 熟睡Zzz","03 睡出鼻涕泡","04 打大哈欠","05 迷糊半睁","06 睁一只眼","07 做美梦","08 晚安好梦","09 云端飘飘","10 软萌微笑","11 害羞软糯","12 放空发呆","13 被闹钟惊醒","14 起床迷糊","15 勿扰模式","16 彻底躺平","17 抱枕贴贴","18 梦里心动","19 做了噩梦","20 困出眼泪","21 软萌委屈","22 喝奶茶幸福","23 午休摸鱼","24 慢半拍加载","25 迷糊啥呀","26 治愈微光","27 仅剩5%电","28 充电回血","29 星空梦境","30 慵懒眨眼","31 蜷成一团","32 馋到流口水","33 揉眼刚醒","34 佛系漂浮","35 雨天窝着","36 听摇篮曲","37 躲进被窝","38 软绵鼓腮","39 佛系OK","40 动不了了","41 白日做梦","42 喝杯热茶","43 乖巧点头","44 说梦话","45 周末模式","46 岁月静好","47 困到眼花","48 小声委屈","49 伸个懒腰","50 SPACE 原教旨"],
  shift: ["01 基准闪耀","02 偶像Wink","03 颜控心动","04 听歌陶醉","05 闪耀登场","06 甜心害羞","07 开心弯眼","08 飞吻比心","09 舞台开唱","10 惊艳哇塞","11 吃瓜两眼放光","12 撒娇嘟嘴","13 泪光闪闪","14 仙女落泪","15 疯狂打Call","16 拍照比耶","17 偷瞄男神","18 晕头转向","19 美容觉","20 奶凶生气","21 俏皮吐舌","22 歪头卖萌","23 震惊捂嘴","24 时尚墨镜","25 派对狂欢","26 贴贴抱抱","27 买买买心动","28 社死尴尬","29 卸妆累了","30 自信女王","31 律动打碟","32 甜品幸福","33 颜值UP","34 悄悄话","35 没问题啦","36 委屈巴巴","37 甜心无语","38 电量清零","39 好奇宝宝","40 羞羞脸","41 魔法变身","42 一键点赞","43 认真听歌","44 早安甜心","45 拜拜下次见","46 梦幻发呆","47 尖叫打Call","48 温柔营业","49 心情满分","50 SHIFT 原教旨"]
};

// 12 Official Action Extension 2D Scene Illustrations from 502:9 (Vol.01 654:2 + Vol.02 661:2)
const ACTION_SCENES = [
  { id:'act-01', vol:'VOL.01', charId:'esc', charLabel:'ESC 咔粒', en:'OFF WORK CLOCK OUT', cn:'18:00 准点打卡', img:`${ACTIONS_DIR}/action-01.webp` },
  { id:'act-02', vol:'VOL.01', charId:'ctrl', charLabel:'CTRL 阿控', en:'COFFEE RELOAD', cn:'早 C 冰美式续命', img:`${ACTIONS_DIR}/action-02.webp` },
  { id:'act-03', vol:'VOL.01', charId:'space', charLabel:'SPACE 梦梦', en:'NOON NAP TIME', cn:'午休云端充电', img:`${ACTIONS_DIR}/action-03.webp` },
  { id:'act-04', vol:'VOL.01', charId:'del', charLabel:'DEL 碎碎', en:'RAMEN HEALING', cn:'深夜拉面治愈', img:`${ACTIONS_DIR}/action-04.webp` },
  { id:'act-05', vol:'VOL.01', charId:'enter', charLabel:'ENTER 大壮', en:'GYM PUMP UP', cn:'下班燃脂撸铁', img:`${ACTIONS_DIR}/action-05.webp` },
  { id:'act-06', vol:'VOL.01', charId:'shift', charLabel:'SHIFT 闪闪', en:'MUSIC VIBE ON', cn:'耳机黑胶松弛', img:`${ACTIONS_DIR}/action-06.webp` },
  { id:'act-07', vol:'VOL.02', charId:'esc', charLabel:'ESC 咔粒', en:'SUBWAY COMMUTE', cn:'地铁通勤放空', img:`${ACTIONS_DIR}/action-07.webp` },
  { id:'act-08', vol:'VOL.02', charId:'ctrl', charLabel:'CTRL 阿控', en:'PAID SLACKING', cn:'带薪摸鱼观察', img:`${ACTIONS_DIR}/action-08.webp` },
  { id:'act-09', vol:'VOL.02', charId:'del', charLabel:'DEL 碎碎', en:'PAYDAY RICH MODE', cn:'发薪日暴富态', img:`${ACTIONS_DIR}/action-09.webp` },
  { id:'act-10', vol:'VOL.02', charId:'shift', charLabel:'SHIFT 闪闪', en:'WEEKEND GALLERY', cn:'周末逛美术馆', img:`${ACTIONS_DIR}/action-10.webp` },
  { id:'act-11', vol:'VOL.02', charId:'enter', charLabel:'ENTER 大壮', en:'FRIDAY HOTPOT', cn:'周五火锅干饭', img:`${ACTIONS_DIR}/action-11.webp` },
  { id:'act-12', vol:'VOL.02', charId:'space', charLabel:'SPACE 梦梦', en:'UNBOX PARCEL', cn:'拆快递快乐时刻', img:`${ACTIONS_DIR}/action-12.webp` }
];

// Scale-invariant CSS sprite crop for exact 5×10 OLED cell inside 1404×1845 sheets/expr-{char}.webp
function exprSpriteStyle(charId, idx) {
  const col = idx % 5;
  const row = Math.floor(idx / 5);
  const sx = 88 + col * 267;
  const sy = 183 + row * 165;
  const bx = (sx / (1404 - 160) * 100).toFixed(4);
  const by = (sy / (1845 - 69) * 100).toFixed(4);
  return `background-image:url('${SHEETS}/expr-${charId}.webp');background-size:877.5% 2673.913%;background-position:${bx}% ${by}%`;
}

const CHARACTERS = [
  { id:'esc', code:'NO.01', keyLabel:'ESC', cnName:'咔粒', enName:'KALi', role:'18:00 准点撤退官', quote:'“今天先演到这，剩下的明天再说。”', waveType:'smile', waveName:'18:00 微笑舒缓波', freq:'FREQ: 18:00 PM', heightMm:'85.0 mm', bodyColor:'#EFECE4', ledColor:'#3CE8D2', btnColor:'#FF6B35', s1Outfit:'咖啡师 Barista', face:{ l:24.3, t:32.9, w:51.3, h:20.2 }, desc:'奶白复古机械键帽机身，搭配 18:00 瞬间亮起的青绿色微笑舒缓波，永远在打卡前 10 秒悄悄收拾好桌面，是打工人下班倒计时的灵魂代言人。' },
  { id:'ctrl', code:'NO.02', keyLabel:'CTRL', cnName:'阿控', enName:'KONG', role:'早 C 续命控场王', quote:'“表面 0 BUG，内心已崩溃。”', waveType:'square', waveName:'0 BUG 精准方波', freq:'FREQ: 60 HZ', heightMm:'94.0 mm', bodyColor:'#B8F2E6', ledColor:'#4DA6FF', btnColor:'#0047AB', s1Outfit:'学院西装 Preppy', face:{ l:22.3, t:33.0, w:55.0, h:20.0 }, desc:'薄荷青外壳配头顶信号小天线与电光蓝像素眼镜，用极其工整的方波脉冲维持逻辑秩序——只要冰美式不断供，一切尽在 CTRL 掌控之中。' },
  { id:'enter', code:'NO.03', keyLabel:'ENTER', cnName:'大壮', enName:'ZHUANG', role:'满血确认干饭人', quote:'“收到！好的！马上改！（其实还没动）”', waveType:'pulse', waveName:'元气冲刺脉搏波', freq:'FREQ: 140 BPM', heightMm:'85.0 mm', bodyColor:'#FFD6BA', ledColor:'#FFD23F', btnColor:'#FF4D4F', s1Outfit:'星级大厨 Chef', face:{ l:20.0, t:32.9, w:60.0, h:20.4 }, desc:'温暖蜜桃橘机身配上永远元气满满的 ^ ^ 笑眼，140 BPM 的强心电脉搏波代表极速执行力——以及中午 11:55 抢第一批外卖的热情。' },
  { id:'del', code:'NO.04', keyLabel:'DEL', cnName:'碎碎', enName:'SUI', role:'职场大饼粉碎机', quote:'“不合理的需求，一键 DEL 粉碎！”', waveType:'zigzag', waveName:'粉碎内耗锯齿波', freq:'FREQ: 999+ dB', heightMm:'91.0 mm', bodyColor:'#DCD0FF', ledColor:'#FF5C93', btnColor:'#7B2CBF', s1Outfit:'条纹毛绒 Cozy', face:{ l:21.6, t:34.4, w:56.1, h:20.0 }, desc:'头顶一对酷拽小恶魔角与锐利锯齿脉冲，专治各种临时加急、无理改稿与精神内耗，按下胸口紫水晶键即可原地清空负面情绪。' },
  { id:'space', code:'NO.05', keyLabel:'SPACE', cnName:'梦梦', enName:'MENG', role:'带薪放空摸鱼家', quote:'“身体在工位，灵魂已漫游外太空…”', waveType:'sine', waveName:'带薪放空慢正弦', freq:'FREQ: 0.5 HZ', heightMm:'84.0 mm', bodyColor:'#FAF8F5', ledColor:'#B388FF', btnColor:'#6C63FF', s1Outfit:'云朵睡衣 Cloud', face:{ l:18.4, t:35.1, w:63.4, h:19.7 }, desc:'纯净云朵白机身与 0.5 Hz 极慢正弦波，眼神常年处于半闭充电态，提醒每个高压职场人：允许自己偶尔按一下 SPACE，给大脑留一点白。' },
  { id:'shift', code:'NO.06', keyLabel:'SHIFT', cnName:'闪闪', enName:'SHAN', role:'降噪耳机音乐控', quote:'“戴上降噪耳机，谁都不爱 ♪”', waveType:'eq', waveName:'耳机音乐均衡波', freq:'FREQ: 44.1 kHz', heightMm:'85.0 mm', bodyColor:'#FFD6E7', ledColor:'#FF85B3', btnColor:'#FF1493', s1Outfit:'法式探店 Chic', face:{ l:23.3, t:32.9, w:54.0, h:20.1 }, desc:'樱花粉外壳加侧耳降噪耳机造型，随着 Lo-Fi 节拍跳动的 LED 均衡器条，一秒把嘈杂办公室切换成松弛感满分的个人 BGM 频道。' }
];

// All 4 Seasons × 7 Figures = 28 Official 502:9 Assets (EVERY figure paired with BOTH White-Studio 3D AND Full-Bleed Scene Poster!)
const SEASONS = [
  { id:'s1', tag:'SEASON 01', short:'慢享日常', title:'S1 · 慢享时光与职场日常', sub:'首发主力盲盒系列 · 全系配纯享场景大片 + 纯白底 3D 建模图', secName:'ESC 咔粒 · 焦糖金箔水晶版',
    figures: [
      { id:'s1-esc', charId:'esc', code:'NO.01', name:'ESC 咔粒', outfit:'咖啡师', ratio:'1:6', img:`${BASE}/s1-01-esc-white.jpg`, scene:`${BASE}/s1-01-esc-scene.png`, note:'经典焦糖围裙与手冲咖啡帽，18:00 准点撤退前的早 C 仪式感。', clue:'晃动声音偏稳重，顶部可触到圆润贝雷帽檐。' },
      { id:'s1-ctrl', charId:'ctrl', code:'NO.02', name:'CTRL 阿控', outfit:'学院西装', ratio:'1:6', img:`${BASE}/s1-02-ctrl-white.jpg`, scene:`${BASE}/s1-02-ctrl-scene.jpg`, note:'深蓝双排扣学院西装配小领结，像素眼镜里写满冷静逻辑。', clue:'盒子上方留有细微空隙感，疑似头顶信号天线结构。' },
      { id:'s1-del', charId:'del', code:'NO.03', name:'DEL 碎碎', outfit:'条纹毛绒', ratio:'1:6', img:`${BASE}/s1-03-del-white.jpg`, scene:`${BASE}/s1-03-del-scene.jpg`, note:'紫粉软糯条纹毛绒家居服，反差萌外壳下藏着粉碎大饼的硬核态度。', clue:'上下晃动略沉实，坐姿底座配小恶魔角顶触感。' },
      { id:'s1-enter', charId:'enter', code:'NO.04', name:'ENTER 大壮', outfit:'星级大厨', ratio:'1:6', img:`${BASE}/s1-04-enter-white.jpg`, scene:`${BASE}/s1-04-enter-scene.jpg`, note:'高筒星级厨师帽加红领巾，专治午饭选择困难症的元气干饭王。', clue:'重心略偏上方，摇晃能感到高筒厨师帽的紧凑感。' },
      { id:'s1-shift', charId:'shift', code:'NO.05', name:'SHIFT 闪闪', outfit:'法式探店', ratio:'1:6', img:`${BASE}/s1-05-shift-white.jpg`, scene:`${BASE}/s1-05-shift-scene.jpg`, note:'奶油针织马甲、法式贝雷帽与复古相机，周末松弛探店穿搭。', clue:'摇晃手感圆润轻盈，疑似带有耳机与贝雷帽轮廓。' },
      { id:'s1-space', charId:'space', code:'NO.06', name:'SPACE 梦梦', outfit:'云朵睡衣', ratio:'1:6', img:`${BASE}/s1-06-space-white.jpg`, scene:`${BASE}/s1-06-space-scene.jpg`, note:'柔雾蓝白条纹睡衣配毛绒睡帽，随时进入带薪放空慢充状态。', clue:'盒内手感最蓬松柔软，顶部有尖尖的睡帽轮廓。' },
      { id:'s1-sec', charId:'esc', code:'★ SECRET', name:'ESC 咔粒', outfit:'焦糖金箔水晶版', ratio:'1:72', isSecret:true, img:`${BASE}/s1-07-secret-white.jpg`, scene:`${BASE}/s1-07-secret-scene.png`, note:'半透明琥珀焦糖树脂注入流动金箔，本季 1:72 收藏级工艺隐藏款。', clue:'✨ 盒身手感格外温润压手，疑似高透树脂隐藏工艺款！' }
    ]
  },
  { id:'s2', tag:'SEASON 02', short:'户外露营', title:'S2 · 户外露营与城市出逃', sub:'全员换上冲锋衣、机能马甲与果冻质感 · 附全套户外场景海报', secName:'ENTER 大壮 · 极光冰晶版',
    figures: [
      { id:'s2-esc', charId:'esc', code:'NO.01', name:'ESC 咔粒', outfit:'露营探险家', ratio:'1:6', img:`${BASE}/s2-01-esc.jpg`, scene:`${BASE}/s2-01-esc-scene.webp`, note:'宽檐渔夫帽搭配多口袋山系马甲，周末一键逃离格子间。', clue:'顶部边缘宽大饱满，明显有渔夫帽帽檐触感。' },
      { id:'s2-ctrl', charId:'ctrl', code:'NO.02', name:'CTRL 阿控', outfit:'薄荷运动夹克', ratio:'1:6', img:`${BASE}/s2-02-ctrl.jpg`, scene:`${BASE}/s2-02-ctrl-scene.webp`, note:'清爽薄荷机能运动套装，把代码里的严谨带到城市晨跑赛道。', clue:'重心均匀偏高，顶部天线细节依稀可辨。' },
      { id:'s2-del', charId:'del', code:'NO.03', name:'DEL 碎碎', outfit:'机能马甲', ratio:'1:6', img:`${BASE}/s2-03-del.jpg`, scene:`${BASE}/s2-03-del-scene.webp`, note:'暗紫多袋战术机能马甲，把所有不合理需求锁进收纳袋。', clue:'侧面棱角分明，机能背心搭配头顶双角立体感强。' },
      { id:'s2-enter', charId:'enter', code:'NO.04', name:'ENTER 大壮', outfit:'工装背带', ratio:'1:6', img:`${BASE}/s2-04-enter.jpg`, scene:`${BASE}/s2-04-enter-scene.webp`, note:'硬朗牛仔背带工装，元气满满投入户外营地搭建现场。', clue:'整体扎实有力，迈步姿势让盒底略微偏重。' },
      { id:'s2-shift', charId:'shift', code:'NO.05', name:'SHIFT 闪闪', outfit:'糖果果冻', ratio:'1:6', img:`${BASE}/s2-05-shift.jpg`, scene:`${BASE}/s2-05-shift-scene.webp`, note:'清甜果冻感半透糖果色系，自带高饱和度夏日音乐节气场。', clue:'分量轻盈灵动，侧面双耳机凸起感清晰。' },
      { id:'s2-space', charId:'space', code:'NO.06', name:'SPACE 梦梦', outfit:'柔雾浴袍', ratio:'1:6', img:`${BASE}/s2-06-space.jpg`, scene:`${BASE}/s2-06-space-scene.webp`, note:'躺平姿态配云朵般柔软浴袍，彻底拥抱温泉露营松弛时光。', clue:'盒内重心明显靠下，横向宽度感更突出。' },
      { id:'s2-sec', charId:'enter', code:'★ SECRET', name:'ENTER 大壮', outfit:'极光冰晶版', ratio:'1:72', isSecret:true, img:`${BASE}/s2-07-secret.jpg`, scene:`${BASE}/s2-07-secret-scene.webp`, note:'冷调极光渐变冰晶透壳，S2 季度 1:72 工艺限定隐藏款。', clue:'✨ 冰晶材质致密压手，摇晃无多余空隙，疑似 S2 隐藏款！' }
    ]
  },
  { id:'s3', tag:'SEASON 03', short:'赛博霓虹', title:'S3 · 赛博霓虹与潮酷街头', sub:'融合透明雨披、极客白大褂、Y2K 打歌服与液态电镀金属光泽', secName:'SHIFT 闪闪 · 液态银电镀版',
    figures: [
      { id:'s3-esc', charId:'esc', code:'NO.01', name:'ESC 咔粒', outfit:'雨天斗篷', ratio:'1:6', img:`${BASE}/s3-01-esc.jpg`, scene:`${BASE}/s3-01-esc-scene.webp`, note:'半透明琥珀防雨斗篷，暴雨天也要优雅准点溜出写字楼。', clue:'盒内横向展开幅度较大，斗篷轮廓饱满。' },
      { id:'s3-ctrl', charId:'ctrl', code:'NO.02', name:'CTRL 阿控', outfit:'极客白大褂', ratio:'1:6', img:`${BASE}/s3-02-ctrl.jpg`, scene:`${BASE}/s3-02-ctrl-scene.webp`, note:'极客实验室白大褂配胸牌，专注调试情绪硬件底层参数。', clue:'标准直立身高偏高，顶部天线细节明确。' },
      { id:'s3-del', charId:'del', code:'NO.03', name:'DEL 碎碎', outfit:'叛逆牛仔', ratio:'1:6', img:`${BASE}/s3-03-del.jpg`, scene:`${BASE}/s3-03-del-scene.webp`, note:'水洗暗黑街头牛仔夹克，用叛逆摇滚态度一键清零内耗。', clue:'重心稳固扎实，酷拽双角顶到盒盖内衬。' },
      { id:'s3-enter', charId:'enter', code:'NO.04', name:'ENTER 大壮', outfit:'复古棒球服', ratio:'1:6', img:`${BASE}/s3-04-enter.jpg`, scene:`${BASE}/s3-04-enter-scene.webp`, note:'复古拼色美式棒球夹克，霓虹街头最耀眼的满血主攻手。', clue:'手感结实饱满，上下晃动几乎没有余量。' },
      { id:'s3-shift', charId:'shift', code:'NO.05', name:'SHIFT 闪闪', outfit:'Y2K打歌服', ratio:'1:6', img:`${BASE}/s3-05-shift.jpg`, scene:`${BASE}/s3-05-shift-scene.webp`, note:'千禧金属光泽 Y2K 舞台打歌服，耳机一戴自带全场追光。', clue:'盒身轻巧紧凑，裙摆与耳机结构平衡。' },
      { id:'s3-space', charId:'space', code:'NO.06', name:'SPACE 梦梦', outfit:'摇粒绒睡衣', ratio:'1:6', img:`${BASE}/s3-06-space.jpg`, scene:`${BASE}/s3-06-space-scene.webp`, note:'软糯摇粒绒睡衣配抱枕姿态，赛博深夜里的一块温柔留白。', clue:'重心极低偏横躺，摇晃手感独一无二。' },
      { id:'s3-sec', charId:'shift', code:'★ SECRET', name:'SHIFT 闪闪', outfit:'液态银电镀版', ratio:'1:72', isSecret:true, img:`${BASE}/s3-07-secret.jpg`, scene:`${BASE}/s3-07-secret-scene.webp`, note:'镜面液态银真空电镀配镭射粉光，S3 季度 1:72 未来感隐藏款。', clue:'✨ 金属电镀件质感微凉沉稳，高度疑似 S3 隐藏款！' }
    ]
  },
  { id:'s4', tag:'SEASON 04', short:'星夜冬日', title:'S4 · 星夜冬日与奇幻治愈', sub:'温暖针织、恶魔披风、星月披肩与星云紫晶透壳收官季', secName:'SPACE 梦梦 · 星云紫晶版',
    figures: [
      { id:'s4-esc', charId:'esc', code:'NO.01', name:'ESC 咔粒', outfit:'冬日暖绒外套', ratio:'1:6', img:`${BASE}/s4-01-esc.jpg`, scene:`${BASE}/s4-01-esc-scene.webp`, note:'暖绒夹克配薄荷条纹围巾，坐姿缩进冬夜暖气房慢慢充电。', clue:'坐姿重心靠下，围巾与厚外套让盒身微沉。' },
      { id:'s4-ctrl', charId:'ctrl', code:'NO.02', name:'CTRL 阿控', outfit:'休闲斜挎卫衣', ratio:'1:6', img:`${BASE}/s4-02-ctrl.jpg`, scene:`${BASE}/s4-02-ctrl-scene.webp`, note:'极简休闲卫衣配斜挎包，难得卸下控场防备的冬日松弛时刻。', clue:'身形修长挺拔，标志性天线轻触内托顶部。' },
      { id:'s4-del', charId:'del', code:'NO.03', name:'DEL 碎碎', outfit:'恶魔披风', ratio:'1:6', img:`${BASE}/s4-03-del.jpg`, scene:`${BASE}/s4-03-del-scene.webp`, note:'哥特暗紫小恶魔斗篷，万圣星夜里横扫坏情绪的酷拽护法。', clue:'双肩披风宽展，摇晃时盒壁左右触碰感明显。' },
      { id:'s4-enter', charId:'enter', code:'NO.04', name:'ENTER 大壮', outfit:'健身背心', ratio:'1:6', img:`${BASE}/s4-04-enter.jpg`, scene:`${BASE}/s4-04-enter-scene.webp`, note:'活力运动健身背心配发带，冬天也挡不住的满血燃烧热情。', clue:'轮廓精干利落，摇晃节奏干脆清脆。' },
      { id:'s4-shift', charId:'shift', code:'NO.05', name:'SHIFT 闪闪', outfit:'潮酷卫衣与黑胶', ratio:'1:6', img:`${BASE}/s4-05-shift.jpg`, scene:`${BASE}/s4-05-shift-scene.webp`, note:'落肩潮酷卫衣配黑胶圆包，循环播放冬夜暖调爵士黑胶。', clue:'侧边圆包配件让一侧重心略微突出。' },
      { id:'s4-space', charId:'space', code:'NO.06', name:'SPACE 梦梦', outfit:'星月披肩', ratio:'1:6', img:`${BASE}/s4-06-space.jpg`, scene:`${BASE}/s4-06-space-scene.webp`, note:'星月暗纹针织披肩，把浩瀚银河披在身上安静做白日梦。', clue:'底座宽稳柔和，整体包裹感非常圆润。' },
      { id:'s4-sec', charId:'space', code:'★ SECRET', name:'SPACE 梦梦', outfit:'星云紫晶版', ratio:'1:72', isSecret:true, img:`${BASE}/s4-07-secret.jpg`, scene:`${BASE}/s4-07-secret-scene.webp`, note:'幻彩星云紫晶半透体嵌微闪星砂，S4 收官 1:72 梦境隐藏款。', clue:'✨ 透明星云机身密度极高，隐藏款能量场已锁定！' }
    ]
  }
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

function getAllFigures() {
  return SEASONS.flatMap(s => s.figures.map(f => ({ ...f, seasonId: s.id, seasonTag: s.tag, seasonShort: s.short })));
}

function identityCard(figure) {
  const secret = Boolean(figure.isSecret);
  const kind = secret ? 'secret' : 'regular';
  const number = secret ? 'NO.07' : figure.code;
  const printed = figure.id === 's1-esc' || figure.id === 's1-sec';
  const front = printed ? `<img src="${BASE}/id-card-${kind}.png" width="364" height="564" alt="">` :
    `<span class="ip-idcard-print">
      ${secret ? '' : `<strong>${number} · ${figure.name}</strong>`}
      <img src="${figure.scene}" alt="">
      <span class="ip-idcard-imprint">${figure.outfit} · ${figure.ratio}</span>
    </span>`;
  return `<button type="button" class="ip-figure-card" data-idcard="${kind}" data-figure="${figure.id}" aria-label="${figure.name} · ${figure.outfit}，${secret ? '隐藏款' : '常规款'} ${figure.ratio}，身份卡背面" aria-pressed="false">
    <span class="ip-idcard-tilt"><span class="ip-idcard-turn">
      <span class="ip-idcard-face ip-idcard-front">${front}</span>
      <span class="ip-idcard-face ip-idcard-back" aria-hidden="true">
        <small>${number} · ${secret ? 'SECRET' : figure.charId.toUpperCase()}</small>
        <span>${svgEWave(56, 'currentColor', 'currentColor', 'pulse', false, false)}<strong>EMOTIAN</strong></span>
        <small>${secret ? 'SECRET EDITION' : 'EMOTIAN KEYCAPS'}</small>
      </span>
    </span></span>
  </button>`;
}

export function IpCaseStudyContent({standalone = false} = {}) {
  const leadTag = standalone ? 'h1' : 'p';
  return `
  <div class="ip-case" data-ip-case>
    <!-- CH01 · HERO HARDWARE SPECIMEN STAGE -->
    <div class="ip-hero-stage">
      <div class="ip-hero-copy">
        <div>
          <div class="ip-hero-brand">
            <div class="ip-hero-icon-frame" data-ip-hero-icon></div>
            <div>${svgWordmark(220, '#FFFFFF', '#E8FF2A')}</div>
          </div>
          <${leadTag}${standalone ? ' id="project-title"' : ''} class="ip-hero-lead" style="margin-top:22px">专治「班味」的桌面情绪嘴替</${leadTag}>
          <p class="ip-hero-sub">从底层角色基因推导至 3D 潮玩盲盒、E-WAVE 脉冲超级符号系统与全渠道实体落地的原创 IP 品牌全案。将年轻上班族无处安放的职场情绪，转译为可触摸、可发光、可解压的物理桌面硬件伙伴。</p>
        </div>

        <div class="ip-signal-bar">
          <div class="ip-signal-label">
            <span class="ip-signal-dot" data-ip-signal-dot></span>
            <span>LIVE E-WAVE SIGNAL · 点击键帽实时联动全页角色波形与档案</span>
          </div>
          <div class="ip-pill-row" data-ip-hero-pills></div>
        </div>

        <div class="ip-hero-jump-row">
          <button type="button" class="ip-hero-cta is-primary" data-ip-jump="ip-genesis-anchor"><span>02 角色 360° 旋转工程台</span><span>↓</span></button>
          <button type="button" class="ip-hero-cta" data-ip-jump="ip-dressup-anchor"><span>03 28 款换装与渲染拉帘台</span><span>↓</span></button>
          <button type="button" class="ip-hero-cta" data-ip-jump="ip-unbox-anchor"><span>06 无价趣味拆盲盒</span><span>↓</span></button>
        </div>

        <div class="ip-meta-strip">
          <div><span>PROJECT</span><strong>EMOTIAN KEYCAPS 情绪键帽</strong></div>
          <div><span>DISCIPLINE</span><strong>Brand VI / IP Design / 3D Merch</strong></div>
          <div><span>TARGET AUDIENCE</span><strong>20–35 岁年轻职场人 &amp; 桌面美学</strong></div>
          <div><span>DELIVERABLES</span><strong>9 Chapters · 28 Figures · 7 Mockups</strong></div>
        </div>
      </div>

      <button type="button" class="ip-hero-visual" data-ip-zoom="${BASE}/hero-neon-split.jpg" data-ip-title="EMOTIAN KEYCAPS · 六大情绪键帽角色霓虹视觉">
        <img src="${BASE}/hero-neon-split.jpg" alt="EMOTIAN KEYCAPS 六大角色霓虹视觉" loading="eager" decoding="async">
        <span class="ip-zoom-badge" aria-hidden="true"><i class="ui-icon icon-zoom"></i></span>
      </button>
    </div>

    <!-- CH02 · BRAND INSIGHT & STRATEGY -->
    <section class="ip-section" id="ip-insight-anchor">
      <div class="ip-section-top">
        <span>01 / INSIGHT &amp; STRATEGY · 品牌策略与底层洞察</span>
        <span>CH.02 // PORTFOLIO CASE STUDY 2026</span>
      </div>
      <div class="ip-insight-grid">
        <div class="ip-section-head">
          <div>
            <h2>当工位成为年轻人的第二座孤岛，<br>需要一颗替你发声的物理按键。</h2>
            <p>跳出传统卡通摆件的甜腻范式，以「机械键帽工业造型 × 像素 LED 情绪屏」为核心载体，打造天生适配客制化桌面与 3C 硬件美学的原创 IP。</p>
          </div>
        </div>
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
            <span class="ip-zoom-badge" aria-hidden="true"><i class="ui-icon icon-zoom"></i></span>
          </div>
          <div class="ip-caption-bar">
            <strong>PRESS TO FEEL · 按下键帽，切换今日精神状态</strong>
            <span>4 SEASONS · 28 FIGURES</span>
          </div>
        </button>
      </div>
    </section>

    <!-- CH03 · IP GENESIS · 6-CHARACTER 360° TURNTABLE & 2D ASSET ARCHIVE -->
    <section class="ip-section" id="ip-genesis-anchor">
      <div class="ip-section-top">
        <span>02 / IP GENESIS · FORM BLUEPRINT, 6 CHARACTERS &amp; 2D ECOSYSTEM</span>
        <span>拖动角色 360° 旋转检视 · 50 表情与 48 套 2D 原画</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>从机械键帽几何推演 6 位情绪主角</h2>
          <p>统一 85mm 黄金三头身比例。点击切换任意角色，可在工程蓝图上<strong>直接左右拖动 360° 旋转</strong>，或查阅该角色完整的 50 款像素 LED 表情矩阵与 2D 换装原画稿。</p>
        </div>
        <div class="ip-filter-group" data-ip-char-pills role="group" aria-label="选择角色"></div>
      </div>

      <div class="ip-genesis-stage" data-ip-genesis-stage></div>

      <div class="ip-dna-strip">
        <div class="ip-dna-item"><strong>01 梯形键帽头</strong><span>上窄下宽 8° 机械键帽斜坡 + R12 亲和圆角，自带强品类识别度。</span></div>
        <div class="ip-dna-item"><strong>02 自发光 LED 屏</strong><span>内嵌圆角黑色亚克力面板（IOR 1.49），支持 50+ 像素表情动态切换。</span></div>
        <div class="ip-dna-item"><strong>03 模具身高体系</strong><span>标准身高 84–94mm（ESC 85mm / DEL 91mm / CTRL 94mm 含天线）。</span></div>
        <div class="ip-dna-item"><strong>04 磨砂软触工艺</strong><span>机身 0.55 磨砂 PVC 喷漆，配局部亮油 UV 刻字与独立胸口按键。</span></div>
      </div>

      <!-- 2D Action Extension 12 Scene Illustrations (502:9 Vol.01 & Vol.02) -->
      <div class="ip-action-panel" data-ip-action-panel></div>
    </section>

    <!-- CH03.5 · REAL 28-LOOK DRESS-UP & BEFORE/AFTER RENDER COMPARE STAGE -->
    <section class="ip-section" id="ip-dressup-anchor">
      <div class="ip-section-top">
        <span>03 / 2D → 3D DRESS-UP STUDIO &amp; SCULPT / SCENE COMPARISON</span>
        <span>28 款官方造型实时换装 · 拖动拉帘对比白底建模与场景大片</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>官方造型换装台 · 建模 ⇄ 场景拉帘对照</h2>
          <p>选择 6 大角色与全四季（含 1:72 工艺隐藏款）共 28 套官方 3D 造型；左右拖动舞台中轴，即可实时对比<strong>完整氛围场景大片</strong>与<strong>纯白底 3D 实体建模材质</strong>。</p>
        </div>
      </div>

      <div class="ip-dressup-shell" data-ip-dressup-root></div>
    </section>

    <!-- CH04 · INTERACTIVE LOGO LAB -->
    <section class="ip-section" id="ip-logo-anchor">
      <div class="ip-section-top">
        <span>04 / BRAND VISUAL IDENTITY · E-WAVE LOGO LAB &amp; 1X GRID</span>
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

    <!-- CH05 · DUAL-TRACK CHROMATICS, TYPOGRAPHY & SUPER SYMBOL -->
    <section class="ip-section" id="ip-color-anchor">
      <div class="ip-section-top">
        <span>05 / CHROMATIC SYSTEM, TYPOGRAPHY &amp; E-WAVE SUPER SYMBOL</span>
        <span>点击色卡一键复制 HEX · 点击符号联动全页</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>双轨品牌色板 × 字体规范 × 六角色超级符号</h2>
          <p>Track A 潮玩科技主色（CMYK / Pantone 精准校准）× Track B 六角色本命马卡龙与 LED 光色，搭配免费商用字体体系与 6 种动态波形无限延展。</p>
        </div>
      </div>
      <div class="ip-swatches" data-ip-swatches></div>
      <div class="ip-trackb-row" data-ip-trackb></div>
      <div class="ip-symbol-matrix" data-ip-symbol-matrix></div>
      <div class="ip-ribbon-banner" aria-hidden="true">
        <div class="ip-ribbon-track">${Array.from({ length: 8 }).map(() =>
          `<span class="ip-ribbon-item"><span>EMOTIAN KEYCAPS</span><svg width="52" height="18" style="width:52px;height:18px" viewBox="0 0 64 22" fill="none"><path d="M 2 11 H 16 L 23 2 L 32 20 L 40 7 L 45 11 H 62" stroke="#141414" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>PRESS TO FEEL</span><span>// 18:00 ESCAPE</span></span>`
        ).join('')}</div>
      </div>
    </section>

    <!-- CH06 · PRICE-FREE INTERACTIVE BLIND BOX & 4-SEASON 28-FIGURE VAULT -->
    <section class="ip-section" id="ip-unbox-anchor">
      <div class="ip-section-top">
        <span>06 / 4-SEASON 28-FIGURE BLIND BOX UNIVERSE &amp; UNBOXING</span>
        <span>无价趣味摇盒拆盒 · 四季全系支持场景 / 白底切换</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>从平面到实体：4 季 28 款盲盒拆盒与图鉴</h2>
          <p>纯展示互动玩法（无商业定价）：摇盒获取手感线索、亲手撕开盲盒点亮收藏图鉴；四季 28 款均支持场景大片与纯白底 3D 实时切换。</p>
        </div>
        <div class="ip-filter-group" data-ip-season-tabs></div>
      </div>

      <div class="ip-unbox-deck" data-ip-unbox-root></div>

      <div class="ip-season-bar" data-ip-season-bar></div>
      <div class="ip-vault-grid" data-ip-vault-grid></div>
    </section>

    <!-- CH07 · INDUSTRIAL PACKAGING DIELINES -->
    <section class="ip-section" id="ip-dieline-anchor">
      <div class="ip-section-top">
        <span>07 / INDUSTRIAL PACKAGING DIELINES &amp; BOM SPECS</span>
        <span>1:1 矢量刀模与身份卡工艺</span>
      </div>
      <div class="ip-section-head">
        <div>
          <h2>从 1:1 矢量刀模到实体量产交付</h2>
          <p>完整规划裁切线、压痕折线、+3mm 出血线与 350g 白卡覆哑膜局部光油 UV 印刷工艺标准。</p>
        </div>
      </div>
      <div class="ip-dieline-grid">
        <button type="button" class="ip-figure-card" data-ip-zoom="${BASE}/dieline-single-box.png" data-ip-title="单盒盲盒全展开 1:1 矢量刀模（72×72×110mm）">
          <div class="ip-figure-media">
            <img src="${BASE}/dieline-single-box.png" alt="单盒盲盒 1:1 矢量刀模" loading="lazy" decoding="async">
            <span class="ip-zoom-badge" aria-hidden="true"><i class="ui-icon icon-zoom"></i></span>
          </div>
          <div class="ip-caption-bar"><strong>单盒盲盒全展开刀模 · 303×288mm</strong><span>72×72×110mm · +3mm 出血</span></div>
        </button>
        <button type="button" class="ip-figure-card" data-ip-zoom="${BASE}/mockup-05-display-box.png" data-ip-title="S1 6入端盒展示箱、双身份卡与脉冲胶带实拍">
          <div class="ip-figure-media">
            <img src="${BASE}/mockup-05-display-box.png" alt="6入端盒展示箱实物" loading="lazy" decoding="async">
            <span class="ip-zoom-badge" aria-hidden="true"><i class="ui-icon icon-zoom"></i></span>
          </div>
          <div class="ip-caption-bar"><strong>Blueprint → Reality · 6 入端盒实拍</strong><span>222×150×116mm</span></div>
        </button>
        <div class="ip-idcards-box">
          <div class="ip-console-code">COLLECTIBLE ID CARDS (55×85mm R5) &amp; BOM</div>
          <div class="ip-idcards-pair">
            ${SEASONS[0].figures.filter(f => f.id === 's1-esc' || f.isSecret).map(identityCard).join('')}
          </div>
          <div class="ip-bom-grid">
            <div class="ip-bom-cell"><strong>单盒彩盒</strong><span>72×72×110mm · 350g白卡哑膜+UV</span></div>
            <div class="ip-bom-cell"><strong>6 入端盒</strong><span>222×150×116mm · E瓦楞+异形顶牌</span></div>
            <div class="ip-bom-cell"><strong>双身份卡</strong><span>55×85mm R5 · 常规白卡 / 隐藏烫金</span></div>
            <div class="ip-bom-cell"><strong>手机壳 UV</strong><span>71.5×149.6mm · MagSafe 开孔校准</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- CH08 · PHYSICAL REALIZATION GALLERY -->
    <section class="ip-section" id="ip-merch-anchor">
      <div class="ip-section-top">
        <span>08 / PHYSICAL REALIZATION · COMMERCIAL MERCH &amp; SPACE</span>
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
            <span class="ip-zoom-badge" aria-hidden="true"><i class="ui-icon icon-zoom"></i></span>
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
              <span class="ip-zoom-badge" aria-hidden="true"><i class="ui-icon icon-zoom"></i></span>
            </div>
            <div class="ip-caption-bar">
              <div><strong>${m.no} · ${m.title}</strong></div>
            </div>
          </button>
        `).join('')}
      </div>
    </section>

    <!-- CH09 · OMNICHANNEL CAMPAIGN -->
    <section class="ip-section">
      <div class="ip-section-top">
        <span>09 / OMNICHANNEL CAMPAIGN · XIAOHONGSHU 3:4 POSTERS</span>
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
            <span class="ip-zoom-badge" aria-hidden="true"><i class="ui-icon icon-zoom"></i></span>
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

  const cardEvents = new AbortController();
  const cardOptions = {signal: cardEvents.signal};
  function bindIdentityCard(card, options) {
    function tilt(event) {
      const bounds = card.getBoundingClientRect();
      const axis = fraction => Math.max(-1, Math.min(1, fraction * 2 - 1));
      card.style.setProperty('--tilt-x', axis((event.clientX - bounds.left) / bounds.width));
      card.style.setProperty('--tilt-y', axis((event.clientY - bounds.top) / bounds.height));
      card.toggleAttribute('data-tilting', true);
    }
    function settle() {
      card.removeAttribute('data-tilting');
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    }
    card.addEventListener('pointerdown', tilt, options);
    card.addEventListener('pointermove', tilt, options);
    card.addEventListener('pointerleave', settle, options);
    card.addEventListener('pointercancel', settle, options);
    card.addEventListener('pointerup', event => {
      if (event.pointerType !== 'mouse') settle();
    }, options);
    card.addEventListener('click', () => {
      settle();
      card.setAttribute('aria-pressed', String(card.getAttribute('aria-pressed') !== 'true'));
    }, options);
  }
  host.querySelectorAll('[data-idcard]').forEach(card => bindIdentityCard(card, cardOptions));

  const ALL_FIGS = getAllFigures();
  const state = {
    charIdx: 0,
    // CH03 360° Turntable, Live 50-Expression Face Swapper & 12 Action Scenes
    genesisTab: 'turntable', // 'turntable' | 'expr' | 'outfits1' | 'outfits2'
    turnIdx: 0,
    autoSpin: false,
    exprIdxByChar: { esc: 0, ctrl: 0, enter: 0, del: 0, space: 0, shift: 0 },
    actionFilter: 'all', // 'all' | 'char'
    // CH03.5 Dress-Up & Before/After Curtain Compare state
    dressFigId: 's1-esc',
    comparePct: 54,
    // CH04 Logo Lab
    logoSurf: 'klein',
    showGrid: false,
    // CH06 Blind-Box Unboxer & Vault
    seasonId: 's1',
    vaultView: 'scene', // 'scene' | 'white' (now works across ALL 4 seasons!)
    unboxPool: 's1',
    unboxStatus: 'sealed',
    pendingFigure: null,
    drawnFigure: null,
    shakeHint: '',
    collected: new Set()
  };

  let spinTimer = null;
  function getChar() { return CHARACTERS[state.charIdx]; }
  function getCharFigures(charId = getChar().id) {
    return ALL_FIGS.filter(f => f.charId === charId);
  }
  function getActiveDressFigure() {
    return ALL_FIGS.find(f => f.id === state.dressFigId) || getCharFigures()[0];
  }

  function pickPoolFigure(poolId) {
    const pool = poolId === 'all' ? ALL_FIGS : ALL_FIGS.filter(f => f.seasonId === poolId);
    const secrets = pool.filter(f => f.isSecret);
    const normals = pool.filter(f => !f.isSecret);
    if (secrets.length && Math.random() < 0.12) {
      return secrets[Math.floor(Math.random() * secrets.length)];
    }
    return normals[Math.floor(Math.random() * normals.length)];
  }

  function stopAutoSpin() {
    if (spinTimer) { clearInterval(spinTimer); spinTimer = null; }
  }
  function syncAutoSpin() {
    stopAutoSpin();
    if (state.autoSpin && state.genesisTab === 'turntable') {
      spinTimer = setInterval(() => {
        state.turnIdx = (state.turnIdx + 1) % TURN_ANGLES.length;
        updateTurntableFrame();
      }, 650);
    }
  }

  function getCharExprIdx(charId = getChar().id) {
    return state.exprIdxByChar[charId] || 0;
  }

  // Fast DOM update for Live 2D Face Swapper (zero re-render, preserves 50-expression scroll!)
  function updateLiveFace(flash = true) {
    const c = getChar();
    const idx = getCharExprIdx(c.id);
    const label = (EXPR_LABELS[c.id] || EXPR_LABELS.esc)[idx] || '01 基准待机';
    const sprite = exprSpriteStyle(c.id, idx);
    host.querySelectorAll('[data-ip-live-oled]').forEach(el => {
      el.setAttribute('style', `left:${c.face.l}%;top:${c.face.t}%;width:${c.face.w}%;height:${c.face.h}%;${sprite}`);
      if (flash) {
        el.classList.remove('is-blink');
        void el.offsetWidth;
        el.classList.add('is-blink');
      }
    });
    const curEl = host.querySelector('[data-ip-cur-expr]');
    if (curEl) curEl.textContent = label;
    host.querySelectorAll('[data-ip-pick-expr]').forEach(btn => {
      const active = Number(btn.dataset.ipPickExpr) === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  // Fast DOM update for 360° Turntable so dragging is silky 60fps without re-rendering container
  function updateTurntableFrame() {
    const c = getChar();
    const ang = TURN_ANGLES[state.turnIdx];
    const img = host.querySelector('[data-ip-turn-img]');
    if (img) {
      img.src = `${TURN}/${c.id}-${ang.key}.webp`;
      img.alt = `${c.keyLabel} ${c.cnName} ${ang.label}`;
    }
    const oled = host.querySelector('.ip-tt-canvas [data-ip-live-oled]');
    if (oled) oled.hidden = state.turnIdx !== 0;
    const degEl = host.querySelector('[data-ip-turn-deg]');
    if (degEl) degEl.textContent = `${ang.deg} · ${ang.label}`;
    host.querySelectorAll('[data-ip-set-angle]').forEach(btn => {
      const active = Number(btn.dataset.ipSetAngle) === state.turnIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  // Fast DOM update for Before/After Curtain Compare so dragging is silky 60fps
  function updateCompareCurtain(pct) {
    state.comparePct = Math.max(0, Math.min(100, Math.round(pct)));
    const stage = host.querySelector('[data-ip-compare-stage]');
    if (stage) stage.style.setProperty('--split', `${state.comparePct}%`);
    host.querySelectorAll('[data-ip-snap-compare]').forEach(btn => {
      const target = Number(btn.dataset.ipSnapCompare);
      const active = Math.abs(state.comparePct - target) <= 6;
      btn.classList.toggle('is-active', active);
    });
  }

  function renderGenesis() {
    const c = getChar();
    const ang = TURN_ANGLES[state.turnIdx];

    // Preload all 6 angles of the active character so drag rotation is instant
    TURN_ANGLES.forEach(a => { const im = new Image(); im.src = `${TURN}/${c.id}-${a.key}.webp`; });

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

    const stage = host.querySelector('[data-ip-genesis-stage]');
    if (stage) {
      const exprIdx = getCharExprIdx(c.id);
      const exprList = EXPR_LABELS[c.id] || EXPR_LABELS.esc;
      const curExprName = exprList[exprIdx] || exprList[0];
      const liveOledStyle = `left:${c.face.l}%;top:${c.face.t}%;width:${c.face.w}%;height:${c.face.h}%;${exprSpriteStyle(c.id, exprIdx)}`;

      const sheetSrc = state.genesisTab === 'outfits2'
        ? `${SHEETS}/outfits2-${c.id}.webp`
        : `${SHEETS}/outfits1-${c.id}.webp`;
      const sheetTitle = state.genesisTab === 'outfits2'
        ? `${c.keyLabel} ${c.cnName} · 2D 换装原画设定（第二弹）`
        : `${c.keyLabel} ${c.cnName} · 2D 四季换装原画设定（第一弹）`;

      stage.innerHTML = `
        <div class="ip-genesis-left">
          <div class="ip-console-toolbar">
            <span class="ip-console-code">${c.code} // ${c.heightMm} · ${c.freq}</span>
            <div class="ip-segment" role="group" aria-label="检视资产模式">
              ${[
                ['turntable', '360° 工程旋转台'],
                ['expr', '50 款表情试换'],
                ['outfits1', '2D 服装 · 第一弹'],
                ['outfits2', '2D 服装 · 第二弹']
              ].map(([id, lbl]) =>
                `<button type="button" class="${state.genesisTab === id ? 'is-active' : ''}" data-ip-genesis-tab="${id}">${lbl}</button>`
              ).join('')}
            </div>
          </div>

          ${state.genesisTab === 'turntable' ? `
            <div class="ip-turntable-box" data-ip-turntable style="--c-led:${c.ledColor}">
              <div class="ip-tt-scale" aria-hidden="true">
                <span>${c.heightMm}</span>
                <span>35.0 mm</span>
                <span>0.0 mm</span>
              </div>
              <div class="ip-tt-top-hud">
                <span class="ip-tt-badge" data-ip-turn-deg>${ang.deg} · ${ang.label}</span>
                <button type="button" class="ip-tt-spin-btn ${state.autoSpin ? 'is-active' : ''}" data-ip-toggle-spin>${state.autoSpin ? '⏸ 暂停旋转' : '↻ 自动 360°'}</button>
              </div>
              <div class="ip-tt-canvas" data-ip-drag-turn aria-label="左右拖动旋转角色视图">
                <div class="ip-face-actor">
                  <img data-ip-turn-img src="${TURN}/${c.id}-${ang.key}.webp" alt="${c.keyLabel} ${c.cnName} ${ang.label}" draggable="false">
                  <div class="ip-live-face-oled" data-ip-live-oled style="${liveOledStyle}" ${state.turnIdx !== 0 ? 'hidden' : ''}></div>
                </div>
                <span class="ip-tt-drag-hint">↔ 按住左右拖动 · 6 向实景旋转（正面同步已选表情）</span>
              </div>
              <div class="ip-tt-angles" role="group" aria-label="选择视角">
                ${TURN_ANGLES.map((a, i) =>
                  `<button type="button" class="${i === state.turnIdx ? 'is-active' : ''}" data-ip-set-angle="${i}" aria-pressed="${i === state.turnIdx}"><strong>${a.deg}</strong><span>${a.label}</span></button>`
                ).join('')}
              </div>
            </div>
          ` : state.genesisTab === 'expr' ? `
            <div class="ip-expr-studio">
              <div class="ip-expr-live-col">
                <div class="ip-expr-live-head">
                  <span class="ip-tt-badge" data-ip-cur-expr>${curExprName}</span>
                  <button type="button" class="ip-tt-spin-btn" data-ip-rand-expr>🎲 随机</button>
                </div>
                <div class="ip-expr-live-stage">
                  <div class="ip-face-actor is-expr-hero">
                    <img src="${TURN}/${c.id}-front.webp" alt="${c.keyLabel} ${c.cnName} 2D 实时表情" draggable="false">
                    <div class="ip-live-face-oled" data-ip-live-oled style="${liveOledStyle}"></div>
                  </div>
                </div>
                <div class="ip-expr-live-foot">
                  <span>点击右侧任意表情实时上脸</span>
                  <button type="button" class="ip-expr-sheet-link" data-ip-zoom="${SHEETS}/expr-${c.id}.webp" data-ip-title="${c.keyLabel} ${c.cnName} · 50 款像素 LED 表情原图总表">原图总表 ＋</button>
                </div>
              </div>
              <div class="ip-expr-picker-col">
                <div class="ip-expr-picker-head">
                  <span>${c.keyLabel} · 50 款真实矢量表情库</span>
                  <span>CLICK TO APPLY</span>
                </div>
                <div class="ip-expr-picker-grid" role="listbox" aria-label="${c.cnName} 50款表情">
                  ${exprList.map((lbl, idx) => `
                    <button type="button" class="ip-expr-cell ${idx === exprIdx ? 'is-active' : ''}" data-ip-pick-expr="${idx}" aria-pressed="${idx === exprIdx}" title="${lbl}">
                      <span class="ip-expr-sprite" style="${exprSpriteStyle(c.id, idx)}"></span>
                      <span class="ip-expr-name">${lbl}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>
          ` : `
            <button type="button" class="ip-sheet-viewer" data-ip-zoom="${sheetSrc}" data-ip-title="${sheetTitle}">
              <img src="${sheetSrc}" alt="${sheetTitle}" loading="eager" decoding="async">
              <span class="ip-zoom-badge" aria-hidden="true"><i class="ui-icon icon-zoom"></i></span>
            </button>
          `}
        </div>

        <div class="ip-genesis-right">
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
            <button type="button" class="ip-spec-cell is-copy" data-tip="复制色值" data-ip-copy-hex="${c.bodyColor}"><span>BODY PVC</span><strong><i class="ip-swatch-dot" style="background:${c.bodyColor}"></i>${c.bodyColor}</strong></button>
            <button type="button" class="ip-spec-cell is-copy" data-tip="复制色值" data-ip-copy-hex="${c.ledColor}"><span>LED EMISSION</span><strong><i class="ip-swatch-dot" style="background:${c.ledColor}"></i>${c.ledColor}</strong></button>
            <button type="button" class="ip-spec-cell is-copy" data-tip="复制色值" data-ip-copy-hex="${c.btnColor}"><span>CHEST BUTTON</span><strong><i class="ip-swatch-dot" style="background:${c.btnColor}"></i>${c.btnColor}</strong></button>
          </div>
          <div class="ip-genesis-thumbs">
            <button type="button" class="ip-mini-archive-btn ${state.genesisTab === 'expr' ? 'is-active' : ''}" data-ip-genesis-tab="expr">
              <img src="${SHEETS}/expr-${c.id}.webp" alt="${c.cnName} 50表情" loading="lazy">
              <div><strong>50+ 表情实时试换</strong><span>点击表情直接同步到 2D 形象 →</span></div>
            </button>
            <button type="button" class="ip-mini-archive-btn ${state.genesisTab === 'outfits1' ? 'is-active' : ''}" data-ip-genesis-tab="outfits1">
              <img src="${SHEETS}/outfits1-${c.id}.webp" alt="${c.cnName} 2D服装" loading="lazy">
              <div><strong>2D 换装原画库</strong><span>检视四季 2D 服装设定稿 →</span></div>
            </button>
          </div>
        </div>`;
    }

    renderActions();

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

  function renderActions() {
    const panel = host.querySelector('[data-ip-action-panel]');
    if (!panel) return;
    const c = getChar();
    const list = state.actionFilter === 'char'
      ? ACTION_SCENES.filter(a => a.charId === c.id)
      : ACTION_SCENES;

    panel.innerHTML = `
      <div class="ip-action-head">
        <div>
          <span class="ip-action-eyebrow">2D ACTION EXTENSION · 12 组上班族日常场景插画</span>
          <h3>生活场景延展插画 · VOL.01 &amp; VOL.02</h3>
        </div>
        <div class="ip-action-controls">
          <div class="ip-segment" role="group" aria-label="筛选场景插画">
            <button type="button" class="${state.actionFilter === 'all' ? 'is-active' : ''}" data-ip-action-filter="all">全部 12 组</button>
            <button type="button" class="${state.actionFilter === 'char' ? 'is-active' : ''}" data-ip-action-filter="char">${c.keyLabel} 专属 (2)</button>
          </div>
          <button type="button" class="ip-pill-btn" data-ip-zoom="${ACTIONS_DIR}/action-vol1.webp" data-ip-title="键帽家族生活场景延展海报 · VOL.01">VOL.01 整图 ＋</button>
          <button type="button" class="ip-pill-btn" data-ip-zoom="${ACTIONS_DIR}/action-vol2.webp" data-ip-title="键帽家族生活场景延展海报 · VOL.02">VOL.02 整图 ＋</button>
        </div>
      </div>
      <div class="ip-action-grid ${state.actionFilter === 'char' ? 'is-pair' : ''}">
        ${list.map(a => `
          <button type="button" class="ip-action-card ${a.charId === c.id ? 'is-current-char' : ''}" data-ip-zoom="${a.img}" data-ip-title="${a.vol} · ${a.charLabel} · ${a.cn}（${a.en}）">
            <div class="ip-action-media">
              <img src="${a.img}" alt="${a.charLabel} ${a.cn}" loading="lazy" decoding="async">
              <span class="ip-zoom-badge" aria-hidden="true"><i class="ui-icon icon-zoom"></i></span>
            </div>
            <div class="ip-action-meta">
              <strong>${a.cn}</strong>
              <span>${a.charLabel} · ${a.vol}</span>
            </div>
          </button>
        `).join('')}
      </div>`;
  }

  function renderDressUp() {
    const box = host.querySelector('[data-ip-dressup-root]');
    if (!box) return;
    const fig = getActiveDressFigure();
    const char = CHARACTERS.find(c => c.id === fig.charId) || CHARACTERS[0];
    const outfits = getCharFigures(char.id);

    box.innerHTML = `
      <div class="ip-du-stage-col">
        <div class="ip-du-stage-bar">
          <div class="ip-du-stage-id">
            <span class="ip-signal-dot" style="background:${char.ledColor}"></span>
            <strong>${char.keyLabel} · ${char.cnName}</strong>
            <span>${fig.seasonTag} · ${fig.outfit}</span>
          </div>
          <div class="ip-segment" role="group" aria-label="切换对比视角">
            <button type="button" class="${state.comparePct >= 94 ? 'is-active' : ''}" data-ip-snap-compare="100">纯享场景</button>
            <button type="button" class="${state.comparePct > 6 && state.comparePct < 94 ? 'is-active' : ''}" data-ip-snap-compare="50">拉帘对比</button>
            <button type="button" class="${state.comparePct <= 6 ? 'is-active' : ''}" data-ip-snap-compare="0">纯白建模</button>
          </div>
        </div>

        <div class="ip-compare-stage" data-ip-compare-stage style="--split:${state.comparePct}%">
          <!-- Bottom Layer: Pure White-Studio 3D Figure -->
          <div class="ip-compare-layer is-white">
            <img src="${fig.img}" alt="${fig.name} ${fig.outfit} 纯白底3D" draggable="false">
            <span class="ip-compare-pill is-right">纯白底 3D 实体建模</span>
          </div>
          <!-- Top Clipped Layer: Full-Bleed 3D Scene Poster -->
          <div class="ip-compare-layer is-scene">
            <img src="${fig.scene}" alt="${fig.name} ${fig.outfit} 场景大片" draggable="false">
            <span class="ip-compare-pill is-left">${fig.seasonTag} · 场景氛围大片</span>
          </div>
          <!-- Draggable Glass Divider Handle -->
          <div class="ip-compare-divider" aria-hidden="true">
            <span class="ip-compare-knob">⇄</span>
          </div>
          <input type="range" class="ip-compare-range" min="0" max="100" value="${state.comparePct}" aria-label="拖动对比场景大片与纯白底 3D 建模" data-ip-compare-range>
        </div>

        <div class="ip-du-stage-foot">
          <p>${fig.note}</p>
          <div class="ip-du-foot-btns">
            <button type="button" class="ip-pill-btn" data-ip-zoom="${fig.scene}" data-ip-title="${fig.seasonTag} · ${fig.name}（${fig.outfit} · 场景大片）">放大场景 ＋</button>
            <button type="button" class="ip-pill-btn" data-ip-zoom="${SHEETS}/outfits1-${char.id}.webp" data-ip-title="${char.keyLabel} ${char.cnName} · 2D 原画对照">查看 2D 原画 ↗</button>
          </div>
        </div>
      </div>

      <div class="ip-du-panel-col">
        <div class="ip-du-block">
          <div class="ip-du-block-head"><span>STEP 01 · 选择角色</span><span>06 CHARACTERS</span></div>
          <div class="ip-du-char-grid">
            ${CHARACTERS.map((ch, idx) => `
              <button type="button" class="ip-du-char-btn ${ch.id === char.id ? 'is-active' : ''}" data-ip-dress-char="${idx}">
                <span class="ip-w-char-dot" style="background:${ch.ledColor}"></span>
                <strong>${ch.keyLabel}</strong>
                <span>${ch.cnName}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="ip-du-block">
          <div class="ip-du-block-head"><span>STEP 02 · 试穿官方四季与隐藏造型</span><span>${outfits.length} LOOKS</span></div>
          <div class="ip-du-outfit-grid">
            ${outfits.map(o => `
              <button type="button" class="ip-du-outfit-card ${o.id === fig.id ? 'is-active' : ''} ${o.isSecret ? 'is-secret' : ''}" data-ip-pick-dress="${o.id}">
                <div class="ip-du-outfit-thumb">
                  <img src="${o.scene}" alt="${o.outfit}" loading="lazy" decoding="async">
                  <span class="ip-du-season-tag ${o.isSecret ? 'is-secret' : ''}">${o.isSecret ? '★ 1:72' : o.seasonTag.replace('SEASON ', 'S')}</span>
                </div>
                <div class="ip-du-outfit-meta">
                  <strong>${o.outfit}</strong>
                  <span>${o.seasonShort}</span>
                </div>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="ip-du-info-bar">
          <div>
            <span>CURRENT SPECIFICATION</span>
            <strong>${fig.isSecret ? '★ 1:72 特殊工艺限定隐藏款' : `常规款 ${fig.ratio} · 0.55 磨砂软触 PVC + IOR 1.49 LED 屏`}</strong>
          </div>
          <button type="button" class="ip-pill-btn is-active" data-ip-jump="ip-unbox-anchor">去盲盒机试抽 ↓</button>
        </div>
      </div>`;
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
    if (box) {
      box.innerHTML = SWATCHES.map(sw =>
        `<button type="button" class="ip-swatch-card" data-tip="复制色值" aria-label="复制 ${sw.cn} 色值 ${sw.hex}" data-ip-copy-hex="${sw.hex}" style="background:${sw.bg};color:${sw.dark ? '#0B0E14' : '#FFFFFF'}">
          <div>
            <div class="ip-swatch-top"><span style="color:${sw.ac}">${sw.name}</span><i class="ui-icon icon-copy" aria-hidden="true"></i></div>
            <div class="ip-swatch-cn">${sw.cn}</div>
          </div>
          <div>
            <div class="ip-swatch-hex">${sw.hex}</div>
            <div class="ip-swatch-meta">RGB ${sw.rgb}<br>${sw.cmyk}<br>${sw.pms}</div>
          </div>
        </button>`
      ).join('');
    }

    const trackB = host.querySelector('[data-ip-trackb]');
    if (trackB) {
      trackB.innerHTML = `
        <div class="ip-trackb-panel">
          <div class="ip-trackb-head">TRACK B · 6 大 IP 角色机身色 × LED 发光色板（点击复制光色 HEX）</div>
          <div class="ip-trackb-chips">
            ${CHARACTERS.map(ch => `
              <button type="button" class="ip-trackb-chip" data-tip="复制色值" data-ip-copy-hex="${ch.ledColor}">
                <span class="ip-trackb-pair"><i style="background:${ch.bodyColor}"></i><i style="background:${ch.ledColor}"></i></span>
                <div><strong>${ch.keyLabel} ${ch.cnName}</strong><span>${ch.bodyColor} / ${ch.ledColor}</span></div>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="ip-type-panel">
          <div class="ip-trackb-head">TYPOGRAPHY SYSTEM · 100% 免费商用字体规范</div>
          <div class="ip-type-list">
            <div><span>中文视觉展示</span><strong>ZCOOL QingKe HuangYou · 情绪键帽</strong></div>
            <div><span>中文正文规范</span><strong>MiSans / Noto Sans SC · 清晰现代</strong></div>
            <div><span>英文与参数</span><strong>Space Grotesk &amp; JetBrains Mono</strong></div>
          </div>
        </div>`;
    }
  }

  function renderUnboxer() {
    const box = host.querySelector('[data-ip-unbox-root]');
    if (!box) return;
    const totalCount = 28;
    const collectedCount = state.collected.size;
    const pct = Math.round((collectedCount / totalCount) * 100);
    const drawn = state.drawnFigure;
    const isRevealed = state.unboxStatus === 'revealed' && Boolean(drawn);
    const isShaking = state.unboxStatus === 'shaking';

    box.innerHTML = `
      <div class="ip-unbox-left">
        <div class="ip-unbox-eyebrow">
          <span>INTERACTIVE BLIND BOX MACHINE · 趣味无价试抽</span>
          <strong>已点亮图鉴 ${collectedCount} / ${totalCount}</strong>
        </div>
        <div class="ip-unbox-progress"><span style="width:${pct}%"></span></div>

        <div class="ip-unbox-pools" role="group" aria-label="选择盲盒系列">
          ${[...SEASONS.map(s => [s.id, `${s.tag.replace('SEASON ', 'S')} · ${s.short}`]), ['all', '全季混抽 · 28款']].map(([id, lbl]) =>
            `<button type="button" class="ip-dark-pill ${state.unboxPool === id ? 'is-active' : ''}" data-ip-unbox-pool="${id}">${lbl}</button>`
          ).join('')}
        </div>

        <p class="ip-unbox-desc">纯作品集互动体验（无商业定价）：点击「摇盒听声」获取隐藏手感线索，点击盲盒或「撕开盲盒」即可揭晓本盒场景身份卡，并一键直达换装对比台检视。</p>

        ${state.shakeHint ? `<div class="ip-unbox-clue"><span>🔊 摇盒手感线索</span><p>${state.shakeHint}</p></div>` : ''}

        <div class="ip-unbox-actions">
          ${!isRevealed ? `
            <button type="button" class="ip-unbox-btn is-ghost" data-ip-unbox-shake>👋 摇盒听声</button>
            <button type="button" class="ip-unbox-btn is-volt" data-ip-unbox-open>✨ 撕开盲盒</button>
          ` : `
            <button type="button" class="ip-unbox-btn is-volt" data-ip-try-drawn>⇄ 去换装对比台检视 ↗</button>
            <button type="button" class="ip-unbox-btn is-ghost" data-ip-unbox-reset>↻ 再拆一盒</button>
          `}
        </div>
      </div>

      <div class="ip-unbox-stage">
        ${!isRevealed ? `
          <button type="button" class="ip-box-3d ${isShaking ? 'is-shaking' : ''}" data-ip-unbox-open aria-label="点击撕开盲盒">
            <div class="ip-box-lid">
              <span>PULL TO UNBOX // 撕开封条</span>
            </div>
            <div class="ip-box-body">
              <div class="ip-box-mark">${svgEWave(66, '#FFFFFF', '#E8FF2A', 'pulse', true, true)}</div>
              <div class="ip-box-title">EMOTIAN</div>
              <div class="ip-box-sub">${state.unboxPool === 'all' ? 'ALL 4 SEASONS · 28 COLLECTIBLES' : `${state.unboxPool.toUpperCase()} BLIND BOX EDITION`}</div>
              <span class="ip-box-badge">点击拆盒 ✦</span>
            </div>
          </button>
        ` : identityCard(drawn)}
      </div>`;
    if (isRevealed) bindIdentityCard(box.querySelector('[data-idcard]'));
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
        <div class="ip-segment" role="group" aria-label="图鉴视图切换">
          <button type="button" class="${state.vaultView === 'scene' ? 'is-active' : ''}" data-ip-vault-view="scene" aria-pressed="${state.vaultView === 'scene'}">纯享场景海报</button>
          <button type="button" class="${state.vaultView === 'white' ? 'is-active' : ''}" data-ip-vault-view="white" aria-pressed="${state.vaultView === 'white'}">纯白底 3D 手办</button>
        </div>`;
    }

    const grid = host.querySelector('[data-ip-vault-grid]');
    if (grid) {
      const isScene = state.vaultView === 'scene';
      grid.innerHTML = cur.figures.map(f => {
        const src = isScene ? f.scene : f.img;
        const owned = state.collected.has(f.id);
        return `<div class="ip-vault-card ${f.isSecret ? 'is-secret' : ''} ${owned ? 'is-owned' : ''}">
          <div class="ip-vault-top">
            <span>${f.code}</span>
            <span>${owned ? '✓ 已点亮' : f.ratio}</span>
          </div>
          <button type="button" class="ip-vault-thumb ${isScene ? 'is-scene' : ''}" data-ip-zoom="${src}" data-ip-title="${cur.tag} · ${f.name}（${f.outfit}）">
            <img src="${src}" alt="${f.name} ${f.outfit}" class="${isScene ? 'is-cover' : 'is-contain'}" loading="lazy" decoding="async">
            <span class="ip-zoom-badge" aria-hidden="true"><i class="ui-icon icon-zoom"></i></span>
          </button>
          <div class="ip-vault-foot">
            <div>
              <div class="ip-vault-name">${f.name}</div>
              <div class="ip-vault-outfit">${f.isSecret ? '✦ ' : ''}${f.outfit}</div>
            </div>
            <button type="button" class="ip-vault-try-btn" data-ip-vault-try="${f.id}" data-tip="对比造型" aria-label="对比 ${f.name} 的造型"><i class="ui-icon icon-compare" aria-hidden="true"></i></button>
          </div>
        </div>`;
      }).join('');
    }
  }

  function jumpToDressFigure(figId) {
    const fig = ALL_FIGS.find(f => f.id === figId);
    if (!fig) return;
    const ci = CHARACTERS.findIndex(c => c.id === fig.charId);
    if (ci >= 0) state.charIdx = ci;
    state.dressFigId = fig.id;
    state.comparePct = 50;
    renderGenesis();
    renderDressUp();
    const target = host.querySelector('#ip-dressup-anchor');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    announce?.(`已在换装对比台加载：${fig.name} · ${fig.outfit}`);
  }

  // Pointer drag handler for 360° Turntable
  let dragStartX = null;
  let dragStartIdx = 0;
  const onPointerDown = (e) => {
    const tt = e.target.closest('[data-ip-drag-turn]');
    if (!tt) return;
    dragStartX = e.clientX;
    dragStartIdx = state.turnIdx;
    state.autoSpin = false;
    stopAutoSpin();
    const spinBtn = host.querySelector('[data-ip-toggle-spin]');
    if (spinBtn) { spinBtn.classList.remove('is-active'); spinBtn.textContent = '↻ 自动 360°'; }
    tt.setPointerCapture?.(e.pointerId);
    tt.classList.add('is-dragging');
  };
  const onPointerMove = (e) => {
    if (dragStartX === null) return;
    const delta = e.clientX - dragStartX;
    const steps = Math.round(delta / 56);
    const nextIdx = ((dragStartIdx + steps) % TURN_ANGLES.length + TURN_ANGLES.length) % TURN_ANGLES.length;
    if (nextIdx !== state.turnIdx) {
      state.turnIdx = nextIdx;
      updateTurntableFrame();
    }
  };
  const onPointerUp = () => {
    if (dragStartX === null) return;
    dragStartX = null;
    host.querySelector('[data-ip-drag-turn]')?.classList.remove('is-dragging');
  };

  const onInput = (e) => {
    const range = e.target.closest('[data-ip-compare-range]');
    if (range) updateCompareCurtain(Number(range.value));
  };

  const onClick = (e) => {
    const jump = e.target.closest('[data-ip-jump]');
    if (jump) {
      host.querySelector(`#${jump.dataset.ipJump}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const setChar = e.target.closest('[data-ip-set-char]');
    if (setChar) {
      const nextIdx = Number(setChar.dataset.ipSetChar);
      state.charIdx = nextIdx;
      const figs = getCharFigures(CHARACTERS[nextIdx].id);
      if (figs.length && !figs.some(f => f.id === state.dressFigId)) state.dressFigId = figs[0].id;
      renderGenesis();
      renderDressUp();
      announce?.(`已切换角色：${CHARACTERS[nextIdx].keyLabel} ${CHARACTERS[nextIdx].cnName}`);
      return;
    }

    const dressChar = e.target.closest('[data-ip-dress-char]');
    if (dressChar) {
      const nextIdx = Number(dressChar.dataset.ipDressChar);
      state.charIdx = nextIdx;
      const figs = getCharFigures(CHARACTERS[nextIdx].id);
      if (figs.length) state.dressFigId = figs[0].id;
      renderGenesis();
      renderDressUp();
      return;
    }

    const pickDress = e.target.closest('[data-ip-pick-dress]');
    if (pickDress) {
      state.dressFigId = pickDress.dataset.ipPickDress;
      renderDressUp();
      return;
    }

    const snapCmp = e.target.closest('[data-ip-snap-compare]');
    if (snapCmp) {
      const val = Number(snapCmp.dataset.ipSnapCompare);
      updateCompareCurtain(val);
      const range = host.querySelector('[data-ip-compare-range]');
      if (range) range.value = String(val);
      return;
    }

    const genTab = e.target.closest('[data-ip-genesis-tab]');
    if (genTab) {
      state.genesisTab = genTab.dataset.ipGenesisTab;
      if (state.genesisTab !== 'turntable') { state.autoSpin = false; stopAutoSpin(); }
      renderGenesis();
      return;
    }

    const pickExpr = e.target.closest('[data-ip-pick-expr]');
    if (pickExpr) {
      const c = getChar();
      state.exprIdxByChar[c.id] = Number(pickExpr.dataset.ipPickExpr);
      updateLiveFace(true);
      return;
    }

    if (e.target.closest('[data-ip-rand-expr]')) {
      const c = getChar();
      const cur = getCharExprIdx(c.id);
      let next = Math.floor(Math.random() * 50);
      if (next === cur) next = (next + 7) % 50;
      state.exprIdxByChar[c.id] = next;
      updateLiveFace(true);
      host.querySelector(`[data-ip-pick-expr="${next}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    const actFilter = e.target.closest('[data-ip-action-filter]');
    if (actFilter) {
      state.actionFilter = actFilter.dataset.ipActionFilter;
      renderActions();
      return;
    }

    const setAngle = e.target.closest('[data-ip-set-angle]');
    if (setAngle) {
      state.turnIdx = Number(setAngle.dataset.ipSetAngle);
      state.autoSpin = false;
      stopAutoSpin();
      const spinBtn = host.querySelector('[data-ip-toggle-spin]');
      if (spinBtn) { spinBtn.classList.remove('is-active'); spinBtn.textContent = '↻ 自动 360°'; }
      updateTurntableFrame();
      return;
    }

    const toggleSpin = e.target.closest('[data-ip-toggle-spin]');
    if (toggleSpin) {
      state.autoSpin = !state.autoSpin;
      toggleSpin.classList.toggle('is-active', state.autoSpin);
      toggleSpin.textContent = state.autoSpin ? '⏸ 暂停旋转' : '↻ 自动 360°';
      syncAutoSpin();
      return;
    }

    const logoSurf = e.target.closest('[data-ip-logo-surf]');
    if (logoSurf) {
      state.logoSurf = logoSurf.dataset.ipLogoSurf;
      renderLogoLab();
      return;
    }

    if (e.target.closest('[data-ip-toggle-grid]')) {
      state.showGrid = !state.showGrid;
      renderLogoLab();
      return;
    }

    const copyHex = e.target.closest('[data-ip-copy-hex]');
    if (copyHex) {
      const hex = copyHex.dataset.ipCopyHex;
      if (navigator.clipboard?.writeText) void navigator.clipboard.writeText(hex);
      announce?.(`已复制色值 ${hex}`);
      return;
    }

    const seasonBtn = e.target.closest('[data-ip-season]');
    if (seasonBtn) {
      state.seasonId = seasonBtn.dataset.ipSeason;
      renderVault();
      return;
    }

    const vaultView = e.target.closest('[data-ip-vault-view]');
    if (vaultView) {
      state.vaultView = vaultView.dataset.ipVaultView;
      renderVault();
      return;
    }

    const vaultTry = e.target.closest('[data-ip-vault-try]');
    if (vaultTry) {
      jumpToDressFigure(vaultTry.dataset.ipVaultTry);
      return;
    }

    // Blind-box Unboxer interactions
    const unboxPool = e.target.closest('[data-ip-unbox-pool]');
    if (unboxPool) {
      state.unboxPool = unboxPool.dataset.ipUnboxPool;
      state.unboxStatus = 'sealed';
      state.pendingFigure = null;
      state.drawnFigure = null;
      state.shakeHint = '';
      if (state.unboxPool !== 'all') { state.seasonId = state.unboxPool; renderVault(); }
      renderUnboxer();
      return;
    }

    if (e.target.closest('[data-ip-unbox-shake]')) {
      if (!state.pendingFigure) state.pendingFigure = pickPoolFigure(state.unboxPool);
      state.unboxStatus = 'shaking';
      state.shakeHint = state.pendingFigure.clue;
      renderUnboxer();
      setTimeout(() => {
        if (state.unboxStatus === 'shaking') {
          state.unboxStatus = 'sealed';
          host.querySelector('.ip-box-3d')?.classList.remove('is-shaking');
        }
      }, 520);
      return;
    }

    if (e.target.closest('[data-ip-unbox-open]')) {
      const fig = state.pendingFigure || pickPoolFigure(state.unboxPool);
      state.pendingFigure = null;
      state.drawnFigure = fig;
      state.unboxStatus = 'revealed';
      state.shakeHint = '';
      state.collected.add(fig.id);
      if (state.seasonId !== fig.seasonId) state.seasonId = fig.seasonId;
      renderUnboxer();
      renderVault();
      host.querySelector('.ip-unbox-stage [data-idcard]')?.focus({preventScroll:true});
      return;
    }

    if (e.target.closest('[data-ip-unbox-reset]')) {
      state.unboxStatus = 'sealed';
      state.pendingFigure = null;
      state.drawnFigure = null;
      state.shakeHint = '';
      renderUnboxer();
      return;
    }

    if (e.target.closest('[data-ip-try-drawn]') && state.drawnFigure) {
      jumpToDressFigure(state.drawnFigure.id);
      return;
    }

    // Lightbox zoom
    const zoomEl = e.target.closest('[data-ip-zoom]');
    if (zoomEl && openGallery) {
      const nodes = [...host.querySelectorAll('[data-ip-zoom]')];
      const items = nodes.map(n => ({ src: n.dataset.ipZoom, title: n.dataset.ipTitle || 'EMOTIAN KEYCAPS' }));
      const idx = Math.max(0, nodes.indexOf(zoomEl));
      openGallery(items, idx);
    }
  };

  host.addEventListener('click', onClick);
  host.addEventListener('input', onInput);
  host.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  renderGenesis();
  renderDressUp();
  renderLogoLab();
  renderSwatches();
  renderUnboxer();
  renderVault();

  return () => {
    stopAutoSpin();
    cardEvents.abort();
    host.removeEventListener('click', onClick);
    host.removeEventListener('input', onInput);
    host.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
  };
}
