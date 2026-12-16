// Snapshot of the published Skill Library catalogue.
export default {
  "skills": [
    {
      "id": "nano-banana-product-swap",
      "category": "design",
      "title": "产品换景提示词",
      "subtitle": "Nano Banana Product Swap",
      "description": "把产品图中的真实外观放进参考图的构图与光线，输出可复制的中英文 Nano Banana 生图提示词。",
      "tags": [
        "产品换景",
        "双语提示词"
      ],
      "color": "stone",
      "art": "visual",
      "icon": "image",
      "source": "./public/skills/nano-banana-product-swap/SKILL.md",
      "download": "./public/skills/nano-banana-product-swap.zip",
      "overview": "适用于已有产品实拍和目标场景参考的商品视觉策划。提取材质、造型与标识，匹配参考图的机位、光线、道具及接触关系，交付两段语义对应的自然语言提示词。",
      "steps": [
        "下载并解压 ZIP，把 SKILL.md 放入 nano-banana-product-swap 目录，按所用 AI 工具的方式导入。",
        "上传两张图，分别标明产品图和场景参考图。",
        "说明要保留的外观细节、参考图构图与光影要求，生成中文版和英文版提示词。",
        "核对品牌标识、摆放比例与投影方向，再将所需语言的提示词复制到 Nano Banana。"
      ],
      "prompt": "请使用 $nano-banana-product-swap。第一张是我的产品图，第二张是场景参考图。保留产品可见的材质、结构与标识，沿用参考图的机位、光影和场景，只输出中英文两段可复制的 Nano Banana 提示词。",
      "takeaway": "用一张图确定产品，用另一张图确定拍法。",
      "note": "原始 ZIP 包含 SKILL.md。该技能交付文本提示词，图片生成由使用者在生图工具中完成。"
    },
    {
      "id": "office-keyboard-mouse-tvc",
      "category": "design",
      "title": "办公键鼠完整 TVC 策划",
      "subtitle": "Office Keyboard & Mouse TVC",
      "description": "先完成 TVC 方案与九宫格制作规范，回传成图后，再编写视频脚本与英文提示词。",
      "tags": [
        "TVC 策划",
        "九宫格分镜"
      ],
      "color": "stone",
      "art": "storyboard",
      "icon": "play",
      "source": "./public/skills/office-keyboard-mouse-tvc/SKILL.md",
      "download": "./public/skills/office-keyboard-mouse-tvc.zip",
      "overview": "为办公键盘、鼠标及套装策划完整品牌片。先根据产品素材与真实卖点交付 TVC 方案、分段时间轴和九宫格制作规范；完成版九宫格回传后，实际读图、核对板号与格位，再编写对应的视频脚本、英文提示词与剪辑连接。默认仅同期音和音效，无 BGM、旁白或对白。",
      "steps": [
        "下载完整技能 ZIP，解压后保留 SKILL.md、agents 与 references 的目录关系，按所用 AI 工具的 Skill 机制导入整个目录。",
        "提供清晰产品图、按优先级排列的真实卖点、片长与画幅要求，先获得 TVC 方案和九宫格制作规范。",
        "按规范制作并回传完成版九宫格，让 AI 先实际读图，核对版本、板号、格位与产品状态。",
        "基于回传成图编写视频脚本与英文提示词，再进行图生视频及后期剪辑；功能、参数和成片效果分别核验。"
      ],
      "prompt": "使用 $office-keyboard-mouse-tvc，为我的办公键盘、鼠标或套装策划完整 TVC。\n\n产品图：已附\n品牌与型号：[填写]\n真实核心卖点（按优先级）：[填写]\n功能与参数依据：[说明书 / 规格表 / 测试资料；缺少时标注待确认]\n目标市场与片长：[填写]\n画幅与视觉气质：[填写]\n\n请先交付 TVC 方案、分段时间轴、九宫格制作规范、图像提示词和跨板连接意图。本轮不提前编写视频生成提示词。\n我制作并回传完成版九宫格后，请先实际读图，再根据真实文件、版本、板号与格位编写相对应的视频脚本与英文提示词。\n仅同期音、环境声与音效，无 BGM、旁白、对白；禁叠化、溶解、淡入淡出。缺少依据的功能与参数不要补造。",
      "takeaway": "先让产品事实与画面成立，再让九宫格动起来。"
    },
    {
      "id": "copywriting-master",
      "category": "design",
      "title": "文案策划大师",
      "subtitle": "Localized Copywriting",
      "description": "把图片中的产品卖点改写成目标市场的本土化文案，并输出保留原图视觉的改图提示词。",
      "tags": [
        "文案本地化",
        "图片改字"
      ],
      "color": "stone",
      "art": "prompt",
      "icon": "pen-tool",
      "languageTag": "多市场适配",
      "source": "./public/skills/copywriting-master/SKILL.md",
      "download": "./public/skills/copywriting-master.zip",
      "overview": "针对图片中的产品卖点，按目标市场语境提供痛点解决型、行动号召型、情感共鸣型三种文案，再规划文字位置、字体风格与视觉层级，最终输出可复制的图片修改提示词。核心约束是保留原图视觉元素和产品自带 Logo，只修改文案，不新增其他 Logo。",
      "steps": [
        "下载原始技能 ZIP，解压后将 SKILL.md 放入独立的「文案策划大师」目录，按所用 AI 工具的 Skill 机制导入。",
        "上传原图，说明目标国家、输出语言、产品卖点及需要保留的品牌信息。",
        "获取痛点解决、行动号召、情感共鸣三种文案，以及文字位置、字体风格和视觉引导建议。",
        "复制图片修改提示词用于支持参考图的图像工具，核对原图视觉保持、文案准确性与字体商用许可。"
      ],
      "prompt": "请使用「文案策划大师」Skill，处理我上传图片中的产品卖点文案。\n\n参考图：已附\n产品与真实卖点：[填写]\n目标国家或市场：[填写]\n文案语言：[填写]\n必须保留的信息：[品牌名 / 产品型号 / 其他]\n\n请提供：\n1. 痛点解决型、行动号召型、情感共鸣型三种本土化文案。\n2. 基于原图的文字位置、字体风格和视觉层级建议。\n3. 一段可直接复制的图片修改提示词，格式为「约束保留参考图内容不变 + 排版策略 + 文案植入区域及内容」。\n\n只修改文案，保留参考图视觉元素和产品自带 Logo，不新增其他 Logo；连续处理的图片保持字体一致，并核实字体商用许可。",
      "takeaway": "让卖点说当地人的话，让文字留在合适的位置。",
      "note": "下载包为用户提供的原始 ZIP，仅含 SKILL.md，无 agents 或 references 配套文件。解压后请放入独立技能目录。本站提供介绍与下载，不直接执行模型调用。"
    },
    {
      "id": "amazon-keyboard-video-v8",
      "category": "design",
      "title": "分镜脚本编写",
      "subtitle": "Keyboard & Mouse Video Director v8",
      "description": "为亚马逊美区键鼠编写真人场景分镜，以纯视觉表达卖点，输出英文提示词与镜头衔接方案。",
      "tags": [
        "视频分镜",
        "纯视觉表达"
      ],
      "color": "stone",
      "art": "storyboard",
      "icon": "play",
      "languageTag": "英文提示词",
      "source": "./public/skills/amazon-keyboard-video-v8/SKILL.md",
      "download": "./public/skills/amazon-keyboard-video-v8.zip",
      "overview": "基于产品图与真实卖点，为亚马逊美区键盘、鼠标及舒适办公产品设计 AI 视频分镜。使用场景融入真人模特及情感互动，卖点以画面和特效呈现，长续航采用固定机位下的日夜变化表达。逐镜输出垂直结构化字段、英文生成提示词和防穿帮约束，规划相邻镜头的动作方向与空间衔接。",
      "steps": [
        "下载原始技能 ZIP，解压后把 SKILL.md 放入 amazon-keyboard-video-v8 独立目录，按所用 AI 工具的 Skill 机制导入。",
        "上传清晰产品图，提供经过确认的核心卖点、功能参数依据、片长及画幅要求。",
        "使用下方调用提示词，获取逐镜垂直字段列表，包含对应素材、时长、构图、运镜、动作、英文提示词与声音方案。",
        "核对产品外观、手部交互、镜头衔接和卖点依据，再用于视频生成及后期剪辑；生成结果仍需逐镜验收。"
      ],
      "prompt": "请使用 $amazon-keyboard-video-v8，为我的产品编写亚马逊美区 AI 视频分镜脚本。\n\n产品图：已附\n品牌与型号：[填写]\n真实核心卖点（按优先级）：[填写]\n功能与参数依据：[填写；缺少时标注待确认]\n视频时长与画幅：[填写]\n使用场景与视觉风格：[填写]\n\n使用场景融入真人模特与自然情感互动；以纯视觉画面表达卖点，不添加卖点字幕、文字卡片或标题。涉及长续航时，用固定机位下的日夜变化表达，不补造具体续航时长。\n逐镜采用垂直结构化字段列表，不用表格：序号、时长、对应素材、景别与构图、运镜方式、画面内容与动作描述、英文 AI 提示词与防错指令、声音与音效。\n保持产品外观与按键布局一致，明确相邻镜头的动作方向和空间衔接，列出需要逐镜验收的穿帮风险。",
      "takeaway": "让画面表达卖点，让动作连接每一个镜头。",
      "note": "下载包原样保留用户提供的 v8 ZIP，仅含 SKILL.md。站点显示名称为「分镜脚本编写」，内部调用名为 amazon-keyboard-video-v8。解压后请放入同名独立技能目录。防穿帮与无缝衔接是创作约束，生成效果仍需实际验收；本站不执行模型调用或视频生成。"
    },
    {
      "id": "brand-design-fullcase-workflow",
      "category": "design",
      "title": "全品类品牌设计全案",
      "subtitle": "Full-Category Brand Design System",
      "description": "给两三句创意思路，自动覆盖 7 大行业品类，落地策略简报、VI 规范、刀模样机与交互作品集初稿。",
      "tags": [
        "品牌 VI 全案",
        "全品类适配"
      ],
      "color": "stone",
      "art": "visual",
      "icon": "pen-tool",
      "languageTag": "7 大行业轨道",
      "source": "./public/skills/brand-design-fullcase-workflow/SKILL.md",
      "download": "./public/skills/brand-design-fullcase-workflow.zip",
      "overview": "一套从 0 到 1 的全品类品牌设计系统与作品集生产工作流。支持 3C 科技硬件、餐饮门店与茶饮美妆、时尚生活方式、户外机能与运动、数字 SaaS、原创 IP 潮玩及空间快闪展陈 7 大行业轨道（支持跨界组合），串联想法转简报、Logo 与同源定制字标、双轨色板与免费商用字体、1:1 包装刀模、7 组实物样机、Figma 12 块品牌手册与 9 章节作品集、双模式交互网页及浏览器 QA 门禁。",
      "steps": [
        "下载完整技能 ZIP，解压后保留 brand-design-fullcase-workflow/ 下 SKILL.md、references 与 scripts 的目录结构，按所用 AI 工具的 Skill 机制导入整个目录。",
        "提供 2–3 句品牌想法或思路，说明目标行业品类、视觉气质关键词与交付范围，选择「全自动直出初稿」或「两处关键卡点确认」模式。",
        "按 7 阶段流程依次生成品牌企划简报、Logo/字标与超级符号、品类专属包装刀模与 7 组实物样机提示词，并在 Figma 落地品牌手册与 9 章节长图。",
        "导出本地素材并生成独立交互作品集网页（或原生接入个人官网），先运行本地预览脚本完成桌面端与移动端 QA 验收，再确认部署上线。"
      ],
      "prompt": "请使用 $brand-design-fullcase-workflow，根据我的想法落地一套完整的品牌设计全案初稿。\n\n品牌核心想法 / 主题：[用 2–3 句话描述想做什么品牌、面向谁、核心情绪或记忆点]\n所属行业品类：[3C 硬件 / 餐饮茶饮美妆 / 时尚生活方式 / 户外运动 / 数字 SaaS / 原创 IP 潮玩 / 空间快闪 / 跨界组合]\n视觉风格关键词：[填写，如 极简瑞士 / 暗黑机能 / 复古暖调 / 高饱和潮玩]\n目标交付范围：[策略简报 / Figma 品牌手册与 1:1 刀模 / 7 组实物样机提示词 / 9 章节作品集 / 交互网页]\n执行模式：[全自动直出初稿 / 两处关键卡点确认]\n\n请先输出 Stage 0 品牌企划简报与品类轨道路由方案；所有字体须采用 100% 免费商用字体，Logo 与定制字标保持几何同源，网页开发完成后先在本地预览并完成桌面端（1440px）与移动端（390px）视觉与交互 QA，待我确认后再部署上线。",
      "takeaway": "把两三句灵感思路，沉淀为可落地、可展示、可复用的完整品牌视觉系统。",
      "note": "完整 ZIP 包含 SKILL.md、4 份全品类与 QA 参考手册（references/）及零依赖本地预览脚本（scripts/serve-local.ps1）。解压后请保留完整目录结构导入 AI 工具；本站提供介绍与下载，不直接执行模型调用或 Figma 写入。"
    },
    {
      "id": "ecommerce-sku-template-swap",
      "category": "design",
      "title": "产品 SKU 套版自动化",
      "subtitle": "E-Commerce SKU Template Swap",
      "description": "同文件夹放入原渲染图与替换产品图，调用 Flow Nano 3 自主分析产品，首图确认后批量套版。",
      "tags": [
        "SKU 套版",
        "批量换款"
      ],
      "color": "stone",
      "art": "visual",
      "icon": "image",
      "languageTag": "Flow Nano 3",
      "source": "./public/skills/ecommerce-sku-template-swap/SKILL.md",
      "download": "./public/skills/ecommerce-sku-template-swap.zip",
      "overview": "适用于全电商品类的产品 SKU 自动化套版工作流。只需将原渲染图与需要替换的不同颜色/款式产品图放在同一文件夹（或分组子文件夹），自动识别原图画幅比例并安全预处理；生图前自主分析产品造型、材质、Logo/字符位置、自发光/背光效果及前景遮挡物，调用 Google Flow Nano Banana 3（nano3）先输出第 1 张并做 100% 局部放大自检，待人工确认后再批量输出比例一致、不改动原场景、产品无变形的替换图。",
      "steps": [
        "下载完整技能 ZIP，解压后保留 ecommerce-sku-template-swap/ 下 SKILL.md、references 与 scripts 的目录结构，按所用 AI 工具的 Skill 机制导入。",
        "将原渲染图与待替换的产品图放入同一文件夹（支持单底图多 SKU 或多子文件夹批处理），确保本地已登录 Google Flow（gflow MCP）。",
        "调用 Skill 自动扫描比例并提取产品与场景视觉特征，先通过 Flow Nano 3 生成第 1 张套版图，并完成 100% 局部放大自检。",
        "确认首图比例、场景锁定、产品细节及背光/字符无误后，放行批量生成其余 SKU 替换图并核查验收清单。"
      ],
      "prompt": "请使用 $ecommerce-sku-template-swap，帮我执行产品 SKU 套版自动化。\n\n素材文件夹：[填写包含原渲染图与替换产品图的本地文件夹路径]\nGoogle Flow 项目链接（可选）：[填写或留空使用默认项目]\n特殊保留要求（可选）：[如 产品背光效果 / 前景人手遮挡 / 侧刻字符 / 品牌 Logo]\n\n请先用预处理脚本检测原渲染图比例并分析新旧产品差异，调用 Flow Nano 3（nano3）输出第 1 张替换图并做 100% 局部自检；确保只替换产品、场景与其他元素不改变、比例与原渲染图一致、产品无变形。待我确认首图无误后，再批量输出其余图片。",
      "takeaway": "场景与比例纹丝不动，SKU 换色换款一次跑通。",
      "note": "完整 ZIP 包含 SKILL.md、全品类提示词与质检手册（references/prompt-and-qa-playbook.md）及 Windows 预处理/验收脚本（scripts/）。实际生图需在本地通过 gflow MCP 调用用户自己的 Google Flow Nano Banana 3 额度；本站仅提供介绍与下载。"
    }
  ],
  "projects": [
    {
      "id": "prompt-tool",
      "name": "Prompt-Tool · 图像提示词",
      "title": "在图片上停一停，把灵感说清楚。",
      "description": "Chrome / Edge 扩展。下载并加载后，配置自己的 API Key，即可悬停网页图片，手动生成并分别复制中英文提示词。",
      "type": "浏览器扩展",
      "status": "开源工具",
      "tags": [
        "Chrome / Edge",
        "Image to Prompt",
        "中英文输出"
      ],
      "demo": "prompt-tool",
      "detail": "Image Prompt Studio Universal Hover Edition。安装后刷新网页，鼠标停留图片约 700ms 打开悬浮窗；点击「生成此图提示词」才请求你配置的 API。请在安装扩展后使用这些功能。",
      "features": [
        "下载 ZIP 并解压，在 Chrome / Edge 开发者模式下加载扩展目录",
        "在扩展设置中填写自己的 API Key、Base URL 和支持图片输入的模型",
        "悬停网页图片，手动点击生成提示词",
        "分别复制中文和英文结果；API 费用由所选服务商决定"
      ],
      "links": {
        "repository": "https://github.com/yuliye0409-hue/Prompt-Tool",
        "demo": null,
        "download": "https://github.com/yuliye0409-hue/Prompt-Tool/archive/refs/heads/main.zip"
      }
    }
  ],
  "articles": [
    {
      "id": "from-idea-to-brief",
      "category": "创造方法",
      "title": "把一句想法，拆成可以开工的需求。",
      "excerpt": "从「我想做一个」到「下一步做什么」，中间只差一份足够清楚的任务说明。",
      "status": "示例草稿",
      "date": null,
      "sections": [
        {
          "heading": "先写结果，再写功能",
          "text": "用一句话描述用户最终能够完成什么。例如，「在一个页面找到需要的技能，并复制可使用的提示词」。它比堆叠很多功能名称更容易确定首版的边界。"
        },
        {
          "heading": "把页面变成一条路径",
          "text": "想象用户第一次进入页面：先看到什么，接着会点什么，点完如何确认操作成功。把这些动作排成顺序，就能看出哪些内容是必需的。"
        },
        {
          "heading": "给完成一个明确的定义",
          "text": "需求除了描述正常状态，也要交代没有结果、数据尚未提供和操作失败时的反馈。用几个可以实际操作的检查项收尾，作品就更容易验收。"
        }
      ]
    },
    {
      "id": "skills-that-last",
      "category": "Skills 手记",
      "title": "好用的 Skill，应该留下判断的方法。",
      "excerpt": "不只是一段很长的提示词，更是能够再次复用的目标、边界与检查方法。",
      "status": "示例草稿",
      "date": null,
      "sections": [
        {
          "heading": "明确什么时候用",
          "text": "一个可复用的技能需要有清晰的使用场景。先说明它适合解决什么问题，再写所需输入与交付结果，使用者就更容易判断是否应该调用它。"
        },
        {
          "heading": "把经验写成规则",
          "text": "与其只留下「做得好看一点」，不如说明信息层级、文字可读性和色彩的使用边界。把关键判断写出来，才能把一次结果沉淀为稳定的方法。"
        },
        {
          "heading": "留一个验证的出口",
          "text": "最后交代如何检查输出：来源是否可核实、交互是否真实可用、未知信息是否明确标注。一个技能的价值，也体现在它如何帮助使用者识别不确定性。"
        }
      ]
    },
    {
      "id": "a-garden-not-a-warehouse",
      "category": "数字自留地",
      "title": "让收藏变成实践，而不是另一个文件夹。",
      "excerpt": "给每一条记录留一个使用场景，让知识在下一次创造时真正派上用场。",
      "status": "示例草稿",
      "date": null,
      "sections": [
        {
          "heading": "为使用而整理",
          "text": "除了主题分类，再为记录补一句「下一次什么时候会用到」。例如，交付前检查、写需求之前或开始视觉探索时。使用场景往往比更多标签更容易唤起记忆。"
        },
        {
          "heading": "保留自己的理解",
          "text": "收藏资料时写下一句自己的总结，并保留原始来源。把事实、个人理解和下一步行动分开，既方便回顾，也能减少误用信息的可能。"
        },
        {
          "heading": "让内容继续生长",
          "text": "找出一条最近收藏的内容，把它用于一个小项目。用完之后补上有效的步骤、踩过的坑和可以删掉的部分，知识库就会逐渐长成自己的工作方式。"
        }
      ]
    }
  ],
  "workflows": [
    {
      "id": "brand-launch",
      "number": "01",
      "title": "从品牌想法，到全案与内容上线",
      "description": "先建立完整品牌视觉系统，再延展本土化卖点文案与产品视觉大片。",
      "tags": [
        "品牌全案",
        "文案本地化",
        "TVC 策划"
      ],
      "skills": [
        "brand-design-fullcase-workflow",
        "copywriting-master",
        "office-keyboard-mouse-tvc"
      ],
      "color": "peach",
      "icon": "pen-tool"
    },
    {
      "id": "commerce-video",
      "number": "02",
      "title": "3C 键鼠出海视觉全链路",
      "description": "打通品牌 TVC 策划、亚马逊美区纯视觉分镜与多市场本土化改字。",
      "tags": [
        "TVC 策划",
        "美区分镜",
        "多市场文案"
      ],
      "skills": [
        "office-keyboard-mouse-tvc",
        "amazon-keyboard-video-v8",
        "copywriting-master"
      ],
      "color": "stone",
      "icon": "play"
    }
  ]
};
