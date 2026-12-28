// 《遥感数字图像处理（双语）》课程插件数据（符合 Study Hub V2 协议 · 透明防漏与白话隔离升级版）
window.STUDY_HUB.registerCourse({
  "id": "rs_dip",
  "name": "遥感数字图像处理（双语）",
  "code": "1.5 上午｜50分英文+50分中文",
  "accent": "#059669",
  "exam": {
    "datetime": "2027-01-05T10:25:00+08:00",
    "location": "教3-213",
    "format": "英填5×2 + 英选10×2 + 英判10×1 + 双语简答2×5 + 中论2×15 + 中计2×10"
  },
  "tabs": [
    {
      "id": "outline",
      "label": "红黑榜与考纲",
      "icon": "🎯",
      "blocks": [
        {
          "type": "heroStats",
          "title": "《遥感数字图像处理（双语）》冲刺作战图",
          "subtitle": "已完成 803 页 9 份英文 PPT + 21 页课后习题 + 19 页大纲 + 43 分钟录音 + 第 3 版教材全量逐页防漏审计（含 10 项审计补漏与 AI 白话画面全覆盖）",
          "stats": [
            {
              "label": "官方卷面（实锤）",
              "value": "50+50",
              "note": "50 分英文 + 50 分中文 = 100 分"
            },
            {
              "label": "平时与期末占比",
              "value": "30/70",
              "note": "00 Introduction P3：期末占 70%"
            },
            {
              "label": "高频双语闪卡",
              "value": "57 张",
              "note": "34 拼写 + 17 陷阱 + 6 英文模板"
            },
            {
              "label": "全量防漏审计",
              "value": "803页",
              "note": "9 份英文 PPT + 10 项漏点已补齐"
            }
          ],
          "tips": [
            "先开右上角「🕶️ 挖空背诵」，看下方蓝色【AI白话画面】秒懂机制，再默念黑条里的 PPT 原文采分词；想看完整精讲可同步翻 02B_白话画面精讲与好记手册.md。",
            "本卷 50 分英文 + 50 分中文：先用「🔤 双语背词卡」锁死 34 个零容错拼写和 6 组英文简答模板，再拿下 2×15=30 分中文论述和 2×10=20 分中文计算！"
          ]
        },
        {
          "type": "callout",
          "tone": "danger",
          "title": "🚨 7 处真题陷阱 & 原件勘误排雷（已 Python 实测核对！）",
          "items": [
            "**08_2026 P102 vs P103（高能翻转陷阱）**：同问 `High-pass filter`，一题先 `low` 后 `high` 选 **`D (suppress, pass)`**；另一题先 `high` 后 `low` 选 **`C (pass, suppress)`**！",
            "**08_2026 P104 vs P105**：`always` quantified into `[0,255]` → **`F`**；`sometimes` → **`T`**。",
            "**大纲 P15 计算 1 笔误**：原答案印 `DVI = NIR-IR`，正确公式为 **`DVI = NIR-R`**（代入值 `63-16=47` 本身对）。",
            "**大纲 P19 计算 6 笔误**：总样本数算式误写 `492`（实为列和 **`494`**），OA 分子误写 `500`（实为对角线 **`483`**，结果 `2260/2491=90.7%` 对）。",
            "**HW2 直方图均衡化差异**：HW2 用 **`⌊(N-1)·T + 1⌋` 向下取整**再线性拉回原区间，与大纲计算 4 四舍五入不同！且 `k=5` 的 `0.0652` PPT 舍去取 `0.06`。",
            "**HW3 Slide 9 复算差异**：复制边缘成 `7×7` 做 `1/9` 均值滤波，`(2,5)` 实算 **`74`**（PPT 印 `73`），`(3,5)` 实算 **`71`**（PPT 印 `60`）；Step 3 按 Slide 9 数值算与 Slide 10 25/25 格一致。",
            "**07_2026 P58 & 教材 P229 笔误**：07 P58 开/闭运算把腐蚀号 ⊖ 误印为 ⊗；教材 P229 膨胀第二行误印 ⊆ A，规范为交集非空 ≠ ∅。"
          ]
        },
        {
          "type": "knowledgeList",
          "chapters": [
            {
              "id": "rs_ch1_3",
              "title": "第 1–3 章：概论、获取与存储、表示与度量",
              "slides": "00–02 PPT / 大纲 P1–4",
              "items": [
                {
                  "id": "rs_1_1",
                  "level": "red",
                  "slide": "00 P14 / 08 P101 / 大纲 P1",
                  "title": "数字图像、空间域 vs 频率域（填空原题！）",
                  "tip": "[PPT原文 00_2026 P14, 08_2026 P101｜录音点名 14:21, 26:58｜大纲 P1] 英文填空直接考 spatial domain 与 spectral/frequency domain",
                  "scene": "【AI白话画面】空间域像直接拿画笔改像素格子里的颜色；频率域像把画拆成不同粗细的波纹（调音台）调完再拼回原图。口诀：空域直接改格子，频域靠傅里叶，调完必回空域看！",
                  "content": "• **数字图像**：空间坐标和灰度值均不连续、以离散数字表示并由计算机处理的图像。\n• **空间域（{{spatial domain}}）**：以图像平面本身为参考，直接对像素进行处理。\n• **频率域（{{frequency domain}}）**：基于傅里叶变换处理频谱，完成后{{必须转回空间域}}显示与对比。"
                },
                {
                  "id": "rs_2_1",
                  "level": "red",
                  "slide": "01 P4–20 / 大纲 P1–2",
                  "title": "四大分辨率 + 数字化（采样与量化）+ 产品级别",
                  "tip": "[PPT原文 01_2026 P4–16｜录音点名 26:58｜大纲 P1–2, 论述 1] 必会中英文说明采样与量化各自作用及分辨率高低变化",
                  "scene": "【AI白话画面】把连续风景照搬进电脑分两刀：第一刀采样（sampling）把照片切成棋盘格子（空间离散）；第二刀量化（quantization）给每格亮度取整数（灰度离散）。口诀：采空量灰，位数低出假轮廓，间隔大现棋盘化；0原1辐2系3精纠！",
                  "content": "• **四大分辨率**：辐射（强度差异）、光谱（{{波长范围越窄、波段数越多}}越高）、空间（高 `<10m` / 中 `10-100m` / 低 `>100m`）、时间（间隔越{{短}}越高）。\n• **采样（{{sampling}}）**：空间连续 → 离散像素点；间隔越小越接近真实，成本与存储越大。\n• **量化（{{quantization}}）**：灰度值 → 离散整数灰度级（{{DN 值}}）；降低量化位数产生{{假轮廓}}，间隔大棋盘化明显。\n• **0–3 级产品**：0 原始 / 1 初步辐射校正 / 2 系统级几何校正 / 3 {{几何精校正}}。"
                },
                {
                  "id": "rs_2_2",
                  "level": "red",
                  "slide": "01 P9–10, 21–32 / HW1 / 教材 P36",
                  "title": "BSQ / BIL / BIP 与图像存储空间换算",
                  "tip": "[PPT原文 01_2026 P9–10, P21–27｜课后习题 HW1｜录音点名 19:42, 28:15] 点名易错波段数：灰度 K=1、彩色 K=3、TM K=7",
                  "scene": "【AI白话画面】把 3 本不同颜色画册塞进管道：BSQ 整本搬红再搬绿（保空间连续）；BIL 像喷墨打印机一行红一行绿吐纸；BIP 把同一格红绿蓝捆成小包（打破空间连续）。算大小先乘波段数，除 8 变 Byte，再连除 1024 变 KB/MB！",
                  "content": "• **{{BSQ}}**（按波段顺序）：保证像素空间位置连续性；**{{BIL}}**（按行交叉）；**{{BIP}}**（按像元交叉）：{{打破空间位置连续性}}。\n• **存储公式（二进制 1024 进制）**：`Q = 行 × 列 × 波段数 × 位数`，`Byte = Q/8`，`KB = Byte/1024`，`MB = KB/1024`（教材 P36 另含辅助参数 1 / ERDAS 金字塔 1.4）。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_formats",
                    "label": "✏️ 看排布示意图"
                  }
                },
                {
                  "id": "rs_3_1",
                  "level": "red",
                  "slide": "02 P12–56 / 03 P5 / 大纲 P3–4",
                  "title": "统计参数、直方图性质（一对一还是多对一？）与邻域",
                  "tip": "[PPT原文 02_2026 P18–56, 03_2026 P5｜录音点名 28:42–29:40｜大纲 P3–4] 03 P5 原题判断直方图不可逆关系",
                  "scene": "【AI白话画面】直方图就像全班成绩分布条形图：一张卷子（一幅图）对应唯一的成绩条形图，但两个不同班（两幅像素打乱的图）能考出一模一样的分布！口诀：一图唯一一直方，多图可同一直方；十字 4 邻域，九宫 8 邻域！",
                  "content": "• **平均信息**：{{Mean, Median, Mode}}；**变化信息**：{{Variance, Variation, Contrast}}；**多波段**：协方差、相关系数（信息重叠度）。\n• **直方图 `H(i) = n_i / N`**：{{一幅特定图像唯一对应一个直方图；不同图像可以有相同直方图}}（不可逆！）。\n• **邻域**：3×3 窗口中上下左右为 {{4 邻域}}，周围全部 8 像元为 {{8 邻域}}。"
                }
              ]
            },
            {
              "id": "rs_ch4_6",
              "title": "第 4–6 章：显示与拉伸、校正、图像变换与融合",
              "slides": "03–05 PPT / 大纲 P4–7",
              "items": [
                {
                  "id": "rs_4_1",
                  "level": "red",
                  "slide": "03 P8–33 / 04 P3 / 大纲 P4–5",
                  "title": "RGB / HSI、彩色合成与 Landsat / Sentinel-2 波段",
                  "tip": "[PPT原文 03_2026 P9–33, 04_2026 P3｜录音点名 29:40, 30:43｜大纲 P4–5, 简答 1–2] 04 P3 专门考 Sentinel-2 真彩与标假",
                  "scene": "【AI白话画面】RGB 是电视机红绿蓝三盏灯泡（256的三次方种色）；HSI 是人眼看颜色的直觉——色调 Hue 看色环角度（0度红120度绿240度蓝）、饱和度 Saturation 看鲜艳程度、亮度 Intensity 只管明暗不管颜色。口诀：TM 真321假432，OLI 顺延真432假543，哨兵真4假8！",
                  "content": "• **RGB**（`256³`）与 **HSI**（{{Hue 色调-角度/波长}}、{{Saturation 饱和度-鲜明度}}、{{Intensity 亮度-与彩色无关}}）。\n• **伪彩色**（单波段变彩，含{{密度分割}}）、真彩色、假彩色（{{标准假彩色：NIR→R, R→G, G→B}}）、模拟真彩色。\n• **波段组合**：TM/ETM+ 真 `321` 标假 `432`；OLI 真 `432` 标假 `543`；Sentinel-2 真 `R=B4` 标假 `R=B8`。"
                },
                {
                  "id": "rs_4_2",
                  "level": "red",
                  "slide": "03 P5, 35–65 / 大纲 P5, 16–17 / HW2",
                  "title": "2% 线性拉伸、分段线性拉伸与直方图均衡化 / 规定化",
                  "tip": "[PPT原文 03_2026 P5, P35–65｜课后习题 HW2｜大纲 P5, 16–17｜录音点名 18:44, 30:43] 注意区分大纲四舍五入与 HW2 向下取整两种口径",
                  "scene": "【AI白话画面】2% 拉伸像掐掉全班最高 2% 学神和最低 2% 挂科异常点，把中间 96% 拉满 0~255；直方图均衡化像劫富济贫，把扎堆的热门灰度拉开、冷门灰度合并，其实就是目标为均匀分布时的直方图匹配特例！",
                  "content": "• **2% 线性拉伸**：ENVI 默认全域线性拉伸，取累计频率 {{2% 和 98%}} 对应灰度级作为输入 `[a, b]`，映射到 `[0, 255]`。\n• **直方图均衡化**：低频灰度合并压缩、高频灰度拉伸突出细节；**是目标分布为{{均匀分布}}时的直方图匹配特例**（`03_2026` P5 √）。\n• **直方图规定化（匹配）**：照指定/理论直方图变换，用于对比显示与镶嵌匀色。"
                },
                {
                  "id": "rs_5_1",
                  "level": "red",
                  "slide": "04 P9, 30–33, 47–51, 76–84 / 08 P107",
                  "title": "辐射校正、定标公式与几何精纠正（08 P107 英文简答！）",
                  "tip": "[PPT原文 04_2026 P9, P33, P47–51, P76–84, 08_2026 P107｜课后习题 HW3｜录音点名 15:10, 17:14] 04 P47–51 连出 5 道判断：辐射校正≠大气校正且包含辐射定标",
                  "scene": "【AI白话画面】辐射定标像给电子秤校零换单位：DN 格数乘斜率 Gain 再加截距 Bias 才变成真实物理辐亮度 L；几何精纠正像给揉皱橡皮布钉图钉（GCP）抻平再重新填色。口诀：定标 Gain 乘 DN 加 Bias，精纠两步坐标变换加采样，GCP 至少 (k+1)(k+2)/2！",
                  "content": "• **辐射校正 4 法**：系统 / 传感器端 / 大气 / 地面辐射校正；**线性定标**：{{L_λ = Gain × DN + Offset(Bias)}}；太阳高度角校正 `f = g / sinθ`。\n• **几何精纠正**：用 {{GCP（地面控制点）}} 消除畸变，核心两步 = {{像素坐标变换 + 灰度重采样}}；`k` 次多项式最少需 {{(k+1)(k+2)/2}} 个 GCP（并非阶数越高越准！）。"
                },
                {
                  "id": "rs_5_2",
                  "level": "red",
                  "slide": "04 P52–63, P86–93（审计补漏 G-04/G-05）",
                  "title": "大气校正三大方法 + 三种灰度重采样优缺点对比",
                  "tip": "[PPT原文 04_2026 P52–63, P86–93｜本次审计 G-04 & G-05 补齐] 重点掌握暗像素回归减截距 α 及 NN/Bilinear/Cubic 各自优缺点",
                  "scene": "【AI白话画面】大气校正=撕掉雾霾白纱：内部平均拿全图均值除，平场域拿水泥地当白纸除，经验线性量亮暗两靶画直线，暗像素回归用不怕雾的红外当参照、把截距白纱 α 全减掉！重采样三种偷懒程度：NN 抄最近邻居（保原值但锯齿），双线性问 4 个邻居平均（顺滑但略糊），三次卷积问 16 个邻居（最清晰但改原值且最慢）！",
                  "content": "• **大气校正 3 类**：① **统计学法**（{{内部平均法 IAR}} `ρ=R/F` 适于干旱无植被区；{{平场域法 Flat Field}} 选沙漠/水泥地；{{经验线性法}} 亮暗目标定 gain/offset）；② **辐射传输方程法**；③ **暗像素回归法**（`L_b = βL_a + α`，全波段减程辐射截距 {{α}}）。\n• **灰度重采样 3 法**：{{最邻近法 NN}}（不破坏原始灰度/快/最大误差 0.5 像元/不连续）；{{双线性内插}}（4 点/平滑但模糊边缘）；{{三次卷积}}（16 点/质量高清/改原数据且计算量大）。"
                },
                {
                  "id": "rs_6_1",
                  "level": "red",
                  "slide": "05 P37–101 / 教材 P161–162 / 大纲 P6–7",
                  "title": "傅里叶变换（bridge）、K-L、K-T 三轴与植被指数",
                  "tip": "[PPT原文 05-2026 P37–101, 08_2026 P112｜教材 P161–162｜大纲 P6–7, 简答 5, 计算 1｜录音点名 18:44, 31:30–33:20]",
                  "scene": "【AI白话画面】傅里叶是空域频域桥梁，频谱中心频率 0 且变化方向永远跟原图地物垂直；K-L 主成分看本图量身旋转（系数随图变），K-T 缨帽定死经验矩阵（系数与图无关，看亮/绿/湿/霾）；植被吃红光弹近红，抓着 NIR-R 落差算指数！口诀：TM 3红4近红，OLI 4红5近红！",
                  "content": "• **傅里叶变换**：连接空域与频域的 {{bridge}}；频谱中心频率 0，**频率变化方向与原图地物分布方向{{垂直}}**。\n• **K-L (PCA)**：总方差不变、主成分正交，系数与具体图像{{有关}}（压缩/信息提取/对比度增强/融合）。\n• **K-T (缨帽)**：适用 MSS/TM/ETM+，系数与图像{{无关}}；TM 亮度（总体反射，**≠土壤主方向**）、绿度（{{绿色生物量}}）、湿度（{{5、7 波段对土壤/植物湿度敏感}}）、第 4 分量（霾）。\n• **植被指数**：RVI=`NIR/R`、DVI=`NIR-R`、NDVI=`(NIR-R)/(NIR+R)`、EVI、SAVI。"
                },
                {
                  "id": "rs_6_2",
                  "level": "red",
                  "slide": "05 P73, P118–123 / 08 P108（审计补漏 G-06）",
                  "title": "彩色变换与遥感图像融合流程（HSI 融合 & PCA 融合）",
                  "tip": "[PPT原文 05-2026 P73, P118–123, 08_2026 P108 论述样题 1｜录音点名 16:34, 33:20｜本次审计 G-06 补齐] 论述题明确要求从参与波段数角度对比并画流程",
                  "scene": "【AI白话画面】图像融合=让黑白高清全色照（PAN）给彩色模糊多光谱换高清骨架！HSI 融合把 3 波段拆成色相饱和度+亮度 I，扔掉模糊亮度 I 换上高清全色再转回 RGB（限 3 波段）；PCA 融合把任意多波段打包进 PC1，拿高清全色顶替 PC1 再反变换（不限波段数）！",
                  "content": "• **HSI 圆柱空间（`05-2026` P118）**：色调 H `0°` 红、`120°` 绿、`240°` 蓝；半径 = 饱和度 S；轴高 = 亮度 I。\n• **HSI 融合（限 3 波段，P122）**：低分多光谱 RGB → HSI → 高分全色替换 {{亮度分量 I}} → 反变换回 RGB（P123 另可单独拉伸 S 增强饱和度）。\n• **PCA 融合（不限波段数，P73）**：多光谱 K-L 变换 → 高分全色替换 {{第一主成分 PC1}} → 逆变换还原。（注：全套 PPT 未收录 Brovey 融合。）"
                }
              ]
            },
            {
              "id": "rs_ch7_9",
              "title": "第 7–9 章：图像滤波、分割与形态学、分类与精度评价",
              "slides": "06–08 PPT / 大纲 P7–12",
              "items": [
                {
                  "id": "rs_7_1",
                  "level": "red",
                  "slide": "06 P5–54 / HW3–4 / 07 P3–5",
                  "title": "噪声 × 空间域平滑（均值/中值/高斯）× 一阶梯度锐化",
                  "tip": "[PPT原文 06-2026 P5–54, 07_2026 P3–5｜课后习题 HW3–4｜录音点名 01:31–12:03, 34:50–36:16｜本次审计 G-02 补齐高斯滤波]",
                  "scene": "【AI白话画面】磨皮平滑三大将：均值平摊治高斯噪但易糊边，中值排队挑第 5 名专克极端椒盐噪且保边，高斯按距中心远近加权治高斯最优！描边锐化三兄弟：Roberts 2×2 交叉小剪刀 → Prewitt 3×3 等权±1大刷 → Sobel 3×3 加权±2升级刷！双模板先取绝对值再相加，单模板直接卷积！",
                  "content": "• **平滑（{{smoothing}}）** = 频域{{低通滤波}}；**均值滤波**治{{高斯噪声}}但模糊边缘；**中值滤波**治{{椒盐噪声}}且{{保护边缘}}；**高斯滤波**加权平滑对高斯噪声最优；**周期噪声**为唯一空间依赖性噪声，用频域滤波。\n• **锐化（{{sharpening}}）** = 频域{{高通滤波}}；算子递进：{{Roberts(2×2)}} → {{Prewitt(3×3 等权)}} → {{Sobel(3×3 加权±2)}}。\n• **卷积规则**：双方向同时给 → {{|G₁| + |G₂|}}；单方向 → 直接卷积；不扩边少一圈。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_grads",
                    "label": "✏️ 看三算子模板"
                  }
                },
                {
                  "id": "rs_7_2",
                  "level": "red",
                  "slide": "06 P39–41, P55–85（审计补漏 G-01/G-03）",
                  "title": "拉普拉斯算子（二阶锐化）+ 锐化 5 输出 + 频域 4 滤波器振铃",
                  "tip": "[PPT原文 06-2026 P39–41, P55–61, P70–85｜课后习题 HW4｜录音点名 02:31, 37:40｜本次审计 G-01 & G-03 补齐]",
                  "scene": "【AI白话画面】拉普拉斯是二阶微分，平地和均匀斜坡全算成 0、只在悬崖突变处冒头，用原图减去 k 倍拉普拉斯既留背景又锐轮廓！频域理想滤波像菜刀一刀切产生水波纹（振铃效应），巴特沃斯像黄油滑坡过渡、几乎没有振铃效应！",
                  "content": "• **拉普拉斯算子（{{Laplacian}}）**：线性二阶微分，4 邻域模板 `[0,1,0; 1,-4,1; 0,1,0]`（8 邻域中心 8/-8），锐化公式 {{g = f − k∇²f}}。\n• **锐化 5 种输出**：① `grad`；② `≥T` 取 `grad` 否则 `f`；③ `≥T` 取 `L_G` 否则 `f`；④ `≥T` 取 `grad` 否则 `L_B`；⑤ `≥T` 取 `L_G` 否则 `L_B`（二值图）。\n• **频域 4 滤波器**：{{理想滤波}}（有明显{{振铃效应 ringing effect}}）、{{巴特沃斯滤波}}（无明显振铃、效果好）、{{指数滤波}}（无明显振铃但比巴特沃斯糊）、{{梯形滤波}}（折中有一定振铃）。"
                },
                {
                  "id": "rs_8_1",
                  "level": "red",
                  "slide": "07 P6–60 / 08 P2–3 / 教材 P222–231",
                  "title": "图像分割 3 类、分水岭、高空间分辨率适用性与数学形态学 4 运算",
                  "tip": "[PPT原文 07_2026 P6–60, 08_2026 P2–3｜教材 P222–231｜录音点名 37:40–38:53｜本次审计 G-09 补齐分辨率判断]",
                  "scene": "【AI白话画面】分割像剪拼图：阈值在双峰谷底一刀切，梯度先描边再连线，区域生长像滚雪球，分水岭像暴雨淹山谷在汇合高处筑坝切粘连；注意分割只适合轮廓清晰的高空间分辨率图！形态学把目标当曲奇面团：腐蚀瘦身去碎渣，膨胀发胖填小洞，开运先腐后膨去小断细，闭运先膨后腐填洞连缝！",
                  "content": "• **3 大分割方法**：像素（灰度阈值，双峰谷底）、边界（梯度法：{{边缘检测 + 边缘连接}}）、区域（区域生长 3 步 + {{分水岭 watershed}}）；**适用影像**：适合{{高空间分辨率}}影像（`08 P3` 判断：适合高光谱为 **F**！）。\n• **数学形态学 4 运算**：**腐蚀** {{erosion}}（缩目标）、**膨胀** {{dilation}}（扩目标/填洞）、**开运算** {{opening}}（先腐蚀后膨胀：去小目标/断细颈）、**闭运算** {{closing}}（先膨胀后腐蚀：填小洞/连邻近）；腐蚀与膨胀**对偶但不互逆**。"
                },
                {
                  "id": "rs_9_1",
                  "level": "red",
                  "slide": "08 P5–41, 51–68, 88–98 / 大纲 P10–12",
                  "title": "监督 vs 非监督分类、K-Means、混淆矩阵与 Kappa 系数",
                  "tip": "[PPT原文 08_2026 P7–41, P51–68, P88–98｜大纲 P10–12, 计算 5–6｜课后习题 HW5｜录音点名 23:42, 38:53–41:03]",
                  "scene": "【AI白话画面】监督=老师先给答案样题再判卷，非监督=无答案让电脑自己扎堆再人工命名！混淆矩阵分站位：横行当买图用户看错分（UA=A/行和=1−错分），竖列当制图生产看漏分（PA=A/列和=1−漏分）；OA 只盯对角线易被不平衡忽悠，Kappa 把非对角线漏错分和偶然蒙对全扣掉！",
                  "content": "• **基本假设**：同类地物光谱/空间特征相似，集群同一特征空间。\n• **非监督**（无先验，先聚后命名）：{{K-Means}}、ISODATA；**监督**（有先验训练样本）：平行管道（上下限）、最小距离（均值距）、最大似然（多维正态最大概率）、光谱角。\n• **混淆矩阵（行=分类图，列=检验数据）**：错分 = `(E+F)/G`，{{UA = A/G = 100% − 错分}}；漏分 = `(B+C)/D`，{{PA = A/D = 100% − 漏分}}；OA = 主对角线/N。\n• **Kappa 系数**：既考虑对角线正确像元，也考虑非对角线漏分/错分；`0.80~1.00` 为“极好”。",
                  "jumpTo": {
                    "tabId": "diagrams",
                    "anchorId": "diag-d_kmeans",
                    "label": "✏️ 看 K-Means 流程图"
                  }
                },
                {
                  "id": "rs_9_2",
                  "level": "yellow",
                  "slide": "08 P42–50, P60, P69–72（审计补漏 G-07/G-08）",
                  "title": "ISODATA 动态分裂/合并机制 & 光谱角分类（SAM）",
                  "tip": "[PPT原文 08_2026 P42–50, P60, P69–72｜录音点名 38:53｜大纲 P11｜本次审计 G-07 & G-08 补齐]",
                  "scene": "【AI白话画面】ISODATA 是会拆桌也会并桌的智能版 K-Means：两桌坐太近或人数太少就合并，一桌人太杂分歧大就劈成两桌，总类数 K 动态变化！光谱角 SAM 把高光谱像元当箭头只量夹角不看长短，太阳下和山影里的同一片林子方向一致、依然精准归为一类！",
                  "content": "• **ISODATA vs K-Means**：相同点均迭代算样本均值更中心；**核心区别**：ISODATA 可自动{{合并 Merge}}（两类中心距 `<T_c` 或像元 `<T_n`）与{{分裂 Split}}（类内标准差 `>T_s` 且像元 `>2T_n`），**类别数动态可变**。\n• **光谱角（{{SAM}}）**：适于{{高光谱}}影像，计算像元光谱与端元向量的{{夹角余弦}}，归入夹角最小类；两像元仅差比例常数（光照增益）时仍归为一类。"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "vocab",
      "label": "双语背词卡",
      "icon": "🔤",
      "blocks": [
        {
          "type": "callout",
          "tone": "warn",
          "title": "⚠️ 别跟着 PPT 原件拼错这 7 个词！（803 页实测揪出）",
          "items": [
            "`Historgram` → **`Histogram`**（`04_2026` P4） ｜ `Comission` → **`Commission`**（双 m 双 s，`08_2026` P92）",
            "`segmetnation` → **`segmentation`**（`08_2026` P3） ｜ `Sptaial` → **`Spatial`**（`07_2026` P2）",
            "`compostion` → **`composition`**（`04_2026` P3） ｜ `Robert` → **`Roberts`**（`06-2026` P47） ｜ `Munseu` → **`Munsell`**（`03_2026` P9）"
          ]
        },
        {
          "type": "flashcards",
          "decks": [
            {
              "id": "all",
              "label": "🌟 全部 57 张"
            },
            {
              "id": "spell",
              "label": "✍️ 零容错拼写 34"
            },
            {
              "id": "trap",
              "label": "⚠️ 选择/判断高危词 17"
            },
            {
              "id": "tpl",
              "label": "📝 英文简答模板 6"
            },
            {
              "id": "review",
              "label": "🔁 待重刷错题"
            }
          ],
          "cards": [
            {
              "id": "vs01",
              "deck": "spell",
              "level": "red",
              "front": "空间域",
              "sub": "08_2026 P101 填空原题！",
              "back": "spatial domain\n防错：中间是 t-i-a-l，别拼成 special！\n搭配：Image smoothing can be done in spectral domain and spatial domain."
            },
            {
              "id": "vs02",
              "deck": "spell",
              "level": "red",
              "front": "频率域",
              "sub": "实测 65 次",
              "back": "frequency domain\n防错：f-r-e-q-u-e-n-c-y；亦常与 spectral domain 混用。"
            },
            {
              "id": "vs03",
              "deck": "spell",
              "level": "red",
              "front": "图像锐化",
              "sub": "实测 79 次 · 08_2026 P101 填空原题！",
              "back": "image sharpening\n搭配：Image enhancement contains image sharpening and image smoothing."
            },
            {
              "id": "vs04",
              "deck": "spell",
              "level": "red",
              "front": "图像平滑",
              "sub": "实测 63 次",
              "back": "image smoothing\n防错：双 o（s-m-o-o-t-h-i-n-g），与 sharpening 成对背！"
            },
            {
              "id": "vs05",
              "deck": "spell",
              "level": "red",
              "front": "图像增强",
              "sub": "实测 21 次（7 份课件）",
              "back": "image enhancement\n防错：e-n-h-a-n-c-e-m-e-n-t；包含平滑与锐化。"
            },
            {
              "id": "vs06",
              "deck": "spell",
              "level": "yellow",
              "front": "像元 / 像素",
              "sub": "全课件最高频：197 次（10 份）",
              "back": "pixel\n防错：p-i-x-e-l（别写 pixal）。"
            },
            {
              "id": "vs07",
              "deck": "spell",
              "level": "yellow",
              "front": "遥感",
              "sub": "实测 181 次（10 份）",
              "back": "remote sensing\n缩写：RS。"
            },
            {
              "id": "vs08",
              "deck": "spell",
              "level": "yellow",
              "front": "数字图像",
              "sub": "实测 87 次（10 份）",
              "back": "digital image\n全课程核心标题词。"
            },
            {
              "id": "vs09",
              "deck": "spell",
              "level": "red",
              "front": "分类",
              "sub": "实测 169 次（6 份）",
              "back": "classification\n防错：双 s（c-l-a-s-s-i-f-i-c-a-t-i-o-n）。"
            },
            {
              "id": "vs10",
              "deck": "spell",
              "level": "red",
              "front": "滤波",
              "sub": "实测 144 次（8 份）",
              "back": "filtering\n搭配：mean filtering / median filtering / low-pass filtering。"
            },
            {
              "id": "vs11",
              "deck": "spell",
              "level": "red",
              "front": "直方图",
              "sub": "实测 138 次（6 份）",
              "back": "histogram\n防错：h-i-s-t-o-g-r-a-m（⚠️ PPT 曾误印 Historgram）。"
            },
            {
              "id": "vs12",
              "deck": "spell",
              "level": "red",
              "front": "直方图均衡化",
              "sub": "实测 30 次（3 份）",
              "back": "histogram equalization\n防错：equal + ization。"
            },
            {
              "id": "vs13",
              "deck": "spell",
              "level": "red",
              "front": "傅里叶变换",
              "sub": "实测 88 次（2 份）",
              "back": "Fourier transform\n防错：首字母大写！F-o-u-r + i-e-r（空频 bridge）。"
            },
            {
              "id": "vs14",
              "deck": "spell",
              "level": "red",
              "front": "噪声",
              "sub": "实测 99 次（8 份）",
              "back": "noise\n搭配：Gaussian / salt-and-pepper / periodic noise。"
            },
            {
              "id": "vs15",
              "deck": "spell",
              "level": "red",
              "front": "梯度",
              "sub": "实测 90 次（6 份）",
              "back": "gradient\n防错：g-r-a-d-i-e-n-t（别漏 i！）。"
            },
            {
              "id": "vs16",
              "deck": "spell",
              "level": "yellow",
              "front": "灰度级",
              "sub": "实测 89 次（9 份）",
              "back": "gray level\nPPT 全用美式 gray（grey 亦可）。"
            },
            {
              "id": "vs17",
              "deck": "spell",
              "level": "red",
              "front": "阈值",
              "sub": "实测 64 次（7 份）",
              "back": "threshold\n防错：t-h-r-e-s-h-o-l-d（别漏第二个 h！）。"
            },
            {
              "id": "vs18",
              "deck": "spell",
              "level": "red",
              "front": "分割",
              "sub": "实测 42 次（6 份）",
              "back": "segmentation\n防错：⚠️ PPT P3 误印 segmetnation，按规范拼！"
            },
            {
              "id": "vs19",
              "deck": "spell",
              "level": "red",
              "front": "采样",
              "sub": "实测 31 次（4 份）",
              "back": "sampling\n数字化第 1 步：analog → discrete pixels。"
            },
            {
              "id": "vs20",
              "deck": "spell",
              "level": "red",
              "front": "量化",
              "sub": "数字化第 2 步必背！",
              "back": "quantization\n防错：q-u-a-n-t-i-z-a-t-i-o-n；discrete integer values (DN)。"
            },
            {
              "id": "vs21",
              "deck": "spell",
              "level": "yellow",
              "front": "亮度",
              "sub": "实测 59 次（7 份）",
              "back": "brightness\n既指图像亮度，也指 K-T 变换第 1 分量。"
            },
            {
              "id": "vs22",
              "deck": "spell",
              "level": "yellow",
              "front": "对比度 / 反差",
              "sub": "实测 41 次（8 份）",
              "back": "contrast\nc-o-n-t-r-a-s-t；拉伸与增强核心目标。"
            },
            {
              "id": "vs23",
              "deck": "spell",
              "level": "yellow",
              "front": "拉伸",
              "sub": "实测 38 次（5 份）",
              "back": "stretching\n搭配：gray stretching / linear stretch。"
            },
            {
              "id": "vs24",
              "deck": "spell",
              "level": "yellow",
              "front": "卷积",
              "sub": "实测 34 次（4 份）",
              "back": "convolution\nc-o-n-v-o-l-u-t-i-o-n。"
            },
            {
              "id": "vs25",
              "deck": "spell",
              "level": "yellow",
              "front": "邻域",
              "sub": "实测 31 次（6 份）",
              "back": "neighborhood\n4-neighborhood / 8-neighborhood。"
            },
            {
              "id": "vs26",
              "deck": "spell",
              "level": "red",
              "front": "辐射校正",
              "sub": "08_2026 P107 样题必背！",
              "back": "radiometric correction（P107 亦作 radiation correction）\nr-a-d-i-o-m-e-t-r-i-c。"
            },
            {
              "id": "vs27",
              "deck": "spell",
              "level": "red",
              "front": "几何校正",
              "sub": "实测 43 次 · 08_2026 P107 样题！",
              "back": "geometric correction\ng-e-o-m-e-t-r-i-c；含 rough / precision。"
            },
            {
              "id": "vs28",
              "deck": "spell",
              "level": "yellow",
              "front": "大气校正",
              "sub": "实测 50 次",
              "back": "atmospheric correction\natmo + spheric。"
            },
            {
              "id": "vs29",
              "deck": "spell",
              "level": "red",
              "front": "监督 / 非监督",
              "sub": "实测 29 / 10 次",
              "back": "supervised / unsupervised\ns-u-p-e-r-v-i-s-e-d；有/无训练样本先验。"
            },
            {
              "id": "vs30",
              "deck": "spell",
              "level": "red",
              "front": "腐蚀 / 膨胀",
              "sub": "07/08 PPT 必考 · 录音点名！",
              "back": "erosion / dilation\n腐蚀(缩)；膨胀(扩，⚠️ 录音曾误转 relation！)。"
            },
            {
              "id": "vs31",
              "deck": "spell",
              "level": "red",
              "front": "拉普拉斯算子（审计补漏）",
              "sub": "06-2026 P55–61 · 实测 23 次",
              "back": "Laplacian operator\n二阶线性微分，4 邻域中间 -4 围四个 1，锐化公式 g = f - k·∇²f。"
            },
            {
              "id": "vs32",
              "deck": "spell",
              "level": "yellow",
              "front": "高斯滤波（审计补漏）",
              "sub": "06-2026 P34–37",
              "back": "Gaussian filtering / Gaussian filter\n线性加权平滑滤波，消除高斯噪声最优。"
            },
            {
              "id": "vs33",
              "deck": "spell",
              "level": "yellow",
              "front": "灰度重采样三法（审计补漏）",
              "sub": "04_2026 P86–93",
              "back": "gray resampling: Nearest Neighbor / Bilinear interpolation / Cubic convolution\n最邻近(保原值) / 双线性(4点略糊) / 三次卷积(16点清但慢)。"
            },
            {
              "id": "vs34",
              "deck": "spell",
              "level": "yellow",
              "front": "动态聚类 ISODATA（审计补漏）",
              "sub": "08_2026 P42–50 · 实测 18 次",
              "back": "ISODATA (Iterative Self-Organizing Data Analysis Techniques Algorithm)\n与 K-Means 区别：迭代中自动合并(merge)和分裂(split)，类数动态可变。"
            },
            {
              "id": "vt01",
              "deck": "trap",
              "level": "red",
              "front": "pass vs suppress / attenuate",
              "sub": "08_2026 P102–103 选择陷阱！",
              "back": "pass = 通过；suppress / attenuate = 抑制 / 削弱。\n高通滤波：low → suppress，high → pass！一定看清题干词序！"
            },
            {
              "id": "vt02",
              "deck": "trap",
              "level": "red",
              "front": "always vs sometimes",
              "sub": "08_2026 P104–105 判断陷阱！",
              "back": "always（总是）→ RS image is always quantified into [0,255] 为 F！\nsometimes（有时）→ 改成 sometimes 为 T！"
            },
            {
              "id": "vt03",
              "deck": "trap",
              "level": "red",
              "front": "identical / reverse",
              "sub": "03_2026 P5 判断原题！",
              "back": "identical = 相同的；reverse = 相反的。\n相同图像必有相同直方图，反之不一定成立（√）。"
            },
            {
              "id": "vt04",
              "deck": "trap",
              "level": "red",
              "front": "no difference / the same",
              "sub": "高频错误句式预警！",
              "back": "见到 'There is no difference between A and B'（如均衡化 vs 匹配、分割 vs 分类、平滑 vs 锐化）→ 多半为 F！"
            },
            {
              "id": "vt05",
              "deck": "trap",
              "level": "red",
              "front": "protect edges / reduce blur",
              "sub": "07_2026 P4 选择关键词！",
              "back": "保护边缘、减少模糊（+ salt and pepper noise 椒盐噪声）→ 秒选 Median filter（中值滤波）！"
            },
            {
              "id": "vt06",
              "deck": "trap",
              "level": "red",
              "front": "linear smoothing + Gaussian noise",
              "sub": "07_2026 P4 选择关键词！",
              "back": "线性平滑滤波 + 消除高斯噪声 → 秒选 Mean filter（均值滤波）！"
            },
            {
              "id": "vt07",
              "deck": "trap",
              "level": "yellow",
              "front": "cross-differential",
              "sub": "07_2026 P5 判断关键词！",
              "back": "交叉差分 → Roberts Gradient is a cross-differential method.（√）。"
            },
            {
              "id": "vt08",
              "deck": "trap",
              "level": "red",
              "front": "eliminate small objects / slender",
              "sub": "08_2026 P2 选择关键词！",
              "back": "消除小目标、在纤细处分离 → 秒选 Open operation（开运算）！"
            },
            {
              "id": "vt09",
              "deck": "trap",
              "level": "red",
              "front": "expand the boundary",
              "sub": "08_2026 P3 判断陷阱！",
              "back": "expand = 扩展边界（这是膨胀 dilation 的作用，不是腐蚀 erosion！故 Erosion expands boundary 为 F！）。"
            },
            {
              "id": "vt10",
              "deck": "trap",
              "level": "yellow",
              "front": "uniform / specific case",
              "sub": "03_2026 P5 判断原题！",
              "back": "均匀分布 / 特例 → 直方图均衡化是目标分布为均匀分布的直方图匹配特例（√）。"
            },
            {
              "id": "vt11",
              "deck": "trap",
              "level": "red",
              "front": "omission vs commission",
              "sub": "混淆矩阵必防混淆！",
              "back": "omission error = 漏分误差（列和，PA = 100% − 漏分）；\ncommission error = 错分误差（行和，UA = 100% − 错分）。"
            },
            {
              "id": "vt12",
              "deck": "trap",
              "level": "yellow",
              "front": "diagonal",
              "sub": "OA vs Kappa 核心词！",
              "back": "主对角线（正确分类像元）。OA 只看对角线；Kappa 还考虑非对角线的漏分与错分！"
            },
            {
              "id": "vt13",
              "deck": "trap",
              "level": "yellow",
              "front": "bimodal histogram",
              "sub": "阈值分割高频词！",
              "back": "双峰直方图 → 目标与背景分占两峰，阈值 T 取两峰之间谷底。"
            },
            {
              "id": "vt14",
              "deck": "trap",
              "level": "yellow",
              "front": "prior knowledge / training sample",
              "sub": "监督 vs 非监督判据！",
              "back": "有 → supervised（监督分类）；无 → unsupervised（非监督聚类）。"
            },
            {
              "id": "vt15",
              "deck": "trap",
              "level": "yellow",
              "front": "bridge",
              "sub": "05-2026 P48 必背比喻！",
              "back": "桥梁 → Fourier transform acts as a bridge linking spatial domain and frequency domain."
            },
            {
              "id": "vt16",
              "deck": "trap",
              "level": "red",
              "front": "ringing effect（审计补漏）",
              "sub": "06-2026 P76–85 频域高频词！",
              "back": "振铃效应：理想低通滤波陡峭截断产生明显振铃；巴特沃斯与指数滤波无明显振铃！"
            },
            {
              "id": "vt17",
              "deck": "trap",
              "level": "yellow",
              "front": "Spectral Angle / SAM（审计补漏）",
              "sub": "08_2026 P69–72 监督分类特色！",
              "back": "光谱角分类：计算像元光谱与端元向量夹角余弦，适于高光谱；两像元仅差比例常数（光照强弱）时仍判为一类！"
            },
            {
              "id": "vp01",
              "deck": "tpl",
              "level": "red",
              "front": "【英简模板 1】Image enhancement",
              "sub": "图像增强英文定义（06-2026 P5 & HW4）",
              "back": "Image enhancement aims to improve image quality and visual contrast. Its main contents include image smoothing (noise removal) and image sharpening (edge enhancement)."
            },
            {
              "id": "vp02",
              "deck": "tpl",
              "level": "red",
              "front": "【英简模板 2】Image smoothing",
              "sub": "图像平滑英文定义（06-2026 P9, P13）",
              "back": "Image smoothing is used to eliminate or minimize noise and improve image quality. It is essentially low-pass filtering, passing low-frequency components and suppressing high-frequency noise."
            },
            {
              "id": "vp03",
              "deck": "tpl",
              "level": "red",
              "front": "【英简模板 3】Image sharpening",
              "sub": "图像锐化英文定义（06-2026 P5, P9, P38 & HW4）",
              "back": "Image sharpening (edge enhancement) enhances edges, contours, and image details. It is essentially high-pass filtering, passing high-frequency components and attenuating low-frequency components."
            },
            {
              "id": "vp04",
              "deck": "tpl",
              "level": "red",
              "front": "【英简模板 4】Radiometric correction",
              "sub": "08_2026 P107 样题必背！（04_2026 P9）",
              "back": "Radiometric correction adjusts pixel radiance values to eliminate radiometric distortion caused by sensor conditions, atmosphere, and solar position/angle."
            },
            {
              "id": "vp05",
              "deck": "tpl",
              "level": "red",
              "front": "【英简模板 5】Geometric correction",
              "sub": "08_2026 P107 样题必背！（04_2026 P76–77）",
              "back": "Geometric correction eliminates geometric distortion using ground control points (GCPs) so the image matches a map projection. Two main steps: pixel coordinate transformation and gray resampling."
            },
            {
              "id": "vp06",
              "deck": "tpl",
              "level": "yellow",
              "front": "【英简模板 6】Supervised / Unsupervised & Fourier",
              "sub": "备用防换题！（08_2026 P7,17 & 05-2026 P48）",
              "back": "Unsupervised: automatic clustering without prior training samples; named afterward.\nSupervised: uses known categories and training samples in advance.\nFourier transform: a bridge linking the spatial domain and the frequency domain."
            }
          ]
        },
        {
          "type": "compareTable",
          "title": "15 道老师 PPT 原句挖空快练（点“遮盖”列自测默拼！）",
          "note": "全部挖空句直接取自 01–08 PPT 原文与 08_2026 P101 样题。点击右边黑条核对拼写！",
          "headers": [
            "#",
            "挖空原句（出处）",
            "答案（点格揭晓）"
          ],
          "maskableCols": [
            2
          ],
          "rows": [
            [
              "1",
              "Image enhancement contains image ___ and image ___. (08 P101)",
              "**sharpening / smoothing**"
            ],
            [
              "2",
              "Image smoothing can be done in spectral domain and ___ domain. (08 P101)",
              "**spatial**"
            ],
            [
              "3",
              "Image digitization converts analog to digital through ___ and ___. (01 P4)",
              "**sampling / quantization**"
            ],
            [
              "4",
              "In HSI model: Hue, ___, and ___. (03 P9–10)",
              "**Saturation / Intensity**"
            ],
            [
              "5",
              "Histogram ___ is a specific case of histogram ___ (uniform target). (03 P5)",
              "**equalization / matching**"
            ],
            [
              "6",
              "___ is a data describing data. (01 P15)",
              "**Metadata**"
            ],
            [
              "7",
              "Fourier transform acts as a ___ between spatial and frequency domains. (05 P48)",
              "**bridge**"
            ],
            [
              "8",
              "Smoothing is essentially ___ filtering; sharpening is ___ filtering. (07 P3)",
              "**low-pass / high-pass**"
            ],
            [
              "9",
              "___ filter suppresses salt-and-pepper noise and protects edges. (07 P4)",
              "**Median**"
            ],
            [
              "10",
              "___ filter is a linear smoothing filter for Gaussian noise. (07 P4)",
              "**Mean**"
            ],
            [
              "11",
              "Gradient segmentation consists of ___ detection and edge linking. (08 P3)",
              "**edge**"
            ],
            [
              "12",
              "Basic morphological ops: ___, ___, opening, and closing. (07 P47)",
              "**erosion / dilation**"
            ],
            [
              "13",
              "Classification with training samples in advance is ___ classification. (08 P7)",
              "**supervised**"
            ],
            [
              "14",
              "Geometric precision correction uses ground ___ points and gray ___. (04 P76–77)",
              "**control / resampling**"
            ],
            [
              "15",
              "___ accuracy = 100% − omission; ___ accuracy = 100% − commission. (08 P92–93)",
              "**producer's / user's**"
            ]
          ]
        }
      ]
    },
    {
      "id": "formulas",
      "label": "公式与计算库",
      "icon": "📐",
      "blocks": [
        {
          "type": "formulaSheet",
          "title": "遥感数字图像处理核心计算公式（共 12 张，含本次审计补齐 3 张！）",
          "items": [
            {
              "id": "f_storage",
              "name": "遥感影像存储空间换算",
              "tag": "HW1 / 01 P9–10 / 教材 P36",
              "formula": "Q = M × N × K × b (bit)；Byte = Q / 8；KB = Byte / 1024；MB = KB / 1024",
              "vars": [
                {
                  "sym": "K",
                  "desc": "波段数：灰度=1，彩色 RGB=3，Landsat-5 TM=7"
                },
                {
                  "sym": "b",
                  "desc": "每像元量化位数（8 bit = 1 Byte）"
                },
                {
                  "sym": "辅助参数",
                  "desc": "教材 P36：一般为 1；ERDAS 金字塔索引一般取 1.4"
                }
              ],
              "example": "HW1（1024×512 TM, 8 bit）：Q = 1024×512×7×8 = 29,360,128 bit = 3,670,016 B = 3,584 KB = **3.5 MB**。"
            },
            {
              "id": "f_hist",
              "name": "灰度直方图 & 直方图均衡化",
              "tag": "大纲计算 4 / HW2 / 08 P111",
              "formula": "H(i) = nᵢ / N &nbsp;&nbsp;|&nbsp;&nbsp; sₖ = (L − 1) · I(k)",
              "vars": [
                {
                  "sym": "I(k)",
                  "desc": "累计频率 = ∑ p(i)"
                },
                {
                  "sym": "大纲口径",
                  "desc": "sₖ = (L−1)·I(k) 后四舍五入（大纲 P17：L=8, 7·I(k)）"
                },
                {
                  "sym": "HW2 口径",
                  "desc": "先 ⌊(N−1)·T + 1⌋ 向下取整，再线性映射回原灰度区间 [min, max]"
                }
              ],
              "example": "大纲 P17：频数 [2,5,4,7,4,2,1] → I=[0.08..1.00] → 映射 **1→1,2→2,3→3,4→5,5→6,6→7,7→7**。"
            },
            {
              "id": "f_stretch",
              "name": "2% 线性拉伸 & 分段线性拉伸",
              "tag": "大纲计算 3 / 简答 4",
              "formula": "g = [(g₂ − g₁) / (f₂ − f₁)] · (f − f₁) + g₁",
              "vars": [
                {
                  "sym": "2% 拉伸",
                  "desc": "取累计频率 2% 和 98% 灰度作 [a, b]，拉伸至 [0, 255]"
                },
                {
                  "sym": "分段拉伸",
                  "desc": "按区间 [0,f₁]、[f₁,f₂]、[f₂,fₘₐₓ] 分别代入斜率公式"
                }
              ],
              "example": "大纲计算 3（[0,16], [7,12]→[2,14]）：[0,7]→(2/7)f；[7,12]→(12/5)(f−7)+2；[12,16]→0.5(f−12)+14。"
            },
            {
              "id": "f_rad",
              "name": "辐射定标（增益/偏移）与太阳高度角校正",
              "tag": "HW3 / 08 P110 / 教材 P114",
              "formula": "Lλ = Gain × DN + Offset(Bias) &nbsp;&nbsp;|&nbsp;&nbsp; ρ = (π · Lλ · d²) / (ESUNλ · cosθ)",
              "vars": [
                {
                  "sym": "Gain",
                  "desc": "(Lₘₐₓ − Lₘᵢₙ) / 255（8 位量化）"
                },
                {
                  "sym": "Bias/Offset",
                  "desc": "偏移截距（负值直接做减法）"
                },
                {
                  "sym": "太阳高度角",
                  "desc": "04_2026 P68：f(x,y) = g(x,y) / sinθ"
                }
              ],
              "example": "HW3 (1,1) DN=104，Gain=1.535，Offset=−29.98126 → L = 1.535×104 − 29.98126 = 129.66 ≈ **130**。"
            },
            {
              "id": "f_atmos",
              "name": "大气校正：内部平均法 & 暗像素回归法（审计补漏）",
              "tag": "04_2026 P54, P61–63",
              "formula": "ρλ = Rλ / Fλ &nbsp;&nbsp;|&nbsp;&nbsp; L_b = β·L_a + α （逐像元减 α 去程辐射）",
              "vars": [
                {
                  "sym": "β",
                  "desc": "∑(L_a − L̄_a)(L_b − L̄_b) / ∑(L_a − L̄_a)²"
                },
                {
                  "sym": "α",
                  "desc": "L̄_b − β·L̄_a（波段 a 为 0 时波段 b 残余亮度 = 程辐射）"
                }
              ],
              "example": "04_2026 P63 例题：L_a=[1,1,1,2,2,2,3,3,3] (均2)，L_b=[3,3,3,5,5,5,7,7,7] (均5) → β=2, α=1 → 减 1 得 **[2,2,2,4,4,4,6,6,6]**。"
            },
            {
              "id": "f_gcp",
              "name": "几何精纠正多项式最少控制点数",
              "tag": "04_2026 P83",
              "formula": "N_min = (k + 1)(k + 2) / 2",
              "vars": [
                {
                  "sym": "k = 1",
                  "desc": "一次线性多项式 → 至少 3 个 GCP"
                },
                {
                  "sym": "k = 2",
                  "desc": "二次多项式 → 至少 6 个 GCP（并非阶数越高越准！）"
                }
              ]
            },
            {
              "id": "f_vi",
              "name": "常用植被指数（RVI / DVI / NDVI / EVI）",
              "tag": "大纲计算 1 / 08 P112",
              "formula": "RVI = NIR/R &nbsp;|&nbsp; DVI = NIR−R &nbsp;|&nbsp; NDVI = (NIR−R)/(NIR+R)",
              "vars": [
                {
                  "sym": "EVI",
                  "desc": "2.5 × (NIR − R) / (NIR + 6R − 7.5B + 1)"
                },
                {
                  "sym": "TM/ETM+",
                  "desc": "B=B1, G=B2, R=B3, NIR=B4"
                },
                {
                  "sym": "OLI (L8)",
                  "desc": "B=B2, G=B3, R=B4, NIR=B5（B1 是海岸波段！）"
                }
              ],
              "example": "08_2026 P112（OLI [15,10,20,18,63,27,18]）：R=18, NIR=63 → NDVI=**0.5556**, RVI=**3.50**, DVI=**45**。"
            },
            {
              "id": "f_grad",
              "name": "梯度锐化双/单方向规则 & 锐化 5 种输出形式",
              "tag": "大纲计算 2 / 06 P39–41",
              "formula": "双方向：G = |G₁| + |G₂| &nbsp;&nbsp;|&nbsp;&nbsp; 单方向：直接卷积",
              "vars": [
                {
                  "sym": "尺寸变化",
                  "desc": "不扩边：Roberts 7×7→6×6；Prewitt/Sobel 7×7→5×5"
                },
                {
                  "sym": "5 种输出",
                  "desc": "① grad；② ≥T取grad否则f；③ ≥T取LG否则f；④ ≥T取grad否则LB；⑤ ≥T取LG否则LB(二值)"
                }
              ],
              "example": "大纲计算 2 原图 (4,4) Sobel 窗口：G₁=−18, G₂=18 → |−18|+|18| = **36**。"
            },
            {
              "id": "f_laplace",
              "name": "拉普拉斯二阶微分算子与锐化公式（审计补漏）",
              "tag": "06-2026 P55–61 / HW4",
              "formula": "∇²f = f(x+1,y)+f(x−1,y)+f(x,y+1)+f(x,y−1) − 4f(x,y) &nbsp;&nbsp;|&nbsp;&nbsp; g = f − k·∇²f",
              "vars": [
                {
                  "sym": "4 邻域模板",
                  "desc": "[0, 1, 0; 1, -4, 1; 0, 1, 0]（8 邻域为四周全 1 中间 -8 或取反）"
                },
                {
                  "sym": "性质",
                  "desc": "检测变化率的变化；灰度均匀及均匀变化区域结果为 0，突出突变边缘"
                }
              ],
              "example": "取 k=1 做 g = f − ∇²f，即可在保留原图背景的同时显著放大边缘对比度。"
            },
            {
              "id": "f_freq",
              "name": "频率域理想 / 巴特沃斯 / 指数滤波器（审计补漏）",
              "tag": "06-2026 P71–85",
              "formula": "巴特沃斯低通：H = 1 / [1 + (D/D₀)²ⁿ] &nbsp;&nbsp;|&nbsp;&nbsp; 指数低通：H = exp[−(D/D₀)ⁿ]",
              "vars": [
                {
                  "sym": "D(u,v)",
                  "desc": "频谱点距中心原点距离 √(u² + v²)，D₀ 为截止频率"
                },
                {
                  "sym": "高通变换",
                  "desc": "把比值 D/D₀ 倒置为 D₀/D（理想滤波 D≤D₀ 取 0、D>D₀ 取 1）"
                },
                {
                  "sym": "振铃效应",
                  "desc": "理想滤波陡峭截断产生明显振铃；巴特沃斯与指数无明显振铃"
                }
              ]
            },
            {
              "id": "f_km",
              "name": "K-Means 聚类距离与中心更新",
              "tag": "大纲计算 5 / HW5",
              "formula": "d²(X, Zⱼ) = ∑ (x_b − z_{j,b})² &nbsp;&nbsp;|&nbsp;&nbsp; Zⱼ⁽ᵗ⁺¹⁾ = (1/Nⱼ) ∑ X",
              "vars": [
                {
                  "sym": "终止条件",
                  "desc": "所有类的类中心均不再变化：Zⱼ⁽ᵗ⁺¹⁾ = Zⱼ⁽ᵗ⁾"
                }
              ],
              "example": "HW5（3 波段 4 点）：初分 (C1C2)/(C3C4) 1 轮即收敛；大纲计算 5（2 波段 4 点）：B 改投 (CD)，终类 **(A) 和 (BCD)**。"
            },
            {
              "id": "f_cm",
              "name": "混淆矩阵 5 指标 + Kappa 系数",
              "tag": "大纲计算 6 / 教材 P295",
              "formula": "K = [N·∑xᵢᵢ − ∑(xᵢ₊·x₊ᵢ)] / [N² − ∑(xᵢ₊·x₊ᵢ)]",
              "vars": [
                {
                  "sym": "错分/UA",
                  "desc": "行=分类图：错分=(E+F)/G；UA=A/G=100%−错分"
                },
                {
                  "sym": "漏分/PA",
                  "desc": "列=检验数据：漏分=(B+C)/D；PA=A/D=100%−漏分"
                },
                {
                  "sym": "OA",
                  "desc": "主对角线之和 / 总样本数 N"
                }
              ],
              "example": "大纲计算 6（N=2491, ∑xᵢᵢ=2260, ∑xᵢ₊x₊ᵢ=1,241,298）：OA=**90.7%**, 耕地 UA=**81.9%**, 建设用地 PA=**91.4%**, Kappa=**0.8841（极好）**。"
            }
          ]
        },
        {
          "type": "callout",
          "tone": "info",
          "title": "⚡ 课后习题 HW1–HW5 + 08_2026 P110–112 速查核对卡",
          "items": [
            "**HW1（TM 存储）**：1024×512×7×8 bit → **29,360,128 bit = 3.5 MB**（`01` P10 彩色 1024×768 = **2.25 MB**）。",
            "**HW2（均衡化）**：`⌊7T+1⌋` → `[1,3,5,6,7,7,7,8]` → 对应原值 `[0,2,4,5,6,6,6,7]`。",
            "**HW3（去噪+校正）**：噪点 `8` 在 **`(3,5)`** → 3×3 均值滤波 → `L = 1.535×DN − 29.98126`。",
            "**08_2026 P110（中值+校正）**：两个噪点 `250` 在 **`(1,3)` 和 `(4,3)`** → 复制边缘 3×3 中值均为 **`12`** → `L = 2.0×DN − 10`。",
            "**08_2026 P111（5×5 均衡化）**：值域 `10..17`（L=8），`10+7I` 四舍五入：`10→10,11→11,12→12,13→13,14→15,15→16,16→17,17→17`。",
            "**08_2026 P112（OLI 指数）**：`[15,10,20,18,63,27,18]` → NDVI=**0.5556**，RVI=**3.50**，DVI=**45**。"
          ]
        }
      ]
    },
    {
      "id": "tables",
      "label": "参数对比速查",
      "icon": "📊",
      "blocks": [
        {
          "type": "compareTable",
          "title": "表 1：空间分辨率三级分类对比（点击“遮盖”秒背！）",
          "headers": [
            "级别",
            "阈值",
            "代表传感器",
            "重访周期",
            "典型应用"
          ],
          "maskableCols": [
            1,
            2,
            3,
            4
          ],
          "rows": [
            [
              "**高空间分辨率**",
              "`< 10 m`",
              "SPOT、QuickBird、IKONOS",
              "长（数天）",
              "数字城市、工程制图、定点监测"
            ],
            [
              "**中空间分辨率**",
              "`10–100 m`",
              "ASTER、Landsat TM",
              "中（数周）",
              "土地利用/覆盖、资源、景观"
            ],
            [
              "**低空间分辨率**",
              "`> 100 m`",
              "NOAA、MODIS",
              "短（数小时）",
              "洪水、火灾、云、沙尘暴等大范围监测"
            ]
          ]
        },
        {
          "type": "compareTable",
          "title": "表 2：遥感常用波段合成对照（TM vs OLI vs Sentinel-2）",
          "headers": [
            "传感器",
            "真彩色（R, G, B）",
            "标准假彩色（NIR→R, R→G, G→B）",
            "计算 NDVI 用到的波段"
          ],
          "maskableCols": [
            1,
            2,
            3
          ],
          "rows": [
            [
              "**Landsat 4-5 TM / 7 ETM+**",
              "`3, 2, 1`",
              "`4, 3, 2`",
              "`R = B3, NIR = B4`"
            ],
            [
              "**Landsat 8 OLI**",
              "`4, 3, 2`",
              "`5, 4, 3`",
              "`R = B4, NIR = B5`（B1 非蓝波段）"
            ],
            [
              "**Sentinel-2（04 P3）**",
              "`R = B4`",
              "`R = B8`",
              "`R = B4, NIR = B8`"
            ]
          ]
        },
        {
          "type": "compareTable",
          "title": "表 3：图像噪声 × 滤波器匹配速查",
          "headers": [
            "噪声类型",
            "分布特征",
            "首选滤波方式",
            "作用与局限"
          ],
          "maskableCols": [
            1,
            2,
            3
          ],
          "rows": [
            [
              "**高斯噪声**",
              "服从高斯概率密度分布",
              "**均值滤波 / 高斯滤波（线性低通）**",
              "算法简单有效（高斯最优），但会略模糊边缘"
            ],
            [
              "**椒盐噪声（脉冲）**",
              "双极黑白离散噪点",
              "**中值滤波（非线性排序）**",
              "治椒盐极好且**保留边缘减少模糊**"
            ],
            [
              "**周期噪声**",
              "成像设备引起，唯一空间依赖性噪声",
              "**频率域滤波（如带阻）**",
              "傅里叶变换后在频谱上精准剔除"
            ]
          ]
        },
        {
          "type": "compareTable",
          "title": "表 4：频率域 4 类滤波 & 数学形态学 4 运算",
          "headers": [
            "类别",
            "名称",
            "核心操作",
            "效果 / 作用"
          ],
          "maskableCols": [
            2,
            3
          ],
          "rows": [
            [
              "频域滤波",
              "**低通 Low-pass**",
              "保留低频、抑制高频",
              "平滑图像、去噪"
            ],
            [
              "频域滤波",
              "**高通 High-pass**",
              "保留高频、抑制低频",
              "锐化、突出边缘轮廓"
            ],
            [
              "频域滤波",
              "**带通 / 带阻**",
              "保留 / 阻止特定频段",
              "提取或剔除特定尺度/周期噪声"
            ],
            [
              "形态学",
              "**腐蚀 Erosion (⊖)**",
              "消除边界点",
              "目标缩小，去小目标/断细颈"
            ],
            [
              "形态学",
              "**膨胀 Dilation (⊕)**",
              "合并接触背景点",
              "目标扩大，填洞/连邻近目标"
            ],
            [
              "形态学",
              "**开运算 Opening (∘)**",
              "先腐蚀后膨胀",
              "去小目标、细颈分离、滤背景噪"
            ],
            [
              "形态学",
              "**闭运算 Closing (•)**",
              "先膨胀后腐蚀",
              "填细小空洞、连邻近、滤前景噪"
            ]
          ]
        },
        {
          "type": "compareTable",
          "title": "表 5：易混淆概念秒杀总表（判断/选择/论述高频）",
          "headers": [
            "对比组",
            "一句话秒杀区分"
          ],
          "maskableCols": [
            1
          ],
          "rows": [
            [
              "**增强 vs 平滑 vs 锐化**",
              "增强是大类，包含平滑（保低频去噪）和锐化（强高频突边缘）"
            ],
            [
              "**K-T 变换 vs K-L 变换**",
              "K-T 系数与具体图像**无关**（MSS/TM/ETM+）；K-L 系数与具体图像**有关**"
            ],
            [
              "**监督 vs 非监督分类**",
              "**有**先验训练样本 = 监督（先训再判）；**无**先验 = 非监督（先聚再命名）"
            ],
            [
              "**分割 vs 分类**",
              "分割划互不相交同质区域（适合高空间分辨率）；分类按特征贴地物语义标签"
            ],
            [
              "**UA / 错分 vs PA / 漏分**",
              "行=分类图（**UA=A/行和=1−错分**）；列=检验图（**PA=A/列和=1−漏分**）"
            ],
            [
              "**OA vs Kappa**",
              "OA 只用对角线；Kappa 同时考虑对角线正确与非对角线漏分/错分"
            ]
          ]
        },
        {
          "type": "compareTable",
          "title": "表 6：审计补漏速查（三种重采样 / 频域振铃 / ISODATA vs K-Means）",
          "note": "全部补齐自 04_2026 P86–93、06-2026 P70–85、08_2026 P42–50。",
          "headers": [
            "专题",
            "方法 / 对象",
            "核心机制",
            "优缺点 / 考场辨析"
          ],
          "maskableCols": [
            2,
            3
          ],
          "rows": [
            [
              "重采样",
              "**最邻近法 NN**",
              "取最近 1 点灰度",
              "**不破坏原始灰度**、最快；最大误差 0.5 像元、锯齿不连续"
            ],
            [
              "重采样",
              "**双线性内插 Bilinear**",
              "周围 **4 点**双向线性插值",
              "简单有精度；有平滑效应、损失边缘细节致模糊"
            ],
            [
              "重采样",
              "**三次卷积 Cubic**",
              "周围 **16 点**高阶卷积",
              "清晰均衡、质量最高；**破坏原始数据**、计算量大"
            ],
            [
              "频域振铃",
              "**理想滤波器 Ideal**",
              "在 D₀ 处陡峭阶跃截断",
              "产生**明显振铃效应（ringing effect）**"
            ],
            [
              "频域振铃",
              "**巴特沃斯 / 指数**",
              "平滑过渡曲线",
              "**无明显振铃效应**（指数边缘模糊大于巴特沃斯）"
            ],
            [
              "非监督",
              "**K-Means vs ISODATA**",
              "均迭代求均值更新类中心",
              "K-Means 类别数固定；**ISODATA 自动合并/分裂，类数动态可变**"
            ]
          ]
        }
      ]
    },
    {
      "id": "diagrams",
      "label": "必画流程与模板图",
      "icon": "✏️",
      "blocks": [
        {
          "type": "diagramGallery",
          "items": [
            {
              "id": "d_kmeans",
              "rank": "TOP 1 必画",
              "slide": "大纲 P11 / 论述 3",
              "title": "K-Means 聚类算法标准流程图",
              "tip": "画清 4 步闭环 + 菱形判断框 + Y/N 分支！",
              "checklist": [
                "选 k 个初始中心",
                "按欧氏距离最近分像元",
                "求均值更新类中心",
                "判断类中心是否不变（否→循环，是→结束）"
              ],
              "svg": "<svg viewBox='0 0 720 420' width='100%' xmlns='http://www.w3.org/2000/svg' style='font-family:sans-serif'><defs><marker id='arK' markerWidth='8' markerHeight='8' refX='7' refY='4' orient='auto'><path d='M0,0 L8,4 L0,8 Z' fill='#0f172a'/></marker></defs><rect width='720' height='420' fill='#f8fafc' rx='10'/><text x='360' y='28' text-anchor='middle' font-size='15' font-weight='bold' fill='#0f172a'>K-Means 聚类算法标准流程图（大纲 P11 / 论述 3 必画）</text><rect x='275' y='46' width='170' height='36' rx='18' fill='#dcfce7' stroke='#059669' stroke-width='2'/><text x='360' y='69' text-anchor='middle' font-size='13' font-weight='bold' fill='#065f46'>开始 (Start)</text><path d='M360,82 L360,104' stroke='#0f172a' stroke-width='2' marker-end='url(#arK)'/><rect x='190' y='106' width='340' height='44' rx='6' fill='#dbeafe' stroke='#2563eb' stroke-width='2'/><text x='360' y='125' text-anchor='middle' font-size='12' font-weight='bold' fill='#1e3a8a'>任选 k (或 m) 个初始聚类中心</text><text x='360' y='142' text-anchor='middle' font-size='11' fill='#1e40af'>Z₁⁽¹⁾, Z₂⁽¹⁾, ..., Zₖ⁽¹⁾（可设最大迭代次数 I）</text><path d='M360,150 L360,174' stroke='#0f172a' stroke-width='2' marker-end='url(#arK)'/><rect x='190' y='176' width='340' height='44' rx='6' fill='#e0f2fe' stroke='#0284c7' stroke-width='2'/><text x='360' y='195' text-anchor='middle' font-size='12' font-weight='bold' fill='#0c4a6e'>所有像元按欧氏距离最近分到对应类</text><text x='360' y='212' text-anchor='middle' font-size='11' fill='#0369a1'>比较 d² = ‖X − Zⱼ⁽ᵗ⁾‖²，归入最小距离类 Sⱼ⁽ᵗ⁾</text><path d='M360,220 L360,242' stroke='#0f172a' stroke-width='2' marker-end='url(#arK)'/><rect x='190' y='244' width='340' height='42' rx='6' fill='#fef3c7' stroke='#d97706' stroke-width='2'/><text x='360' y='262' text-anchor='middle' font-size='12' font-weight='bold' fill='#92400e'>计算各类均值，更新新的类中心</text><text x='360' y='278' text-anchor='middle' font-size='11' fill='#b45309'>Zⱼ⁽ᵗ⁺¹⁾ = (1 / Nⱼ) · Σ X</text><path d='M360,286 L360,304' stroke='#0f172a' stroke-width='2' marker-end='url(#arK)'/><polygon points='360,306 475,336 360,366 245,336' fill='#fee2e2' stroke='#dc2626' stroke-width='2'/><text x='360' y='333' text-anchor='middle' font-size='12' font-weight='bold' fill='#991b1b'>所有类中心不变？</text><text x='360' y='349' text-anchor='middle' font-size='10' fill='#991b1b'>Zⱼ⁽ᵗ⁺¹⁾ = Zⱼ⁽ᵗ⁾</text><path d='M245,336 L120,336 L120,198 L188,198' fill='none' stroke='#dc2626' stroke-width='2' marker-end='url(#arK)'/><text x='172' y='328' font-size='12' font-weight='bold' fill='#dc2626'>否 (N) 继续迭代</text><path d='M360,366 L360,382' stroke='#059669' stroke-width='2' marker-end='url(#arK)'/><text x='382' y='378' font-size='11' font-weight='bold' fill='#059669'>是 (Y)</text><rect x='235' y='384' width='250' height='28' rx='14' fill='#dcfce7' stroke='#059669' stroke-width='2'/><text x='360' y='402' text-anchor='middle' font-size='12' font-weight='bold' fill='#065f46'>结束（人工判读命名地物类型）</text></svg>"
            },
            {
              "id": "d_grads",
              "rank": "TOP 2 必背",
              "slide": "大纲 P8–9 / 计算 2",
              "title": "Roberts → Prewitt → Sobel 梯度模板递进图",
              "tip": "记住递进关系：2×2 → 3×3 等权 → 3×3 加权 ±2！",
              "checklist": [
                "Roberts h₁=[1,0;0,-1], h₂=[0,-1;1,0]",
                "Prewitt 3×3 全是 ±1 等权",
                "Sobel 3×3 中心邻近 ±2 加权",
                "双方向 |G₁|+|G₂|，单方向直接卷积"
              ],
              "svg": "<svg viewBox='0 0 820 265' width='100%' xmlns='http://www.w3.org/2000/svg' style='font-family:sans-serif'><rect width='820' height='265' fill='#f8fafc' rx='10'/><text x='410' y='26' text-anchor='middle' font-size='15' font-weight='bold' fill='#0f172a'>三种经典梯度算子模板与递进关系（Roberts → Prewitt → Sobel）</text><rect x='25' y='48' width='220' height='190' rx='8' fill='#fff' stroke='#059669' stroke-width='1.8'/><text x='135' y='72' text-anchor='middle' font-size='13' font-weight='bold' fill='#065f46'>① Roberts (2×2)</text><text x='135' y='90' text-anchor='middle' font-size='10' fill='#64748b'>最基础 · 交叉对角差分</text><g font-size='13' font-weight='bold' text-anchor='middle'><rect x='50' y='112' width='36' height='32' fill='#ecfdf5' stroke='#059669'/><text x='68' y='133'>1</text><rect x='86' y='112' width='36' height='32' fill='#ecfdf5' stroke='#059669'/><text x='104' y='133'>0</text><rect x='50' y='144' width='36' height='32' fill='#ecfdf5' stroke='#059669'/><text x='68' y='165'>0</text><rect x='86' y='144' width='36' height='32' fill='#ecfdf5' stroke='#059669'/><text x='104' y='165'>-1</text><text x='86' y='198' font-size='11' fill='#334155'>h₁</text><rect x='145' y='112' width='36' height='32' fill='#ecfdf5' stroke='#059669'/><text x='163' y='133'>0</text><rect x='181' y='112' width='36' height='32' fill='#ecfdf5' stroke='#059669'/><text x='199' y='133'>-1</text><rect x='145' y='144' width='36' height='32' fill='#ecfdf5' stroke='#059669'/><text x='163' y='165'>1</text><rect x='181' y='144' width='36' height='32' fill='#ecfdf5' stroke='#059669'/><text x='199' y='165'>0</text><text x='181' y='198' font-size='11' fill='#334155'>h₂</text></g><text x='135' y='224' text-anchor='middle' font-size='10' fill='#475569'>7×7 不扩边 → 6×6</text><text x='262' y='148' font-size='22' font-weight='bold' fill='#059669' text-anchor='middle'>→</text><rect x='280' y='48' width='250' height='190' rx='8' fill='#fff' stroke='#0284c7' stroke-width='1.8'/><text x='405' y='72' text-anchor='middle' font-size='13' font-weight='bold' fill='#0c4a6e'>② Prewitt (3×3)</text><text x='405' y='90' text-anchor='middle' font-size='10' fill='#64748b'>扩展 3×3 · 等权重 (±1)</text><g font-size='11' font-weight='bold' text-anchor='middle'><rect x='295' y='108' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='311' y='125'>-1</text><rect x='327' y='108' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='343' y='125'>-1</text><rect x='359' y='108' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='375' y='125'>-1</text><rect x='295' y='134' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='311' y='151'>0</text><rect x='327' y='134' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='343' y='151'>0</text><rect x='359' y='134' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='375' y='151'>0</text><rect x='295' y='160' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='311' y='177'>1</text><rect x='327' y='160' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='343' y='177'>1</text><rect x='359' y='160' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='375' y='177'>1</text><text x='343' y='203' fill='#334155'>h₁</text><rect x='418' y='108' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='434' y='125'>-1</text><rect x='450' y='108' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='466' y='125'>0</text><rect x='482' y='108' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='498' y='125'>1</text><rect x='418' y='134' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='434' y='151'>-1</text><rect x='450' y='134' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='466' y='151'>0</text><rect x='482' y='134' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='498' y='151'>1</text><rect x='418' y='160' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='434' y='177'>-1</text><rect x='450' y='160' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='466' y='177'>0</text><rect x='482' y='160' width='32' height='26' fill='#e0f2fe' stroke='#0284c7'/><text x='498' y='177'>1</text><text x='466' y='203' fill='#334155'>h₂</text></g><text x='405' y='224' text-anchor='middle' font-size='10' fill='#475569'>7×7 不扩边 → 5×5</text><text x='547' y='148' font-size='22' font-weight='bold' fill='#dc2626' text-anchor='middle'>→</text><rect x='565' y='48' width='240' height='190' rx='8' fill='#fff' stroke='#dc2626' stroke-width='2'/><text x='685' y='72' text-anchor='middle' font-size='13' font-weight='bold' fill='#991b1b'>③ Sobel (3×3)</text><text x='685' y='90' text-anchor='middle' font-size='10' fill='#64748b'>3×3 加权 (±2 突出中心邻域)</text><g font-size='11' font-weight='bold' text-anchor='middle'><rect x='578' y='108' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='593' y='125'>-1</text><rect x='609' y='108' width='31' height='26' fill='#fecaca' stroke='#dc2626'/><text x='624' y='125'>-2</text><rect x='640' y='108' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='655' y='125'>-1</text><rect x='578' y='134' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='593' y='151'>0</text><rect x='609' y='134' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='624' y='151'>0</text><rect x='640' y='134' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='655' y='151'>0</text><rect x='578' y='160' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='593' y='177'>1</text><rect x='609' y='160' width='31' height='26' fill='#fecaca' stroke='#dc2626'/><text x='624' y='177'>2</text><rect x='640' y='160' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='655' y='177'>1</text><text x='624' y='203' fill='#334155'>h₁</text><rect x='698' y='108' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='713' y='125'>-1</text><rect x='729' y='108' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='744' y='125'>0</text><rect x='760' y='108' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='775' y='125'>1</text><rect x='698' y='134' width='31' height='26' fill='#fecaca' stroke='#dc2626'/><text x='713' y='151'>-2</text><rect x='729' y='134' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='744' y='151'>0</text><rect x='760' y='134' width='31' height='26' fill='#fecaca' stroke='#dc2626'/><text x='775' y='151'>2</text><rect x='698' y='160' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='713' y='177'>-1</text><rect x='729' y='160' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='744' y='177'>0</text><rect x='760' y='160' width='31' height='26' fill='#fee2e2' stroke='#dc2626'/><text x='775' y='177'>1</text><text x='744' y='203' fill='#334155'>h₂</text></g><text x='685' y='224' text-anchor='middle' font-size='10' fill='#475569'>双方向 |G₁|+|G₂|｜单方向直接卷积</text></svg>"
            },
            {
              "id": "d_stretch",
              "rank": "TOP 3 必画",
              "slide": "大纲 P16 计算 3",
              "title": "分段线性拉伸折线图（[0,16], [7,12]→[2,14]）",
              "tip": "考场画坐标轴时务必标清 4 个拐点坐标！",
              "checklist": [
                "拐点 (0,0), (7,2), (12,14), (16,16)",
                "中段斜率 12/5 = 2.4（拉大目标对比度）",
                "三段公式各自对应定义域与值域"
              ],
              "svg": "<svg viewBox='0 0 640 310' width='100%' xmlns='http://www.w3.org/2000/svg' style='font-family:sans-serif'><defs><marker id='arS' markerWidth='8' markerHeight='8' refX='7' refY='4' orient='auto'><path d='M0,0 L8,4 L0,8 Z' fill='#0f172a'/></marker></defs><rect width='640' height='310' fill='#f8fafc' rx='10'/><text x='320' y='26' text-anchor='middle' font-size='14' font-weight='bold' fill='#0f172a'>分段线性拉伸曲线（大纲计算 3：[0,16]，目标 [7,12] → [2,14]）</text><line x1='80' y1='260' x2='560' y2='260' stroke='#0f172a' stroke-width='2' marker-end='url(#arS)'/><line x1='80' y1='260' x2='80' y2='45' stroke='#0f172a' stroke-width='2' marker-end='url(#arS)'/><text x='572' y='265' font-size='12' font-weight='bold'>f(a,b)</text><text x='64' y='44' font-size='12' font-weight='bold'>g(a,b)</text><line x1='80' y1='260' x2='528' y2='60' stroke='#94a3b8' stroke-width='1.3' stroke-dasharray='5 4'/><polyline points='80,260 276,235 416,85 528,60' fill='none' stroke='#059669' stroke-width='3.5'/><path d='M276,260 L276,235 L80,235 M416,260 L416,85 L80,85 M528,260 L528,60 L80,60' fill='none' stroke='#cbd5e1' stroke-dasharray='4 3'/><circle cx='80' cy='260' r='4.5' fill='#059669'/><circle cx='276' cy='235' r='5' fill='#dc2626'/><circle cx='416' cy='85' r='5' fill='#dc2626'/><circle cx='528' cy='60' r='4.5' fill='#059669'/><g font-size='11' fill='#334155'><text x='68' y='275'>0</text><text x='272' y='277'>7</text><text x='409' y='277'>12</text><text x='521' y='277'>16</text><text x='60' y='239'>2</text><text x='55' y='89'>14</text><text x='55' y='64'>16</text><text x='165' y='230' fill='#065f46'>g = (2/7)f</text><text x='362' y='168' font-weight='bold' fill='#dc2626'>斜率 12/5 = 2.4</text><text x='352' y='184' font-size='10' fill='#991b1b'>目标对比度显著拉大</text><text x='442' y='54' fill='#065f46'>g = 0.5(f−12)+14</text></g></svg>"
            },
            {
              "id": "d_formats",
              "rank": "TOP 4 理解",
              "slide": "01 PPT / 大纲 P2–3",
              "title": "BSQ / BIL / BIP 数据排布对比图",
              "tip": "记住谁保空间连续（BSQ），谁破空间连续（BIP）！",
              "checklist": [
                "BSQ 按波段分块",
                "BIL 按行分块再按波段",
                "BIP 以像元为核心存储各波段"
              ],
              "svg": "<svg viewBox='0 0 820 260' width='100%' xmlns='http://www.w3.org/2000/svg' style='font-family:sans-serif'><rect width='820' height='260' fill='#f8fafc' rx='10'/><text x='410' y='26' text-anchor='middle' font-size='15' font-weight='bold' fill='#0f172a'>BSQ / BIL / BIP 三种通用遥感影像数据排布示意（3 波段示例）</text><text x='40' y='74' font-size='13' font-weight='bold' fill='#059669'>BSQ</text><text x='40' y='90' font-size='10' fill='#475569'>按波段顺序</text><rect x='115' y='56' width='215' height='36' rx='4' fill='#fecaca' stroke='#dc2626' stroke-width='1.6'/><text x='222' y='79' text-anchor='middle' font-size='11' font-weight='bold' fill='#991b1b'>波段 1：全部像元 (1,1)…(M,N)</text><rect x='338' y='56' width='215' height='36' rx='4' fill='#bbf7d0' stroke='#16a34a' stroke-width='1.6'/><text x='445' y='79' text-anchor='middle' font-size='11' font-weight='bold' fill='#166534'>波段 2：全部像元 (1,1)…(M,N)</text><rect x='561' y='56' width='215' height='36' rx='4' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.6'/><text x='668' y='79' text-anchor='middle' font-size='11' font-weight='bold' fill='#1e3a8a'>波段 3：全部像元 (1,1)…(M,N)</text><text x='40' y='140' font-size='13' font-weight='bold' fill='#0284c7'>BIL</text><text x='40' y='156' font-size='10' fill='#475569'>按行交叉</text><rect x='115' y='122' width='105' height='36' rx='4' fill='#fecaca' stroke='#dc2626' stroke-width='1.5'/><text x='167' y='145' text-anchor='middle' font-size='10' font-weight='bold' fill='#991b1b'>第1行 B1</text><rect x='222' y='122' width='105' height='36' rx='4' fill='#bbf7d0' stroke='#16a34a' stroke-width='1.5'/><text x='274' y='145' text-anchor='middle' font-size='10' font-weight='bold' fill='#166534'>第1行 B2</text><rect x='329' y='122' width='105' height='36' rx='4' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.5'/><text x='381' y='145' text-anchor='middle' font-size='10' font-weight='bold' fill='#1e3a8a'>第1行 B3</text><rect x='452' y='122' width='105' height='36' rx='4' fill='#fecaca' stroke='#dc2626' stroke-width='1.5'/><text x='504' y='145' text-anchor='middle' font-size='10' font-weight='bold' fill='#991b1b'>第2行 B1</text><rect x='559' y='122' width='105' height='36' rx='4' fill='#bbf7d0' stroke='#16a34a' stroke-width='1.5'/><text x='611' y='145' text-anchor='middle' font-size='10' font-weight='bold' fill='#166534'>第2行 B2</text><rect x='666' y='122' width='105' height='36' rx='4' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.5'/><text x='718' y='145' text-anchor='middle' font-size='10' font-weight='bold' fill='#1e3a8a'>第2行 B3</text><text x='40' y='206' font-size='13' font-weight='bold' fill='#7c3aed'>BIP</text><text x='40' y='222' font-size='10' fill='#475569'>按像元交叉</text><rect x='115' y='188' width='68' height='36' rx='4' fill='#fecaca' stroke='#dc2626' stroke-width='1.4'/><text x='149' y='210' text-anchor='middle' font-size='10' fill='#991b1b'>(1,1)B1</text><rect x='185' y='188' width='68' height='36' rx='4' fill='#bbf7d0' stroke='#16a34a' stroke-width='1.4'/><text x='219' y='210' text-anchor='middle' font-size='10' fill='#166534'>(1,1)B2</text><rect x='255' y='188' width='68' height='36' rx='4' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.4'/><text x='289' y='210' text-anchor='middle' font-size='10' fill='#1e3a8a'>(1,1)B3</text><rect x='342' y='188' width='68' height='36' rx='4' fill='#fecaca' stroke='#dc2626' stroke-width='1.4'/><text x='376' y='210' text-anchor='middle' font-size='10' fill='#991b1b'>(2,1)B1</text><rect x='412' y='188' width='68' height='36' rx='4' fill='#bbf7d0' stroke='#16a34a' stroke-width='1.4'/><text x='446' y='210' text-anchor='middle' font-size='10' fill='#166534'>(2,1)B2</text><rect x='482' y='188' width='68' height='36' rx='4' fill='#bfdbfe' stroke='#2563eb' stroke-width='1.4'/><text x='516' y='210' text-anchor='middle' font-size='10' fill='#1e3a8a'>(2,1)B3</text><text x='575' y='210' font-size='14' fill='#64748b'>…… 打破空间连续性</text><text x='410' y='248' text-anchor='middle' font-size='11' fill='#64748b'>BSQ 保证像素空间位置连续性｜BIL 按行分块｜BIP 以像元为核心（适合光谱提取）</text></svg>"
            }
          ]
        }
      ]
    },
    {
      "id": "quiz",
      "label": "100分双语模拟卷",
      "icon": "📝",
      "blocks": [
        {
          "type": "quizEngine",
          "title": "遥感数字图像处理（双语）高还原模拟卷（100 分）",
          "subtitle": "100% 对齐 08_2026 P100 官方题型：英填5×2 + 英选10×2 + 英判10×1 + 双语简答2×5 + 中论2×15 + 中计2×10",
          "durationMin": 90,
          "sections": [
            {
              "title": "一、英文填空题（5 题 × 2 分 = 10 分，展开自评）",
              "type": "subjective",
              "pointsEach": 2,
              "questions": [
                {
                  "q": "1. Image enhancement contains image __________ and image smoothing. (08_2026 P101)",
                  "ans": "**sharpening**"
                },
                {
                  "q": "2. Image smoothing can be done in spectral (frequency) domain and __________ domain. (08_2026 P101)",
                  "ans": "**spatial**"
                },
                {
                  "q": "3. Image digitization converts an analog image into a digital image through __________ and quantization. (01_2026 P4)",
                  "ans": "**sampling**"
                },
                {
                  "q": "4. The __________ transform serves as the bridge between the spatial domain and the frequency domain. (05-2026 P48)",
                  "ans": "**Fourier**"
                },
                {
                  "q": "5. Basic morphological operations include __________, dilation, opening, and closing. (07_2026 P47)",
                  "ans": "**erosion**"
                }
              ]
            },
            {
              "title": "二、英文单项选择题（10 题 × 2 分 = 20 分，自动判分）",
              "type": "single",
              "pointsEach": 2,
              "questions": [
                {
                  "q": "1. High-pass filter makes the low frequency components ( ) and ( ) high frequency components. (08_2026 P102)",
                  "opts": [
                    "A. pass, pass",
                    "B. suppress, suppress",
                    "C. pass, suppress",
                    "D. suppress, pass"
                  ],
                  "ans": 3,
                  "exp": "低频被抑制 suppress，高频通过 pass → 选 D！"
                },
                {
                  "q": "2. High-pass filter makes the high frequency components ( ) and ( ) low frequency components. (08_2026 P103)",
                  "opts": [
                    "A. pass, pass",
                    "B. suppress, suppress",
                    "C. pass, suppress",
                    "D. suppress, pass"
                  ],
                  "ans": 2,
                  "exp": "⚠️ 语序翻转！先 high 后 low → pass, suppress → 选 C！"
                },
                {
                  "q": "3. In spatial domain, image smoothing is essentially ( ) filtering in frequency domain. (07_2026 P3)",
                  "opts": [
                    "A. High-pass",
                    "B. Low-pass",
                    "C. Band-pass",
                    "D. No-pass"
                  ],
                  "ans": 1,
                  "exp": "平滑保留低频、抑制高频 = Low-pass 低通滤波。"
                },
                {
                  "q": "4. ( ) has a good suppression effect on salt and pepper noise, and can effectively protect edges. (07_2026 P4)",
                  "opts": [
                    "A. Mean filter",
                    "B. Median filter",
                    "C. Gaussian filter",
                    "D. Roberts gradient"
                  ],
                  "ans": 1,
                  "exp": "椒盐噪声 + 保护边缘 → Median filter（中值滤波）。"
                },
                {
                  "q": "5. ( ) is a linear smoothing filter suitable for eliminating Gaussian noise. (07_2026 P4)",
                  "opts": [
                    "A. Mean filter",
                    "B. Median filter",
                    "C. Laplacian operator",
                    "D. Sobel gradient"
                  ],
                  "ans": 0,
                  "exp": "线性平滑 + 高斯噪声 → Mean filter（均值滤波）。"
                },
                {
                  "q": "6. ( ) can eliminate small objects in the image and separate objects in the slender. (08_2026 P2)",
                  "opts": [
                    "A. Erosion",
                    "B. Dilation",
                    "C. Open operation",
                    "D. Close operation"
                  ],
                  "ans": 2,
                  "exp": "先腐蚀后膨胀 = 开运算 Open operation。"
                },
                {
                  "q": "7. Which storage format breaks the spatial continuity of pixels? (01_2026)",
                  "opts": [
                    "A. BSQ",
                    "B. BIL",
                    "C. BIP",
                    "D. GeoTIFF"
                  ],
                  "ans": 2,
                  "exp": "BIP 按像元交叉存储各波段，打破像素空间位置连续性。"
                },
                {
                  "q": "8. For Landsat 8 OLI, the standard false color composite assigns ( ) to the R, G, B channels.",
                  "opts": [
                    "A. 3, 2, 1",
                    "B. 4, 3, 2",
                    "C. 5, 4, 3",
                    "D. 4, 5, 3"
                  ],
                  "ans": 2,
                  "exp": "OLI 的 NIR=5, R=4, G=3 → 标准假彩色 5,4,3（TM 为 4,3,2）。"
                },
                {
                  "q": "9. Which supervised classification method assumes each class obeys a multivariate normal distribution?",
                  "opts": [
                    "A. K-Means",
                    "B. ISODATA",
                    "C. Minimum distance",
                    "D. Maximum likelihood"
                  ],
                  "ans": 3,
                  "exp": "最大似然法基于多维正态分布概率模型。"
                },
                {
                  "q": "10. In the syllabus confusion matrix, User's Accuracy equals 100% minus ( ).",
                  "opts": [
                    "A. Omission error",
                    "B. Commission error",
                    "C. Overall accuracy",
                    "D. Producer's accuracy"
                  ],
                  "ans": 1,
                  "exp": "UA = A/G = 100% − 错分误差（commission error）。"
                }
              ]
            },
            {
              "title": "三、英文判断题（10 题 × 1 分 = 10 分，自动判分）",
              "type": "judge",
              "pointsEach": 1,
              "questions": [
                {
                  "q": "1. RS image is always quantified into [0, 255] for storage and transmission. (08_2026 P104)",
                  "ans": 1,
                  "exp": "False！关键词 always 太绝对，也有 16 位等量化。"
                },
                {
                  "q": "2. Sometimes, RS image can be quantified into [0, 255] for storage and transmission. (08_2026 P105)",
                  "ans": 0,
                  "exp": "True！换成 sometimes 即正确。"
                },
                {
                  "q": "3. Identical images possess identical histograms, but the reverse does not necessarily hold true. (03_2026 P5)",
                  "ans": 0,
                  "exp": "True！一图唯一直方图，不同图可有相同直方图。"
                },
                {
                  "q": "4. Histogram equalization is a specific case of histogram matching where the target distribution is uniform. (03_2026 P5)",
                  "ans": 0,
                  "exp": "True！"
                },
                {
                  "q": "5. There is no difference between Histogram equalization and Histogram matching. (04_2026 P4)",
                  "ans": 1,
                  "exp": "False！均衡化目标是均匀分布，匹配可指定任意目标直方图。"
                },
                {
                  "q": "6. For Sentinel-2 images, true color puts Band 4 in red; standard false color puts Band 8 in red. (04_2026 P3)",
                  "ans": 0,
                  "exp": "True！"
                },
                {
                  "q": "7. Image smoothing and image sharpening are the same. (07_2026 P5)",
                  "ans": 1,
                  "exp": "False！都属增强，但平滑留低频去噪、锐化强高频突边缘。"
                },
                {
                  "q": "8. Roberts Gradient is a cross-differential method. (07_2026 P5)",
                  "ans": 0,
                  "exp": "True！"
                },
                {
                  "q": "9. Gradient segmentation consists of edge detection and edge connection. (08_2026 P3)",
                  "ans": 0,
                  "exp": "True！"
                },
                {
                  "q": "10. Erosion can be used to expand the boundary of roads. (08_2026 P3)",
                  "ans": 1,
                  "exp": "False！腐蚀是缩小，膨胀（dilation）才是扩大！"
                }
              ]
            },
            {
              "title": "四、双语简答题（2 题 × 5 分 = 10 分，08_2026 P106–107 样题！）",
              "type": "subjective",
              "pointsEach": 5,
              "questions": [
                {
                  "q": "1.【英题中答】Please write down the definition of RS image sharpening, RS image smoothing and RS image enhancement.",
                  "ans": "**（1）图像锐化**：提高边缘与周围像元反差，增强边缘、轮廓与细节（增强高频、抑制低频），也称边缘增强。\n**（2）图像平滑**：消除或抑制噪声、改善图像质量（保留低频、抑制高频噪声）。\n**（3）图像增强**：改善图像对比度与目视可解译性，主要包括平滑和锐化两类处理。"
                },
                {
                  "q": "2.【中题英答】请写出辐射校正与几何纠正的定义。",
                  "ans": "**(1) Radiometric correction** adjusts pixel radiance values to eliminate radiometric distortion caused by sensor conditions, atmosphere, and solar position/angle.\n**(2) Geometric correction** eliminates geometric distortion using ground control points (GCPs) so the image matches a map projection, mainly via coordinate transformation and gray resampling."
                }
              ]
            },
            {
              "title": "五、中文论述题（2 题 × 15 分 = 30 分，08_2026 P108–109 样题骨架！）",
              "type": "subjective",
              "pointsEach": 15,
              "questions": [
                {
                  "q": "1. 论述遥感图像变换（融合）的目的和主要方法，从参与波段数角度分析各方法特点，并任选一种画出处理流程。",
                  "ans": "**（1）目的**：压缩数据冗余、去除噪声、突出地物特征（植被/边缘/纹理）、空频域切换、多源融合提高解译精度。\n**（2）主要方法与波段数特点**：① **傅里叶变换**（单波段空→频桥梁，适于频域滤波/去周期噪声）；② **K-L / PCA 变换**（多波段无限制，压缩去噪，系数与图像有关）；③ **K-T 缨帽变换**（固定多波段如 MSS 4 / TM 6 光学波段，系数与图像无关，突出亮度/绿度/湿度）；④ **彩色变换（RGB↔HSI）**（3 波段多光谱 + 1 全色波段融合）；⑤ **植被指数波段运算**（2–3 波段，如 RVI/DVI/NDVI/EVI）。\n**（3）实用性对比与流程图**：任选其一（如 RGB→HSI 融合流程：多光谱 RGB→HSI → 全色匹配/替换 I 分量 → 反变换 HSI→RGB；或 PCA 融合流程图）。"
                },
                {
                  "q": "2. 分析遥感图像增强与锐化的区别与联系，并以实际案例说明二者在遥感信息提取中的应用。（可引申监督/非监督分类）",
                  "ans": "**（1）定义**：增强=改善图像质量与可解译性（含拉伸、平滑、锐化、彩色合成等）；锐化=提高边缘反差、增强高频细节。\n**（2）区别**：范围不同（增强是大集合，锐化是子集）；功能侧重不同（增强既去噪又调对比度又突边缘，锐化专攻边缘轮廓）。\n**（3）联系**：目标一致（改善解译与特征提取效果），锐化是增强的重要组成部分。\n**（4）案例**：如城市道路/建筑边缘提取（先平滑去噪→再 Sobel/Roberts 锐化→阈值分割）；或土地利用分类（增强预处理后做监督最大似然 / 非监督 K-Means 分类 + 混淆矩阵评价）。"
                }
              ]
            },
            {
              "title": "六、中文计算题（2 题 × 10 分 = 20 分，08_2026 P110 & P112 样题！）",
              "type": "subjective",
              "pointsEach": 10,
              "questions": [
                {
                  "q": "1. Landsat 8 Band 4 局部 5×5：[[10,12,250,10,11],[9,12,9,10,10],[12,15,15,15,15],[12,11,250,12,11],[12,11,11,10,9]]。(1) 找噪声位置；(2) 3×3 中值滤波；(3) Gain=2.0, offset=−10 辐射校正。",
                  "ans": "**(1) 噪声**：`250`，共 2 处：**`(1, 3)` 和 `(4, 3)`**。\n**(2) 3×3 中值滤波（复制边缘成 7×7）**：(1,3) 与 (4,3) 中值均为 **`12`**；全图：`[[10,12,12,10,10],[12,12,12,11,11],[12,12,12,12,11],[12,12,12,12,11],[12,11,11,11,10]]`。\n**(3) `L = 2.0 × DN − 10`**：`[[10,14,14,10,10],[14,14,14,12,12],[14,14,14,14,12],[14,14,14,14,12],[14,12,12,12,10]]`。"
                },
                {
                  "q": "2. Landsat 8 OLI 多光谱像元 [15, 10, 20, 18, 63, 27, 18]，计算 NDVI、RVI 和 DVI。",
                  "ans": "**识别波段**：OLI `B1=15(海岸)`, `B2(B)=10`, `B3(G)=20`, **`B4(R)=18`**, **`B5(NIR)=63`**, `B6=27`, `B7=18`。\n• **NDVI** = (63−18)/(63+18) = 45/81 ≈ **0.5556**\n• **RVI** = 63/18 = **3.50**\n• **DVI** = 63−18 = **45**"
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
          "type": "callout",
          "tone": "success",
          "title": "✅ 逐页防漏审计完成（803 页英文 PPT + 21 页课后习题 + 19 页大纲 + 43 分钟录音）",
          "items": [
            "**全量实测核对**：已逐份核验 `原始资料/2026/` 全部 **9 份 PDF（803 页）** + `课后习题及参考答案2026.pptx`（21 页）+ `遥感数字图像处理教学内容大纲2026.pdf`（19 页）+ `录音.txt`，完整逐页账本见 `00_PPT逐页防漏审计表.md`。",
            "**隔离铁律已落地**：本插件全部 16 条考点均已补齐显式出处标签 `tip` 与 `【AI白话画面】` 开头的生活画面 `scene`，与上方考场原句物理隔离。"
          ]
        },
        {
          "type": "callout",
          "tone": "warn",
          "title": "🔎 本次审计真抓出的 10 项漏点（已全部同步补入本工作台与笔记！）",
          "items": [
            "**G-01 拉普拉斯算子（06 P55–61）**：补齐二阶微分模板 `[0,1,0; 1,-4,1; 0,1,0]` 与锐化公式 `g = f − k∇²f`（→ `rs_7_2` / `f_laplace`）。",
            "**G-02 高斯滤波（06 P34–37）**：补齐加权平滑原理、二维高斯核与消除高斯噪声最优结论（→ `rs_7_1` / `vs32`）。",
            "**G-03 频域 4 滤波器振铃（06 P70–85）**：补齐理想/巴特沃斯/指数/梯形公式与理想振铃 vs 巴特沃斯无振铃（→ `rs_7_2` / `f_freq` / 表 6）。",
            "**G-04 大气校正 3 法与 P63 例题（04 P52–63）**：补齐 IAR/平场域/经验线性/暗像素回归法与 P63 验算（→ `rs_5_2` / `f_atmos`）。",
            "**G-05 三种灰度重采样优缺点（04 P86–93）**：补齐 NN(保原值)/Bilinear(4 点略糊)/Cubic(16 点清但慢)（→ `rs_5_2` / 表 6）。",
            "**G-06 HSI & PCA 图像融合流程（05 P73, P118–123）**：补齐替换亮度 I / 替换 PC1 流程与 0°/120°/240° 角度，并证实 PPT 未出现 Brovey（→ `rs_6_2`）。",
            "**G-07 ISODATA 动态合并/分裂（08 P42–50）**：补齐全称与自动 Merge/Split 使类数 K 动态可变核心差异（→ `rs_9_2` / 表 6）。",
            "**G-08 光谱角分类 SAM（08 P69–72）**：补齐夹角余弦与光照比例常数不变性（→ `rs_9_2` / `vt17`）。",
            "**G-09/10 细节补齐**：补齐分割适合高空间分辨率（07 P60 / 08 P3）及 03 P68 OLI vs HW1 TM 变体说明；新增抓出 07 P58 符号 ⊗ 与 08 P95 笔误。"
          ]
        },
        {
          "type": "compareTable",
          "title": "全套原始资料逐份覆盖与裁切理由总账（共 9 份 PPT 803 页 + 3 份核心资料）",
          "note": "每一份原始课件的收录去向与裁切理由完全透明，无任何黑箱删减。",
          "headers": [
            "原始文件",
            "规模",
            "收录状态",
            "核心已收落点",
            "裁切/略过部分及理由"
          ],
          "rows": [
            [
              "`00 Introduction-2026.pdf`",
              "83 页",
              "**🔴 核心全收**",
              "P3 考核占比、P14 数字图像定义 → `heroStats`, `rs_1_1`",
              "P26–83 大量卫星实景图赏与科普导论（不考细节）"
            ],
            [
              "`01_2026.pdf`",
              "60 页",
              "**🔴 核心全收**",
              "P4–32 采样/量化、P9–10 存储算例、元数据、BSQ/BIL/BIP → `rs_2_1, rs_2_2, f_storage`",
              "P41–60 TIFF 内部 IFD 字节指针细节（大纲 P3 仅要求优点）"
            ],
            [
              "`02_2026.pdf`",
              "89 页",
              "**🔴 核心全收**",
              "P9–65 数字表示、单/多波段统计、直方图、4/8 邻域 → `rs_3_1, f_hist`",
              "P66–89 纹理与 GLCM（大纲未收且 43 分钟录音全程未提）"
            ],
            [
              "`03_2026.pdf`",
              "69 页",
              "**🔴 核心全收**",
              "P5 判断原题、P8–65 RGB/HSI、彩色合成、拉伸/均衡化/匹配 → `rs_4_1, rs_4_2`",
              "P68 OLI 变体作业已于 G-10 对照 HW1 注明"
            ],
            [
              "`04_2026.pdf`",
              "101 页",
              "**🔴 补漏全收**",
              "P3–4/47–51 测验、P9/76–77 英文定义、定标/大气 3 法(G-04)/GCP/重采样(G-05) → `rs_5_1, rs_5_2`",
              "P38–46 辐射传输长微分推导与地形余弦细式仅留结论"
            ],
            [
              "`05-2026.pdf`",
              "139 页",
              "**🔴 补漏全收**",
              "P37–123 傅里叶 bridge、K-L、K-T、植被指数、HSI/PCA 融合(G-06) → `rs_6_1, rs_6_2`",
              "P9–36 傅里叶积分手推、P60–70 特征值手算、P124–139 小波扩展（大纲未考）"
            ],
            [
              "`06-2026.pdf`",
              "90 页",
              "**🔴 补漏全收**",
              "P5–85 增强/平滑/高斯(G-02)/梯度/5 输出/拉普拉斯(G-01)/频域振铃(G-03) → `rs_7_1, rs_7_2`",
              "仅略封面与过渡图片页"
            ],
            [
              "`07_2026.pdf`",
              "60 页",
              "**🔴 补漏全收**",
              "P2–5 Review 题、P6–60 分割 3 法、分水岭、形态学 4 运算、高空间分辨率(G-09) → `rs_8_1`",
              "P28–37 边缘跟踪/Hough 细节（大纲未收）"
            ],
            [
              "`08_2026.pdf`",
              "112 页",
              "**🔴 补漏全收**",
              "P2–3 题、K-Means/ISODATA(G-07)/监督/SAM(G-08)/混淆矩阵/Kappa、P100–112 期末样题 → `rs_9_1, rs_9_2, quiz`",
              "P73–87 SVM/神经网络实操截图与后处理细节（大纲未考）"
            ],
            [
              "`课后习题及参考答案2026.pptx`",
              "21 页",
              "**🔴 100% 全收**",
              "HW1–HW5 全部原题并 Python 复算 → `03` & `formulas`",
              "无裁切（标出 HW2 取整差异与 HW3 Slide 9 复算差异）"
            ],
            [
              "`教学内容大纲2026.pdf` & `录音.txt`",
              "19 页 / 43 分",
              "**🔴 100% 全收**",
              "6 计算 + 16 简答 + 6 论述 + 27 处 ASR 纠偏 → 全库对齐",
              "无裁切（已纠偏大纲 P15/P19 等笔误）"
            ]
          ]
        },
        {
          "type": "callout",
          "tone": "info",
          "title": "⏱️ 灿的 15 分钟抽检指南（只翻这 4 处原件即可放心！）",
          "items": [
            "**① `08_2026.pdf` P100–112（5 分钟）**：亲眼核对官方 100 分题型、P102–103 高通翻转陷阱、P106–109 双语简答与论述样题、P110–112 三道计算样题。",
            "**② `课后习题及参考答案2026.pptx` Slide 1–10（4 分钟）**：核对 HW1（TM 7 波段=3.5 MB）、HW2（向下取整表）、HW3（噪声 `(3,5)=8` + 3×3 均值 + 定标）。",
            "**③ `06-2026.pdf` P5, P39–41, P55–60, P76（3 分钟）**：核对增强/平滑/锐化英文原句、5 种输出公式、拉普拉斯模板与公式、巴特沃斯无明显振铃。",
            "**④ `04_2026.pdf` P9, P54–63, P76–77, P86–93（3 分钟）**：核对辐射/几何校正英文定义、大气校正 3 法与 P63 回归例题、三种重采样优缺点。"
          ]
        }
      ]
    }
  ]
});
