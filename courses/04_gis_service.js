// 《地理信息服务》课程插件数据（符合 Study Hub V2 协议｜2026-12-25 防漏审计与 AI 白话画面升级版）
window.STUDY_HUB.registerCourse({
  "id": "gis_service",
  "name": "地理信息服务",
  "code": "南邮 · 地理信息科学 · 期末红黑榜",
  "accent": "#2563eb",
  "exam": {
    "datetime": "2027-01-06T13:30:00+08:00",
    "location": "教1-401",
    "format": "5 选择 + 4 名词解释 + 5 简答 + 2 综合"
  },
  "tabs": [
    {
      "id": "roadmap",
      "label": "全课脉络",
      "icon": "🧭",
      "blocks": [
        {
          "type": "callout",
          "tone": "info",
          "title": "一句话鸟瞰全课主线 & 复习推荐顺序（严格排除不考的录音 4）",
          "items": [
            "**整门课只干一件事**：把原本困在单机里的 GIS **搬上网 → 统一跨语言通信 → 分好软件层次 → 选定谁来算 → 管住分布式异构数据 → 打包成 Web/OGC 标准服务 → 装进移动定位终端 → 托管上弹性云端**，最终在 **2 道综合题** 里串成「采集—建模—更新—发布」闭环。",
            "**推荐刷课顺序**：先花 10 分钟扫完本页全景图与 9 环选型逻辑 → 去 **「✏️ 必画图盲画台」** 攻下 4 张 TOP 1 必画图（CGI / SOA 三角 / OGC 8 层 / 移动 GIS 三层）→ 去 **「📚 一站式考纲与挖空」** 和 **「🃏 3D 闪卡快刷」** 清红榜 → 最后去 **「📝 综合题模板与模拟卷」** 闭卷计时收尾。"
          ]
        },
        {
          "type": "customHtml",
          "title": "全课端到端演进与考点锚定全景图（兼容日/夜主题，手机可横向完整查看）",
          "html": "<svg viewBox=\"0 0 980 410\" width=\"100%\" style=\"width:100%;height:auto;display:block;max-width:980px;margin:0 auto;\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"地理信息服务全课端到端脉络流程图\">\n  <defs>\n    <marker id=\"rmArr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"var(--accent)\" />\n    </marker>\n    <marker id=\"rmArrRed\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"var(--red)\" />\n    </marker>\n  </defs>\n\n  <rect x=\"8\" y=\"8\" width=\"964\" height=\"394\" rx=\"14\" fill=\"var(--surface-2)\" stroke=\"var(--border)\" stroke-width=\"1.5\" />\n  <text x=\"28\" y=\"34\" font-size=\"14\" font-weight=\"bold\" fill=\"var(--text)\">从单机 GIS 到云+移动地理信息服务：9 环端到端因果主线</text>\n  <text x=\"952\" y=\"34\" text-anchor=\"end\" font-size=\"11.5\" fill=\"var(--muted)\">红框 = 必考/必画重点集中环 · 已排除录音4</text>\n\n  <!-- Row 1: 01 -> 02 -> 03 -->\n  <rect x=\"28\" y=\"54\" width=\"276\" height=\"84\" rx=\"11\" fill=\"var(--surface)\" stroke=\"var(--accent)\" stroke-width=\"2\" />\n  <rect x=\"40\" y=\"65\" width=\"32\" height=\"19\" rx=\"5\" fill=\"var(--accent)\" />\n  <text x=\"56\" y=\"79\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#ffffff\">01</text>\n  <text x=\"80\" y=\"79\" font-size=\"13.5\" font-weight=\"bold\" fill=\"var(--text)\">搬上网 · 第1章 (S001–S011)</text>\n  <text x=\"40\" y=\"102\" font-size=\"11.5\" fill=\"var(--text-2)\">痛点：单机封闭难共享 → 网络/Web GIS</text>\n  <text x=\"40\" y=\"122\" font-size=\"11\" fill=\"var(--red)\" font-weight=\"bold\">★ S005关系图 · S011 WWW三技术五要素</text>\n\n  <line x1=\"304\" y1=\"96\" x2=\"348\" y2=\"96\" stroke=\"var(--accent)\" stroke-width=\"2.2\" marker-end=\"url(#rmArr)\" />\n\n  <rect x=\"352\" y=\"54\" width=\"276\" height=\"84\" rx=\"11\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" />\n  <rect x=\"364\" y=\"65\" width=\"32\" height=\"19\" rx=\"5\" fill=\"var(--red)\" />\n  <text x=\"380\" y=\"79\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#ffffff\">02</text>\n  <text x=\"404\" y=\"79\" font-size=\"13.5\" font-weight=\"bold\" fill=\"var(--text)\">立通信规矩 · 第2章 (S012–S025)</text>\n  <text x=\"364\" y=\"102\" font-size=\"11.5\" fill=\"var(--text-2)\">跨语言跨平台调用：CORBA → SOA → REST</text>\n  <text x=\"364\" y=\"122\" font-size=\"11\" fill=\"var(--red)\" font-weight=\"bold\">★ ORB/IDL/IIOP全称 · RESTful架构风格</text>\n\n  <line x1=\"628\" y1=\"96\" x2=\"672\" y2=\"96\" stroke=\"var(--accent)\" stroke-width=\"2.2\" marker-end=\"url(#rmArr)\" />\n\n  <rect x=\"676\" y=\"54\" width=\"276\" height=\"84\" rx=\"11\" fill=\"var(--surface)\" stroke=\"var(--accent)\" stroke-width=\"2\" />\n  <rect x=\"688\" y=\"65\" width=\"32\" height=\"19\" rx=\"5\" fill=\"var(--accent)\" />\n  <text x=\"704\" y=\"79\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#ffffff\">03</text>\n  <text x=\"728\" y=\"79\" font-size=\"13.5\" font-weight=\"bold\" fill=\"var(--text)\">定分层蓝图 · 第3章 (S026–S042)</text>\n  <text x=\"688\" y=\"102\" font-size=\"11.5\" fill=\"var(--text-2)\">构件+关系+约束：C/S · B/S · N层 · 混合</text>\n  <text x=\"688\" y=\"122\" font-size=\"11\" fill=\"var(--red)\" font-weight=\"bold\">★ 三层拆分 · N层B/S · 企业混合模式</text>\n\n  <!-- Connector Row 1 -> Row 2 (right side down and left flow) -->\n  <path d=\"M 814 138 L 814 168\" stroke=\"var(--accent)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#rmArr)\" />\n\n  <!-- Row 2: 06 <- 05 <- 04 (snake layout for natural causal flow) -->\n  <rect x=\"676\" y=\"172\" width=\"276\" height=\"84\" rx=\"11\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" />\n  <rect x=\"688\" y=\"183\" width=\"32\" height=\"19\" rx=\"5\" fill=\"var(--red)\" />\n  <text x=\"704\" y=\"197\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#ffffff\">04</text>\n  <text x=\"728\" y=\"197\" font-size=\"13.5\" font-weight=\"bold\" fill=\"var(--text)\">谁干活计算 · 第4章 (S043–S067)</text>\n  <text x=\"688\" y=\"220\" font-size=\"11.5\" fill=\"var(--text-2)\">服端(CGI/桌面扩展) vs 客端 vs 并重(J2EE)</text>\n  <text x=\"688\" y=\"240\" font-size=\"11\" fill=\"var(--red)\" font-weight=\"bold\">★ CGI必画 · 桌面扩展(考过) · 四维对比</text>\n\n  <line x1=\"676\" y1=\"214\" x2=\"632\" y2=\"214\" stroke=\"var(--accent)\" stroke-width=\"2.2\" marker-end=\"url(#rmArr)\" />\n\n  <rect x=\"352\" y=\"172\" width=\"276\" height=\"84\" rx=\"11\" fill=\"var(--surface)\" stroke=\"var(--accent)\" stroke-width=\"2\" />\n  <rect x=\"364\" y=\"183\" width=\"32\" height=\"19\" rx=\"5\" fill=\"var(--accent)\" />\n  <text x=\"380\" y=\"197\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#ffffff\">05</text>\n  <text x=\"404\" y=\"197\" font-size=\"13.5\" font-weight=\"bold\" fill=\"var(--text)\">管库与互通 · 第5章 (S068–S086)</text>\n  <text x=\"364\" y=\"220\" font-size=\"11.5\" fill=\"var(--text-2)\">文件→空间库→分布式库 + GML/OGC共享</text>\n  <text x=\"364\" y=\"240\" font-size=\"11\" fill=\"var(--red)\" font-weight=\"bold\">★ 数据vs库特点 · 互操作4方式 · 事务</text>\n\n  <line x1=\"352\" y1=\"214\" x2=\"308\" y2=\"214\" stroke=\"var(--accent)\" stroke-width=\"2.2\" marker-end=\"url(#rmArr)\" />\n\n  <rect x=\"28\" y=\"172\" width=\"276\" height=\"84\" rx=\"11\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2.4\" />\n  <rect x=\"40\" y=\"183\" width=\"32\" height=\"19\" rx=\"5\" fill=\"var(--red)\" />\n  <text x=\"56\" y=\"197\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#ffffff\">06</text>\n  <text x=\"80\" y=\"197\" font-size=\"13.5\" font-weight=\"bold\" fill=\"var(--text)\">服务化核心 · 第6章 (S087–S123)</text>\n  <text x=\"40\" y=\"220\" font-size=\"11.5\" fill=\"var(--text-2)\">Web服务三角/6层栈 → OGC OWS 8层栈</text>\n  <text x=\"40\" y=\"240\" font-size=\"11\" fill=\"var(--red)\" font-weight=\"bold\">★ 三角图必画 · OGC8层必画 · 用与不用</text>\n\n  <!-- Connector Row 2 -> Row 3 (left side down and right flow) -->\n  <path d=\"M 166 256 L 166 286\" stroke=\"var(--accent)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#rmArr)\" />\n\n  <!-- Row 3: 07 -> 08 -> 09 -->\n  <rect x=\"28\" y=\"290\" width=\"276\" height=\"86\" rx=\"11\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" />\n  <rect x=\"40\" y=\"301\" width=\"32\" height=\"19\" rx=\"5\" fill=\"var(--red)\" />\n  <text x=\"56\" y=\"315\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#ffffff\">07</text>\n  <text x=\"80\" y=\"315\" font-size=\"13.5\" font-weight=\"bold\" fill=\"var(--text)\">移动与定位 · 第7章 (S124–S151)</text>\n  <text x=\"40\" y=\"338\" font-size=\"11.5\" fill=\"var(--text-2)\">无线三层架构 · LBS/VGI · 5大定位技术</text>\n  <text x=\"40\" y=\"358\" font-size=\"11\" fill=\"var(--red)\" font-weight=\"bold\">★ S126必画 · COO/AOA/TOA/TDOA/E-OTD</text>\n\n  <line x1=\"304\" y1=\"333\" x2=\"348\" y2=\"333\" stroke=\"var(--accent)\" stroke-width=\"2.2\" marker-end=\"url(#rmArr)\" />\n\n  <rect x=\"352\" y=\"290\" width=\"276\" height=\"86\" rx=\"11\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" />\n  <rect x=\"364\" y=\"301\" width=\"32\" height=\"19\" rx=\"5\" fill=\"var(--green)\" />\n  <text x=\"380\" y=\"315\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#ffffff\">08</text>\n  <text x=\"404\" y=\"315\" font-size=\"13.5\" font-weight=\"bold\" fill=\"var(--text)\">弹性上云 · 云GIS (S152–S158)</text>\n  <text x=\"364\" y=\"338\" font-size=\"11.5\" fill=\"var(--text-2)\">抗高并发弹性伸缩 · 按需付费即拿即用</text>\n  <text x=\"364\" y=\"358\" font-size=\"11\" fill=\"var(--green)\" font-weight=\"bold\">★ 五层框架：硬件→虚拟→调度→管理→服务</text>\n\n  <line x1=\"628\" y1=\"333\" x2=\"672\" y2=\"333\" stroke=\"var(--red)\" stroke-width=\"2.2\" marker-end=\"url(#rmArrRed)\" />\n\n  <rect x=\"676\" y=\"290\" width=\"276\" height=\"86\" rx=\"11\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2.2\" />\n  <rect x=\"688\" y=\"301\" width=\"32\" height=\"19\" rx=\"5\" fill=\"var(--amber)\" />\n  <text x=\"704\" y=\"315\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#ffffff\">09</text>\n  <text x=\"728\" y=\"315\" font-size=\"13.5\" font-weight=\"bold\" fill=\"var(--text)\">综合题闭环 · 课堂测试题</text>\n  <text x=\"688\" y=\"338\" font-size=\"11.5\" fill=\"var(--text-2)\">采集→建模→事务更新→WMS/WFS发布</text>\n  <text x=\"688\" y=\"358\" font-size=\"11\" fill=\"var(--amber)\" font-weight=\"bold\">★ 2道期末综合题：GeoServer实战闭环</text>\n</svg><div style=\"font-size:12px;color:var(--muted);text-align:center;margin-top:8px;\">蛇形阅读流向：01 → 02 → 03 → 04 → 05 → 06（全课最大重点章）→ 07 → 08 → 09（期末综合题落点）</div>"
        },
        {
          "type": "timeline",
          "title": "逐环因果拆解：第 1 章 → 云 GIS → 综合题闭环",
          "subtitle": "每一环讲清：上一环痛点、为什么这么选、AI 白话画面原理、以及红黑榜与必画图锚点",
          "steps": [
            {
              "step": "01",
              "title": "第 1 章 网络 GIS 概述（S001–S011）：把单机 GIS 搬上网",
              "tag": "必画S005 · WWW三技术",
              "desc": "**承上启下**：传统单机桌面 GIS 数据与算力都困在本地，普通人用不了、异地难共享；本环先借互联网建立共享舞台，但留下“**不同语言写的 GIS 对象怎么互相调用**”的缺口，引出第 2 章。**为什么这么选**：只做浏览器网页看图选 {{Web GIS}}（HTTP/HTTPS 跨平台零安装）；含局域网/城域网/无线网与多类终端的大集合归入 {{Network GIS}}；共享网页靠三大刚需——找地址 {{URL}}、传数据 {{HTTP}}、定格式 {{HTML/XML}}（加服务器与浏览器成五大要素）。**【AI白话画面】** 把广义 GIS 想成大体育馆：桌面 GIS 是封闭单机球场，网络 GIS 是全城直播网，Web GIS 是网页直播间，Mobile GIS 是口袋直播间，交叠处还有以桌面 GIS 为终端的网络 GIS 和嵌入式 GIS。",
              "example": "[录音1 00:30–02:32] 必画图 `S005`（工作台 `d_s005`）；必背 `S006` 网络 GIS 9 特性与 `S011` WWW 五大要素/三大技术（避坑：`S011` 误拼 `HTPP`、`S004` 误拼 `Scokets`）；模拟卷选择第 1 题直接考 `S003` 网络范围对比。"
            },
            {
              "step": "02",
              "title": "第 2 章 分布式对象与服务基础（S012–S025）：立跨语言通信规矩",
              "tag": "CORBA三件套 · RESTful",
              "desc": "**承上启下**：第 1 环能传网页了，却没法直接跨平台调远端对象方法；本环解决通信语法后，下一环就要规划软件该怎么分层。**为什么这么选**：早期异构对象调用选 **CORBA**（用 {{ORB}} 实现平台无关、用 {{IDL}} 实现语言无关、用 {{IIOP}} 跑 TCP/IP）；但 CORBA 耦合偏紧难穿公网防火墙，遂转向 **SOA / Web Service**（中立接口 + HTTP/XML 松耦合）；嫌 SOAP 套厚重 XML 信封太啰嗦，现代 Web 与移动端改用只靠 HTTP 传资源状态的 {{RESTful}}。**【AI白话画面】** CORBA 就像“联合国跨国翻译总署”：ORB 是总台软件总线（4 种透明机制），IDL 是只写菜名不写炒法的中立菜单，IIOP 是把外交规矩 GIOP 铺到 TCP/IP 网线上；RESTful 直接扔掉厚公文袋，拿网址柜台取放资源。",
              "example": "[录音1 02:32–06:05] 必背英文全称+中文名+作用：`S012–S016` CORBA/ORB/IDL/IIOP（模拟卷选择第 2 题）；`S022–S024` SOAP/WSDL/UDDI（注 `S024` 与 `S109` 词序差异）；`S025` **RESTful 是架构风格而非协议**（模拟卷名词第 1 题）。"
            },
            {
              "step": "03",
              "title": "第 3 章 软件与网络 GIS 体系结构（S026–S042）：画系统分层蓝图",
              "tag": "三要素公式 · N层B/S",
              "desc": "**承上启下**：通信零件齐了，但界面/逻辑/数据搅一团会“牵一发而动全身”；本环定下分层蓝图后，第 4 章才决定具体用什么代码技术去造。**为什么这么选**：两层 C/S 客户端直连数据库，改驱动/视图/逻辑全贵死，所以升级三层 C/S **把应用服务器和数据库服务器拆开**；内部专业人员处理大数据选 **C/S**，外部大众远程浏览选 **B/S**，企业级首选 **C/S+B/S 混合模式**（防火墙隔离内外网）；为突破三层 B/S 伸缩瓶颈，拆出 {{N 层 B/S}}（现代微服务思想源头，代价是系统开销大）。**【AI白话画面】** 像开医院：两层 C/S 是病人直冲药库翻抽屉；三层加了药房窗口；混合模式是外网病人隔玻璃 B/S 查单保安全，内网医生 C/S 看高清 CT 保飞快。",
              "example": "[录音2 00:00–03:26] 必背公式 `S027` 软件体系结构 = 构件 + 关系 + 约束（工作台 `f_arch`）；必画/掌握 `S034/S035/S037` 结构对比（`d_cs_bs`）；`S038` N 层 B/S 优点及口头补充“不能提供多种服务器并行”；`S042` 混合模式图是综合题常用底座。"
            },
            {
              "step": "04",
              "title": "第 4 章 网络 GIS 构造模式（S043–S067）：决定计算放后厨还是餐桌",
              "tag": "TOP1 CGI · 桌面扩展考过",
              "desc": "**承上启下**：第 3 章定好了分层，本环拍板“谁来算 GIS”——服务端（瘦客/胖服）、客户端（胖客/瘦服）或并重；造完程序后，第 5 章就来解决海量异构空间数据怎么存、怎么通。**为什么这么选**：最省客户端且跨平台选 {{CGI}}（缺点静态 GIF/JPEG 死图 + 每请求重启新进程并发炸）；嫌慢且全用 Windows 换 **Server API(ISAPI)**（DLL 常驻）或 **ASP**；想直接复用老桌面软件选 **GIS 桌面扩展**（代价每请求开一整个桌面实例极耗资源！）；想提速交互移到客户端——**Plug-in**（预装难更新）、**ActiveX**（绑 Windows/浏览器）、**Java Applet**（跨平台但不能碰本地数据）；追求综合最强且跨平台选并重型 {{J2EE}}。**【AI白话画面】** 地图餐厅：CGI 是现搭灶台拍死照片的临时工；ISAPI 是常驻帮厨；桌面扩展是每来一客重开一家大饭店；Plug-in 是自带锅铲；Applet 是现场发通用电饭煲；J2EE 是前后厨配合拿全场最高分。",
              "example": "[录音2 04:57–09:31] TOP 1 必画 `S045` CGI 流程图+4 优 5 劣（`d_cgi`，模拟卷简答第 2 题）；老师明说考过 `S053–S054` GIS 桌面扩展（`d_desktop_ext`）；必画 `S059` Java Applet（`d_applet`）；`S064–S067` 四维表必背：总体最好=J2EE，支持本地数据=Plug-in/ActiveX/J2EE（Applet=否，模拟卷选择第 3 题）。"
            },
            {
              "step": "05",
              "title": "第 5 章 空间数据库与分布式空间数据（S068–S086）：管住并打通多源数据",
              "tag": "数据vs库特点 · GML/OGC",
              "desc": "**承上启下**：前面算力与架构有了，但散装文件与部门孤岛让数据“查不动、拼不起”；本环管稳数据底座与互操作方式后，第 6 章就把数据和功能彻底打包成标准网上服务。**为什么这么选**：传统关系库管不了图形图像等复杂对象，必须上 **空间数据库**（基础 4D 库+专题库）；地理数据天生按地域分散（平面二维+垂直多层次），硬搬集中机房易宕机，故用 **分布式空间数据库** 实现物理分布、逻辑整体；异构共享 4 条路：轻量直读选格式转换（DXF/SHP）、跨系统透明访问选 **OGC 倡导的 GIS 数据互操作**、跨平台文本交换选 {{GML}}、广域超大规模选网格与数据网络。**【AI白话画面】** Shapefile 是画卷(.shp)+登记册(.dbf)靠索引(.shx)与标识码钉一起；分布式空间数据是各省仓库里五花八门的土特产（多源/异质/异构），分布式空间数据库是统一调度规矩（地方自治+三种独立性+适当冗余防塌房+原子事务要么全成要么回滚）。",
              "example": "[录音2 11:59–19:35] 必背 `S073` 空间数据库与 `S077` 空间数据互操作定义（模拟卷名词第 3 题）；必区分 `S075–S076` 数据特点 vs `S080–S081` 数据库 5 特点 + `S079` 4 种共享方式（模拟卷简答第 3 题）；理解 `S078` 5 层互操作模型与 `S085` 数据服务(查元库定位) vs 数据搜索(全站广播)。"
            },
            {
              "step": "06",
              "title": "第 6 章 Web 服务与空间信息 Web 服务（S087–S123）：全课最大重点章",
              "tag": "TOP1 三角图 & OGC8层栈",
              "desc": "**承上启下**：底层数据能管能通了，本环是第 2 章与第 5 章的总合体——把 GIS 能力封成标准“黑箱”Web 服务并叠加 OGC 空间协议；搞定 PC 端标准服务后，第 7 章顺理成章把服务延伸到手机与户外。**为什么这么选**：**用不用 Web 服务？** 需同时重用代码和实时更新数据（如邮编校验）或做门户多应用集成 → **必用**；单机程序（用本地 API/COM）或局域网同构程序（用 DCOM/TCP-RPC）→ **不用**（白费 SOAP 开销）。普通 Web 服务不懂坐标系与地图要素，故叠加 OGC/ISO-TC211/W3C 升级为 **OWS（WMS 出图 / WFS 出矢量 / WCS 出栅格）**。**【AI白话画面】** 三角模型就是外卖平台：饭店（提供者）把菜谱（WSDL）发给黄页（注册库/UDDI），顾客（请求者）查找后直接下单绑定（SOAP/REST）；OGC 8 层协议栈口诀 **“通编格绑，接描发流”**——底通网线（互连），第 5 层开地理服务窗，顶层串自动业务流（互操作）。",
              "example": "[录音2 19:35–30:04] TOP 1 必画 `S095` 三角图（`d_soa`，模拟卷简答第 4 题）+ `S097` 6 层协议栈（`d_ws_stack`，**最简基础栈 = HTTP + SOAP + WSDL**）+ TOP 1 必画 `S122` OGC 8 层互操作协议栈（`d_ogc_stack`，模拟卷选择第 4 题）；必背 `S110–S112` 用与不用（含 `S112` 备注 DCOM/TCP-RPC）；注意 `S118` 误标与 `S120` 已修正为应用服务。"
            },
            {
              "step": "07",
              "title": "第 7 章 移动 GIS 与移动地理信息服务（S124–S151）：口袋里的实时定位",
              "tag": "TOP1 S126 · 5大定位",
              "desc": "**承上启下**：固定浏览器能调 OGC 服务了，但外业巡检和出行都在路上，断网、电量有限且必须先知道“我在哪”；本环把服务搬上无线终端并攻克定位算法，但若突发全城拥堵高并发仍需第 8 环云端托底。**为什么这么选**：无信号离线作业用狭义移动 GIS，实时联网交互用广义移动 GIS（需与电信运营商合作）；**5 种移动通信网定位怎么选？** 要极速便宜不挑精度选 {{COO}}；郊区稀疏基站选 {{AOA}}（怕多径效应市区难）；有精确时钟同步选 {{TOA}}（3 圆交点，GSM 异步网不可用）；不想改手机且高精度选 {{TDOA}}（3 基站 4 测 2 双曲线）；终端测下行改进异步网选 {{E-OTD}}（`OTD = GTD + RTD`）。**【AI白话画面】** 用“夜里找走丢小猫”秒懂：COO 看猫在哪个小区窝；AOA 俩人拿手电指方向怕墙面回声（多径）；TOA 按秒表画 3 圆极怕表不准；TDOA 只比谁先听到画双曲线不用改猫表；E-OTD 让猫自己听基站广播。",
              "example": "[录音2 30:04–35:18 & 录音3 00:01] TOP 1 必画 `S126` 移动 GIS 三层图（`d_mobile`，模拟卷简答第 5 题）；必背 `S132–S135` LBS 举例与 VGI（高德众包拥堵，模拟卷名词第 4 题）；必背 `S145–S149` 5 定位技术及 `f_eotd`（**死守 PPT `S149` 原文 RTD 为距离差**，另注规范指同步时钟差；避坑 `S128` PPT 上下行写反！）。"
            },
            {
              "step": "08",
              "title": "云计算专题：云 GIS（S152–S158，最后实考章）：弹性水电煤底座",
              "tag": "云GIS优势 · 五层框架",
              "desc": "**承上启下**：前 7 环搭好了完整功能，但传统自建机房扛不住暴雨/节假日高并发且运维烧钱；本环作为全课最后实考章，把硬件、数据、计算与服务整体推上云端，为第 9 环高并发综合系统托底。**为什么这么选**：面对流量剧烈波动、多部门共享数据、不想自购维护服务器，选云 GIS 最划算——支持按需付费/按流量计费、即拿即用、服务商包运维升级、动态增减 GIS Server 进程与 Mashup 融合。**【AI白话画面】** 从“每家自己打井买水泵”变成“市政自来水厂”——拧开龙头按吨付费，高峰自动加压（负载均衡）。五层楼从底到顶：1 楼机房硬件 → 2 楼切云块虚拟化 → 3 楼任务调度负载均衡（GML 互操作）→ 4 楼刷卡认证计费加防火墙保安 → 5 楼对外营业服务窗口。",
              "example": "[录音3 01:03–03:37] 必背 `S152–S155` 云 GIS 概念、4 特性（松耦合/可移动/可伸缩/自适应）与优势；掌握 `S156–S158` 五层框架（`d_cloud`，模拟卷综合题第 2 题直接考！）。边界提示：本课程实考到此结束，录音 4 不考。"
            },
            {
              "step": "09",
              "title": "期末综合题全链闭环（课堂测试题 + 实验一实战落地）",
              "tag": "2道综合题 · 满分骨架",
              "desc": "**承上启下**：期末 2 道综合题要求把前 8 环全部串联起来，绝不能跑偏成纯土木施工或纯算法报告，必须站在 **地理信息服务设计师** 视角交出完整闭环方案。**为什么这么选**：架构首选 **C/S+B/S 混合 + 移动 GIS 三层**（强调高并发再叠云 GIS 五层）；获取用“**天（高分 DOM）+ 空（无人机）+ 地（车载/传感器）+ 人（移动终端 + VGI）**”；建模含坐标统一重投影至 {{EPSG:4326}}、识别评级、拓扑路网缓冲与 Dijkstra/VRP 最优路径；更新靠 **数据库事务原子性**，发布用 **GeoServer** 输出 WMS/WMTS（浏览）+ WFS（矢量 GML/GeoJSON）+ RESTful API。**【AI白话画面】** 像“城市道路急救站”：接警定问题 → 无人机+巡检车+市民 VGI 找坑 → 统一坐标系评级划路障算最优维修路线 → 修好拍照事务改库 → GeoServer 立刻刷新地图推给交警和导航。",
              "example": "[录音3 04:04–05:25] 课堂测试题（道路破损监测/维修规划/数据库更新/路网发布）与模拟卷综合题第 2 题（云+移动暴雨内涝）通用 5 步骨架，详见「📝 综合题模板与模拟卷」；轻度引用实验一 QGIS 重投影 + GeoServer `GetCapabilities`/`GetFeature` 校验最易拿高分。"
            }
          ]
        }
      ]
    },
    {
      "id": "outline",
      "label": "一站式考纲与挖空",
      "icon": "📚",
      "blocks": [
        {
          "type": "heroStats",
          "title": "《地理信息服务》冲刺作战图",
          "subtitle": "已实测全量对齐 158 页 PPT（含图16页/备注2页）与 3 段复习课录音｜已排除不考的录音4｜已补 12 项审计漏点 + 36 条 AI 白话画面",
          "stats": [
            {
              "label": "试卷题型（实锤）",
              "value": "5+4+5+2",
              "note": "选择5 · 名词4 · 简答5 · 综合2"
            },
            {
              "label": "核心考点卡片",
              "value": "36 组",
              "note": "覆盖 S001–S158 全 158 页（0 遗漏）"
            },
            {
              "label": "TOP 必画架构图",
              "value": "10 张",
              "note": "含 CGI / SOA / OGC 8层 / 移动GIS"
            },
            {
              "label": "高频闪卡库",
              "value": "44 张",
              "note": "含缩写23·名词11·简答10（含补漏）"
            }
          ],
          "tips": [
            "第一优先级：CGI 流程图+优缺点、GIS 桌面扩展（老师明说考过）、Web 服务三角图+协议栈+用与不用、OGC 8 层协议栈、移动 GIS 三层图+COO/AOA/TOA/TDOA/E-OTD、CORBA 三组件英文全称。",
            "用法：打开右上角「🕶️ 挖空背诵」，先看蓝色画面提示，在心里把黑条里的采分词念出来，再点黑条核对！",
            "防黑箱放心刷：切到最右侧「🔍 防漏审计」Tab，可随时查验 S001–S158 每一页的收录/略过账本与裁切理由；深读故事版请打开 02B_白话画面精讲与好记手册.md。"
          ]
        },
        {
          "type": "knowledgeList",
          "chapters": [
            {
              "id": "ch1",
              "title": "第 1 章 网络 GIS 概述",
              "slides": "S001–S011",
              "items": [
                {
                  "id": "c1_1",
                  "level": "yellow",
                  "slide": "S001–S004",
                  "title": "Web GIS 与 Network GIS 概念及特征对比",
                  "tip": "[录音1 00:30 理解｜PPT原文 S001–S004｜避坑：S004 Scokets→Sockets]",
                  "scene": "【AI白话画面】把 Web GIS 想成「打开浏览器就能看的在线地图店」；Network GIS 是「更大一圈的联网地图俱乐部」——① 拉公司内网算；② 走专线城域/广域网算；③ 手机连无线网也算。<br>🧠 口诀：Network GIS ≥ Web GIS；只认互联网/HTTP 的必错！",
                  "content": "• **Web GIS（Internet GIS / 万维网 GIS）**：使用互联网环境，提供空间数据和 GIS 功能的{{分布式地理信息应用服务系统}}，本质上属于 {{Network GIS}} 在 Web 环境下的具体体现。6 大特征：基于 {{HTTP/HTTPS}} 协议、集成的全球化 C/S 系统、分布式、跨平台、{{超媒体}}信息系统、互操作性。\n• **Network GIS（网络 GIS）**：在网络环境下进行分布式地理信息{{采集、管理和在线共享}}的 C/S 应用系统，包括 {{Web GIS}} 和 {{Mobile GIS}}。网络环境涵盖因特网、无线网、{{局域网、城域网和广域网}}。特征：广泛的网络协议（TCP/IP、HTTP/HTTPS、文件协议、FTP、{{Sockets}}）、C/S 计算结合、灵活客户端。"
                },
                {
                  "id": "c1_2",
                  "level": "red",
                  "slide": "S005",
                  "title": "GIS、网络 GIS、Web GIS、Mobile GIS、桌面与嵌入式 GIS 联系图（必画）",
                  "tip": "[录音1 00:30 点名必掌握｜PPT原文 S005 红字 Mobile GIS]",
                  "scene": "【AI白话画面】想象一张大圆桌叫「广义 GIS」：① 左圆坐着不联网的单机桌面 GIS（狭义）；② 右圆坐着拉群联网的 Network GIS（里面装着 Web GIS 和 Mobile GIS 两小包间）；③ 两圆交界处是「拿专业桌面软件连网」，桌子底下还挂着车载/仪器的「嵌入式 GIS」。<br>🧠 口诀：广义包桌网，网包 Web 移，交集桌连网，底挂嵌入式。",
                  "content": "外层大集合：{{广义 GIS}} → 内含左侧 {{桌面 GIS（单机/狭义 GIS）}} 与右侧 {{网络 GIS（Network GIS）}}；两者交集为 {{以桌面 GIS 为终端的网络 GIS}}；网络 GIS 内部包含 {{Web GIS}} 与 {{Mobile GIS}}；下方有 {{嵌入式 GIS}}。（可在「必画图默写」页盲画核对）",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_s005",
                    "label": "✏️ 看必画图"
                  }
                },
                {
                  "id": "c1_3",
                  "level": "red",
                  "slide": "S006",
                  "title": "网络 GIS 特性（与桌面 GIS 对比）",
                  "tip": "[录音1 01:28 点名掌握｜PPT原文 S006]",
                  "scene": "【AI白话画面】以前桌面 GIS 像「锁在机房的单机专业工具」，网络 GIS 给它插上网线和分布式翅膀：① 谁打开都能用（大众化）；② 换 Windows/Mac 照样跑（跨平台）；③ 不止看一种文件还能拉多源在线数据。<br>🧠 口诀：互联网 + 分布式 = 交互/分布/动态/跨平台的大众化多面手。",
                  "content": "核心特性：① {{集成化客户/服务器系统}}；② {{交互式、分布式、动态、跨平台}}系统；③ 能访问{{多源空间数据}}；④ 图形化{{超媒体}}信息系统；⑤ 真正的{{大众化 GIS}}；⑥ 良好{{扩展性}}、降低系统成本；⑦ 客户端更加灵活多样。"
                },
                {
                  "id": "c1_4",
                  "level": "gray",
                  "slide": "S007–S009",
                  "title": "网络 GIS 的 5 大组成、4 大功能与 7 类应用",
                  "tip": "[录音1 01:28 “理解就行”｜PPT原文 S007–S009]",
                  "scene": "【AI白话画面】开一家在线地图门店 3 步走：① 后厨放「异构空间数据库」+「地图服务器(≥1)」；② 前台给顾客发「浏览器客户机(+生成器)」；③ 门口挂块「服务目录」牌子指路。<br>🧠 口诀：5 组成 = 库、服、客、生成器、目录；4 功能 = 采、查管、数据服、处理服。",
                  "content": "• **5 大组成（S007）**：{{异构空间数据库}}、{{地图服务器（≥1个）}}、{{浏览器客户机}}、{{浏览器客户机生成器}}、{{服务目录}}。\n• **4 大功能（S008）**：空间数据采集、查询检索与管理、空间数据服务、{{地理信息处理服务}}。\n• **7 类应用（S009）**：原始数据下载、静态图像显示、元数据查询、动态地图浏览、数据预处理、基于 Web 的 GIS 查询分析、移动定位服务。"
                },
                {
                  "id": "c1_5",
                  "level": "red",
                  "slide": "S010–S011",
                  "title": "WWW 技术五大要素与三大基本技术",
                  "tip": "[录音1 02:32 点名掌握｜PPT原文 S010–S011 红字 URL/HTTP/HTML｜避坑：HTPP→HTTP]",
                  "scene": "【AI白话画面】网购打开一家网页店铺只需 3 步：① 先敲门牌号（URL）；② 按快递规矩收发（HTTP）；③ 拆开网页包装看排版或数据（HTML/XML）。再加上发货的 Web 服务器和看货的 Web 浏览器，就是五大要素。<br>🧠 口诀：找门牌(URL) + 走规矩(HTTP) + 拆包装(HTML/XML) = 三大技术；+ 服 + 器 = 五大要素。",
                  "content": "• **五大要素**：{{URL}}、{{HTTP}}、{{HTML（以及 XML）}}、{{Web 服务器}}、{{Web 浏览器}}。\n• **三大基本技术**：Web 资源标识机制（{{URL}}）、应用协议（{{HTTP}}，注 PPT S011 笔误为 HTPP）、数据格式（{{HTML 和 XML}}）。\n• 本质：建立在 Internet 基础上的网络化{{超文本信息传递系统}}。"
                }
              ]
            },
            {
              "id": "ch2",
              "title": "第 2 章 分布式对象计算与服务技术基础",
              "slides": "S012–S025",
              "items": [
                {
                  "id": "c2_1",
                  "level": "red",
                  "slide": "S012–S016",
                  "title": "OMG 的 CORBA 及三大核心组成部分（ORB / IDL / IIOP）",
                  "tip": "[录音1 02:32–04:35 必写全称与中文｜PPT原文 S012–S016｜避坑：S014 ORBA→ORB]",
                  "scene": "【AI白话画面】联合国跨国远程会议——不同语言、不同系统的软件怎么聊天？① 先发中立菜单 IDL（只写菜名参数不写做法，各自用编译器翻译）→ 语言无关；② 中间搭魔法传送带 ORB（不管对方住哪机房、用啥系统、忙不忙，4 透明）→ 平台无关；③ 跨国拉标准网线 IIOP（GIOP 落到 TCP/IP 上）。<br>🧠 口诀：ORB 总线管平台，IDL 菜单管语言，IIOP 网线管联网！",
                  "content": "• **CORBA**：{{Common Object Request Broker Architecture}}（{{公共对象请求代理结构}}），由 {{OMG}} 维护的开放、跨平台、语言无关的分布式对象体系结构。\n• **① ORB（对象请求代理）**：{{Object Request Broker}}，作为“{{软件总线}}”透明收发请求与响应；提供 4 种透明机制（{{对象位置、对象实现、对象运行状态、通信机制}}透明），使 CORBA 实现{{平台无关}}。\n• **② IDL（接口定义语言）**：{{Interface Definition Language}}，独立于编程语言的{{功能描述性语言}}（非程序设计语言），只描述接口和数据类型不描述实现，经编译器映射到 C++/Java 等，使 CORBA 实现{{语言无关}}。\n• **③ IIOP（互联网对象需求中介协议）**：{{Internet Inter-ORB Protocol}}，是 {{GIOP}}（通用 ORB 间协议）在 Internet 上的具体实现，基于 {{TCP/IP}} 协议。\n• **架构图关键节点补漏（S013 image1）**：客户机侧（动态调用、客户 IDL 存根、接口储存库）↔ {{ORB 接口}} ↔ 对象实现侧（静态调用、动态框架调用、对象适配器、实现储存库）；底层内核为 {{对象请求中介内核（IIOP 协议）}}。"
                },
                {
                  "id": "c2_2",
                  "level": "gray",
                  "slide": "S017",
                  "title": "OMA 对象管理体系结构参考模型",
                  "tip": "[PPT原文 S017 image2.JPG｜了解即可]",
                  "scene": "【AI白话画面】三层夹心饼干：① 顶层 3 块招牌（应用接口、领域接口、公共设施）；② 中间夹着 ORB 大传送带；③ 底层垫着基础水电「对象服务」。<br>🧠 口诀：上三口，中 ORB，下服务。",
                  "content": "CORBA 中对象间交互通过 {{OMA（Object Management Architecture，对象管理体系结构）}} 实现，上层为应用接口、领域接口、公共设施，中层为 ORB，底层为对象服务。"
                },
                {
                  "id": "c2_3",
                  "level": "red",
                  "slide": "S018–S024",
                  "title": "SOA、Web Service 三要素（SOAP / WSDL / UDDI）与注册模型",
                  "tip": "[录音1 04:35–06:05 必掌握｜PPT原文 S018–S024｜避坑：S024 词序/S022 笔误]",
                  "scene": "【AI白话画面】SOA 是「乐高服务积木总蓝图」，Web Service 是最经典的 HTTP+XML 插头积木。用 3 个日用品记三要素：① SOAP = 标准化快递信封；② WSDL = 机器能读的接口说明书；③ UDDI = 网上黄页查店平台。<br>🧠 口诀：SOAP 怎么传，WSDL 怎么调，UDDI 在哪找，WSFL/BPEL 怎么串。",
                  "content": "• **SOA**：{{Service Oriented Architecture}}（面向服务体系结构），组件模型，接口采用{{中立方式}}定义，独立于硬件、OS 和编程语言。\n• **SOAP**：{{简单对象访问协议}}，基于 HTTP 的轻量级结构化信息交换机制；组成：{{封装结构、编码规则（XML）、RPC 机制}}（第 6 章增“绑定”）。\n• **WSDL**：{{网络服务描述语言}}，W3C 规范，XML Schema 定义，描述服务{{能做什么、如何调用、在何地}}。\n• **UDDI & ebRIM**：两大主流服务注册模型；UDDI = {{统一描述、发现和集成}}（Universal Description, Discovery, and Integration）。\n• 注意差异：S021 工作流写 {{BPEL}}，第 6 章 S097/S122 写 {{WSFL}}，考试优先答 WSFL，可括号注明 BPEL。\n• **主流标准 5 堆补全（S021）**：安全堆（SSL/HTTP）、服务描述堆（WSDL/XML）、服务发现堆（UDDI/ebRIM）、服务绑定堆（SOAP/XML/HTTP）、模型/工作流堆（{{BPEL}}/XML）。\n• **UDDI 词序提醒**：`S024` 英文写 Universal **Discovery Description** and Integration（统一发现、描述和集成），`S109` 中文写“统一描述、发现与集成”。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_soa",
                    "label": "✏️ 看必画图"
                  }
                },
                {
                  "id": "c2_4",
                  "level": "red",
                  "slide": "S025",
                  "title": "RESTful Service（REST 表述性状态转移）",
                  "tip": "[录音1 06:05 点名“重点内容之一！”｜PPT原文 S025 红字 REST]",
                  "scene": "【AI白话画面】传统 SOAP 像「去政府大厅写公文盖章」；RESTful 像「推门去奶茶店指着招牌点单」——① 万物皆是网址资源；② 不发明新协议，直接复用最轻量的 HTTP；③ 传回精炼资源状态（XML/JSON）。<br>🧠 口诀：REST 不是协议不是标准，是软件架构风格！以资源为中心，只靠 HTTP。",
                  "content": "REST = {{Representational State Transfer}}（{{表述性状态转移}}），**不是协议或标准**，而是一种针对分布式系统的{{软件架构风格}}（一组约束条件和原则）；只使用 {{HTTP}}（与 XML/JSON 等）通信；以{{系统资源为中心}}处理和传输资源状态；满足这些原则的设计就是 {{RESTful}}。"
                }
              ]
            },
            {
              "id": "ch3",
              "title": "第 3 章 软件体系结构与网络 GIS 体系结构",
              "slides": "S026–S042",
              "items": [
                {
                  "id": "c3_1",
                  "level": "red",
                  "slide": "S026–S027",
                  "title": "软件体系结构定义、三要素与四种典型风格",
                  "tip": "[录音2 00:00 必掌握｜PPT原文 S026–S027 红字公式]",
                  "scene": "【AI白话画面】盖房子前的总蓝图：① 有哪些房间和柱子 = 构件（模块/数据表）；② 走廊门窗怎么连通传话 = 关系（RPC/共享内存）；③ 哪里承重墙不能砸 = 约束（互斥/依赖/安全性）。<br>🧠 口诀：架 = 构 + 关 + 约；构件/关系类型不同 = 风格不同（管事层客：管道/事件/层次/C-S）。",
                  "content": "• **核心公式**：软件体系结构 = {{构件}}（如功能模块、数据表）+ {{关系}}（如 RPC、共享内存）+ {{约束}}（如互斥、依赖、安全性）。\n• **不同风格定义**：具有不同基本{{构件类型}}及{{关系类型}}的软件体系结构。\n• **4 种典型风格**：{{管道与过滤}}（编译器）、{{事件驱动}}（GUI）、{{层次风格}}（操作系统）、{{客户/服务器}}（分布式应用）。"
                },
                {
                  "id": "c3_2",
                  "level": "red",
                  "slide": "S028–S034",
                  "title": "C/S（客户机/服务器）体系结构：两层 vs 三层 C/S",
                  "tip": "[录音2 00:53 重点 & 拆应用与库必掌握｜PPT原文 S028–S034]",
                  "scene": "【AI白话画面】医院看病演进：① 两层 C/S = 医生电脑直连档案库（改一次库每台电脑都得重装，6 个成本全炸高！）；② 三层 C/S = 中间加个导医台「应用服务器」，把应用和数据库拆开，医生电脑瞬间解脱！③ 负载分配（S028）就是看 GIS 数据/功能/表现三块放在浏览器端还是服务器端。<br>🧠 口诀：三层本质 = 拆应用服与数据服；瘦客胖服 vs 胖客瘦服看逻辑往哪边搬。",
                  "content": "• **C/S 定义**：将任务合理分配到 Client 和 Server 端，{{降低通信开销}}、利用两端硬件优势；缺点是客户端要求高，{{维护与升级难度大}}。\n• **两层 C/S 特点（S032–S033）**：部署价格高、数据库驱动变化成本高、视图转换成本高、业务逻辑迁移费用高、连接费用高、网络表现差；支持 API/组件/控件三层二次开发。\n• **三层 C/S（S034）**：客户端 GUI ↔ 应用服务器（GIS 应用程序）↔ 数据服务器（GIS 数据库）。优点：{{良好的灵活性和可扩展性}}、{{可共享性强}}、{{程序代码可重用性较好}}。总局限：以单一服务器和局域网为中心，难扩展到广域网。\n• **负载分配模式（S028）**：表示层在浏览器，应用功能与 GIS 数据管理逐步从服务端移向客户端 → 由{{瘦客户端/胖服务器}}过渡到{{胖客户端/瘦服务器}}。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_cs_bs",
                    "label": "✏️ 看必画图"
                  }
                },
                {
                  "id": "c3_3",
                  "level": "red",
                  "slide": "S035–S038",
                  "title": "B/S（浏览器/服务器）体系结构：三层 B/S 与 N 层 B/S",
                  "tip": "[录音2 02:15–02:52 N 层与微服务传承必熟｜PPT原文 S030, S035–S038｜避坑：S030 Ineternet]",
                  "scene": "【AI白话画面】① 三层 B/S = 改成全国都能打开的医院网页，人人只要浏览器就能挂号查报告；② N 层 B/S = 把中间导医台再细拆成挂号层、化验层、开药层……（层 1 到层 N），这就是今天微服务架构的老祖宗！<br>🧠 口诀：三层 B/S 怕性能伸缩有限；N 层 B/S 扩缩灵活，但系统开销大、不能多服并行。",
                  "content": "• **B/S 定义**：用户界面完全通过 {{WWW 浏览器}}实现，一部分事务逻辑在前端，{{主要事务逻辑在服务器端}}实现。\n• **三层 B/S（S035–S036）**：浏览器 ↔ Web 服务器 + 应用服务器 ↔ GIS 数据库(DBMS)。优点：层次清晰、利软件重用、计算向 Web 转移/存储向数据库转移、维护简单、数据安全完整；缺点：{{性能、伸缩性和可扩展性}}有局限。\n• **N 层 B/S（S037–S038）**：把应用服务器拆分为层 1…层 N。优点：独立性与灵活性高、功能配置灵活、{{伸缩性和扩展性较好}}、利于共享；缺点：{{系统开销比较大}}（老师口头补充：{{不能提供多种服务器并行}}）。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_cs_bs",
                    "label": "✏️ 看必画图"
                  }
                },
                {
                  "id": "c3_4",
                  "level": "yellow",
                  "slide": "S039–S042",
                  "title": "C/S vs B/S 比较及混合模式（企业级首选）",
                  "tip": "[录音2 03:26 理解｜PPT原文 S039–S042 image3.png]",
                  "scene": "【AI白话画面】现代医院标准防线：① 院外病人隔着一道防火墙走 B/S 网页查报告（不碰中心数据库，安全！）；② 院内医生在专网走 C/S 客户端处理高清 CT 大数据（交互强、速度快！）。<br>🧠 口诀：内网重活 C/S，外网发布 B/S，防火墙物理逻辑隔离 = 企业级首选。",
                  "content": "C/S 与 B/S **混合模式**是当今网络 GIS 应用系统的{{首选模式}}（企业级）：将{{内、外网以物理逻辑隔离}}，外部用户用 {{B/S}} 远程查询、不直接访问数据库保证安全；内部专业用户用 {{C/S}} 实现强交互、复杂数据处理与高速修改。\n• **架构图补漏（S042 image3）**：左侧各级部门/授权 Internet 用户 → 经{{防火墙}} → Web 服务器 + 地图服务器（B/S）↔ 系统中心数据库 ↔ 内部系统终端（C/S）。"
                }
              ]
            },
            {
              "id": "ch4",
              "title": "第 4 章 网络 GIS 构造模式",
              "slides": "S043–S067",
              "items": [
                {
                  "id": "c4_1",
                  "level": "red",
                  "slide": "S043–S048",
                  "title": "基于 CGI 的构造模式（TOP 1 必画流程图 + 优缺点）",
                  "tip": "[录音2 04:57–06:48 TOP 1 必画 + 优缺点必背｜PPT原文 S043–S048]",
                  "scene": "【AI白话画面】老派地图餐厅的临时工传令兵 CGI：① 客人点一次放大地图，服务员跑到后厨现搭新灶台、启动新进程；② 炒好拍一张死照片（GIF/JPEG）端上来，客人连框选地物都不行；③ 高峰期同时来 100 人，后厨灶台瞬间炸掉！<br>🧠 口诀：4 步=请求→CGI→GIF/JPEG→返回；5 缺=网重、服重、多请求重开进程、静态图、界面受限。",
                  "content": "• **CGI 全称**：{{Common Gateway Interface}}（通用网关接口），通过 CGI 脚本连接 Web 服务器与 GIS 服务器，所有操作在服务端完成。\n• **4 步流程（S045）**：① 浏览器发 URL 及 GIS 请求 → ② Web 服务器经 {{CGI 脚本}}传给 GIS 服务器 → ③ GIS 服务器处理生成 {{GIF 或 JPEG 静态图像}} → ④ 经 CGI 脚本、Web 服务器返回浏览器。\n• **4 大优势**：① {{客户端小}}；② 处理大型 GIS 分析功能强；③ 充分利用现有 GIS 资源；④ 标准 HTML 浏览器显示，客户端{{与平台无关}}。\n• **5 大劣势**：① 增加{{网络传输负担}}；② {{服务器负担重}}；③ {{同步多请求问题}}（每请求需重启新服务进程）；④ {{静态图像}}（不能漫游、缩放、点线面选地物）；⑤ 界面受浏览器限制。\n• **总览提醒（S043）**：列出 4.1–4.9 共 9 种构造模式，但原 PPT 正文**未展开 4.9 `.NET`**。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_cgi",
                    "label": "✏️ 看必画图"
                  }
                },
                {
                  "id": "c4_2",
                  "level": "yellow",
                  "slide": "S049–S052",
                  "title": "Server API（ISAPI）与 ASP 构造模式",
                  "tip": "[录音2 06:48 “理解一下”｜PPT原文 S049–S052]",
                  "scene": "【AI白话画面】微软家的两个提速补丁：① Server API（ISAPI）= 把临时工换成常驻内存不休息的 DLL 门卫，不用每次重开灶台，比 CGI 快得多；② ASP = 用 .asp 网页拼 3 个 ActiveX 组件积木。但俩人都认死理——离开 Windows 就罢工！<br>🧠 口诀：ISAPI=常驻 DLL 快但绑 IIS；ASP=.asp+ActiveX 易开发但绑 Windows。",
                  "content": "• **Server API（S049）**：以{{动态链接库（DLL）}}形式存在，启动后{{一直处于运行状态}}，比 CGI 快得多；但依附特定 Web 服务器（如 ISAPI 依附 IIS），仅限 Windows，{{可移植性差}}。\n• **ASP（S050–S052）**：{{Active Server Page}}（动态服务页面，`.asp`），服务器端核心是 {{GIS ActiveX 组件}}；优点可伸缩、瘦客、开发容易；缺点{{只能在 Windows 平台运行，无法跨平台}}。代表：ESRI MapObjects、MapInfo MapXtreme。\n• **框图补漏（S049 & S051）**：`S049` 结构图同 `S045`，仅把 `CGI Script` 换为 {{ISAPI}}；`S051` ASP 架构中 GIS 服务器内部包含 3 个组件：{{GIS 组件、管理组件、用户组件}}。"
                },
                {
                  "id": "c4_3",
                  "level": "red",
                  "slide": "S053–S054",
                  "title": "基于 GIS 桌面扩展的构造模式（老师明说“考过！”）",
                  "tip": "[录音2 07:19 明说“之前考过了，依然很重要！”｜PPT原文 S053–S054]",
                  "scene": "【AI白话画面】最豪横也最费内存的“复制大法”：① 为了复用以前做好的老桌面 GIS 成果；② 每来一个网页访客，服务器就在后台硬生生多开一个完整的 ArcView 桌面大软件！③ 几十人同时打开，内存直接拉爆，而且网页里还是没法多边形选查！<br>🧠 口诀：优点=瘦客+复用老成果；缺点=每请求新开完整桌面进程、资源耗爆、交互极差。",
                  "content": "• **结构（S053）**：浏览器 ↔ Web 服务器 ↔（CGI/ISAPI）↔ {{应用网关 + 监控调度程序}} ↔（OLE/TCP-IP）↔ 多个 {{GIS 桌面系统}}实例进程 ↔ GIS 数据库。\n• **优势**：瘦客/胖服；{{可直接利用以前的开发成果和 GIS 数据}}。\n• **劣势**：{{每个客户端请求都要启动一个新的完整 GIS 桌面系统实例进程}}，浪费服务器资源、严重影响性能；{{交互性非常差}}（多边形选择等无法实现）。代表：IMS for ArcView、SylvanMaps。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_desktop_ext",
                    "label": "✏️ 看必画图"
                  }
                },
                {
                  "id": "c4_4",
                  "level": "red",
                  "slide": "S055–S062",
                  "title": "基于客户端的构造模式：Plug-in / Java Applet（必画） / ActiveX",
                  "tip": "[录音2 07:19–08:18 Applet 必画｜PPT原文 S055–S062 红字 &lt;OBJECT&gt;]",
                  "scene": "【AI白话画面】把做菜搬到餐桌上的 3 种器具：① Plug-in = 让客人提前自己买专用锅铲装上（快，但换电脑/换数据类型就废，不自动更新）；② Java Applet = 网页里藏 &lt;APPLET&gt; 临时发一把跨平台电饭煲（不碰本地数据、大矢量慢）；③ ActiveX = 网页藏 &lt;OBJECT&gt; 发微软万能工具箱（OLE 超灵活，但绑 Windows）。<br>🧠 口诀：Plug-in 预装不更新；&lt;APPLET&gt; 跨平台不碰本地；&lt;OBJECT&gt; 支持 OLE 绑 Win。",
                  "content": "• **Plug-in（S055–S057）**：无缝连数据、速度快、服务器/网络负担轻；缺点与{{平台/OS}}和{{GIS 数据类型}}相关、需预先安装难管理、{{不能自动更新}}、大型分析弱。代表：Autodesk MapGuide。\n• **Java Applet（S058–S059）**：运行时从服务器下载到客户端运行的 Java 小程序，通过 {{`<APPLET>`}} 标签获取；{{与平台和操作系统无关}}，服务器/网络负担轻；缺点大型分析弱、大数据量矢量传输慢、不支持访问本地数据。\n• **ActiveX 控件（S060–S062）**：通过 {{`<OBJECT>`}} 标签获取，具备 Plug-in 所有优点且可被支持 {{OLE}} 的语言使用更灵活；缺点需下载占盘、与{{平台/浏览器}}相关、大型分析弱。\n• **Plug-in 框图补漏（S055）**：客户端含 3 模块（{{GIS 数据类型理解、查询 Plug-in 程序、GIS 数据显示}}）；判断分支：客户端有 Plug-in → 直接请求数据文件；无 Plug-in → 先从服务器{{加载 Plug-in}}。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_applet",
                    "label": "✏️ 看必画图"
                  }
                },
                {
                  "id": "c4_5",
                  "level": "red",
                  "slide": "S063–S067",
                  "title": "J2EE 并重模式与 4.10 构造模式四维对比表（必看避坑）",
                  "tip": "[PPT原文 S063–S067｜选择题超级高频｜避坑：S064 桌面扩展误写 ISAPI]",
                  "scene": "【AI白话画面】现代化中央厨房 J2EE：前台 3 类客人（浏览器/APP/设备）点菜，后台 Web 容器 + EJB 容器分工协作，中间还配个「适配器」接住老系统！综合评分全场唯一满分王！<br>🧠 避坑口诀：执行唯一最好 = J2EE；本地数据=是 只有 3 个（Plug-in / ActiveX / J2EE，Applet 是“否”！）。",
                  "content": "• **J2EE（S063, S065）**：服务器与客户端并重，包含 Web 容器（JSP/GIS 引擎）与 EJB 容器（会话/实体组件），{{跨平台}}、总体执行能力评价{{最好}}；缺点对服务器性能要求较高。\n• **选择题关键结论（S066–S067）**：① 总体执行能力最好={{J2EE}}；② 支持访问**本地数据**的只有 {{Plug-in、ActiveX、J2EE}}（Java Applet 为「否」）；③ 可移植性「很好」={{CGI}}，「好」={{Applet、J2EE}}；④ 安全性「很好」={{CGI、ASP、桌面扩展}}。\n• **J2EE 完整节点补漏（S063）**：3 类客户端（{{应用程序、信息设备、浏览器}}客户端）→ Web 容器（GIS 引擎 + GIS JSP）→ {{服务连接层}} → GIS 应用服务器 EJB 容器（GIS 会话组件 + GIS 实体组件）→ {{分布式地理信息服务适配器}}（连传统 GIS 应用与空间数据）；两侧均含 5 项通用服务（组件通讯、消息、命名接口、事务处理、空间数据服务）。"
                }
              ]
            },
            {
              "id": "ch5",
              "title": "第 5 章 空间数据库与分布式空间数据",
              "slides": "S068–S086",
              "items": [
                {
                  "id": "c5_1",
                  "level": "yellow",
                  "slide": "S068–S074",
                  "title": "空间数据管理 3 阶段、Shapefile 关联与空间数据库概念",
                  "tip": "[录音2 11:59–14:00 必背定义与 Shapefile｜PPT原文 S068–S074]",
                  "scene": "【AI白话画面】记账本进化 3 步：① 散装文件夹 = Shapefile 三兄弟（.shp 画形状、.dbf 记属性、.shx 当目录索引靠标识码拉手）；② 半电子 = 表格进关系库，形状留文件夹；③ 全入空间大仓库 = 因为老关系库只懂文字数字，装不下点线面影像！<br>🧠 口诀：.shp 主 / .dbf 属 / .shx 索（标识码）；4D = DLG/DEM/DOM/DRG + 元数据。",
                  "content": "• **演进 3 阶段（S068）**：{{文件存储}} → {{文件/数据库分别存储}} → {{完全数据库存储}}（关系、对象关系、面向对象）。\n• **课堂案例（Shapefile）**：`.shp` 空间主文件 + `.dbf` 属性表文件，通过 `.shx` 索引文件 / {{标识码}} 关联。\n• **空间数据库概念（S073）**：GIS 在计算机物理存储介质上存储的、与应用相关的{{地理空间数据的总和}}；分为{{基础地理空间数据库}}（含 {{DLG、DEM、DOM、DRG}} 及元数据）和{{专题数据库}}。\n• **起源与传统库缺陷补漏（S073）**：空间数据库研究始于 {{20 世纪 70 年代}}地图制图与遥感图像处理领域；传统关系数据库只针对{{简单对象}}，无法有效支持{{图形、图像等复杂对象}}。"
                },
                {
                  "id": "c5_2",
                  "level": "red",
                  "slide": "S075–S076",
                  "title": "分布式空间数据的特点（注意与“分布式空间数据库特点”区分！）",
                  "tip": "[录音2 14:46 & 17:48 必掌握且与数据库特点区分｜PPT原文 S075–S076]",
                  "scene": "【AI白话画面】吐槽全国各省火锅分店的食材乱象：① 开在全国各地还有总店/分店层级（地域分布：平面+垂直）；② 各用 Word/Excel 记账（多源=格式不同）；③ 有的放冰柜有的腌制（异质=存法不同，SDO vs BLOB）；④ 有的苹果有的 Win（异构=平台不同）；⑤ 特定用户显示界面。<br>🧠 口诀：数据乱象 = 地、源、质、构、界！",
                  "content": "5 大特点：① 地理信息本身具有{{地域分布特征}}（{{平面二维分布}} + {{垂直多层次分布}}）；② 存储格式不同，表现出{{多源}}特点；③ 存储方式不同（如 Oracle SDO vs SQL Server BLOB），表现出{{异质}}特点；④ 中间件应用服务平台、OS 和硬件不同（{{异构}}）；⑤ {{特定用户显示界面}}。"
                },
                {
                  "id": "c5_3",
                  "level": "red",
                  "slide": "S077–S079",
                  "title": "空间数据互操作定义、5 层模型与 4 种共享互操作方式",
                  "tip": "[录音2 14:46 & 16:06 必掌握 4 方式｜PPT原文 S077–S079 红字 OGC]",
                  "scene": "【AI白话画面】以前各省店长说方言互不往来，现在靠 4 招打通沟通：① 直接看懂通用格式（DXF/SHP）；② 统一接口说普通话（OGC 倡导的 GIS 互操作）；③ 编一套公开地理世界语（GML，基于 XML）；④ 搭网格与数据网络。<br>🧠 口诀：互操作 = 可转格式 + 同模型 + 同表达/坐标/符号；4 方式 = 转、互、GML、网格。",
                  "content": "• **空间数据互操作定义（S077）**：不同空间数据集合间采用{{能够相互转换的格式}}，建立在{{相同数据模型}}上，对同类空间实体采用{{相同的表达方法、相同的坐标系统和相同的符号系统}}。\n• **5 层互操作模型（S078，自下而上）**：{{资源发现层}} → {{资源转换层}} → {{应用服务层}} → {{语义层}} → {{机构层}}。\n• **4 种共享与互操作方式（S079 必背）**：① {{数据格式转换与直接访问}}（如 DXF、Shapefile）；② {{GIS 数据互操作}}（{{OGC}} 倡导的主要方式）；③ {{基于 GML（地理标记语言）的共享}}；④ {{网格与数据网络}}。\n• **现存 2 大问题补漏（S077）**：① 不同 GIS 厂商各自定义一套数据格式；② 分布式网络 GIS 通常隶属同一部门或领域，未能考虑和其他领域的交互。\n• **5 层互操作方法补漏（S078 右列）**：资源发现层（{{资源描述及其目录}}）、资源转换层（{{转换标准或开放模型}}）、应用服务层（{{分布式对象}}）、语义层（{{语义转换}}）、机构层（{{政策、文化、价值}}）。"
                },
                {
                  "id": "c5_4",
                  "level": "red",
                  "slide": "S080–S086",
                  "title": "分布式空间数据库的 5 大特点、5 层集成模型与关键技术",
                  "tip": "[录音2 17:48 必掌握特点 & 19:10–19:35 理解｜PPT原文 S080–S086]",
                  "scene": "【AI白话画面】火锅总部怎么稳稳管住全国分店？① 店长高度自治（分层控制）；② 换冰柜不改菜单（逻辑/物理/分布三独立）；③ 一家停电别家备货兜底（适当冗余）；④ 仓库科学摆货（复杂结构与存取效率）；⑤ 刷卡要么扣款出单全成、要么卡住全退（事务原子性）！<br>🧠 口诀：库管理 = 分、独、冗、效、事；数据服务=查花名册精准找，搜索=全站广播汇总。",
                  "content": "• **5 大特点（S080–S081 必背）**：① {{分层控制}}（本地管理员高度自治）；② {{数据独立性}}（{{逻辑、物理、数据分布}}独立性）；③ {{适当的数据冗余}}（单站点故障不影响其他站点）；④ {{复杂的物理结构与存取效率}}；⑤ {{完整性、可恢复性和并发控制}}（通过{{事务/原子单位}}要么完整执行要么完整不执行实现）。\n• **5 层集成模型（S082–S083 理解）**：数据发现层 → {{数据透明访问层}}（实现互操作的关键）→ 目录服务层 → 数据集成层（物理分布、逻辑整体）→ 用户访问层。\n• **8 项关键技术（S084–S086 了解）**：网络通信、空间元数据库管理、数据冗余与一致性、数据服务、空间数据搜索、数据无缝连接、数据中转、系统安全性。\n• **关键技术机制补漏（S085–S086）**：① **数据服务技术**：中心服务器先查{{空间元数据库}}确定目标服务器再定向请求；② **空间数据搜索技术**：向{{所有数据服务器站点}}广播发送搜索命令并汇总结果；③ **数据中转技术**：某服务器与中心断联但与另一台畅通时，经该服务器中转通信。"
                }
              ]
            },
            {
              "id": "ch6",
              "title": "第 6 章 Web 服务与空间信息 Web 服务（最大重点章）",
              "slides": "S087–S123",
              "items": [
                {
                  "id": "c6_1",
                  "level": "red",
                  "slide": "S087–S089",
                  "title": "Web 服务定义（IBM/微软）与 6 大特征",
                  "tip": "[录音2 19:35–20:59 重点｜PPT原文 S087–S089 全红字特征]",
                  "scene": "【AI白话画面】把 Web 服务想成插在网上随插随用的「黑箱小家电」：① 不用拆开看里面是 Java 还是 C++ 写的；② 只认标准 XML 消息和 HTTP 插头，彻底摆脱 DCOM/RMI/IIOP 这些挑系统的老插头。<br>🧠 口诀：黑箱自包含自描述；HTTP/XML 取代 DCOM/RMI/IIOP。",
                  "content": "• **IBM 定义**：可通过 Web 发布、查找和调用的{{自包含、自描述的模块化应用}}；技术上是描述一组采用标准 {{XML 消息机制}}、可从网络访问的操作集的接口。\n• **微软定义**：可使用标准 Internet 协议访问的可编程应用逻辑。体现“{{黑箱}}”功能；采用 {{HTTP 和 XML}} 而非 DCOM/RMI/IIOP 访问。\n• **6 大特征（S089）**：{{完好的封装性}}、{{松散耦合}}、使用协议规范性、使用标准协议规范、{{高度可集成能力}}、通用的数据格式。"
                },
                {
                  "id": "c6_2",
                  "level": "red",
                  "slide": "S090–S095",
                  "title": "Web 服务模型三角图：三角色 + 三操作（必画！）",
                  "tip": "[录音2 20:59–23:19 “非常非常重要！” TOP 1 必画｜PPT原文 S090–S095]",
                  "scene": "【AI白话画面】像在 58 同城找搬家师傅：① 搬家公司（提供者）把价目表挂上平台（注册库）= 发布；② 你（请求者）去平台搜 = 查找（设计时看说明书，运行时拿电话）；③ 拿到电话直接联系师傅干活 = 绑定（走 SOAP/REST）。<br>🧠 口诀：卖(提供者)、买(请求者)、中介(注册库)；挂牌(发布)、搜店(查找)、直连(绑定)。",
                  "content": "• **三角色**：① {{服务提供者}}（所有者/宿主平台，提供服务并维护注册表）；② {{服务请求者}}（浏览器或另一无界面程序/Web 服务，发现并调用服务）；③ {{服务注册库}}（可搜索的注册交换中心，撮合匹配的中介）。\n• **三操作**：① {{发布（Publish）}}（发布描述后方能被发现，WSDL/UDDI）；② {{查找（Find）}}（分{{设计阶段}}取接口描述、{{运行阶段}}取绑定定位信息，WSDL/UDDI）；③ {{绑定（Bind）}}（运行阶段定位、访问并调用目标服务，SOAP 或 REST）。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_soa",
                    "label": "✏️ 看必画图"
                  }
                },
                {
                  "id": "c6_3",
                  "level": "red",
                  "slide": "S096–S109",
                  "title": "Web 服务 6 层协议栈与三大基础协议（SOAP / WSDL / UDDI）",
                  "tip": "[录音2 24:05 “大家要记一下”｜PPT原文 S096–S109]",
                  "scene": "【AI白话画面】跨公司寄包裹的 6 层流水线：① 公路（HTTP）；② 标准化大信封（SOAP：信封必有+头可选+正文必有）；③ 机器可读说明书（WSDL）——光这 3 层就能干活 = 最简基础栈！④ 贴出去（发布）；⑤ 全国黄页（UDDI 四栏卡）；⑥ 串成多工序流水线（WSFL）；右侧保安柱永远站着「安全/管理/服务质量」。<br>🧠 口诀：SOAP 传、WSDL 描、UDDI 找、WSFL 串；最简栈 = HTTP + SOAP + WSDL（没 UDDI！）。",
                  "content": "• **6 层协议栈（S097–S104）**：网络层（{{HTTP}}）→ 基于 XML 消息层（{{SOAP}}）→ 服务描述层（{{WSDL}}）→ 服务发布层 → 服务发现层（{{UDDI}}）→ 服务组合/服务流层（{{WSFL}}）；纵贯全栈：{{安全、管理、服务质量}}。\n• **最简单基础协议栈（S101）**：{{HTTP + SOAP + WSDL}}。\n• **SOAP（S106–S107）**：4 部分组成（{{封装、编码规则、RPC 表示、绑定}}）；消息结构 = 必须的 {{SOAP Envelope}} + 可选的 {{SOAP Header}} + 必须的 {{SOAP Body}}。\n• **WSDL（S108）**：基于 XML 的{{可机器识别的 SDK 文档}}，描述服务访问点集合。\n• **UDDI（S109）**：4 个基本数据结构：{{商户信息、服务信息、绑定信息、服务规范信息}}。\n• **开发 5 需求补漏（S096）**：① 数据的标准化表达方式；② 通用可扩展的消息格式；③ 通用可扩展的服务描述语言；④ 普通网站的服务发现方式；⑤ 服务供应者的发现方式。\n• **协议栈细节补漏（S098/S102/S104）**：网络层除 HTTP 外还支持 {{SMTP、FTP}}；最简单的发布是{{直接向服务请求者发送 WSDL 文档}}；WSFL 组合可以是{{企业内部组合}}，也可以是{{企业间组合}}。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_ws_stack",
                    "label": "✏️ 看必画图"
                  }
                },
                {
                  "id": "c6_4",
                  "level": "red",
                  "slide": "S110–S112",
                  "title": "Web 服务的“用与不用”（高频简答/判断）",
                  "tip": "[录音2 25:07 “要理解，最好掌握！”｜PPT原文 S110–S112 含演讲备注]",
                  "scene": "【AI白话画面】啥时候叫外卖（Web Service），啥时候自己开冰箱？① 要查天天变动的邮编/地址库或把多应用拼成门户 → 必须用（更新一次全网通用，还能按次收费）；② 自己电脑单机自嗨，或者同屋局域网全用 Windows → 别绕远路走 SOAP，本地 API/COM/DCOM 快多了！<br>🧠 口诀：用=活数据+拼门户；不用=单机(API/COM)、局域网同构(DCOM/TCP-RPC)。",
                  "content": "• **适合使用**：① 重用代码的同时重用背后{{实时更新的数据}}（服务端更新一次即可，如地址/邮编校验）；② 将多个第三方/自有应用功能{{集成到统一门户站点}}。\n• **不宜使用**：① {{单机应用程序}}（用本地 API/COM 又小又快，用 Web 服务开销大无好处）；② {{局域网上的同构应用程序}}（如全 Windows/COM 或全 .NET，用 DCOM/TCP-RPC 比 SOAP/HTTP 高效得多）。\n• **PPT 正文案例补漏（S110 & S112）**：实时数据典型例={{确认邮件地址/邮政编码}}（可按时间或使用次数收费）；同构局域网例={{VB/VC + Windows + COM}}。\n• **S112 演讲者备注补漏**：Win32/WinForm 连局域网服优先用 {{DCOM}}；`.NET` 连 LAN 上另一 `.NET` 程序优先用 {{.NET remoting}} 或直接通过 {{TCP 进行 RPC 调用}}，比 SOAP/HTTP 高效得多。"
                },
                {
                  "id": "c6_5",
                  "level": "red",
                  "slide": "S113–S121",
                  "title": "空间信息 Web 服务、OGC Web 服务（OWS）与抽象/技术模型",
                  "tip": "[录音2 25:07–29:05 重点掌握｜PPT原文 S113–S121 image5–9]",
                  "scene": "【AI白话画面】给普通 Web 服务装上「经纬度定位大脑」和 OGC 地理规矩：① WMS 卖装裱好的地图照片（看图）；② WFS 卖带坐标的矢量乐高（能编辑分析）；③ WCS 卖原始气象/高程数据格网（能计算）。<br>🧠 口诀：三大组织 OGC / ISO/TC211 / W3C；4 服务组件(客/目/数/应) + 5 数据组件(数/元/名/关/容)。",
                  "content": "• **定义（S113–S114）**：基于{{地理空间定位属性描述}}的 Web 服务；除基本协议外，还需 {{OGC、ISO/TC211、W3C}} 制定的空间技术协议。典型实现为 {{OGC Web 服务（OWS）}}（用 XML/HTTP 实现在线地理信息处理与位置服务无缝集成的互操作框架）。\n• **抽象模型（S115–S117）**：4 类操作/服务组件（{{客户服务、目录和注册服务、数据服务、应用/处理服务}}）+ 5 类数据组件（{{地理空间数据、元数据、名称、关系、容器}}）。\n• **OGC 技术架构（S118/S120）**：数据服务（SCS/WFS/WCS/IAS）、描绘服务（WMS/CPS/WTS）、应用服务（服务链接/CTS/地理编码/地名辞典）、注册服务、编码（GML/SLD/SensorML）。注：S118 右下角误标“数据服务”，S120 已更正为“应用服务”。\n• **红字补漏（S113–S114）**：除基本角色与基本操作外，还具{{基本内容：服务描述（接口）和服务（实现）}}；OWS 亦支持{{传感器产生的信息}}与 6 动作（发现、访问、集成、分析、利用、可视化）。\n• **操作与系统体系结构补漏（S119 image7 & S121 image9）**：`S119` 数据流=源数据处理→矢量/影像/其他生产→通用产品处理→通用操作（表现/CINC/分析）；`S121` 映射：{{3 层}}（用户/应用/数据库）↔ {{5 层}}（用户交互/表现/业务/数据访问/数据库）。"
                },
                {
                  "id": "c6_6",
                  "level": "red",
                  "slide": "S122–S123",
                  "title": "OGC Web 服务互操作协议栈（8 层 TOP 1 必画！）",
                  "tip": "[录音2 29:05–30:04 TOP 1 必画｜PPT原文 S122 image10.png & S123]",
                  "scene": "【AI白话画面】盖一座 8 层跨部门地理数据立交桥：① 1–3 层先通网线、定字码、说地理普通话（GML/WKT/WKB）；② 4–5 层接插座开业务窗口（WMS/WFS/WCS/CTS）；③ 6–8 层写说明书、挂黄页、串工作流。左边标上：底层通「互连」，顶层搞「互操作」！<br>🧠 口诀：通 — 编 — 格 — 绑，接 — 描 — 发 — 流！",
                  "content": "自下而上 8 层（左侧双向箭头：{{互连 ↔ 互操作}}）：\n1. {{通讯协议}}：TCP/IP, HTTP, SSL, SMTP, FTP, IIOP\n2. {{数据表现和编码}}：ASCII, ASN.1/DER, XML\n3. {{数据格式、模式和语义}}：HTML, XML/S, RDF, XMI, OGC-GML, OGC-WKT/WKB\n4. {{服务绑定}}：HTTP, SOAP, COM, CORBA, SQL, J2EE\n5. {{服务（接口与实现）}}：OGC SF, WMS, WFS, WCS, CTS\n6. {{服务描述}}：WSDL, ISO 19119\n7. {{服务发现}}：UDDI, OGC-Catalog\n8. {{服务集成与工作流}}：WSFL, XLANG, ISO 19119\n• **分工补漏（S123）**：最底层通过绑定、收发消息实现组件{{连接}}；更高层通过发布、发现和绑定实现{{互操作}}；第 2、3、5 层共同实现了 OGC 的 {{OpenGIS 服务框架}}。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_ogc_stack",
                    "label": "✏️ 看必画图"
                  }
                }
              ]
            },
            {
              "id": "ch7",
              "title": "第 7 章 移动 GIS 与移动地理信息服务",
              "slides": "S124–S151",
              "items": [
                {
                  "id": "c7_1",
                  "level": "red",
                  "slide": "S124–S126",
                  "title": "狭义/广义移动 GIS 定义与三层体系结构图（TOP 1 必画！）",
                  "tip": "[录音2 30:04 & 33:46 定义+三层图 TOP 1 必画｜PPT原文 S124–S126｜避坑：S126 Inernet]",
                  "scene": "【AI白话画面】① 狭义 = 早年拔卡离线用的车载导航仪（不跟服务器聊天）；② 广义 = 今天的高德生态（GIS+GPS+通信+网+多媒体五合一，离了运营商玩不转）；③ 三层结构像接力赛：手机(表示) → 无线网+网关安检门 → Web服+GIS应用服(逻辑) → 数据库(数据)。<br>🧠 口诀：表(终端) — 网/关 — 逻(Web+GIS) — 数(数据服)。",
                  "content": "• **狭义移动 GIS（S124）**：运行于移动终端且具有桌面 GIS 功能，{{不存在与服务器的交互}}，是一种{{离线运行模式}}。\n• **广义移动 GIS（S125）**：集成 {{GIS、GPS、移动通信、互联网服务和多媒体技术}}的系统，必须与{{电信运营商}}、空间信息服务商、空间数据生产商合作。\n• **三层体系结构（S126 必画）**：{{表示层}}（移动终端，经无线网络与无线网关接入）↔ Internet/Intranet ↔ {{逻辑层}}（Web 服务器 + GIS 应用服务器）↔ {{数据层}}（数据服务器）。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_mobile",
                    "label": "✏️ 看必画图"
                  }
                },
                {
                  "id": "c7_2",
                  "level": "yellow",
                  "slide": "S127–S131",
                  "title": "移动 GIS 主要特点（10 条）与优势（6 条）",
                  "tip": "[录音2 31:34 了解理解｜PPT原文 S127–S131｜避坑：S128 上下行写反！]",
                  "scene": "【AI白话画面】手机带出门的优势是轻便、会定位、好采数据、人多；痛点是怕进电梯断网（频繁断接）、怕没电没内存（资源有限）、还依赖基站覆盖（位置依赖）。<br>🧠 避坑口诀：上行永远是「我往上发」= 终端→基站（C→S），下行是「基站往下发」= S→C！",
                  "content": "• **特点**：基于无线网络、终端多样化、载体多样性、服务实时性、移动性、{{频繁断接性}}、弱可靠性、{{网络通信非对称性}}、资源有限性、对空间位置的依赖性。\n• **优势**：移动便携性、定位功能（GPS/蜂窝/WiFi/蓝牙）、易于数据收集、实时性、用户量庞大、多种通信协同工作。"
                },
                {
                  "id": "c7_3",
                  "level": "red",
                  "slide": "S132–S137",
                  "title": "LBS（基于位置的服务）与 VGI（志愿式地理信息）及应用举例",
                  "tip": "[录音2 32:03–32:48 必会 LBS 举例 & 高德 VGI｜PPT原文 S132–S137｜避坑：S135 部分→部门 / S136 眼睛→眼镜]",
                  "scene": "【AI白话画面】① LBS = 走到奶茶店门口弹窗发券（系统知道你在哪，把服务推给你，还有电子围栏/物流追踪）；② VGI = 堵车时无数普通车主开着导航众包报路况（不是测绘局，是老百姓人人画图）！<br>🧠 口诀：LBS = 服务找人；VGI = 人人造图（非专业众包）。",
                  "content": "• **LBS（Location Based Service）**：个人应用（地图查询、POI 查找、附近公共设施、广告、{{智能推荐、电子围栏、物流追踪}}）；企业应用（室外制图、设备检查清点、野外测量、事故报告、协同合作、位置跟踪）。\n• **VGI（Volunteered Geographic Information）**：特指{{非专业数据生产部门的人员}}创建的地理空间数据（如高德导航众包路况拥堵采集）；用于全球观测、应急管理、公众参与、空间信息采集、地图更新、智慧城市。\n• VR / AR（S136–S137）：虚拟三维沉浸交互 vs 叠加现实感知（HoloLens），了解即可。"
                },
                {
                  "id": "c7_4",
                  "level": "gray",
                  "slide": "S138–S143",
                  "title": "移动接入（1G–4G/WLAN）与访问技术（WAP/MMS）",
                  "tip": "[录音2 33:46 “了解就行”｜PPT原文 S138–S143｜S141 备注仅“客户端”]",
                  "scene": "【AI白话画面】手机上网高速公路升级史：1G 对讲机模拟 → 2G 发短信数字 → 2.5G GPRS 永远在线按流量 → 3G 看图视频 → 4G 高清畅玩；家里近距离连 WiFi（IEEE 802.11）和低功耗 Zigbee（802.15.4）。<br>🧠 口诀：WAP 网关做 WML 翻译官，MMSC 管彩信转发。",
                  "content": "1G(FDMA模拟) → 2G(GSM/CDMA数字) → 2.5G(GPRS永远在线/流量计费) → 3G(WCDMA/CDMA2000/TD-SCDMA) → 4G(TD-LTE/FDD-LTE)；WLAN 标准 {{IEEE 802.11}}，Zigbee 为 IEEE 802.15.4。WAP 体系含微浏览器与 WAP 网关。\n• **WAP/MMS 节点补漏（S141–S143）**：WAP 体系 = WAP 微浏览器 ↔ 无线网络 ↔ WAP 网关（{{WML 编码器 + WML Script 编译器}}）↔ Web 服（CGI Scripts 等）；WAP 协议栈 6 层 = WAE / WSP / WTP / WTLS / WDP / 无线承载网络；MMS 结构 = 终端 ↔ 无线网 ↔ WAP 网关 ↔（WSP/HTTP）↔ {{MMSC（MMS 代理 + MMS 中继服务器）}}。"
                },
                {
                  "id": "c7_5",
                  "level": "red",
                  "slide": "S144–S150",
                  "title": "移动定位技术：AGPS + COO / AOA / TOA / TDOA / E-OTD（超级重点！）",
                  "tip": "[录音2 33:46–35:18 & 录音3 00:01 超级重点全称+原理+优缺点｜PPT原文 S144–S150]",
                  "scene": "【AI白话画面】夜里找走丢的小猫喵喵叫：① COO = 看猫连着哪栋楼小区 WiFi（快但精度差）；② AOA = 俩人拿手电顺声音指交角（怕墙回声=多径、远了偏、市区难）；③ TOA = 3 人喊话按秒表算距离画 3 个圆交点（表必须纳秒同步，GSM 不行）；④ TDOA = 只比谁先听到画 2 条双曲线（不改手机！）；⑤ E-OTD = 反过来让猫自己听基站广播（下行！）。<br>🧠 口诀：COO 小区 / AOA 两线角 / TOA 三圆 / TDOA 双曲线(上行) / E-OTD 下行(T 全上行、E 独下行)！",
                  "content": "• **AGPS（辅助 GPS）**：结合基站+GPS，首次定位降至几秒、精度高；缺点{{不能解决室内定位}}、多次传输{{占空中资源}}。\n• **COO（{{Cell of Origin}}，起源蜂窝小区）**：基于 {{Cell-ID}}；优点简单、成本低、{{响应快}}、应用最广；缺点{{难保证定位精度}}。\n• **AOA（{{Angle of Arrival}}，信号到达角度）**：{{2 个基站}}测来波方向、反向延长线交会（可唯一确定二维点）；优点可在话音信道、不需高精度同步、稀疏区精度高；缺点受{{多径效应}}影响、对距离敏感、{{市区困难}}。\n• **TOA（{{Time of Arrival}}，信号到达时间）**：测{{上行}}到 {{3 个基站}}传播时间算距离、{{3 个圆交点}}；缺点需终端与基站{{时间精确同步}}（不适用 GSM）。\n• **TDOA（{{Time Difference of Arrival}}，信号到达时间差）**：测{{上行}}时间差，至少 {{3 个基站 4 次测量}}定 {{2 条双曲线}}交点；优点不需绝对同步、{{无需改造现有终端}}、精度高；缺点需改造基站、怕多径。\n• **E-OTD（{{Enhanced Observed Time Difference}}，增强观测时间差）**：利用伪同步观测{{下行链路}}时间差定 ≥2 条双曲线；核心公式：{{OTD = GTD + RTD}}（[PPT原文 S149] 写 RTD 为“两个基站之间的距离差而引起的时间差”；[AI技术核注] 严格通信规范中 RTD 指两基站本身时钟/同步偏差引起的时间差）。\n• **5 类定位汇总（S150｜录音3 00:01）**：导航卫星、蜂窝网络、AGPS、WiFi、蓝牙（老师口头补 iBeacon 类室内定位）。"
                },
                {
                  "id": "c7_6",
                  "level": "yellow",
                  "slide": "S151",
                  "title": "移动 GIS 的 4 种基本应用/运营模式",
                  "tip": "[录音3 01:03 “理解和了解”｜PPT原文 S151]",
                  "scene": "【AI白话画面】出门用手机地图的 4 种联网姿势：前 3 种（短信彩信、老 WAP 网页、主流移动 IP 高德）都在实时连网；第 4 种（终端离线包）断网揣兜里单干！<br>🧠 口诀：在线三剑客（SMS/MMS、WAP、移动 IP），离线独行侠（终端）。",
                  "content": "**实时在线型**：① 基于 {{SMS/MMS}}；② 基于 {{WAP}}；③ 基于 {{移动 IP}}。**离线型**：④ 基于 {{终端}}的应用模式。"
                }
              ]
            },
            {
              "id": "ch8",
              "title": "云计算专题：云 GIS（PPT 标“4 云计算”）",
              "slides": "S152–S158",
              "items": [
                {
                  "id": "c8_1",
                  "level": "red",
                  "slide": "S152–S155",
                  "title": "云 GIS 概念、架构特征与核心优势",
                  "tip": "[录音3 01:03 理解和掌握｜PPT原文 S152–S155｜避坑：S152 末句重复粘贴]",
                  "scene": "【AI白话画面】以前每家单位自己院里挖井买水泵雇工人（自购服务器招运维）；现在直接拧开「地理水电煤」龙头——按流量付钱、即拿即用、高峰自动加粗水管（弹性伸缩）、坏了水厂来修！<br>🧠 口诀：4 特性 = 松耦合、可移动、可伸缩、自适应；口头补 IaaS / PaaS / SaaS。",
                  "content": "• **概念（S152–S153）**：以{{云计算理论和技术}}作为指导、以{{网络为中心}}的 GIS；以 Web 服务形式提供空间数据存取交换、查询、分析及应用接口服务；产品架构具备{{松耦合、可移动、可伸缩性和自适应性}}。\n• **核心优势（S154–S155）**：① {{按需付费}}、按流量计费降成本；② {{“即拿即用”在线式服务}}；③ 升级维护由服务商负责，降低使用维护难度；④ 集中统一管理云数据并共享；⑤ 弹性动态伸缩（增减硬件或 GIS Server 进程）；⑥ 支持 {{Mashup}} 融合与桌面/移动 GIS 结合。"
                },
                {
                  "id": "c8_2",
                  "level": "yellow",
                  "slide": "S156–S158",
                  "title": "云 GIS 五层构建框架（自下而上）",
                  "tip": "[录音3 03:04 了解并能写五层｜PPT原文 S156 image26.png & S157–S158]",
                  "scene": "【AI白话画面】自下而上盖 5 层写字楼：① 1 楼机房买/租服务器（硬件）；② 2 楼切小隔间出租（虚拟化）；③ 3 楼调度派活不堵车（平台任务调度+GML）；④ 4 楼物业刷卡收水电费配保安（管理中间件）；⑤ 5 楼对外营业窗口（云服务）！<br>🧠 口诀：硬 — 虚 — 台 — 管 — 服！",
                  "content": "自下而上 5 层：\n1. {{硬件基础设施层}}：计算机、网络资源、服务器、存储器（自购或租用 IaaS）；\n2. {{虚拟化资源层}}：GIS 云数据、计算/存储/网络资源（软硬件抽象为服务，经 SOAP/REST 访问）；\n3. {{云计算平台任务管理调度层}}：GIS 任务分配、{{负载均衡}}、虚拟映像调度，用 {{GML}} 实现数据互操作；\n4. {{云 GIS 管理中间件层}}：{{身份认证、使用计费、应用环境配置、安全防护}}（加密/防火墙）；\n5. {{GIS 云服务层}}：服务注册、查找、访问、接口，支持聚合重定制与{{动态伸缩}}。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_cloud",
                    "label": "✏️ 看必画图"
                  }
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "flashcards",
      "label": "3D 闪卡快刷",
      "icon": "🃏",
      "blocks": [
        {
          "type": "flashcards",
          "decks": [
            {
              "id": "all",
              "label": "🔥 全红榜混合"
            },
            {
              "id": "abbr",
              "label": "🔤 英文缩写 (23)"
            },
            {
              "id": "term",
              "label": "📖 名词解释 (11)"
            },
            {
              "id": "qa",
              "label": "⚡ 必背简答 (10)"
            },
            {
              "id": "review",
              "label": "❌ 忘了/模糊重刷"
            }
          ],
          "cards": [
            {
              "id": "a1",
              "deck": "abbr",
              "level": "red",
              "front": "CORBA",
              "sub": "写出英文全称 + 中文名 + 核心作用",
              "back": "Common Object Request Broker Architecture（公共对象请求代理结构）\n由 OMG 维护的跨平台、语言无关分布式对象体系结构，由 ORB + IDL + IIOP 组成。"
            },
            {
              "id": "a2",
              "deck": "abbr",
              "level": "red",
              "front": "ORB",
              "sub": "英文全称 + 中文名 + 解决什么无关",
              "back": "Object Request Broker（对象请求代理）\nCORBA 的“软件总线”，提供位置/实现/状态/通信 4 种透明机制，实现【平台无关】。"
            },
            {
              "id": "a3",
              "deck": "abbr",
              "level": "red",
              "front": "IDL",
              "sub": "英文全称 + 中文名 + 解决什么无关",
              "back": "Interface Definition Language（接口定义语言）\n功能描述语言（非编程语言），只写接口与数据类型不写实现，经编译映射实现【语言无关】。"
            },
            {
              "id": "a4",
              "deck": "abbr",
              "level": "red",
              "front": "IIOP / GIOP",
              "sub": "英文全称 + 中文名 + 关系",
              "back": "IIOP：Internet Inter-ORB Protocol（互联网 ORB 间协议）\nGIOP：General Inter-ORB Protocol（通用 ORB 间协议）\nIIOP 是 GIOP 在 Internet（基于 TCP/IP）上的具体实现。"
            },
            {
              "id": "a5",
              "deck": "abbr",
              "level": "red",
              "front": "SOA",
              "sub": "英文全称 + 中文名 + 本质",
              "back": "Service Oriented Architecture（面向服务体系结构）\n组件模型和分布式信息架构，接口中立定义，独立于硬件/OS/语言。"
            },
            {
              "id": "a6",
              "deck": "abbr",
              "level": "red",
              "front": "SOAP",
              "sub": "英文全称 + 中文名 + 消息 3 部分",
              "back": "Simple Object Access Protocol（简单对象访问协议）\nWeb 服务核心执行协议；消息 = Envelope(必须) + Header(可选) + Body(必须)。"
            },
            {
              "id": "a7",
              "deck": "abbr",
              "level": "red",
              "front": "WSDL",
              "sub": "英文全称 + 中文名 + 职能",
              "back": "Web Services Description Language（网络服务描述语言）\n基于 XML 语法的可机器识别 SDK 文档，描述服务做什么、怎么调、在何地。"
            },
            {
              "id": "a8",
              "deck": "abbr",
              "level": "red",
              "front": "UDDI",
              "sub": "英文全称 + 中文名 + 4 个数据结构",
              "back": "Universal Description, Discovery, and Integration（统一描述、发现与集成）\n服务注册中心规范；4 结构：商户信息、服务信息、绑定信息、服务规范信息。\n（避坑：S024 英文词序写 Discovery Description，S109 中文写“描述、发现与集成”。）"
            },
            {
              "id": "a9",
              "deck": "abbr",
              "level": "red",
              "front": "WSFL / BPEL",
              "sub": "英文全称 + 所属协议栈层级",
              "back": "WSFL：Web Services Flow Language（Web 服务流语言）\nBPEL：Business Process Execution Language\n位于 Web 服务协议栈最顶层【服务组合/服务流层】。"
            },
            {
              "id": "a10",
              "deck": "abbr",
              "level": "red",
              "front": "REST",
              "sub": "英文全称 + 中文名 + 是协议吗？",
              "back": "Representational State Transfer（表述性状态转移）\n【不是协议或标准】，是软件架构风格！以系统资源为中心，只用 HTTP 传输资源状态。"
            },
            {
              "id": "a11",
              "deck": "abbr",
              "level": "red",
              "front": "CGI",
              "sub": "英文全称 + 中文名 + 返回什么格式",
              "back": "Common Gateway Interface（通用网关接口）\n最早动态网页技术，服务器端执行 GIS 操作，返回 GIF 或 JPEG 静态图像。"
            },
            {
              "id": "a12",
              "deck": "abbr",
              "level": "yellow",
              "front": "ASP",
              "sub": "英文全称 + 中文名 + 致命缺点",
              "back": "Active Server Page（动态服务页面，.asp）\n服务器端采用 GIS ActiveX 组件；缺点：仅限 Windows，无法跨平台。"
            },
            {
              "id": "a13",
              "deck": "abbr",
              "level": "yellow",
              "front": "DLG / DEM / DOM / DRG",
              "sub": "4D 产品中文名 + 归属哪类库",
              "back": "数字线划图 / 数字高程模型 / 数字正射影像 / 数字栅格地图。\n属于【基础地理空间数据库】（外加元数据）。"
            },
            {
              "id": "a14",
              "deck": "abbr",
              "level": "red",
              "front": "GML",
              "sub": "英文全称 + 中文名 + 作用",
              "back": "Geography Markup Language（地理标记语言）\nOGC 倡导、基于 XML 的开放空间数据编码标准，用于异构地理数据共享与互操作。"
            },
            {
              "id": "a15",
              "deck": "abbr",
              "level": "red",
              "front": "OWS / WMS / WFS / WCS",
              "sub": "英文全称 + 各自返回什么",
              "back": "OWS：OGC Web Services（OGC Web 服务）\nWMS：网络地图服务（出图/栅格）；WFS：网络要素服务（出矢量/GML/GeoJSON）；WCS：网络覆盖服务（出栅格/多维覆盖数据）。"
            },
            {
              "id": "a16",
              "deck": "abbr",
              "level": "red",
              "front": "LBS",
              "sub": "英文全称 + 中文名 + 举 3 个例子",
              "back": "Location Based Service（基于位置的服务）\n例子：地图查询、POI 查找、智能推荐、电子围栏、物流追踪。"
            },
            {
              "id": "a17",
              "deck": "abbr",
              "level": "red",
              "front": "VGI",
              "sub": "英文全称 + 中文名 + 经典例子",
              "back": "Volunteered Geographic Information（志愿式地理信息）\n非专业数据生产部门人员创建的地理数据（如高德导航众包路况拥堵采集）。"
            },
            {
              "id": "a18",
              "deck": "abbr",
              "level": "red",
              "front": "COO",
              "sub": "英文全称 + 中文名 + 核心优缺点",
              "back": "Cell of Origin（起源蜂窝小区定位技术）\n基于 Cell-ID；优点：简单、成本低、响应快、应用最广；缺点：难保证精度。"
            },
            {
              "id": "a19",
              "deck": "abbr",
              "level": "red",
              "front": "AOA",
              "sub": "英文全称 + 中文名 + 几何原理",
              "back": "Angle of Arrival（信号到达角度定位技术）\n2 个基站测来波方向，反向延长线交会定二维点；怕多径效应、对距离敏感、市区难。"
            },
            {
              "id": "a20",
              "deck": "abbr",
              "level": "red",
              "front": "TOA / TDOA",
              "sub": "英文全称 + 中文名 + 几何形状区别",
              "back": "TOA：信号到达时间（上行 3 基站→3 圆交点，需精确时钟同步）；\nTDOA：信号到达时间差（上行 3 基站 4 次测→2 条双曲线交点，无需改造终端、不需绝对同步）。"
            },
            {
              "id": "a21",
              "deck": "abbr",
              "level": "red",
              "front": "E-OTD（含公式）",
              "sub": "英文全称 + 中文名 + 三量公式",
              "back": "Enhanced Observed Time Difference（增强观测时间差）\n下行链路伪同步，≥2 条双曲线交点。\n公式：OTD = GTD + RTD（观测时间差 = 地理位置时间差 + 真实时间差）。\n（原文口径：S149 写 RTD=两基站距离差引起的时间差；AI核注：严格规范中指基站时钟/同步偏差。）"
            },
            {
              "id": "a22",
              "deck": "abbr",
              "level": "yellow",
              "front": "AGPS",
              "sub": "英文全称 + 核心优缺点",
              "back": "Assisted GPS（无线网络辅助 GPS）\n结合基站+GPS；优：首次定位降至几秒、精度高；缺：不能解决室内定位、占空中资源。"
            },
            {
              "id": "t1",
              "deck": "term",
              "level": "red",
              "front": "Web GIS 与 Network GIS",
              "sub": "分别给出标准定义与包含关系",
              "back": "• Web GIS（Internet GIS）：使用互联网环境提供空间数据和 GIS 功能的分布式地理信息应用服务系统，属于 Network GIS 在 Web 环境下的体现。\n• Network GIS：在网络环境下进行分布式地理信息采集、管理和在线共享的 C/S 系统，含 Web GIS 和 Mobile GIS。"
            },
            {
              "id": "t2",
              "deck": "term",
              "level": "red",
              "front": "软件体系结构（公式＋风格定义）",
              "sub": "默写三要素公式和风格定义",
              "back": "• 软件体系结构 = 构件 + 关系 + 约束。\n• 构件：构成部分（模块/数据表）；关系：交互关系（RPC/共享内存）；约束：互斥/依赖/安全。\n• 具有不同基本构件类型及关系类型的体系结构称为不同风格的软件体系结构。"
            },
            {
              "id": "t3",
              "deck": "term",
              "level": "red",
              "front": "C/S 与 B/S 体系结构",
              "sub": "说出核心逻辑分配区别",
              "back": "• C/S：合理分配任务到客户端与服务端降低通信开销、利用两端优势，但客户端维护升级难。\n• B/S：对 C/S 的改进，界面全由 WWW 浏览器实现，部分逻辑在前端，主要事务逻辑在服务器端实现。"
            },
            {
              "id": "t4",
              "deck": "term",
              "level": "red",
              "front": "空间数据库",
              "sub": "标准定义 + 两大分类",
              "back": "GIS 在计算机物理存储介质上存储的、与应用相关的地理空间数据的总和，以特定结构文件组织。\n分为：基础地理空间数据库（DLG/DEM/DOM/DRG+元数据）和专题数据库。"
            },
            {
              "id": "t5",
              "deck": "term",
              "level": "red",
              "front": "空间数据互操作",
              "sub": "必须答出哪 4 个“相同/可转”？",
              "back": "在不同空间数据集合间采用【能够相互转换的格式】，建立在【相同数据模型】上，对同类空间实体采用【相同的表达方法、相同的坐标系统和相同的符号系统】。"
            },
            {
              "id": "t6",
              "deck": "term",
              "level": "red",
              "front": "Web Service（Web 服务）",
              "sub": "IBM 定义 + 微软定义 + 黑箱特性",
              "back": "• IBM：可通过 Web 发布、查找和调用的自包含、自描述模块化应用；采用标准 XML 消息机制可从网络访问的操作集接口。\n• 微软：可用标准 Internet 协议访问的可编程应用逻辑。\n• 体现可重用“黑箱”功能，用 HTTP/XML 而非 DCOM/RMI/IIOP 访问。"
            },
            {
              "id": "t7",
              "deck": "term",
              "level": "red",
              "front": "空间信息 Web 服务 / OWS",
              "sub": "定义 + 三大标准制定组织",
              "back": "基于地理空间定位属性描述的 Web 服务；除基本 Web 服务协议外，还需 OGC、ISO/TC211、W3C 制定的地理空间协议。\nOWS 是典型实现：基于 XML/HTTP 实现在线地理信息处理和位置服务无缝集成的以服务为中心的互操作框架。"
            },
            {
              "id": "t8",
              "deck": "term",
              "level": "red",
              "front": "狭义移动 GIS vs 广义移动 GIS",
              "sub": "核心区分点",
              "back": "• 狭义：运行于移动终端、具桌面 GIS 功能，【不存在与服务器的交互，离线运行】。\n• 广义：集成 GIS、GPS、移动通信、互联网服务和多媒体技术，必须与电信运营商、服务商、数据商合作。"
            },
            {
              "id": "t9",
              "deck": "term",
              "level": "red",
              "front": "云 GIS",
              "sub": "概念 + 4 个架构特性",
              "back": "以云计算理论和技术为指导、以网络为中心的 GIS，以 Web 服务提供数据存取、查询、分析及接口服务。\n架构特性：松耦合、可移动、可伸缩性、自适应性。"
            },
            {
              "id": "q1",
              "deck": "qa",
              "level": "red",
              "front": "WWW 技术的五大要素与三大基本技术？",
              "sub": "第 1 章 S011",
              "back": "• 五大要素：URL、HTTP、HTML(及 XML)、Web 服务器、Web 浏览器。\n• 三大基本技术：资源标识机制(URL)、应用协议(HTTP)、数据格式(HTML 和 XML)。"
            },
            {
              "id": "q2",
              "deck": "qa",
              "level": "red",
              "front": "简述三层 B/S 与 N 层 B/S 的优缺点。",
              "sub": "第 3 章 S036, S038",
              "back": "• 三层 B/S：优=层次清晰/利重用/易分布/易维护/安全完整；缺=性能、伸缩性和可扩展性有局限。\n• N 层 B/S：优=独立性与灵活性高/配置灵活/伸缩扩展性好/利共享；缺=系统开销大（老师补充：不能提供多种服务器并行）。"
            },
            {
              "id": "q3",
              "deck": "qa",
              "level": "red",
              "front": "基于 CGI 的网络 GIS 4 步流程及优缺点？",
              "sub": "第 4 章 S045–S048（TOP 1）",
              "back": "• 流程：①浏览器发 URL 请求 → ②Web 服经 CGI 脚本转发 → ③GIS 服处理生成 GIF/JPEG → ④原路返回显示。\n• 优(4)：客户端小、大型分析强、利用现有资源、客户端跨平台。\n• 缺(5)：网络负担重、服务器负担重、同步多请求(每请求启新进程)、静态图像(不可漫游缩放选地物)、界面受浏览器限制。"
            },
            {
              "id": "q4",
              "deck": "qa",
              "level": "red",
              "front": "基于 GIS 桌面扩展的构造模式有何优缺点？",
              "sub": "第 4 章 S053–S054（老师说考过！）",
              "back": "• 结构：浏览器↔Web服↔(CGI/ISAPI)↔应用网关+监控调度↔(OLE/TCP-IP)↔多个GIS桌面系统进程↔GIS数据库。\n• 优：瘦客户端；可直接利用以前开发成果和 GIS 数据。\n• 缺：每请求启动一个新的完整 GIS 桌面实例进程，极耗服务器资源；交互性非常差（如不能多边形选查）。"
            },
            {
              "id": "q5",
              "deck": "qa",
              "level": "red",
              "front": "分布式空间数据特点 vs 分布式空间数据库特点？",
              "sub": "第 5 章 S075–S076 vs S080–S081",
              "back": "• 空间数据特点：地域分布(平面+垂直)、多源(格式不同)、异质(存储方式不同)、异构(平台不同)、特定用户显示界面。\n• 空间数据库特点：分层控制、数据独立性(逻辑/物理/分布)、适当数据冗余、复杂物理结构与存取效率、完整性/可恢复性/并发控制(事务原子性)。"
            },
            {
              "id": "q6",
              "deck": "qa",
              "level": "red",
              "front": "实现分布式异构地理数据共享与互操作的 4 种方式？",
              "sub": "第 5 章 S079",
              "back": "1. 数据格式转换与直接访问（DXF、Shapefile）；\n2. GIS 数据互操作（OGC 倡导的主要方式）；\n3. 基于 GML（地理标记语言）的共享；\n4. 网格与数据网络。"
            },
            {
              "id": "q7",
              "deck": "qa",
              "level": "red",
              "front": "Web 服务模型三角色、三操作及“用与不用”？",
              "sub": "第 6 章 S090–S095, S110–S112",
              "back": "• 三角色：服务提供者、服务请求者、服务注册库。\n• 三操作：发布(WSDL/UDDI)、查找(设计阶段取接口/运行阶段取绑定)、绑定(SOAP或REST)。\n• 适合用：同时重用代码和实时更新数据；多应用集成门户。\n• 不宜用：单机应用程序(用本地API/COM)；局域网同构应用程序(用DCOM/TCP-RPC)。"
            },
            {
              "id": "q8",
              "deck": "qa",
              "level": "red",
              "front": "默背 Web 服务 6 层协议栈与 OGC 8 层协议栈！",
              "sub": "第 6 章 S097, S122",
              "back": "• Web 服务 6 层：网络(HTTP) → XML消息(SOAP) → 描述(WSDL) → 发布 → 发现(UDDI) → 组合/流(WSFL) + 纵贯[安全/管理/服务质量]。（最简基础=HTTP+SOAP+WSDL）\n• OGC 8 层（通编格绑，接描发流）：通讯协议 → 数据表现和编码 → 格式/模式/语义 → 服务绑定 → 服务(接口与实现) → 服务描述 → 服务发现 → 服务集成与工作流。"
            },
            {
              "id": "q9",
              "deck": "qa",
              "level": "red",
              "front": "简述云 GIS 的核心优势及五层架构。",
              "sub": "云计算 S154–S158",
              "back": "• 优势：按需付费/按流量降成本、即拿即用在线服务、运维升级交服务商、集中管理云数据、弹性伸缩、支持 Mashup 融合。\n• 五层（自下而上）：硬件基础设施层 → 虚拟化资源层 → 云计算平台任务调度层 → 云 GIS 管理层 → GIS 云服务层。"
            },
            {
              "id": "a23",
              "deck": "abbr",
              "level": "yellow",
              "front": "WSFL / BPEL & ebRIM",
              "sub": "PPT 两处差异标清 + 所在协议栈层级",
              "back": "• WSFL（S097/S122）：Web Services Flow Language，服务组合/工作流层（首选作答）。\n• BPEL（S021）：业务流程执行语言，与 WSFL 同属工作流层，可括号补充。\n• ebRIM（S024）：与 UDDI 并列的两大主流服务注册模型之一。"
            },
            {
              "id": "t10",
              "deck": "term",
              "level": "yellow",
              "front": "OGC Web 抽象模型（4+5 组件）",
              "sub": "操作组件 vs 数据组件分别有哪些？",
              "back": "• 4 类服务（操作）组件（内容转换）：客户服务、目录和注册服务、数据服务、应用服务（处理服务）。\n• 5 类数据组件（内容访问与描述）：地理空间数据(Data)、元数据(Metadata)、名称(Name)、关系(Relationship)、容器(Container)。"
            },
            {
              "id": "t11",
              "deck": "term",
              "level": "yellow",
              "front": "Shapefile 三文件 & 空间数据库诞生原因",
              "sub": "录音2 11:59 重点案例 + S073 原文",
              "back": "• Shapefile 三文件：.shp 主文件（空间）+ .dbf 属性表文件，通过 .shx 索引文件 / 标识码建立关联。\n• 空间数据库诞生原因（S073）：始于 20 世纪 70 年代制图与遥感领域；传统关系数据库只针对简单对象，无法有效支持图形、图像等复杂对象。"
            },
            {
              "id": "q10",
              "deck": "qa",
              "level": "yellow",
              "front": "基于服务开发的 5 需求 & Web 服务不用案例（含 S112 备注）",
              "sub": "本次防漏审计新增｜PPT S096 / S112",
              "back": "• 5 需求（S096）：数据的标准化表达方式、通用可扩展消息格式、通用可扩展服务描述语言、普通网站的服务发现方式、服务供应者的发现方式。\n• S112 不用案例：单机用本地 API/COM；局域网同构（VB/VC+Windows+COM）优先 DCOM；.NET 同构优先 .NET remoting 或直接 TCP-RPC，均比 SOAP/HTTP 高效。"
            }
          ]
        }
      ]
    },
    {
      "id": "diagrams",
      "label": "必画图盲画台",
      "icon": "✏️",
      "blocks": [
        {
          "type": "callout",
          "tone": "info",
          "title": "盲画训练法（考前最稳提分项）",
          "items": [
            "所有标准图默认隐藏：先拿草稿纸看着标题和采分清单手画一遍，再点「揭晓标准图」逐条打勾。",
            "点击任意展开后的矢量架构图，可进入 **全屏高清缩放灯箱（100%–220%）** 细看每个箭头和协议名。"
          ]
        },
        {
          "type": "diagramGallery",
          "items": [
            {
              "id": "d_cgi",
              "rank": "TOP 1 必画",
              "slide": "S045",
              "title": "基于 CGI 的网络 GIS 体系结构与工作流程图",
              "tip": "录音2 04:57：“这个图要求大家要会画，画得出来！”",
              "checklist": [
                "左侧：客户机（WWW 浏览器）",
                "中间网络：Internet，两条带方向箭头（URL 请求 → / ← 传输结果）",
                "右侧服务器框：WWW (HTTP) 服务器 ↔ CGI Script ↔ GIS 服务器",
                "配 4 步文字：特别写清生成【GIF 或 JPEG 静态图像】"
              ],
              "svg": "<svg viewBox=\"0 0 760 250\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs><marker id=\"arr1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs>\n  <rect x=\"20\" y=\"30\" width=\"170\" height=\"190\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/>\n  <text x=\"105\" y=\"55\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\">客户机 (Client)</text>\n  <rect x=\"42\" y=\"88\" width=\"126\" height=\"86\" rx=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"105\" y=\"126\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\">WWW 浏览器</text>\n  <text x=\"105\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" fill=\"#64748b\">显示 GIF/JPEG</text>\n\n  <ellipse cx=\"290\" cy=\"130\" rx=\"68\" ry=\"44\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n  <text x=\"290\" y=\"135\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#475569\">Internet</text>\n\n  <line x1=\"168\" y1=\"108\" x2=\"404\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#arr1)\"/>\n  <text x=\"290\" y=\"98\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#1d4ed8\">1. URL 及 GIS 请求</text>\n\n  <line x1=\"404\" y1=\"154\" x2=\"168\" y2=\"154\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#arr1)\"/>\n  <text x=\"290\" y=\"174\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#1d4ed8\">4. 传输结果 (GIF/JPEG)</text>\n\n  <rect x=\"392\" y=\"24\" width=\"348\" height=\"202\" rx=\"12\" fill=\"#fef2f2\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/>\n  <text x=\"566\" y=\"48\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#b91c1c\">服务器端 (Server)</text>\n\n  <rect x=\"412\" y=\"84\" width=\"126\" height=\"96\" rx=\"10\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <text x=\"475\" y=\"122\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">WWW (HTTP)</text>\n  <text x=\"475\" y=\"144\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">服务器</text>\n\n  <rect x=\"596\" y=\"64\" width=\"122\" height=\"58\" rx=\"8\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/>\n  <text x=\"657\" y=\"90\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#9a3412\">CGI Script</text>\n  <text x=\"657\" y=\"108\" text-anchor=\"middle\" font-size=\"11\" fill=\"#c2410c\">2. 转发/解析脚本</text>\n\n  <rect x=\"596\" y=\"148\" width=\"122\" height=\"62\" rx=\"8\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <text x=\"657\" y=\"176\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">GIS 服务器</text>\n  <text x=\"657\" y=\"196\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">3. 处理生成静态图</text>\n\n  <line x1=\"538\" y1=\"100\" x2=\"592\" y2=\"92\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arr1)\" marker-start=\"url(#arr1)\"/>\n  <line x1=\"657\" y1=\"122\" x2=\"657\" y2=\"144\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arr1)\" marker-start=\"url(#arr1)\"/>\n</svg>"
            },
            {
              "id": "d_soa",
              "rank": "TOP 1 必画",
              "slide": "S019 / S095",
              "title": "Web 服务（SOA）模型三角图",
              "tip": "录音2 20:59：“非常非常重要的内容！” 必须标出 3 角色 + 3 操作 + 协议！",
              "checklist": [
                "顶部：服务注册库（UDDI / 服务代理）",
                "左下：服务请求者；右下：服务提供者",
                "提供者 → 注册库：发布 (Publish) [WSDL, UDDI]",
                "请求者 → 注册库：查找 (Find) [WSDL, UDDI]",
                "请求者 ↔ 提供者：绑定 (Bind) [SOAP/XML 或 REST/HTTP]"
              ],
              "svg": "<svg viewBox=\"0 0 680 290\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs><marker id=\"arr2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0f766e\"/></marker></defs>\n  <rect x=\"245\" y=\"20\" width=\"190\" height=\"62\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.2\"/>\n  <text x=\"340\" y=\"48\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#92400e\">服务注册库 (服务代理)</text>\n  <text x=\"340\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" fill=\"#b45309\">UDDI / ebRIM</text>\n\n  <rect x=\"46\" y=\"200\" width=\"176\" height=\"62\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n  <text x=\"134\" y=\"228\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1e40af\">服务请求者</text>\n  <text x=\"134\" y=\"248\" text-anchor=\"middle\" font-size=\"12\" fill=\"#3b82f6\">浏览器 / 应用客户端</text>\n\n  <rect x=\"458\" y=\"200\" width=\"176\" height=\"62\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2.2\"/>\n  <text x=\"546\" y=\"228\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#065f46\">服务提供者</text>\n  <text x=\"546\" y=\"248\" text-anchor=\"middle\" font-size=\"12\" fill=\"#059669\">宿主平台 / 维护注册表</text>\n\n  <line x1=\"510\" y1=\"198\" x2=\"405\" y2=\"86\" stroke=\"#0f766e\" stroke-width=\"2.4\" marker-end=\"url(#arr2)\"/>\n  <text x=\"498\" y=\"132\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f766e\">1. 发布 (Publish)</text>\n  <text x=\"498\" y=\"150\" font-size=\"12\" fill=\"#475569\">WSDL、UDDI</text>\n\n  <line x1=\"170\" y1=\"198\" x2=\"275\" y2=\"86\" stroke=\"#0f766e\" stroke-width=\"2.4\" marker-end=\"url(#arr2)\"/>\n  <text x=\"64\" y=\"132\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f766e\">2. 查找 (Find)</text>\n  <text x=\"64\" y=\"150\" font-size=\"12\" fill=\"#475569\">WSDL、UDDI</text>\n\n  <line x1=\"226\" y1=\"232\" x2=\"452\" y2=\"232\" stroke=\"#dc2626\" stroke-width=\"2.6\" marker-start=\"url(#arr2)\" marker-end=\"url(#arr2)\"/>\n  <text x=\"340\" y=\"222\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#b91c1c\">3. 绑定 / 调用 (Bind)</text>\n  <text x=\"340\" y=\"252\" text-anchor=\"middle\" font-size=\"12\" fill=\"#475569\">SOAP / XML 或 REST / HTTP</text>\n</svg>"
            },
            {
              "id": "d_ogc_stack",
              "rank": "TOP 1 必画",
              "slide": "S122",
              "title": "OGC Web 服务互操作协议栈（8 层）",
              "tip": "录音2 29:05–30:04：“这个流程大家要能够画出来！” 口诀：通编格绑，接描发流",
              "checklist": [
                "最左侧画上下双向箭头：上标【互操作】，下标【互连】",
                "8 层从下往上：通讯协议 → 数据表现和编码 → 数据格式、模式和语义 → 服务绑定 → 服务(接口与实现) → 服务描述 → 服务发现 → 服务集成与工作流",
                "每层至少默写 2–3 个代表标准（尤其 WMS/WFS/WCS、GML、WSDL、UDDI、WSFL）"
              ],
              "svg": "<svg viewBox=\"0 0 760 400\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs><marker id=\"arr3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n  <text x=\"42\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">互操作</text>\n  <line x1=\"42\" y1=\"42\" x2=\"42\" y2=\"356\" stroke=\"#334155\" stroke-width=\"3\" marker-start=\"url(#arr3)\" marker-end=\"url(#arr3)\"/>\n  <text x=\"42\" y=\"382\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">互连</text>\n\n  <g font-size=\"13\">\n    <rect x=\"92\" y=\"18\" width=\"230\" height=\"38\" rx=\"6\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.6\"/><text x=\"207\" y=\"42\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#713f12\">8. 服务集成与工作流</text><text x=\"342\" y=\"42\" fill=\"#1e293b\">WSFL, XLANG, ISO 19119</text>\n    <rect x=\"92\" y=\"64\" width=\"230\" height=\"38\" rx=\"6\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.6\"/><text x=\"207\" y=\"88\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#713f12\">7. 服务发现</text><text x=\"342\" y=\"88\" fill=\"#1e293b\">UDDI, OGC-Catalog 等</text>\n    <rect x=\"92\" y=\"110\" width=\"230\" height=\"38\" rx=\"6\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.6\"/><text x=\"207\" y=\"134\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#713f12\">6. 服务描述</text><text x=\"342\" y=\"134\" fill=\"#1e293b\">WSDL, ISO 19119 等</text>\n    <rect x=\"92\" y=\"156\" width=\"230\" height=\"38\" rx=\"6\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"207\" y=\"180\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#14532d\">5. 服务（接口与实现）</text><text x=\"342\" y=\"180\" font-weight=\"bold\" fill=\"#166534\">OGC SF, WMS, WFS, WCS, CTS 等</text>\n    <rect x=\"92\" y=\"202\" width=\"230\" height=\"38\" rx=\"6\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.6\"/><text x=\"207\" y=\"226\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#713f12\">4. 服务绑定</text><text x=\"342\" y=\"226\" fill=\"#1e293b\">HTTP, SOAP, COM, CORBA, SQL, J2EE 等</text>\n    <rect x=\"92\" y=\"248\" width=\"230\" height=\"38\" rx=\"6\" fill=\"#cffafe\" stroke=\"#0891b2\" stroke-width=\"1.6\"/><text x=\"207\" y=\"272\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#164e63\">3. 数据格式、模式和语义</text><text x=\"342\" y=\"272\" fill=\"#1e293b\">HTML, XML/S, RDF, XMI, OGC-GML, WKT/WKB</text>\n    <rect x=\"92\" y=\"294\" width=\"230\" height=\"38\" rx=\"6\" fill=\"#cffafe\" stroke=\"#0891b2\" stroke-width=\"1.6\"/><text x=\"207\" y=\"318\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#164e63\">2. 数据表现和编码</text><text x=\"342\" y=\"318\" fill=\"#1e293b\">ASCII, ASN.1/DER, XML 等</text>\n    <rect x=\"92\" y=\"340\" width=\"230\" height=\"38\" rx=\"6\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><text x=\"207\" y=\"364\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1e3a8a\">1. 通讯协议</text><text x=\"342\" y=\"364\" fill=\"#1e293b\">TCP/IP, HTTP, SSL, SMTP, FTP, IIOP 等</text>\n  </g>\n</svg>"
            },
            {
              "id": "d_mobile",
              "rank": "TOP 1 必画",
              "slide": "S126",
              "title": "移动 GIS 三层体系结构图",
              "tip": "录音2 33:46：“这个技术流程图大家要会画，三个层级每个层间什么关系！”",
              "checklist": [
                "表示层：移动终端（手机/PDA/车载）",
                "无线接入过渡：无线网络 ↔ 无线网关 ↔ Internet/Intranet",
                "逻辑层：Web 服务器 ↔ GIS 应用服务器",
                "数据层：数据服务器（空间与属性数据库）"
              ],
              "svg": "<svg viewBox=\"0 0 760 220\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs><marker id=\"arr4\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs>\n  <rect x=\"14\" y=\"22\" width=\"136\" height=\"176\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"2\"/>\n  <text x=\"82\" y=\"48\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\">表示层</text>\n  <rect x=\"28\" y=\"84\" width=\"108\" height=\"72\" rx=\"8\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n  <text x=\"82\" y=\"116\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">移动终端</text>\n  <text x=\"82\" y=\"136\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">手机/PDA/车载</text>\n\n  <rect x=\"176\" y=\"74\" width=\"84\" height=\"44\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"1.6\"/>\n  <text x=\"218\" y=\"101\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#334155\">无线网络</text>\n  <rect x=\"176\" y=\"134\" width=\"84\" height=\"44\" rx=\"8\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"1.6\"/>\n  <text x=\"218\" y=\"161\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#9a3412\">无线网关</text>\n\n  <rect x=\"288\" y=\"54\" width=\"66\" height=\"120\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n  <text x=\"321\" y=\"108\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#475569\">Internet</text>\n  <text x=\"321\" y=\"126\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#475569\">/Intranet</text>\n\n  <rect x=\"382\" y=\"22\" width=\"212\" height=\"176\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"2\"/>\n  <text x=\"488\" y=\"48\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#047857\">逻辑层</text>\n  <rect x=\"396\" y=\"84\" width=\"84\" height=\"72\" rx=\"8\" fill=\"#fff\" stroke=\"#059669\" stroke-width=\"1.8\"/>\n  <text x=\"438\" y=\"116\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">Web</text>\n  <text x=\"438\" y=\"136\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">服务器</text>\n  <rect x=\"498\" y=\"84\" width=\"84\" height=\"72\" rx=\"8\" fill=\"#fff\" stroke=\"#059669\" stroke-width=\"1.8\"/>\n  <text x=\"540\" y=\"116\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">GIS 应用</text>\n  <text x=\"540\" y=\"136\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">服务器</text>\n\n  <rect x=\"618\" y=\"22\" width=\"128\" height=\"176\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"682\" y=\"48\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#92400e\">数据层</text>\n  <rect x=\"632\" y=\"84\" width=\"100\" height=\"72\" rx=\"8\" fill=\"#fff\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n  <text x=\"682\" y=\"116\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">数据服务器</text>\n  <text x=\"682\" y=\"136\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">空间/属性库</text>\n\n  <line x1=\"138\" y1=\"118\" x2=\"174\" y2=\"104\" stroke=\"#2563eb\" stroke-width=\"2\" marker-start=\"url(#arr4)\" marker-end=\"url(#arr4)\"/>\n  <line x1=\"218\" y1=\"118\" x2=\"218\" y2=\"132\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#arr4)\"/>\n  <line x1=\"262\" y1=\"150\" x2=\"286\" y2=\"134\" stroke=\"#2563eb\" stroke-width=\"2\" marker-start=\"url(#arr4)\" marker-end=\"url(#arr4)\"/>\n  <line x1=\"356\" y1=\"120\" x2=\"394\" y2=\"120\" stroke=\"#2563eb\" stroke-width=\"2\" marker-start=\"url(#arr4)\" marker-end=\"url(#arr4)\"/>\n  <line x1=\"482\" y1=\"120\" x2=\"496\" y2=\"120\" stroke=\"#2563eb\" stroke-width=\"2\" marker-start=\"url(#arr4)\" marker-end=\"url(#arr4)\"/>\n  <line x1=\"584\" y1=\"120\" x2=\"630\" y2=\"120\" stroke=\"#2563eb\" stroke-width=\"2\" marker-start=\"url(#arr4)\" marker-end=\"url(#arr4)\"/>\n</svg>"
            },
            {
              "id": "d_s005",
              "rank": "必掌握",
              "slide": "S005",
              "title": "广义 GIS、网络 GIS、Web/Mobile/桌面/嵌入式 GIS 关系图",
              "tip": "录音1 00:30：“这个图大家要掌握！”",
              "checklist": [
                "最外圈：广义 GIS",
                "左圆：桌面 GIS（单机 GIS / 狭义 GIS）",
                "右圆：网络 GIS（Network GIS），内含 Web GIS 与 Mobile GIS",
                "两圆交集：以桌面 GIS 为终端的网络 GIS",
                "下方跨界：嵌入式 GIS"
              ],
              "svg": "<svg viewBox=\"0 0 680 280\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <ellipse cx=\"340\" cy=\"140\" rx=\"318\" ry=\"126\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"2.2\"/>\n  <text x=\"340\" y=\"42\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\">广义 GIS</text>\n  <ellipse cx=\"206\" cy=\"150\" rx=\"156\" ry=\"76\" fill=\"#dbeafe\" fill-opacity=\"0.65\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"136\" y=\"142\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e40af\">桌面 GIS（单机 GIS）</text>\n  <text x=\"136\" y=\"164\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1d4ed8\">狭义 GIS</text>\n  <ellipse cx=\"442\" cy=\"144\" rx=\"194\" ry=\"86\" fill=\"#dcfce7\" fill-opacity=\"0.65\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n  <text x=\"456\" y=\"84\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#166534\">网络 GIS (Network GIS)</text>\n  <text x=\"306\" y=\"142\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#7c2d12\">以桌面 GIS 为终端</text>\n  <text x=\"306\" y=\"160\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#7c2d12\">的网络 GIS</text>\n  <ellipse cx=\"426\" cy=\"146\" rx=\"64\" ry=\"34\" fill=\"#ffffff\" stroke=\"#0284c7\" stroke-width=\"1.8\"/>\n  <text x=\"426\" y=\"142\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0369a1\">Web GIS</text>\n  <text x=\"426\" y=\"160\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0369a1\">万维网 GIS</text>\n  <ellipse cx=\"558\" cy=\"146\" rx=\"62\" ry=\"34\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"1.8\"/>\n  <text x=\"558\" y=\"142\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#047857\">Mobile GIS</text>\n  <text x=\"558\" y=\"160\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\">移动 GIS</text>\n  <rect x=\"448\" y=\"212\" width=\"132\" height=\"34\" rx=\"17\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n  <text x=\"514\" y=\"234\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#92400e\">嵌入式 GIS</text>\n</svg>"
            },
            {
              "id": "d_cs_bs",
              "rank": "必掌握",
              "slide": "S034 / S035 / S037",
              "title": "三层 C/S、三层 B/S 与 N 层 B/S 结构对比图",
              "tip": "录音2 00:53–02:52：核心是把“应用服务器”和“数据库服务器”拆开！",
              "checklist": [
                "三层 C/S：客户端 GUI ↔ 应用服务器(GIS应用) ↔ 数据服务器(GIS数据库)",
                "三层 B/S：浏览器 ↔ Web 服务器 ↔ 应用服务器 ↔ GIS 数据库(DBMS)",
                "N 层 B/S：浏览器 ↔ Web 服务器 ↔ 应用服务器[层1/层2/.../层N] ↔ 数据库服务器"
              ],
              "svg": "<svg viewBox=\"0 0 740 270\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g font-size=\"13\">\n    <text x=\"16\" y=\"26\" font-weight=\"bold\" fill=\"#1e40af\">三层 C/S (S034)</text>\n    <rect x=\"16\" y=\"36\" width=\"140\" height=\"40\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"86\" y=\"61\" text-anchor=\"middle\" font-weight=\"bold\">客户端 GUI</text>\n    <rect x=\"206\" y=\"36\" width=\"220\" height=\"40\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"316\" y=\"61\" text-anchor=\"middle\" font-weight=\"bold\">应用服务器 (GIS 应用程序)</text>\n    <rect x=\"480\" y=\"36\" width=\"220\" height=\"40\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"590\" y=\"61\" text-anchor=\"middle\" font-weight=\"bold\">数据服务器 (GIS 数据库)</text>\n    <line x1=\"156\" y1=\"56\" x2=\"206\" y2=\"56\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"426\" y1=\"56\" x2=\"480\" y2=\"56\" stroke=\"#334155\" stroke-width=\"2\"/>\n\n    <text x=\"16\" y=\"110\" font-weight=\"bold\" fill=\"#047857\">三层 B/S (S035)</text>\n    <rect x=\"16\" y=\"120\" width=\"140\" height=\"40\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"86\" y=\"145\" text-anchor=\"middle\" font-weight=\"bold\">客户端浏览器</text>\n    <rect x=\"190\" y=\"120\" width=\"136\" height=\"40\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"258\" y=\"145\" text-anchor=\"middle\" font-weight=\"bold\">Web 服务器</text>\n    <rect x=\"360\" y=\"120\" width=\"146\" height=\"40\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"433\" y=\"145\" text-anchor=\"middle\" font-weight=\"bold\">应用服务器</text>\n    <rect x=\"540\" y=\"120\" width=\"160\" height=\"40\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"620\" y=\"145\" text-anchor=\"middle\" font-weight=\"bold\">GIS 数据库(DBMS)</text>\n    <line x1=\"156\" y1=\"140\" x2=\"190\" y2=\"140\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"326\" y1=\"140\" x2=\"360\" y2=\"140\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"506\" y1=\"140\" x2=\"540\" y2=\"140\" stroke=\"#334155\" stroke-width=\"2\"/>\n\n    <text x=\"16\" y=\"196\" font-weight=\"bold\" fill=\"#b91c1c\">N 层 B/S (S037 · 微服务源头)</text>\n    <rect x=\"16\" y=\"206\" width=\"124\" height=\"44\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\"/><text x=\"78\" y=\"233\" text-anchor=\"middle\" font-weight=\"bold\">浏览器客户端</text>\n    <rect x=\"166\" y=\"206\" width=\"110\" height=\"44\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"221\" y=\"233\" text-anchor=\"middle\" font-weight=\"bold\">网络服务器</text>\n    <rect x=\"302\" y=\"200\" width=\"234\" height=\"56\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-dasharray=\"4,3\"/>\n    <rect x=\"314\" y=\"212\" width=\"58\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#dc2626\"/><text x=\"343\" y=\"233\" text-anchor=\"middle\" font-size=\"12\">层 1</text>\n    <rect x=\"382\" y=\"212\" width=\"58\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#dc2626\"/><text x=\"411\" y=\"233\" text-anchor=\"middle\" font-size=\"12\">层 2</text>\n    <text x=\"454\" y=\"233\" text-anchor=\"middle\" font-weight=\"bold\">…</text>\n    <rect x=\"468\" y=\"212\" width=\"58\" height=\"32\" rx=\"4\" fill=\"#fff\" stroke=\"#dc2626\"/><text x=\"497\" y=\"233\" text-anchor=\"middle\" font-size=\"12\">层 N</text>\n    <rect x=\"562\" y=\"206\" width=\"138\" height=\"44\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"631\" y=\"233\" text-anchor=\"middle\" font-weight=\"bold\">数据库服务器</text>\n    <line x1=\"140\" y1=\"228\" x2=\"166\" y2=\"228\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"276\" y1=\"228\" x2=\"302\" y2=\"228\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"536\" y1=\"228\" x2=\"562\" y2=\"228\" stroke=\"#334155\" stroke-width=\"2\"/>\n  </g>\n</svg>"
            },
            {
              "id": "d_desktop_ext",
              "rank": "考过重点",
              "slide": "S053",
              "title": "基于 GIS 桌面扩展的体系结构图",
              "tip": "录音2 07:19：“这个之前给大家考过了，依然很重要！”",
              "checklist": [
                "浏览器 ↔ Web 服务器",
                "通过 CGI / ISAPI 连接应用服务器（含应用网关 + 监控调度程序）",
                "通过 OLE / TCP-IP 调度多个完整 GIS 桌面系统实例进程",
                "底层连接 GIS 数据库"
              ],
              "svg": "<svg viewBox=\"0 0 740 220\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"16\" y=\"76\" width=\"90\" height=\"62\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"61\" y=\"112\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\">浏览器</text>\n  <rect x=\"136\" y=\"76\" width=\"100\" height=\"62\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"186\" y=\"112\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\">Web 服务器</text>\n  <rect x=\"296\" y=\"34\" width=\"136\" height=\"148\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/>\n  <text x=\"364\" y=\"58\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#9a3412\">应用服务器</text>\n  <rect x=\"312\" y=\"72\" width=\"104\" height=\"40\" rx=\"6\" fill=\"#fff\" stroke=\"#ea580c\"/><text x=\"364\" y=\"97\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">应用网关</text>\n  <rect x=\"312\" y=\"126\" width=\"104\" height=\"40\" rx=\"6\" fill=\"#fff\" stroke=\"#ea580c\"/><text x=\"364\" y=\"151\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">监控调度程序</text>\n\n  <rect x=\"494\" y=\"20\" width=\"124\" height=\"176\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n  <text x=\"556\" y=\"42\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#991b1b\">GIS 服务器</text>\n  <rect x=\"506\" y=\"54\" width=\"100\" height=\"36\" rx=\"5\" fill=\"#fff\" stroke=\"#dc2626\"/><text x=\"556\" y=\"77\" text-anchor=\"middle\" font-size=\"12\">GIS 桌面系统 1</text>\n  <rect x=\"506\" y=\"100\" width=\"100\" height=\"36\" rx=\"5\" fill=\"#fff\" stroke=\"#dc2626\"/><text x=\"556\" y=\"123\" text-anchor=\"middle\" font-size=\"12\">GIS 桌面系统 2</text>\n  <rect x=\"506\" y=\"146\" width=\"100\" height=\"36\" rx=\"5\" fill=\"#fff\" stroke=\"#dc2626\"/><text x=\"556\" y=\"169\" text-anchor=\"middle\" font-size=\"12\">GIS 桌面系统 N</text>\n\n  <rect x=\"642\" y=\"76\" width=\"84\" height=\"62\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"684\" y=\"112\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\">GIS 数据库</text>\n\n  <line x1=\"106\" y1=\"107\" x2=\"136\" y2=\"107\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <line x1=\"236\" y1=\"107\" x2=\"296\" y2=\"107\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"266\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">CGI/ISAPI</text>\n  <line x1=\"432\" y1=\"107\" x2=\"494\" y2=\"107\" stroke=\"#334155\" stroke-width=\"2\"/><text x=\"463\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">OLE/TCP</text>\n  <line x1=\"618\" y1=\"107\" x2=\"642\" y2=\"107\" stroke=\"#334155\" stroke-width=\"2\"/>\n</svg>"
            },
            {
              "id": "d_applet",
              "rank": "必掌握",
              "slide": "S059",
              "title": "基于 Java Applet 的网络 GIS 体系结构图",
              "tip": "录音2 08:18：要求会绘制！把 Java Applet 换 ActiveX 就是 S061",
              "checklist": [
                "客户机框：Web 浏览器 + GIS Java Applet（操作、分析、数据显示）",
                "中间 Internet：上行“GIS 数据对象请求”→ / 下行←“GIS Java Applet 及数据文件”",
                "服务器端框：WWW 服务器（存放 Applet 代码与数据文件）"
              ],
              "svg": "<svg viewBox=\"0 0 740 210\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs><marker id=\"arr5\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs>\n  <rect x=\"20\" y=\"24\" width=\"230\" height=\"162\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"135\" y=\"48\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e40af\">客户机 (Client)</text>\n  <rect x=\"40\" y=\"64\" width=\"190\" height=\"40\" rx=\"8\" fill=\"#fff\" stroke=\"#3b82f6\"/><text x=\"135\" y=\"89\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\">Web 浏览器</text>\n  <rect x=\"40\" y=\"114\" width=\"190\" height=\"58\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"135\" y=\"138\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#166534\">GIS Java Applet</text><text x=\"135\" y=\"158\" text-anchor=\"middle\" font-size=\"11\" fill=\"#15803d\">GIS 操作、分析、数据显示</text>\n\n  <line x1=\"252\" y1=\"86\" x2=\"496\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#arr5)\"/>\n  <text x=\"374\" y=\"74\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#1d4ed8\">GIS 数据对象请求 (Internet)</text>\n\n  <line x1=\"496\" y1=\"138\" x2=\"252\" y2=\"138\" stroke=\"#059669\" stroke-width=\"2.2\" marker-end=\"url(#arr5)\"/>\n  <text x=\"374\" y=\"158\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#047857\">下载 GIS Java Applet 及数据文件</text>\n\n  <rect x=\"500\" y=\"24\" width=\"220\" height=\"162\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"610\" y=\"48\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#92400e\">服务器端 (Server)</text>\n  <rect x=\"524\" y=\"76\" width=\"172\" height=\"82\" rx=\"8\" fill=\"#fff\" stroke=\"#d97706\"/>\n  <text x=\"610\" y=\"110\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\">WWW 服务器</text>\n  <text x=\"610\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">&lt;APPLET&gt; 代码 + 空间数据</text>\n</svg>"
            },
            {
              "id": "d_ws_stack",
              "rank": "必掌握",
              "slide": "S097–S104",
              "title": "Web 服务 6 层协议栈（含纵贯 QoS 框）",
              "tip": "录音2 24:05：“要记一下！” 最简基础协议栈 = HTTP + SOAP + WSDL",
              "checklist": [
                "6 层自下而上：网络 → 基于 XML 消息 → 服务描述 → 服务发布 → 服务发现 → 服务流/组合",
                "对应协议：HTTP、SOAP、WSDL、UDDI、WSFL",
                "最右侧纵贯全栈竖框：【安全、管理、服务质量】"
              ],
              "svg": "<svg viewBox=\"0 0 640 310\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g font-size=\"14\">\n    <rect x=\"40\" y=\"18\" width=\"104\" height=\"42\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"92\" y=\"44\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#92400e\">WSFL</text>\n    <rect x=\"156\" y=\"18\" width=\"330\" height=\"42\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#2563eb\"/><text x=\"321\" y=\"44\" text-anchor=\"middle\" font-weight=\"bold\">服务组合层（服务流）</text>\n\n    <rect x=\"40\" y=\"66\" width=\"104\" height=\"88\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"92\" y=\"116\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#92400e\">UDDI</text>\n    <rect x=\"156\" y=\"66\" width=\"330\" height=\"40\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#2563eb\"/><text x=\"321\" y=\"91\" text-anchor=\"middle\" font-weight=\"bold\">服务发现层（服务发现）</text>\n    <rect x=\"156\" y=\"114\" width=\"330\" height=\"40\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#2563eb\"/><text x=\"321\" y=\"139\" text-anchor=\"middle\" font-weight=\"bold\">服务发布层（服务发布）</text>\n\n    <rect x=\"40\" y=\"162\" width=\"104\" height=\"40\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"92\" y=\"187\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#166534\">WSDL</text>\n    <rect x=\"156\" y=\"162\" width=\"330\" height=\"40\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"321\" y=\"187\" text-anchor=\"middle\" font-weight=\"bold\">服务描述层（基础栈）</text>\n\n    <rect x=\"40\" y=\"208\" width=\"104\" height=\"40\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"92\" y=\"233\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#166534\">SOAP</text>\n    <rect x=\"156\" y=\"208\" width=\"330\" height=\"40\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"321\" y=\"233\" text-anchor=\"middle\" font-weight=\"bold\">基于 XML 的消息层（基础栈）</text>\n\n    <rect x=\"40\" y=\"254\" width=\"104\" height=\"40\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"92\" y=\"279\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#166534\">HTTP</text>\n    <rect x=\"156\" y=\"254\" width=\"330\" height=\"40\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"321\" y=\"279\" text-anchor=\"middle\" font-weight=\"bold\">网络层（基础栈）</text>\n\n    <rect x=\"502\" y=\"18\" width=\"96\" height=\"276\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n    <text x=\"550\" y=\"110\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#991b1b\">安全</text>\n    <text x=\"550\" y=\"156\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#991b1b\">管理</text>\n    <text x=\"550\" y=\"202\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#991b1b\">服务质量</text>\n  </g>\n</svg>"
            },
            {
              "id": "d_cloud",
              "rank": "综合加分",
              "slide": "S156",
              "title": "云 GIS 五层构建框架图",
              "tip": "录音3 03:04：熟悉五层名称与内部模块，综合题套用极其出彩",
              "checklist": [
                "5. 云 GIS 服务：服务注册 | 服务查找 | 服务访问 | 服务接口",
                "4. 云 GIS 管理：身份认证 | 使用计费 | 应用环境配置 | 安全防护",
                "3. 云计算平台：GIS 任务分配 | 负载均衡 | 虚拟映像调度",
                "2. 虚拟化资源：GIS 云数据 | 计算资源 | 存储资源 | 网络资源",
                "1. 硬件基础设施：计算机 | 网络资源 | 服务器 | 存储器"
              ],
              "svg": "<svg viewBox=\"0 0 740 340\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g font-size=\"13\">\n    <rect x=\"20\" y=\"12\" width=\"700\" height=\"56\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <text x=\"370\" y=\"30\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1e40af\">5. 云 GIS 服务层</text>\n    <text x=\"370\" y=\"54\" text-anchor=\"middle\" fill=\"#1e293b\">[ 服务注册 ]   [ 服务查找 ]   [ 服务访问 ]   [ 服务接口 ]</text>\n\n    <rect x=\"20\" y=\"76\" width=\"700\" height=\"56\" rx=\"10\" fill=\"#fce7f3\" stroke=\"#db2777\" stroke-width=\"1.8\"/>\n    <text x=\"370\" y=\"94\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#9d174d\">4. 云 GIS 管理中间件层</text>\n    <text x=\"370\" y=\"118\" text-anchor=\"middle\" fill=\"#1e293b\">[ 身份认证 ]   [ 使用计费 ]   [ 应用环境配置 ]   [ 安全防护 ]</text>\n\n    <rect x=\"20\" y=\"140\" width=\"700\" height=\"56\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <text x=\"370\" y=\"158\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#166534\">3. 云计算平台任务管理调度层</text>\n    <text x=\"370\" y=\"182\" text-anchor=\"middle\" fill=\"#1e293b\">[ GIS 任务分配 ]      [ 负载均衡 ]      [ 虚拟映像调度 ]      (GML 互操作)</text>\n\n    <rect x=\"20\" y=\"204\" width=\"700\" height=\"56\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <text x=\"370\" y=\"222\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#92400e\">2. 虚拟化资源层</text>\n    <text x=\"370\" y=\"246\" text-anchor=\"middle\" fill=\"#1e293b\">[ GIS 云数据 ]   [ 计算资源 ]   [ 存储资源 ]   [ 网络资源 ]</text>\n\n    <rect x=\"20\" y=\"268\" width=\"700\" height=\"56\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#475569\" stroke-width=\"1.8\"/>\n    <text x=\"370\" y=\"286\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1e293b\">1. 硬件基础设施层</text>\n    <text x=\"370\" y=\"310\" text-anchor=\"middle\" fill=\"#334155\">[ 计算机 ]   [ 网络资源 ]   [ 服务器 ]   [ 存储器 ]</text>\n  </g>\n</svg>"
            }
          ]
        }
      ]
    },
    {
      "id": "tables",
      "label": "对比表·公式·避坑",
      "icon": "📊",
      "blocks": [
        {
          "type": "callout",
          "tone": "danger",
          "title": "PPT 原文笔误/口径差异避坑（防选择题与名词解释失分）",
          "items": [
            "**S128 上/下行写反**：PPT 误写“上行(S→C)/下行(C→S)”，实际应为 **上行 = 终端→基站(C→S)**、**下行 = 基站→终端(S→C)**（S147/S149 正确）。",
            "**S021 vs S097/S122 工作流协议**：S021 写 `BPEL`，S097/S122 写 `WSFL`；答协议栈首选 **WSFL**，可括号补 BPEL。",
            "**S118 vs S120 OGC 技术架构图**：S118 右下角误标“数据服务”，S120 已修正为 **“应用服务”**（服务链接/CTS/地理编码/地名辞典）。",
            "**S024 vs S109 UDDI 词序差异**：`S024` 写 `Universal Discovery Description and Integration`，`S109` 中文写“统一描述、发现与集成”。",
            "**S149 E-OTD 的 RTD 口径**：`[PPT原文 S149]` 写 RTD=“两个基站之间的**距离差**而引起的时间差”；`[AI技术核注]` 严格通信规范中 RTD 指两基站本身时钟/同步偏差引起的时间差——考试请稳稳先写 PPT 原句。",
            "**S112 演讲备注 + S064 桌面扩展误写**：`S064` 把桌面扩展写成 `ISAPI`（实际 `S053` 为 `CGI、ISAPI`）；`S112` 演讲备注补充了 `.NET remoting` 与 `TCP-RPC`。"
          ]
        },
        {
          "type": "formulaSheet",
          "title": "核心公式与定义方程速查",
          "items": [
            {
              "id": "f_arch",
              "name": "软件体系结构核心方程",
              "tag": "S027 · 第3章必考",
              "formula": "软件体系结构 = 构件 + 关系 + 约束",
              "vars": [
                {
                  "sym": "构件",
                  "desc": "系统由哪些部分构成（如功能模块、数据表）"
                },
                {
                  "sym": "关系",
                  "desc": "构件之间的交互关系（如 RPC 远程过程调用、共享内存）"
                },
                {
                  "sym": "约束",
                  "desc": "构件及关系的限制条件（如互斥、依赖、安全性）"
                }
              ],
              "condition": "具有不同基本构件类型及关系类型的软件体系结构，称为具有不同风格的软件体系结构。"
            },
            {
              "id": "f_eotd",
              "name": "E-OTD 增强观测时间差定位关系式",
              "tag": "S149 · 第7章必考",
              "formula": "OTD = GTD + RTD",
              "vars": [
                {
                  "sym": "OTD",
                  "desc": "观测时间差：移动终端观察到的两个基站信号的接收时间差"
                },
                {
                  "sym": "GTD",
                  "desc": "地理位置时间差：两个基站到移动终端由距离导致的传输时间差"
                },
                {
                  "sym": "RTD",
                  "desc": "真实时间差：[PPT原文 S149] 写“两个基站之间的距离差而引起的时间差”；[AI技术核注] 严格通信规范指两基站本身时钟/同步偏差引起的时间差（考场优先按 PPT 原文作答）"
                }
              ],
              "condition": "用于下行链路、利用移动终端切换过程中的伪同步机制，测不少于两条双曲线求交点。"
            }
          ]
        },
        {
          "type": "compareTable",
          "title": "表 1：第 4 章各类网络 GIS 构造模式四维全景对比（S064–S067）",
          "note": "支持点击右上角「遮盖自测」，把关键结论列遮住抽查自己！",
          "maskableCols": [
            3,
            4,
            5,
            6,
            7
          ],
          "headers": [
            "构造模式",
            "分类",
            "核心特征",
            "主要优点",
            "主要缺点",
            "总体执行",
            "本地数据",
            "移植/安全"
          ],
          "rows": [
            [
              "CGI",
              "服务端",
              "脚本/EXE，回传 GIF/JPEG",
              "客户端极小、利用现有服务器资源",
              "静态图，网络/服务器负担重，每请求启新进程",
              "一般",
              "否",
              "很好/很好"
            ],
            [
              "Server API",
              "服务端",
              "DLL 常驻内存 (ISAPI)",
              "速度比 CGI 快得多",
              "依附特定服务器(IIS/Windows)",
              "—",
              "否",
              "差/较高"
            ],
            [
              "ASP",
              "服务端",
              ".asp + ActiveX 组件",
              "性能较高、二次开发容易",
              "仅限 Windows，无法跨平台",
              "一般",
              "否",
              "差/很好"
            ],
            [
              "GIS 桌面扩展",
              "服务端",
              "监控调度+多桌面进程",
              "瘦客、复用老成果和数据",
              "资源消耗最大，交互极差（考过！）",
              "好",
              "否",
              "差/很好"
            ],
            [
              "Plug-in",
              "客户端",
              "需预装插件 (MapGuide)",
              "速度快、服务器/网络负担轻",
              "平台/数据类型相关，难更新",
              "好",
              "是",
              "差/一般"
            ],
            [
              "Java Applet",
              "客户端",
              "<APPLET> 运行时下载",
              "跨平台、服务器/网络负担轻",
              "大型分析弱、大矢量传输慢",
              "好/很好",
              "否",
              "好/好"
            ],
            [
              "ActiveX 控件",
              "客户端",
              "<OBJECT> 支持 OLE",
              "速度快、OLE 更通用灵活",
              "需下载占盘、平台/浏览器相关",
              "好/很好",
              "是",
              "一般/一般"
            ],
            [
              "J2EE",
              "并重",
              "Web容器 + EJB容器",
              "跨平台、总体最优",
              "对服务器性能要求较高",
              "最好",
              "是",
              "好/好"
            ]
          ]
        },
        {
          "type": "compareTable",
          "title": "表 2：移动通信网 4 大定位技术终极对比（S145–S149 🔴 必背）",
          "note": "高频简答/选择：遮住“原理/优点/缺点”三列盲背一遍最有效！",
          "maskableCols": [
            1,
            2,
            3,
            4
          ],
          "headers": [
            "技术",
            "英文全称 & 中文名",
            "链路与几何原理",
            "优点",
            "缺点"
          ],
          "rows": [
            [
              "COO",
              "Cell of Origin（起源蜂窝小区）",
              "采集所在基站 Cell-ID",
              "简单、成本低、响应快、应用最广",
              "难保证定位精度"
            ],
            [
              "AOA",
              "Angle of Arrival（信号到达角度）",
              "2 基站来波方向反向延长线交会",
              "话音信道可用、不需高精度同步、稀疏区精度高",
              "多径效应误差大、对距离敏感、市区困难"
            ],
            [
              "TOA",
              "Time of Arrival（信号到达时间）",
              "上行测到 3 基站时间→3 圆交点",
              "直观、精度较高、不改终端",
              "需终端与基站精确时钟同步(不适用GSM)、改基站、怕多径"
            ],
            [
              "TDOA",
              "Time Difference of Arrival（到达时间差）",
              "上行时间差，3 基站 4 次测→2 双曲线交点",
              "不需绝对同步、不改终端、多网通用、精度高",
              "必须改造基站、受多径干扰大"
            ],
            [
              "E-OTD",
              "Enhanced Observed Time Difference",
              "下行伪同步观测时间差→≥2 双曲线；OTD=GTD+RTD",
              "终端测下行，适合 GSM 改进",
              "需伪同步与网络辅助"
            ]
          ]
        },
        {
          "type": "compareTable",
          "title": "表 3：C/S vs B/S vs 混合模式（S029–S042）",
          "maskableCols": [
            1,
            2,
            3
          ],
          "headers": [
            "维度",
            "C/S（客户机/服务器）",
            "B/S（浏览器/服务器）",
            "C/S + B/S 混合模式"
          ],
          "rows": [
            [
              "客户端要求",
              "需安装完整专用 GIS 软件，维护升级难",
              "仅需通用 WWW 浏览器，基本免维护",
              "内网专业端用 C/S，外网公众用 B/S"
            ],
            [
              "逻辑与安全",
              "任务两端分配，点对点安全性较好",
              "主逻辑在服务端，便于网上信息发布",
              "内外网物理逻辑隔离，企业级首选模式"
            ],
            [
              "优势场景",
              "交互强、响应快、利于处理大数据量",
              "跨平台好、用户群扩展容易",
              "优势互补，综合题架构万能答案"
            ]
          ]
        },
        {
          "type": "compareTable",
          "title": "表 4：飞书录音高频误转写纠偏速查",
          "maskableCols": [],
          "headers": [
            "录音误转写",
            "真实术语（按 PPT 原文）",
            "录音误转写",
            "真实术语（按 PPT 原文）"
          ],
          "rows": [
            [
              "DNS / DS / ES",
              "GIS / Web GIS / 桌面 GIS",
              "CDI / CPI / CI 程序",
              "CGI（通用网关接口）"
            ],
            [
              "DV / 方法 / 流量选择代理",
              "DCOM / CORBA / ORB",
              "六个定义语言 / RIB / IOP",
              "IDL / ORB / IIOP"
            ],
            [
              "Event / 微服务 / 外部服务",
              "Web 服务 (Web Service)",
              "关键信息论服务 / OBC",
              "空间信息 Web 服务 / OGC"
            ],
            [
              "UDS / UMLS / CU",
              "LBS / 移动 GIS / COO",
              "利息服务 / 账户信息更新",
              "地理信息服务 / 道路信息更新"
            ]
          ]
        }
      ]
    },
    {
      "id": "exam",
      "label": "综合题模板与模拟卷",
      "icon": "📝",
      "blocks": [
        {
          "type": "timeline",
          "title": "万能综合题 5 步答题骨架（对标课堂测试题 + 录音3 04:04 讲评）",
          "subtitle": "核心禁区：绝不能只写土木施工或纯算法，必须紧扣「地理信息服务」闭环视角！",
          "steps": [
            {
              "step": "01",
              "title": "问题定义（从题干提炼服务目标）",
              "tag": "2 分锚点",
              "desc": "点明现实痛点，明确要构建「采集—建模—决策—更新—发布」闭环的地理信息服务系统，区分专业管理端与社会公众端需求。",
              "example": "道路破损题：解决路面破损威胁安全问题，面向养护部门（规划施工）与公众（导航避障）提供实时路网服务。"
            },
            {
              "step": "02",
              "title": "系统体系架构选型",
              "tag": "2 分锚点",
              "desc": "首选 C/S + B/S 混合模式 + 移动 GIS 三层架构（表示/逻辑/数据层）；若题干强调高并发、多部门共享，叠加云 GIS 五层架构。",
              "example": "巡检人员用移动 GIS 终端采集，养护中心用 C/S 专业端（如 QGIS）质检编辑，公众用 B/S 浏览器/导航 App 查询。"
            },
            {
              "step": "03",
              "title": "多源测绘与数据获取工具",
              "tag": "3 分锚点",
              "desc": "按“天—空—地—人”组合：高分卫星遥感（DOM）+ 无人机航拍 + 车载/地面传感器 + 移动终端（GPS/北斗）+ 市民 VGI 众包上报。",
              "example": "高分影像大范围普查 + 无人机厘米级精细航拍 + 巡检车裂缝检测 + 移动终端核查 + 导航 VGI 众包上报坑槽。"
            },
            {
              "step": "04",
              "title": "数据处理与地理建模过程",
              "tag": "3 分锚点",
              "desc": "预处理（辐射/几何校正、真正重投影统一至 EPSG:4326）→ 目标识别与加权分级 → 空间分析建模（拓扑路网 / 缓冲区 / DEM 淹没 / Dijkstra 或 VRP 最优路径）→ 封装为 WPS/REST 服务。",
              "example": "按面积/深度/车流量加权评级筛选严重破损 → 缓冲区划定路障封闭路段 → Dijkstra/VRP 规划养护车队最优维修路线。"
            },
            {
              "step": "05",
              "title": "数据库事务更新、OGC 服务发布与工作流图",
              "tag": "5 分锚点",
              "desc": "空间数据库事务更新（原子性/并发控制/元数据/适当冗余）→ GeoServer 发布 WMS/WMTS（栅格态势）、WFS（矢量 GeoJSON/GML）与 RESTful API → GetCapabilities/GetFeature 校验 + UDDI/OGC-Catalog 注册 → 必画闭环工作流程图！",
              "example": "验收照片回传触发事务更新 status 字段与移除路障 → GeoServer 刷新 WMS/WFS 图层 → 实时推送导航端。"
            }
          ]
        },
        {
          "type": "quizEngine",
          "title": "《地理信息服务》高还原期末模拟卷",
          "subtitle": "严格还原 5 选择 + 4 名词 + 5 简答 + 2 综合；选择题自动判分，主观题支持自评打分自动算总分",
          "durationMin": 90,
          "sections": [
            {
              "title": "一、单项选择题（共 5 题，每题 2 分，共 10 分）",
              "type": "single",
              "pointsEach": 2,
              "questions": [
                {
                  "q": "1. 关于 Web GIS 与 Network GIS 的关系，下列说法【错误】的是（　　）。",
                  "opts": [
                    "A. Web GIS 属于 Network GIS 的范畴，是其在 Web 环境下的具体体现",
                    "B. Network GIS 的网络环境仅限于因特网，不包含局域网与无线网",
                    "C. Web GIS 主要基于 HTTP/HTTPS 协议，而 Network GIS 支持 TCP/IP、FTP、Sockets 等广泛协议",
                    "D. Network GIS 包含 Web GIS 和 Mobile GIS 等形态"
                  ],
                  "ans": 1,
                  "exp": "解析（S003）：Network GIS 的网络环境既可以是因特网和无线网，也可以是局域网、城域网和广域网。"
                },
                {
                  "q": "2. 在 CORBA 体系三大组成部分中，使 CORBA 实现“语言无关”的是（　　）。",
                  "opts": [
                    "A. ORB（对象请求代理）",
                    "B. IDL（接口定义语言）",
                    "C. IIOP（互联网对象需求中介协议）",
                    "D. OMA（对象管理体系结构）"
                  ],
                  "ans": 1,
                  "exp": "解析（S014–S015）：IDL 实现【语言无关】，ORB 实现【平台无关】，IIOP 实现跨网络互操作。"
                },
                {
                  "q": "3. 根据第 4 章构造模式对比，同时满足“总体执行能力评价最好”且“支持访问本地数据”的是（　　）。",
                  "opts": [
                    "A. 基于 CGI 的网络 GIS",
                    "B. 基于 GIS 桌面扩展的网络 GIS",
                    "C. 基于 Java Applet 的网络 GIS",
                    "D. 基于 J2EE 的网络 GIS"
                  ],
                  "ans": 3,
                  "exp": "解析（S066–S067）：总体执行能力“最好”的只有 J2EE；支持访问本地数据的只有 Plug-in、ActiveX、J2EE（Applet 为否）。"
                },
                {
                  "q": "4. 关于 Web 服务协议栈与 OGC 互操作协议栈，下列说法【正确】的是（　　）。",
                  "opts": [
                    "A. HTTP、SOAP、UDDI 构成了最简单的基础 Web 服务协议栈",
                    "B. SOAP 消息由必须的 Header 和可选的 Envelope、Body 组成",
                    "C. OGC 互操作协议栈中，GML、OGC-WKT/WKB 位于“数据格式、模式和语义”层",
                    "D. WMS、WFS、WCS 位于 OGC 互操作协议栈的“服务发现”层"
                  ],
                  "ans": 2,
                  "exp": "解析：基础栈=HTTP+SOAP+WSDL(S101)；SOAP=必须Envelope+可选Header+必须Body(S107)；WMS/WFS/WCS在“服务(接口与实现)”层(S122)。"
                },
                {
                  "q": "5. 观测【下行链路】不同基站信号到达移动终端的传播时间差，且满足 OTD = GTD + RTD 的定位技术是（　　）。",
                  "opts": [
                    "A. COO",
                    "B. AOA",
                    "C. TDOA",
                    "D. E-OTD"
                  ],
                  "ans": 3,
                  "exp": "解析（S149）：E-OTD（增强观测时间差）观测下行链路，满足 OTD = GTD + RTD；TOA/TDOA 为上行链路。"
                }
              ]
            },
            {
              "title": "二、名词解释（共 4 题，每题 5 分，共 20 分）",
              "type": "subjective",
              "pointsEach": 5,
              "questions": [
                {
                  "q": "1. RESTful Service",
                  "ans": "全称 Representational State Transfer（表述性状态转移）[1分]；不是协议或标准，而是针对分布式系统的软件架构风格（一组约束条件和原则）[2分]；只使用 HTTP（及 XML/JSON）通信，以系统资源为中心传输资源状态，满足约束的设计即 RESTful [2分]。"
                },
                {
                  "q": "2. WSDL",
                  "ans": "全称 Web Services Description Language（网络服务描述语言）[1分]；W3C 通过、基于 XML Schema 描述服务接口的规范 [1.5分]；将 Web 服务描述为可消息交换的服务访问点集合，提供可机器识别的 SDK 文档（说明做什么、如何调用、在何地及参数返回值）[2.5分]。"
                },
                {
                  "q": "3. 空间数据互操作",
                  "ans": "在不同的空间数据集合之间采用能够相互转换的格式 [1.5分]，建立在相同的数据模型之上 [1.5分]，对同类空间实体采用相同的表达方法、相同的坐标系统和相同的符号系统 [2分]。"
                },
                {
                  "q": "4. VGI（志愿式地理信息）",
                  "ans": "全称 Volunteered Geographic Information [1分]；特指非专业数据生产部门的人员创建的地理空间数据 [2.5分]；用于全球观测、应急管理、公众参与、空间信息采集、地图更新、智慧城市等（如高德导航众包路况）[1.5分]。"
                }
              ]
            },
            {
              "title": "三、简答题（共 5 题，每题 8 分，共 40 分）",
              "type": "subjective",
              "pointsEach": 8,
              "questions": [
                {
                  "q": "1. 画出 GIS、网络 GIS、Web GIS、Mobile GIS、桌面 GIS 与嵌入式 GIS 联系图，并简述 WWW 五大要素与三大技术。",
                  "ans": "① 画图（4分）：标全广义GIS、桌面/狭义GIS、网络GIS、交叉处“以桌面GIS为终端的网络GIS”、Web GIS、Mobile GIS、嵌入式GIS（见必画图 S005）；② 五大要素（2分）：URL、HTTP、HTML(及XML)、Web服务器、Web浏览器；③ 三大技术（2分）：资源标识机制(URL)、应用协议(HTTP)、数据格式(HTML和XML)。"
                },
                {
                  "q": "2. 画出基于 CGI 的网络 GIS 体系结构与工作流程图，说明 4 步流程及优缺点。",
                  "ans": "① 画图（2.5分）：WWW浏览器 ↔ Internet(URL请求/传输结果) ↔ WWW(HTTP)服务器 ↔ CGI Script ↔ GIS服务器；② 4步流程（1.5分）：发URL请求→CGI转发→GIS处理生成GIF/JPEG→返回显示；③ 优势（2分）：客户端小、大型分析强、利用现有资源、客户端跨平台；④ 劣势（2分）：网络负担重、服务器负担重、同步多请求(每请求启新进程)、静态图像不可漫游缩放选地物、界面受浏览器限制。"
                },
                {
                  "q": "3. 分别简述分布式空间数据特点与分布式空间数据库特点，并写出 4 种异构数据共享与互操作方式。",
                  "ans": "① 空间数据特点（2.5分）：地域分布(平面+垂直)、多源(格式不同)、异质(存储方式不同)、异构(OS/硬件/中间件不同)、特定用户显示界面；② 空间数据库特点（3分）：分层控制、数据独立性(逻辑/物理/分布)、适当数据冗余、复杂物理结构与存取效率、完整性/可恢复性/并发控制(事务原子性)；③ 4种方式（2.5分）：数据格式转换与直接访问、GIS数据互操作(OGC倡导)、基于GML共享、网格与数据网络。"
                },
                {
                  "q": "4. 画出 Web 服务（SOA）模型图，简述三种基本操作及“什么情况用、什么情况不用”。",
                  "ans": "① 画图（2.5分）：服务提供者、服务请求者、服务注册库 + 发布(WSDL/UDDI)、查找(WSDL/UDDI)、绑定(SOAP或REST)；② 三操作（2.5分）：发布、查找(设计阶段取接口描述/运行阶段取绑定定位)、绑定；③ 用与不用（3分）：适合=重用代码同时重用实时更新的数据、多应用门户集成；不宜=单机应用程序(用本地API/COM)、局域网同构应用程序(用DCOM/TCP-RPC)。"
                },
                {
                  "q": "5. 画出移动 GIS 三层体系结构图，对比 COO、AOA、TOA/TDOA 的基本原理与主要优缺点。",
                  "ans": "① 画图（3分）：表示层(移动终端→无线网络→无线网关) ↔ Internet/Intranet ↔ 逻辑层(Web服务器+GIS应用服务器) ↔ 数据层(数据服务器)；② 定位对比（5分）：COO(Cell-ID，简单快成本低/精度差)、AOA(2基站方向反向延长线交会，稀疏区好/怕多径市区难)、TOA(上行3基站3圆交点，不改终端/需精确时钟同步不适用GSM)、TDOA(上行3基站4次测2双曲线，不改终端不需绝对同步/改基站怕多径)。"
                }
              ]
            },
            {
              "title": "四、综合应用题（共 2 题，每题 15 分，共 30 分）",
              "type": "subjective",
              "pointsEach": 15,
              "questions": [
                {
                  "q": "1. 城市道路路面破损监测、维修路线规划、数据库更新与最新路网发布（对标课堂测试题）。要求包含问题定义、测绘工具选择、地理建模过程、工作流程设计。",
                  "ans": "① 问题定义紧扣地理信息服务闭环（2分）；② 架构合理：C/S+B/S混合+移动GIS三层（2分）；③ 获取与破损建模：遥感/无人机/车载/移动终端/VGI + 重投影EPSG:4326 + 识别加权评级（3分）；④ 路线建模：拓扑路网 + 路障缓冲封闭 + Dijkstra/VRP规划与服务封装（3分）；⑤ 更新发布：空间数据库事务更新 + 元数据/冗余 + GeoServer发布WMS/WMTS/WFS与GetCapabilities/GetFeature校验（3分）；⑥ 闭环工作流程图（2分）。"
                },
                {
                  "q": "2. 面向公众的“云 + 移动”城市暴雨内涝积水预警地理信息服务平台设计（要求结合云 GIS 五层架构、OGC 互操作、LBS/VGI 及混合架构）。",
                  "ans": "① 云GIS优势≥4条（弹性伸缩抗高峰并发、按需付费、即拿即用、免运维、集中管理云数据）+ 自下而上五层架构（硬件→虚拟化→任务调度/负载均衡/GML→云管理认证计费安全→云服务）（5分）；② 多源采集（水位传感器+气象雷达+交警终端+市民VGI/LBS）+ DEM汇流淹没模拟 + 阻断路网绕行规划（4分）；③ OGC标准互操作（GML+8层协议栈破部门壁垒）+ WMS/WFS发布与UDDI/OGC-Catalog注册 + 混合端推送与整体架构流程图（6分）。"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "audit",
      "label": "防漏审计",
      "icon": "🔍",
      "blocks": [
        {
          "type": "heroStats",
          "title": "PPT 158 页全量防漏审计账本",
          "subtitle": "用 Python 实测解析 复习20261218.pptx 真实放映顺序，消除「怕漏考点 / 黑箱加戏」焦虑",
          "stats": [
            {
              "label": "总核查页数",
              "value": "158 页",
              "note": "含图 16 页 · 含演讲备注 2 页 · 0 遗漏"
            },
            {
              "label": "🔴 必考收录",
              "value": "88 页",
              "note": "占比 55.7%（录音点名/必画/考过）"
            },
            {
              "label": "🟡 理解收录",
              "value": "52 页",
              "note": "占比 32.9%（选择与辅助采分）"
            },
            {
              "label": "⚪ 略过/了解",
              "value": "18 页",
              "note": "占比 11.4%（精简保留防突袭）"
            }
          ],
          "tips": [
            "排除红线：原始资料/录音4.txt 明确不考，全程未读取、未纳入、未混入。",
            "原 PPT 跳号说明：原件由多讲合并而成，本身缺 2.1/2.3/2.6、3.3.1/3.3.4、4.9正文、5.4.1/5.4.3、6.4.2/6.4.3/6.5、第7章 1.2/3、云计算 4.1–4.2，非本复习包漏页。"
          ]
        },
        {
          "type": "callout",
          "tone": "warn",
          "title": "本次审计实测查出的 12 项漏点与口径纠偏（已全部直接补正进本工作台）",
          "items": [
            "**#1 [关键纠偏] S149 RTD 口径**：旧版误仅写“时钟偏差”；已按 PPT 原文“距离差引起的时间差”双轨补正并附 `[AI技术核注]`。",
            "**#2 S024 vs S109 UDDI 词序差异**：`Discovery Description` vs “描述、发现与集成”，已补注 `c2_3` / `a8` / `tables`。",
            "**#3 S013 image1 CORBA 节点**：已补客户 IDL 存根、动态调用、接口储存库、静态调用、动态框架调用、对象适配器、实现储存库、IIOP 内核。",
            "**#4 S042 image3 混合模式图**：已补防火墙隔离 B/S 授权用户（Web+地图服）与 C/S 终端直连中心库。",
            "**#5 S049 / S051 / S055 构造细节**：已补 ISAPI 同构替换、ASP 内部 3 组件（GIS/管理/用户组件）、Plug-in 3 模块与有/无加载分支。",
            "**#6 S063 J2EE 节点**：已补 3 类客户端、服务连接层、5 项通用服务与分布式地理信息服务适配器。",
            "**#7 S073 / S077 背景与问题**：已补空间库 70 年代起源及传统库缺陷、分布式 GIS 2 大现存问题。",
            "**#8 S078 互操作右列方法**：已补 5 层对应的资源描述目录/转换标准/分布式对象/语义转换/政策文化价值。",
            "**#9 S085–S086 关键技术机制**：已区分数据服务（查元库定向请求）vs 空间数据搜索（全站广播汇总）+ 数据中转。",
            "**#10 S096 / S098 / S102 / S104**：已补旧版完全漏收的 5 项开发需求、`SMTP/FTP`、直接发 WSDL、企业内/间组合。",
            "**#11 S110 / S112(含演讲备注) / S113 / S114**：已补地址邮编校验、VB/VC+COM、**备注 Win32/WinForm·DCOM·.NET remoting·TCP-RPC**、S113 基本内容(接口+实现)、传感器信息。",
            "**#12 S119 / S121 / S123 / S141 / S143**：已补 OGC 操作流与 3层↔5层映射、底层连接 vs 高层互操作、WAP 网关双组件与 MMSC 代理中继。"
          ]
        },
        {
          "type": "compareTable",
          "title": "S001–S158 全量逐页去向账本（158 行，与 00_PPT逐页防漏审计表.md 100% 同源）",
          "note": "提示：右上角输入 Ctrl+K 可秒搜任意页码（如 S149、S053、S122）快速定位审计结果。",
          "maskableCols": [],
          "headers": [
            "页码",
            "原节号",
            "PPT 原主题（实测红字/图）",
            "去向",
            "工作台映射",
            "出处与裁切理由"
          ],
          "rows": [
            [
              "S001",
              "1.1",
              "Web GIS（Internet GIS）概念",
              "🟡理解收录",
              "c1_1",
              "录音1 00:30 区分概念；名解与选择基础，属 Network GIS 子集"
            ],
            [
              "S002",
              "1.1",
              "Web GIS 6 大特征",
              "🟡理解收录",
              "c1_1",
              "录音1 00:30“特征要了解理解”；HTTP/HTTPS、C/S、分布式、跨平台、超媒体、互操作"
            ],
            [
              "S003",
              "1.1",
              "Network GIS 概念（含 Web/Mobile GIS）",
              "🟡理解收录",
              "c1_1",
              "录音1 00:30；网络范围含局域/城域/广域/无线网（模拟卷选择第1题出处）"
            ],
            [
              "S004",
              "1.1",
              "Network GIS 3 项特征（注：Scokets 笔误）",
              "🟡理解收录",
              "c1_1",
              "录音1 00:30；广泛协议+C/S结合+灵活客户端；已注 PPT Scokets→Sockets"
            ],
            [
              "S005",
              "1.1",
              "广义/网络/Web/Mobile/桌面/嵌入式 GIS 关系图 · 含红字",
              "🔴必考收录",
              "c1_2 / d_s005",
              "录音1 00:30 点名“这个图大家要掌握！”；红字 Mobile GIS"
            ],
            [
              "S006",
              "1.1",
              "网络 GIS 特性（与桌面 GIS 对比）",
              "🔴必考收录",
              "c1_3",
              "录音1 01:28 点名“特性你也会掌握”；大众化、跨平台、多源数据、扩展性"
            ],
            [
              "S007",
              "1.2",
              "网络 GIS 5 大组成",
              "⚪略过/了解",
              "c1_4",
              "录音1 01:28“有五个部分，理解就行”；已完整收入 c1_4 防选择"
            ],
            [
              "S008",
              "1.2",
              "网络 GIS 4 大功能",
              "⚪略过/了解",
              "c1_4",
              "录音1 01:28“具备的功能，理解就行”；已收入 c1_4"
            ],
            [
              "S009",
              "1.3",
              "网络 GIS 7 类应用类型",
              "⚪略过/了解",
              "c1_4",
              "录音1 未展开，属常识背景；7 类全收入 c1_4 供速扫"
            ],
            [
              "S010",
              "1.4",
              "网络 GIS 7 项相关技术总览",
              "⚪略过/了解",
              "c1_5",
              "录音1 02:32 过渡总览页，重点转向 WWW 与分布式对象计算"
            ],
            [
              "S011",
              "1.4",
              "WWW 五大要素与三大基本技术（红字） · 含红字",
              "🔴必考收录",
              "c1_5",
              "录音1 02:32 点名“这个要掌握！”；已注 HTPP→HTTP 笔误"
            ],
            [
              "S012",
              "2.2.1",
              "OMG 的 CORBA 概述（缺 2.1 系原 PPT 跳号） · 含红字",
              "🔴必考收录",
              "c2_1",
              "录音1 02:32 点名必写英文全称+中文名+作用；红字 CORBA"
            ],
            [
              "S013",
              "2.2.2",
              "CORBA 三大组成部分 + 架构图（image1.jpeg） · 含图(1)",
              "🔴必考收录",
              "c2_1",
              "录音1 02:32–04:35 必背 ORB/IDL/IIOP；【本次补漏】已补 image1 存根/适配/储存库节点名"
            ],
            [
              "S014",
              "2.2.2",
              "对象请求代理 ORB（软件总线+4种透明） · 含红字",
              "🔴必考收录",
              "c2_1",
              "录音1 04:35 必理解；红字 4 种透明与平台无关；已注 ORBA→ORB 笔误"
            ],
            [
              "S015",
              "2.2.2",
              "接口定义语言 IDL（描述性语言） · 含红字",
              "🔴必考收录",
              "c2_1",
              "录音1 04:35 必理解；红字 功能描述性语言/编译器/语言无关"
            ],
            [
              "S016",
              "2.2.2",
              "IIOP 与 GIOP 协议关系",
              "🔴必考收录",
              "c2_1",
              "录音1 04:35 必会全称与中文；GIOP 在 TCP/IP 上的实现"
            ],
            [
              "S017",
              "2.2.2",
              "OMA 参考模型图（image2.JPG） · 含图(1)",
              "⚪略过/了解",
              "c2_2",
              "录音1 未单点；已收 c2_2（应用/领域/公共设施→ORB→对象服务）"
            ],
            [
              "S018",
              "2.4",
              "SOA 面向服务体系结构定义（缺 2.3 系原 PPT 跳号）",
              "🔴必考收录",
              "c2_3",
              "录音1 04:35 并入第 6 章；中立接口、独立于硬件/OS/语言"
            ],
            [
              "S019",
              "2.4",
              "SOA 结构图（发布/查找/绑定/服务链）",
              "🔴必考收录",
              "c2_3 / d_soa",
              "录音1 04:35 & 录音2 20:59 合并为必画三角图，已标服务链扩展"
            ],
            [
              "S020",
              "2.5",
              "Web Service 概述",
              "🟡理解收录",
              "c2_3",
              "过渡说明页，SOA 的一种实现；详解见第 6 章 S087–S088"
            ],
            [
              "S021",
              "2.5",
              "Web 服务主流标准 5 堆（注：BPEL）",
              "🟡理解收录",
              "c2_3",
              "【差异标清】S021 写 BPEL/ebRIM，S097/S122 写 WSFL/UDDI，已补安全堆 SSL/HTTP 等"
            ],
            [
              "S022",
              "2.5",
              "SOAP 简单对象访问协议（三要素之一）",
              "🔴必考收录",
              "c2_3 / c6_3",
              "录音1 04:35 必掌握；封装结构/编码规则/RPC 机制；注“传到到”笔误"
            ],
            [
              "S023",
              "2.5",
              "WSDL 网络服务描述语言",
              "🔴必考收录",
              "c2_3 / c6_3",
              "录音1 04:35–06:05 必掌握；做什么/怎么调/在哪、XML Schema"
            ],
            [
              "S024",
              "2.5",
              "UDDI 和 ebRIM（注：英文词序差异） · 含红字",
              "🔴必考收录",
              "c2_3 / c6_3",
              "录音1 06:05 必掌握 UDDI；【本次补漏】补注 S024(Discovery在前)与S109(Description在前)差异"
            ],
            [
              "S025",
              "2.7",
              "RESTful Service（缺 2.6 系原 PPT 跳号） · 含红字",
              "🔴必考收录",
              "c2_4",
              "录音1 06:05 点名“重点内容之一！”；是架构风格非协议"
            ],
            [
              "S026",
              "3.1",
              "四种典型体系结构风格 + Bass 近代定义 · 含红字",
              "🟡理解收录",
              "c3_1",
              "录音1 06:05 末 & 录音2 00:00 提及；管道过滤/事件驱动/层次/C/S"
            ],
            [
              "S027",
              "3.1",
              "软件体系结构三要素公式 + 不同风格定义 · 含红字",
              "🔴必考收录",
              "c3_1 / f_arch",
              "录音2 00:00 必掌握；红字 构件+关系+约束、不同风格"
            ],
            [
              "S028",
              "3.2",
              "网络 GIS 负载分配模式图（瘦客胖服↔胖客瘦服）",
              "🟡理解收录",
              "c3_2",
              "理解三层功能在浏览器与服务器间移动，已补入 c3_2 画面与说明"
            ],
            [
              "S029",
              "3.3",
              "C/S 体系结构定义与优缺点 · 含红字",
              "🔴必考收录",
              "c3_2",
              "录音2 00:53 点名“重点内容”；合理分配降开销，客户端维护难"
            ],
            [
              "S030",
              "3.3",
              "B/S 体系结构定义与特点（注：Ineternet 笔误） · 含红字",
              "🔴必考收录",
              "c3_3",
              "录音2 00:53 点名“重点内容”；主逻辑在服务端"
            ],
            [
              "S031",
              "3.3.2",
              "两层 C/S 结构图（缺 3.3.1 系原 PPT 跳号）",
              "🟡理解收录",
              "c3_2",
              "GUI 客户端↔网络↔服务器（数据库/部分 GIS 功能）"
            ],
            [
              "S032",
              "3.3.2",
              "两层 C/S 特点前 4 条（部署/驱动/视图/迁移） · 含红字",
              "🟡理解收录",
              "c3_2",
              "红字 4 条高成本点，已完整录入 c3_2"
            ],
            [
              "S033",
              "3.3.2",
              "两层 C/S 特点后 3 条（连接/网络/二次开发） · 含红字",
              "🟡理解收录",
              "c3_2",
              "红字 3 条，含 API/组件/控件三层二次开发"
            ],
            [
              "S034",
              "3.3.3",
              "三层 C/S 体系结构图与特点",
              "🔴必考收录",
              "c3_2 / d_cs_bs",
              "录音2 00:53“拆开应用与数据库服务器，要掌握！”"
            ],
            [
              "S035",
              "3.3.5",
              "三层 B/S 体系结构图（缺 3.3.4 系原 PPT 跳号）",
              "🔴必考收录",
              "c3_3 / d_cs_bs",
              "录音2 02:15 重点；浏览器↔Web服↔应用服↔DBMS"
            ],
            [
              "S036",
              "3.3.5",
              "三层 B/S 优缺点 · 含红字",
              "🔴必考收录",
              "c3_3",
              "录音2 02:15 重点；红字 优点/缺点"
            ],
            [
              "S037",
              "3.3.6",
              "N 层 B/S 体系结构图",
              "🔴必考收录",
              "c3_3 / d_cs_bs",
              "录音2 02:15“和微服务传承，要很熟、要掌握！”"
            ],
            [
              "S038",
              "3.3.6",
              "N 层 B/S 特点与缺点 · 含红字",
              "🔴必考收录",
              "c3_3",
              "录音2 02:52 必掌握；含口头补充“不能提供多种服务器并行”"
            ],
            [
              "S039",
              "3.3.7",
              "C/S 模式 5 条优势特征 · 含红字",
              "🟡理解收录",
              "c3_4 / tbl3",
              "录音2 03:26；专业软件/大数据量优选 C/S"
            ],
            [
              "S040",
              "3.3.7",
              "B/S 模式 5 条优势特征 · 含红字",
              "🟡理解收录",
              "c3_4 / tbl3",
              "录音2 03:26；一般外部用户/信息发布优选 B/S"
            ],
            [
              "S041",
              "3.3.8",
              "C/S 和 B/S 混合模式定义与优势",
              "🟡理解收录",
              "c3_4",
              "企业级首选模式，内外网物理逻辑隔离"
            ],
            [
              "S042",
              "3.3.8",
              "混合模式架构图（image3.png） · 含图(1)",
              "🟡理解收录",
              "c3_4",
              "【本次补漏】补记图中防火墙隔离 B/S 授权用户(Web+地图服)与 C/S 系统终端直连中心库"
            ],
            [
              "S043",
              "4.0",
              "第四讲构造模式总览（三大分类 4.1–4.9）",
              "🔴必考收录",
              "c4_1",
              "分类框架必知；注意原 PPT 正文未展开 4.9 .NET"
            ],
            [
              "S044",
              "4.1",
              "CGI 概念（通用网关接口）",
              "🔴必考收录",
              "c4_1",
              "录音2 04:57 必掌握全称、中文与脚本作用"
            ],
            [
              "S045",
              "4.1",
              "CGI 工作流程图（4 步文字+框图） · 含红字",
              "🔴必考收录",
              "c4_1 / d_cgi",
              "录音2 04:57 点名“这个图要会画！” TOP 1 必画"
            ],
            [
              "S046",
              "4.1",
              "CGI 4 大优势 · 含红字",
              "🔴必考收录",
              "c4_1",
              "录音2 05:30“要求大家要掌握”；含客户端跨平台红字"
            ],
            [
              "S047",
              "4.1",
              "CGI 劣势前 2 条（网络/服务器负担） · 含红字",
              "🔴必考收录",
              "c4_1",
              "录音2 05:30 红字必背：每次返回新栅格图"
            ],
            [
              "S048",
              "4.1",
              "CGI 劣势后 3 条（同步多请求/静态图/界面） · 含红字",
              "🔴必考收录",
              "c4_1",
              "录音2 06:48 红字必背：每请求重启新进程"
            ],
            [
              "S049",
              "4.2",
              "Server API（ISAPI）原理与框图 · 含红字",
              "🟡理解收录",
              "c4_2",
              "录音2 06:48“理解一下”；【本次补漏】明确框图即 S045 将 CGI 换 ISAPI，DLL 常驻"
            ],
            [
              "S050",
              "4.3",
              "ASP 概念（Active Server Page）",
              "🟡理解收录",
              "c4_2",
              "录音2 06:48“理解”；.asp + GIS ActiveX 组件"
            ],
            [
              "S051",
              "4.3",
              "ASP 网络 GIS 体系结构图",
              "🟡理解收录",
              "c4_2",
              "【本次补漏】补全图中 GIS 服务器内部三组件：GIS 组件、管理组件、用户组件"
            ],
            [
              "S052",
              "4.3",
              "ASP 优缺点与代表软件 · 含红字",
              "🟡理解收录",
              "c4_2",
              "仅 Windows 无法跨平台；代表 MapObjects / MapXtreme"
            ],
            [
              "S053",
              "4.4",
              "GIS 桌面扩展体系结构图",
              "🔴必考收录",
              "c4_3 / d_desktop_ext",
              "录音2 07:19 明说“之前考过了，依然很重要！”"
            ],
            [
              "S054",
              "4.4",
              "GIS 桌面扩展优缺点与代表软件 · 含红字",
              "🔴必考收录",
              "c4_3",
              "每请求新开完整桌面进程极耗资源；IMS for ArcView / SylvanMaps"
            ],
            [
              "S055",
              "4.5",
              "Plug-in 体系结构图与判断分支",
              "🟡理解收录",
              "c4_4",
              "录音2 07:19“要理解”；【本次补漏】补全 3 模块与有/无 Plug-in 加载分支"
            ],
            [
              "S056",
              "4.5",
              "Plug-in 优缺点（平台/数据类型相关） · 含红字",
              "🟡理解收录",
              "c4_4",
              "速度快、无缝连数据，但绑 OS/浏览器/数据类型"
            ],
            [
              "S057",
              "4.5",
              "Plug-in 其他缺点与代表软件",
              "🟡理解收录",
              "c4_4",
              "需预装难管理、不能自动更新、大型分析弱；Autodesk MapGuide"
            ],
            [
              "S058",
              "4.6",
              "Java Applet 定义与 <APPLET> 标签",
              "🔴必考收录",
              "c4_4",
              "录音2 08:18 必掌握；运行时下载到客户端执行的 Java 小程序"
            ],
            [
              "S059",
              "4.6",
              "Java Applet 体系结构图",
              "🔴必考收录",
              "c4_4 / d_applet",
              "录音2 08:18 点名“从请求提交到结果反馈都要会绘制！”"
            ],
            [
              "S060",
              "4.7",
              "ActiveX 控件定义与 <OBJECT> 标签 · 含红字",
              "🟡理解收录",
              "c4_4",
              "录音2 08:18“了解理解”；红字 <OBJECT>"
            ],
            [
              "S061",
              "4.7",
              "ActiveX 体系结构图",
              "🟡理解收录",
              "c4_4 / d_applet",
              "与 S059 结构同构，仅将 Java Applet 换为 ActiveX"
            ],
            [
              "S062",
              "4.7",
              "ActiveX 优缺点（支持 OLE）",
              "🟡理解收录",
              "c4_4",
              "具备 Plug-in 全部优点且更灵活；需下载、绑平台/浏览器"
            ],
            [
              "S063",
              "4.8",
              "J2EE 分布式体系结构图 · 含红字",
              "🟡理解收录",
              "c4_5",
              "【本次补漏】补全 3 类客户端、服务连接层、5 项通用服务与分布式适配器"
            ],
            [
              "S064",
              "4.10",
              "构造模式优缺点对比表（前 5 种，无 4.9 正文）",
              "🔴必考收录",
              "c4_5 / tbl1",
              "高频选择；注桌面扩展栏原表误写 ISAPI（S053 为 CGI/ISAPI）"
            ],
            [
              "S065",
              "4.10",
              "构造模式优缺点对比表（Applet & J2EE）",
              "🔴必考收录",
              "c4_5 / tbl1",
              "高频选择；Applet 跨平台但大矢量慢，J2EE 并重"
            ],
            [
              "S066",
              "4.10",
              "执行能力比较表（客户机/服务器/网络/总体）",
              "🔴必考收录",
              "c4_5 / tbl1",
              "选择题常考“总体执行能力最好=J2EE”"
            ],
            [
              "S067",
              "4.10",
              "相互作用/可移植性/安全比较表",
              "🔴必考收录",
              "c4_5 / tbl1",
              "选择题常考“本地数据=是”仅 Plug-in/ActiveX/J2EE（Applet=否）"
            ],
            [
              "S068",
              "5.1",
              "空间数据管理技术发展 3 阶段 · 含红字",
              "🟡理解收录",
              "c5_1",
              "红字：文件存储→文件/数据库分别存储→完全数据库存储"
            ],
            [
              "S069",
              "5.1.1",
              "文件管理模式图（Shapefile 案例） · 含红字",
              "🟡理解收录",
              "c5_1",
              "录音2 11:59 重点举例 .shp/.dbf/.shx；红字 标识码"
            ],
            [
              "S070",
              "5.1.2",
              "文件/关系型数据库混合管理模式图 · 含红字",
              "🟡理解收录",
              "c5_1",
              "商用 RDBMS 管属性+文件管空间；红字 标识码"
            ],
            [
              "S071",
              "5.1.3",
              "对象关系数据库管理模式图",
              "⚪略过/了解",
              "c5_1",
              "了解 ODBC + SDE + RDBMS（图内含 DDS/MIS）"
            ],
            [
              "S072",
              "5.1.4",
              "面向对象空间数据库管理模式图",
              "⚪略过/了解",
              "c5_1",
              "了解 ODBC + SDE + OO-DBMS"
            ],
            [
              "S073",
              "5.2.1",
              "空间数据库概念与诞生原因 · 含红字",
              "🔴必考收录",
              "c5_1",
              "录音2 13:28 必背定义；【本次补漏】补入 70 年代起源与传统库不支持复杂图形图像原因"
            ],
            [
              "S074",
              "5.2.1",
              "空间数据库分类（基础库 4D+元数据 / 专题库）",
              "🟡理解收录",
              "c5_1",
              "录音2 14:00；DLG/DEM/DOM/DRG+元数据"
            ],
            [
              "S075",
              "5.3.1",
              "分布式空间数据特点（地域分布/多源）",
              "🔴必考收录",
              "c5_2",
              "录音2 14:46 & 17:48 必掌握，与分布式数据库特点区分"
            ],
            [
              "S076",
              "5.3.1",
              "分布式空间数据特点（异质/异构平台）",
              "🔴必考收录",
              "c5_2",
              "Oracle SDO vs SQL Server BLOB 典型举例"
            ],
            [
              "S077",
              "5.3.2",
              "空间数据互操作定义与 2 大现存问题 · 含红字",
              "🔴必考收录",
              "c5_3",
              "录音2 14:46；【本次补漏】补入原 PPT 列出的 2 个现存问题"
            ],
            [
              "S078",
              "5.3.2",
              "面向 GIS 的 5 层互操作模型图",
              "🟡理解收录",
              "c5_3",
              "录音2 16:06；【本次补漏】补全右侧 5 个“互操作方法”对应列"
            ],
            [
              "S079",
              "5.3.2",
              "分布式异构数据共享与互操作 4 种方式 · 含红字",
              "🔴必考收录",
              "c5_3",
              "录音2 16:06 点名“大家要掌握！”；红字 OGC 倡导 GIS 数据互操作"
            ],
            [
              "S080",
              "5.4.2",
              "分布式空间数据库特点（前 3 条；缺 5.4.1 系跳号） · 含红字",
              "🔴必考收录",
              "c5_4",
              "录音2 17:48 必掌握：分层控制/数据独立性/适当冗余"
            ],
            [
              "S081",
              "5.4.2",
              "分布式空间数据库特点（后 2 条） · 含红字",
              "🔴必考收录",
              "c5_4",
              "录音2 17:48 必掌握：复杂物理结构与存取效率/完整性可恢复并发（事务原子性）"
            ],
            [
              "S082",
              "5.4.4",
              "分布式空间数据库 5 层集成模型（1–3 层；缺 5.4.3） · 含红字",
              "🟡理解收录",
              "c5_4",
              "录音2 19:10“理解”；数据透明访问层是互操作关键"
            ],
            [
              "S083",
              "5.4.4",
              "分布式空间数据库 5 层集成模型（4–5 层） · 含红字",
              "🟡理解收录",
              "c5_4",
              "数据集成层（物理分布逻辑整体）/用户访问层"
            ],
            [
              "S084",
              "5.4.5",
              "海量数据集成关键技术（1–3 项） · 含红字",
              "⚪略过/了解",
              "c5_4",
              "录音2 19:35 熟悉；网络通信/元数据库/冗余一致性"
            ],
            [
              "S085",
              "5.4.5",
              "海量数据集成关键技术（4–5 项） · 含红字",
              "⚪略过/了解",
              "c5_4",
              "【本次补漏】补注“数据服务(元库定位)”vs“空间数据搜索(全站广播)”机制差异"
            ],
            [
              "S086",
              "5.4.5",
              "海量数据集成关键技术（6–8 项） · 含红字",
              "⚪略过/了解",
              "c5_4",
              "【本次补漏】补注“数据中转”断联绕行机制与安全性说明"
            ],
            [
              "S087",
              "6.1.1",
              "Web 服务 IBM 定义（双视角） · 含红字",
              "🔴必考收录",
              "c6_1",
              "录音2 19:35 重点；自包含/自描述/XML 消息机制"
            ],
            [
              "S088",
              "6.1.1",
              "Web 服务微软定义与组件技术对比 · 含红字",
              "🔴必考收录",
              "c6_1",
              "黑箱功能；用 HTTP/XML 而非 DCOM/RMI/IIOP"
            ],
            [
              "S089",
              "6.1.2",
              "Web 服务 6 大特征（全红字） · 含红字",
              "🔴必考收录",
              "c6_1",
              "录音2 20:59“要理解”；封装/松耦合/协议规范/标准/可集成/通用格式"
            ],
            [
              "S090",
              "6.2.1",
              "Web 服务模型组件 1：服务提供者 · 含红字",
              "🔴必考收录",
              "c6_2",
              "录音2 20:59–23:19“非常非常重要！”；含商业/架构/技术三视角"
            ],
            [
              "S091",
              "6.2.1",
              "Web 服务模型组件 2：服务请求者 · 含红字",
              "🔴必考收录",
              "c6_2",
              "含浏览器或无界面另一程序/Web 服务；三视角"
            ],
            [
              "S092",
              "6.2.1",
              "Web 服务模型组件 3：服务注册库",
              "🔴必考收录",
              "c6_2",
              "撮合中介；含开发静态绑定与执行动态绑定"
            ],
            [
              "S093",
              "6.2.1",
              "Web 服务操作 1：发布（Publish） · 含红字",
              "🔴必考收录",
              "c6_2 / d_soa",
              "标红 发布 / WSDL UDDI"
            ],
            [
              "S094",
              "6.2.1",
              "Web 服务操作 2：查找（Find）",
              "🔴必考收录",
              "c6_2 / d_soa",
              "必区分：设计阶段取接口描述 vs 运行阶段取绑定定位"
            ],
            [
              "S095",
              "6.2.1",
              "Web 服务操作 3：绑定（Bind）与完整三角图 · 含红字",
              "🔴必考收录",
              "c6_2 / d_soa",
              "录音2 20:59 必画图！绑定用 SOAP 或 REST"
            ],
            [
              "S096",
              "6.2.2",
              "基于服务的软件开发 5 个需求",
              "🟡理解收录",
              "c6_3",
              "【本次补漏】旧版完全漏收 5 条需求文字，已完整补入 c6_3"
            ],
            [
              "S097",
              "6.2.2",
              "Web 服务协议栈总览图（6 层+纵贯框）",
              "🔴必考收录",
              "c6_3 / d_ws_stack",
              "录音2 24:05“大家要记一下”；纵贯安全/管理/服务质量"
            ],
            [
              "S098",
              "6.2.2",
              "协议栈第 1 层：网络层（HTTP/SMTP/FTP） · 含红字",
              "🔴必考收录",
              "c6_3 / d_ws_stack",
              "【本次补漏】补注除 HTTP 外也支持 SMTP、FTP"
            ],
            [
              "S099",
              "6.2.2",
              "协议栈第 2 层：基于 XML 的消息层（SOAP） · 含红字",
              "🔴必考收录",
              "c6_3 / d_ws_stack",
              "SOAP 定义 XML 数据表达、RPC 与 HTTP 绑定"
            ],
            [
              "S100",
              "6.2.2",
              "协议栈第 3 层：服务描述层（WSDL） · 含红字",
              "🔴必考收录",
              "c6_3 / d_ws_stack",
              "微软与 IBM 共同开发，定义服务交互结构"
            ],
            [
              "S101",
              "6.2.2",
              "最简单基础协议栈（HTTP + SOAP + WSDL） · 含红字",
              "🔴必考收录",
              "c6_3 / d_ws_stack",
              "选择题高频陷阱（模拟卷选择第4题出处）"
            ],
            [
              "S102",
              "6.2.2",
              "协议栈第 4 层：服务发布层 · 含红字",
              "🔴必考收录",
              "c6_3 / d_ws_stack",
              "【本次补漏】补“最简单发布是直接发送 WSDL 文档”"
            ],
            [
              "S103",
              "6.2.2",
              "协议栈第 5 层：服务发现层（UDDI） · 含红字",
              "🔴必考收录",
              "c6_3 / d_ws_stack",
              "依赖服务发布，运行时使程序可用服务描述"
            ],
            [
              "S104",
              "6.2.2",
              "协议栈第 6 层：服务组合/服务流层（WSFL） · 含红字",
              "🔴必考收录",
              "c6_3 / d_ws_stack",
              "【本次补漏】补“企业内部或企业间组合”"
            ],
            [
              "S105",
              "6.3",
              "SOAP / WSDL / UDDI 一句话核心定位",
              "🔴必考收录",
              "c6_3",
              "核心协议 / 接口描述 / 注册检索，名解与填空基石"
            ],
            [
              "S106",
              "6.3",
              "SOAP 协议 4 部分组成",
              "🔴必考收录",
              "c6_3",
              "封装/编码规则/RPC 表示/绑定（注原文拼写 envelop）"
            ],
            [
              "S107",
              "6.3",
              "SOAP 消息 XML 结构图（image4.png） · 含图(1)",
              "🔴必考收录",
              "c6_3",
              "必须 Envelope + 可选 Header + 必须 Body（各含 SOAP Block）"
            ],
            [
              "S108",
              "6.3",
              "WSDL 深入定义（可机器识别 SDK 文档）",
              "🔴必考收录",
              "c6_3",
              "服务访问点集合，保证即时装配、松耦合、自动集成"
            ],
            [
              "S109",
              "6.3",
              "UDDI 定义与 4 个基本数据结构",
              "🔴必考收录",
              "c6_3",
              "商户信息/服务信息/绑定信息/服务规范信息（280多家企业）"
            ],
            [
              "S110",
              "6.3",
              "Web 服务的用（1）：重用代码+实时数据 · 含红字",
              "🔴必考收录",
              "c6_4",
              "录音2 25:07“要理解，最好掌握！”；【本次补漏】补入地址/邮编校验实例"
            ],
            [
              "S111",
              "6.3",
              "Web 服务的用（2）：多应用门户集成",
              "🔴必考收录",
              "c6_4",
              "组件与 Web Service 混合结构、双向调用与暴露"
            ],
            [
              "S112",
              "6.3",
              "Web 服务的不用：单机 & 局域网同构 · 含红字/含备注",
              "🔴必考收录",
              "c6_4",
              "【本次补漏】补正文 VB/VC+COM 及演讲备注 Win32/WinForm、DCOM、.NET remoting、TCP-RPC"
            ],
            [
              "S113",
              "6.4.1",
              "空间信息 Web 服务概述与三大标准组织 · 含红字",
              "🔴必考收录",
              "c6_5",
              "录音2 25:07 重点！OGC/ISO/TC211/W3C；【本次补漏】补红字“基本内容=接口+实现”"
            ],
            [
              "S114",
              "6.4.1",
              "OGC Web 服务（OWS）定义与特性",
              "🔴必考收录",
              "c6_5",
              "【本次补漏】补“传感器信息”与 6 动作（发现/访问/集成/分析/利用/可视化）"
            ],
            [
              "S115",
              "6.4.4",
              "OGC Web 抽象模型概述（image5.png；跳号） · 含红字/含图(1)",
              "🟡理解收录",
              "c6_5",
              "录音2 27:19“要理解”；内容转换(操作) vs 内容访问描述(数据)"
            ],
            [
              "S116",
              "6.4.4",
              "OGC 4 类服务组件 · 含图(1)",
              "🟡理解收录",
              "c6_5",
              "客户服务/目录注册服务/数据服务/应用(处理)服务"
            ],
            [
              "S117",
              "6.4.4",
              "OGC 5 类数据组件 · 含图(1)",
              "🟡理解收录",
              "c6_5",
              "Data/Metadata/Name/Relationship/Container（已实测看 image5）"
            ],
            [
              "S118",
              "6.6",
              "OGC 技术体系结构（image6.png；跳 6.5） · 含图(1)",
              "🟡理解收录",
              "c6_5",
              "已核验：右下角误标“数据服务”，见 S120 修正图"
            ],
            [
              "S119",
              "6.6",
              "OGC 操作体系结构（image7.png） · 含图(1)",
              "🟡理解收录",
              "c6_5",
              "【本次补漏】实测看图补记：源数据→矢量/影像/其他→通用产品→通用操作(表现/CINC/分析)→3层框架"
            ],
            [
              "S120",
              "6.6",
              "OGC 技术体系结构修正版（image8.png） · 含图(2)",
              "🟡理解收录",
              "c6_5",
              "已核验：右下角已修正为“应用服务”，底标 OGC/IP 接口；含 GML/SLD/SensorML/XIMA/LOF"
            ],
            [
              "S121",
              "6.6",
              "OGC 系统体系结构（image9.png） · 含图(1)",
              "🟡理解收录",
              "c6_5",
              "【本次补漏】实测看图补记 3层(用户/应用/数据库)↔5层(用户交互/表现/业务/数据访问/数据库)映射"
            ],
            [
              "S122",
              "6.6",
              "OGC Web 服务互操作协议栈（image10.png） · 含图(1)",
              "🔴必考收录",
              "c6_6 / d_ogc_stack",
              "录音2 29:05–30:04 点名“能画出来！” TOP 1 必画，8 层已逐字核对 image10"
            ],
            [
              "S123",
              "6.6",
              "OGC 互操作协议栈分层分工文字说明",
              "🔴必考收录",
              "c6_6",
              "【本次补漏】补记底层“连接”vs 高层“互操作”及 OpenGIS 服务框架 3 层范围"
            ],
            [
              "S124",
              "1.1",
              "狭义移动 GIS 定义（离线无交互）",
              "🔴必考收录",
              "c7_1",
              "录音2 30:04“重点掌握”；与广义对比常考名解/选择"
            ],
            [
              "S125",
              "1.1",
              "广义移动 GIS 定义（集成系统）",
              "🔴必考收录",
              "c7_1",
              "GIS+GPS+通信+互联网+多媒体，需电信运营商合作"
            ],
            [
              "S126",
              "1.3",
              "移动 GIS 三层体系结构图（跳 1.2） · 含图(14)",
              "🔴必考收录",
              "c7_1 / d_mobile",
              "录音2 33:46 点名“会画！” TOP 1 必画；注 Inernet 笔误"
            ],
            [
              "S127",
              "1.4",
              "移动 GIS 特点（1–4 条）",
              "🟡理解收录",
              "c7_2",
              "录音2 31:34“了解和理解”；无线网络/终端/载体/实时性"
            ],
            [
              "S128",
              "1.4",
              "移动 GIS 特点（5–8 条，避坑：上下行写反！）",
              "🟡理解收录",
              "c7_2",
              "PPT 误写上行(S→C)/下行(C→S)，实际应上行 C→S、下行 S→C"
            ],
            [
              "S129",
              "1.4",
              "移动 GIS 特点（9–10 条）",
              "🟡理解收录",
              "c7_2",
              "资源有限性（电/存/算/带宽）与空间位置依赖性"
            ],
            [
              "S130",
              "1.5",
              "移动 GIS 优势（1–3 条）",
              "🟡理解收录",
              "c7_2",
              "便携/定位/易数据收集替代纸质"
            ],
            [
              "S131",
              "1.5",
              "移动 GIS 优势（4–6 条）",
              "🟡理解收录",
              "c7_2",
              "实时性/用户量庞大/多通信协同"
            ],
            [
              "S132",
              "1.6",
              "个人移动 GIS 应用（LBS 举例）",
              "🔴必考收录",
              "c7_3",
              "录音2 32:03“知道什么是 LBS 并会举例！”；查询/POI/公共设施/广告"
            ],
            [
              "S133",
              "1.6",
              "企业/专业移动 GIS 应用",
              "🔴必考收录",
              "c7_3",
              "室外制图/设备清点/野外测量/事故报告/协同/位置跟踪"
            ],
            [
              "S134",
              "1.7",
              "LBS 前沿应用（智能推荐/电子围栏/物流）",
              "🔴必考收录",
              "c7_3",
              "录音2 32:48 重点强调电子围栏、智能推荐、物流追踪"
            ],
            [
              "S135",
              "1.7",
              "VGI 志愿式地理信息",
              "🔴必考收录",
              "c7_3",
              "录音2 32:48 举高德众包拥堵例；注“部分”应为“部门”"
            ],
            [
              "S136",
              "1.7",
              "VR 虚拟现实前沿应用",
              "⚪略过/了解",
              "c7_3",
              "了解概念（三维沉浸交互）；注“眼睛”应为“眼镜”"
            ],
            [
              "S137",
              "1.7",
              "AR 增强现实前沿应用（HoloLens） · 含图(1)",
              "⚪略过/了解",
              "c7_3",
              "了解概念（叠加现实增强感知，含 image25.png）"
            ],
            [
              "S138",
              "2.1",
              "移动接入技术：1G / 2G",
              "⚪略过/了解",
              "c7_4",
              "录音2 33:46“了解就行”；FDMA模拟 / GSM·CDMA数字"
            ],
            [
              "S139",
              "2.1",
              "移动接入技术：2.5G / 3G / 4G",
              "⚪略过/了解",
              "c7_4",
              "录音2 33:46“了解就行”；GPRS/3G三制式/TD·FDD-LTE"
            ],
            [
              "S140",
              "2.1",
              "无线局域网 WLAN 与个域网",
              "⚪略过/了解",
              "c7_4",
              "了解 IEEE 802.11 与 Zigbee(802.15.4)/蓝牙/红外/HomeRF"
            ],
            [
              "S141",
              "2.2",
              "WAP 体系结构图（备注仅“客户端”1词） · 含备注",
              "⚪略过/了解",
              "c7_4",
              "【本次补漏】补记核心节点 WAP 微浏览器↔网关(WML编码/脚本编译)↔Web 服"
            ],
            [
              "S142",
              "2.2",
              "WAP 6 层协议栈",
              "⚪略过/了解",
              "c7_4",
              "录音2 33:46“了解就行”；WAE/WSP/WTP/WTLS/WDP/无线承载"
            ],
            [
              "S143",
              "2.2",
              "MMS 网络结构图 · 含图(8)",
              "⚪略过/了解",
              "c7_4",
              "【本次补漏】补记核心节点：WAP网关↔WSP/HTTP↔MMSC(代理+中继)"
            ],
            [
              "S144",
              "2.3",
              "卫星定位与 AGPS 辅助 GPS（红字分类） · 含红字",
              "🟡理解收录",
              "c7_5",
              "两大类定位总纲 + AGPS 优缺点（快/准 vs 室内不行/占资源）"
            ],
            [
              "S145",
              "2.3",
              "COO 起源蜂窝小区定位技术",
              "🔴必考收录",
              "c7_5 / tbl2",
              "录音2 33:46–35:18 必掌握全称/中文/原理/优缺点"
            ],
            [
              "S146",
              "2.3",
              "AOA 信号到达角度定位技术",
              "🔴必考收录",
              "c7_5 / tbl2",
              "2 基站反向延长线交会；怕多径/距离敏感/市区难"
            ],
            [
              "S147",
              "2.3",
              "TOA 信号到达时间 & 引出 TDOA",
              "🔴必考收录",
              "c7_5 / tbl2",
              "上行 3 基站 3 圆交点，需精确同步（不适用 GSM）"
            ],
            [
              "S148",
              "2.3",
              "TDOA 信号到达时间差",
              "🔴必考收录",
              "c7_5 / tbl2",
              "3 基站 4 次测→2 双曲线交点；不需改造终端"
            ],
            [
              "S149",
              "2.3",
              "E-OTD 增强观测时间差与公式",
              "🔴必考收录",
              "c7_5 / f_eotd",
              "下行伪同步，OTD=GTD+RTD；【本次关键纠偏】标清 RTD 原文“距离差”vs 规范“同步时钟差”"
            ],
            [
              "S150",
              "2.3",
              "5 类定位技术总览汇总",
              "🟡理解收录",
              "c7_5",
              "录音3 00:01 补充室内蓝牙/iBeacon（苹果/华为/小米类似产品）"
            ],
            [
              "S151",
              "4",
              "移动 GIS 4 种基本应用/运营模式（跳 3）",
              "🟡理解收录",
              "c7_6",
              "录音3 01:03“理解和了解”；实时在线 3 种 vs 离线 1 种"
            ],
            [
              "S152",
              "4.3",
              "云 GIS 概念（红字；缺 4.1–4.2 系跳号） · 含红字",
              "🔴必考收录",
              "c8_1",
              "录音3 01:03“理解和掌握”；注 PPT 末句重复粘贴一次"
            ],
            [
              "S153",
              "4.3",
              "云 GIS 架构特点与传统部署对比 · 含红字",
              "🔴必考收录",
              "c8_1",
              "红字：松耦合、可移动、可伸缩性和自适应性；口头补 IaaS/PaaS/SaaS"
            ],
            [
              "S154",
              "4.3",
              "云 GIS 优势（前 4 条）",
              "🔴必考收录",
              "c8_1",
              "按需付费、即拿即用、运维交服务商、集中管理云数据按流量付费"
            ],
            [
              "S155",
              "4.4",
              "云 GIS 优势（后 4 条）",
              "🔴必考收录",
              "c8_1",
              "弹性伸缩增减硬件/GIS Server、Mashup 融合、简化部署、结合桌面与移动"
            ],
            [
              "S156",
              "4.5",
              "云 GIS 五层构建框架图（image26.png） · 含图(1)",
              "🟡理解收录",
              "c8_2 / d_cloud",
              "录音3 03:04 了解并能写五层；已逐字核对 image26 四层 15 子模块"
            ],
            [
              "S157",
              "4.5",
              "云 GIS 五层解析（第 1–2 层）",
              "🟡理解收录",
              "c8_2",
              "硬件基础设施（租用电信/亚马逊/IBM）+ 虚拟化资源（微软 SQL/SOAP/REST）"
            ],
            [
              "S158",
              "4.5",
              "云 GIS 五层解析（第 3–5 层）",
              "🟡理解收录",
              "c8_2",
              "任务调度(负载均衡/GML) + 云管理(认证/计费/加密防火墙) + 云服务(动态伸缩)"
            ]
          ]
        },
        {
          "type": "callout",
          "tone": "success",
          "title": "灿的 10 分钟抽检指南（快速验货安心版）",
          "items": [
            "**1–2 分钟｜S005、S011、S013–S016**：核对 GIS 关系图、WWW 红字三技术、CORBA 原图节点与 `c1_2 / c1_5 / c2_1` 是否严丝合缝。",
            "**3–4 分钟｜S034–S038、S045–S048、S053–S054**：核对三层 C/S、三层/N 层 B/S、CGI 必画图、GIS 桌面扩展“考过”优缺点。",
            "**5–6 分钟｜S064–S067**：盯紧第 4 章对比表——总体最好=`J2EE`，本地数据=`Plug-in/ActiveX/J2EE`（Applet=否）。",
            "**7–8 分钟｜S093–S109、S122**：核对三角图、Web 服务 6 层栈、最简栈 `HTTP+SOAP+WSDL`、OGC 8 层原图（`image10.png`）。",
            "**9 分钟｜S126、S128、S145–S149**：核对移动三层图、`S128` 上下行写反避坑、`S149` 的 `OTD=GTD+RTD` 双轨口径。",
            "**10 分钟｜S156–S158 + 课堂测试题**：核对云 GIS 五层名称，再扫一眼 `02B_白话画面精讲与好记手册.md` 第 16 节确认综合题闭环无误！"
          ]
        }
      ]
    }
  ]
});
