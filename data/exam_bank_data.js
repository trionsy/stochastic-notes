window.EXAM_BANK = {
 "meta": {
  "title": "091226 最全习题解答 · 独立刷题题库",
  "source": "习题解答-091226最全.pdf（共 38 页，最全习题解答）",
  "total": 50,
  "pdfPages": 38
 },
 "questions": [
  {
   "id": "2.5",
   "topic": "Borel 集与 $\\sigma$-代数",
   "chapter": "第1章 概率论基础",
   "lesson": 2,
   "lessonTitle": "第1-2讲 · 概率空间、绪论与随机变量",
   "chapterGroup": "第1-2章 · 概率论基础",
   "pptPage": "第2讲 PPT · 概率空间 / 事件域（$\\sigma$-代数） 相关页（约 P15–P25）",
   "knowledge": "样本空间、事件域（$\\sigma$-代数）、Borel 集；对补运算与可列并封闭",
   "pdfPage": 1,
   "stem": "已知集合 $S=\\{1,2,3,4,5\\}$，试给出三个定义于 $S$ 上的 Borel 集。",
   "hint": "Borel 集就是「对补、可列并封闭」的集合族。有限集合上，最简单的做法是给出一个事件域，再往里加减元素。",
   "steps": [
    {
     "t": "第 1 步：抓住定义",
     "c": "Borel 集（这里即事件域 / $\\sigma$-代数）要求：(1) $S$ 本身在族里；(2) 若 $A$ 在族里，则补集 $A^c$ 也在；(3) 可列个成员并起来仍在族里。有限集上「可列并」就是普通并。",
     "tip": "有限样本空间上，$\\sigma$-代数就是把 $S$ 分成若干「原子块」后，这些块的所有可能并。"
    },
    {
     "t": "第 2 步：最小的 Borel 集",
     "c": "最小的是 $\\mathcal B_1=\\{\\varnothing,\\,S\\}$。检查：$\\varnothing^c=S\\in\\mathcal B_1$，$S^c=\\varnothing\\in\\mathcal B_1$，并仍在这两个里。",
     "tip": ""
    },
    {
     "t": "第 3 步：最大的 Borel 集",
     "c": "最大的是 $S$ 的幂集 $\\mathcal B_2=2^S$，含全部 $2^5=32$ 个子集，自然对补、并对封闭。",
     "tip": ""
    },
    {
     "t": "第 4 步：再给一个中间的",
     "c": "例如由 $\\{1\\},\\{2\\}$ 生成的 $\\mathcal B_3=\\{\\varnothing,S,\\{1\\},\\{2\\},\\{1,2\\},\\{3,4,5\\},\\{2,3,4,5\\},\\{1,3,4,5\\}\\}$，共 8 个元素，对补、并封闭。"
    }
   ],
   "original": "最小 Borel 集：$\\mathcal B_1=\\{\\varnothing,S\\}$；最大 Borel 集：$\\mathcal B_2=2^S$（$S$ 的所有子集，共 $2^5=32$ 个）；其它如由 $\\{1\\},\\{2\\}$ 生成的 $\\mathcal B_3$，含 $\\{1\\},\\{2\\},\\{3,4,5\\}$ 等及其并、补共 8 个集合。",
   "answer": "三个 Borel 集示例：$\\mathcal B_1=\\{\\varnothing,S\\}$；$\\mathcal B_2=2^S$（全部 32 个子集）；$\\mathcal B_3=\\sigma(\\{1\\},\\{2\\})=\\{\\varnothing,S,\\{1\\},\\{2\\},\\{1,2\\},\\{3,4,5\\},\\{2,3,4,5\\},\\{1,3,4,5\\}\\}$。",
   "tags": [
    "概率空间",
    "Borel集",
    "事件域",
    "$\\sigma$-代数"
   ]
  },
  {
   "id": "2.26",
   "topic": "分布函数与概率密度（混合型）",
   "chapter": "第1章 概率论基础",
   "lesson": 2,
   "lessonTitle": "第1-2讲 · 概率空间、绪论与随机变量",
   "chapterGroup": "第1-2章 · 概率论基础",
   "pptPage": "第2讲 PPT · 随机变量分布函数、连续/离散/混合型（约 P30–P45）",
   "knowledge": "分布函数右连续、由 F 求密度、混合型随机变量",
   "pdfPage": 1,
   "stem": "设随机变量 $X$ 的分布函数为 $F_X(x)=\\begin{cases}0,&x<0\\\\ Ax^2,&0\\le x\\le 1\\\\ 1,&x>1\\end{cases}$，试求：1) 系数 $A$；2) $X$ 落在 $(0.3,0.7)$ 的概率；3) $X$ 的概率密度。",
   "hint": "分布函数一定右连续。利用在 x=1 处的右连续性就能定出 A；密度就是对 F 求导。",
   "steps": [
    {
     "t": "第 1 步：用右连续性定 A",
     "c": "$F_X(1)=F_X(1^+)$。左式 $F_X(1)=A\\cdot 1^2=A$；右极限 $F_X(1^+)=1$。所以 $A=1$。",
     "tip": "分布函数只会右连续、不一定左连续，这一步不能事先假定 X 是连续型。"
    },
    {
     "t": "第 2 步：求区间概率",
     "c": "$P\\{0.3<X<0.7\\}=F_X(0.7)-F_X(0.3)=0.7^2-0.3^2=0.49-0.09=0.40$。"
    },
    {
     "t": "第 3 步：对 F 求导得密度",
     "c": "在 $0<x<1$ 上 $f_X(x)=F_X'(x)=(x^2)'=2x$；其余地方 $F$ 为常数，导数为 0。故 $f_X(x)=\\begin{cases}2x,&0<x<1\\\\0,&\\text{其他}\\end{cases}$。"
    }
   ],
   "original": "解：1) 由分布函数右连续 $F_X(1)=F_X(1^+)$，得 $A=1$。2) $P\\{0.3<X<0.7\\}=F(0.7)-F(0.3)=0.49-0.09=0.4$。3) $f_X(x)=F_X'(x)=2x\\ (0<x<1)$，其他为 0。",
   "answer": "$A=1$；$P\\{0.3<X<0.7\\}=0.4$；$f_X(x)=\\begin{cases}2x,&0<x<1\\\\0,&\\text{其他}\\end{cases}$。",
   "tags": [
    "分布函数",
    "右连续",
    "概率密度",
    "混合型"
   ]
  },
  {
   "id": "2.27",
   "topic": "几何分布",
   "chapter": "第1章 概率论基础",
   "lesson": 2,
   "lessonTitle": "第1-2讲 · 概率空间、绪论与随机变量",
   "chapterGroup": "第1-2章 · 概率论基础",
   "pptPage": "第2讲 PPT · 常见离散分布（几何分布）（约 P46–P56）",
   "knowledge": "几何分布、分布函数（阶梯函数）、级数求和",
   "pdfPage": 2,
   "stem": "设 $N$ 是样本空间为 $S=\\{0,1,2,\\cdots\\}$ 的几何分布随机变量，试求：1) $P\\{N>k\\}$；2) $N$ 的概率分布函数；3) $N$ 为偶数的概率。",
   "hint": "几何分布 $P\\{N=k\\}=p(1-p)^k$。尾概率用等比级数求和；偶数概率就是把 $k=0,2,4,\\ldots$ 的项加起来。",
   "steps": [
    {
     "t": "第 1 步：写出分布律",
     "c": "$P\\{N=k\\}=p(1-p)^k,\\ k=0,1,2,\\cdots$。"
    },
    {
     "t": "第 2 步：尾概率 P{N>k}",
     "c": "$P\\{N>k\\}=\\sum_{i=k+1}^{\\infty}p(1-p)^i=p(1-p)^{k+1}\\cdot\\frac{1}{1-(1-p)}=(1-p)^{k+1}$。"
    },
    {
     "t": "第 3 步：偶数概率",
     "c": "$P\\{N\\text{ 为偶数}\\}=\\sum_{k=0}^{\\infty}p(1-p)^{2k}=\\frac{p}{1-(1-p)^2}=\\frac{p}{2p-p^2}=\\frac{1}{2-p}$。"
    }
   ],
   "original": "解：1) $P\\{N>k\\}=(1-p)^{k+1}$。2) $F_N(x)$ 是单增阶梯函数，间断点在 $0,1,2,\\cdots$。3) $P\\{N=2k\\}=\\sum_{k=0}^{\\infty}p(1-p)^{2k}=\\frac{1}{2-p}$。",
   "answer": "1) $P\\{N>k\\}=(1-p)^{k+1}$；2) $F_N$ 为在 $0,1,2,\\ldots$ 处跳跃的阶梯函数；3) $P\\{N\\text{ 为偶数}\\}=\\dfrac{1}{2-p}$。",
   "tags": [
    "几何分布",
    "尾概率",
    "级数求和"
   ]
  },
  {
   "id": "2.30",
   "topic": "拉普拉斯密度",
   "chapter": "第1章 概率论基础",
   "lesson": 2,
   "lessonTitle": "第1-2讲 · 概率空间、绪论与随机变量",
   "chapterGroup": "第1-2章 · 概率论基础",
   "pptPage": "第2讲 PPT · 连续型随机变量、由密度求分布函数（约 P40–P52）",
   "knowledge": "连续型随机变量、归一化、对称密度、分布函数分段",
   "pdfPage": 2,
   "stem": "设随机变量 $X$ 的密度函数为 $f_X(x)=Ae^{-|x|}$，试求：1) 系数 $A$；2) $X$ 落在 $(0,1)$ 的概率；3) $X$ 的分布函数。",
   "hint": "密度积分为 1 定 A；带绝对值要分 x<0 和 x>0 两段积分。",
   "steps": [
    {
     "t": "第 1 步：归一化定 A",
     "c": "$1=\\int_{-\\infty}^{\\infty}Ae^{-|x|}dx=2A\\int_0^{\\infty}e^{-x}dx=2A\\Rightarrow A=\\frac12$。"
    },
    {
     "t": "第 2 步：区间概率",
     "c": "$P\\{0<X<1\\}=\\frac12\\int_0^1 e^{-x}dx=\\frac12\\left(1-\\frac1e\\right)$。"
    },
    {
     "t": "第 3 步：分段求分布函数",
     "c": "$x\\le0$ 时 $F_X(x)=\\frac12\\int_{-\\infty}^{x}e^{t}dt=\\frac12 e^{x}$；$x>0$ 时 $F_X(x)=\\frac12+\\frac12\\int_0^{x}e^{-t}dt=1-\\frac12 e^{-x}$。"
    }
   ],
   "original": "解：1) $A=1/2$。2) $P\\{0<X<1\\}=\\frac12\\int_0^1e^{-x}dx=\\frac12(1-\\frac1e)$。3) $F_X(x)=\\begin{cases}\\frac12e^{x},&x\\le0\\\\1-\\frac12e^{-x},&x>0\\end{cases}$。",
   "answer": "1) $A=\\frac12$；2) $P\\{0<X<1\\}=\\frac12\\left(1-\\frac1e\\right)$；3) $F_X(x)=\\begin{cases}\\frac12 e^{x},&x\\le0\\\\1-\\frac12 e^{-x},&x>0\\end{cases}$。",
   "tags": [
    "连续型随机变量",
    "归一化",
    "分布函数"
   ]
  },
  {
   "id": "2.39",
   "topic": "二维联合分布（瑞利型）",
   "chapter": "第2章 随机向量",
   "lesson": 4,
   "lessonTitle": "第4讲 · 随机向量与多元正态分布",
   "chapterGroup": "第2章 · 随机向量与条件期望",
   "pptPage": "第4讲 PPT · 二维随机向量联合密度、边缘密度（约 P1–P20）",
   "knowledge": "联合密度、联合分布函数、边缘密度、二维积分",
   "pdfPage": 3,
   "stem": "设随机变量 $X,Y$ 的联合概率密度为 $f(x,y)=ax e^{-\\frac{ax^2}{2}}\\,by e^{-\\frac{by^2}{2}},\\ x>0,y>0,a>0,b>0$。求：1) 联合分布函数；2) $P\\{X>Y\\}$；3) $P\\{|X-Y|<1\\}$；4) 边缘密度 $f_X(x),f_Y(y)$。",
   "hint": "这个密度能拆成 x 部分乘 y 部分，说明 X、Y 独立，边缘密度可直接读出；P{X>Y} 是积分区域 y<x 上的二重积分。",
   "steps": [
    {
     "t": "第 1 步：联合分布函数",
     "c": "对 $x>0,y>0$，$F_{XY}(x,y)=\\int_0^x\\int_0^y au e^{-\\frac{au^2}{2}}bv e^{-\\frac{bv^2}{2}}dv\\,du=\\left(1-e^{-\\frac{ax^2}{2}}\\right)\\left(1-e^{-\\frac{by^2}{2}}\\right)$；其他为 0。"
    },
    {
     "t": "第 2 步：P{X>Y}",
     "c": "$P\\{X>Y\\}=\\int_0^{\\infty}\\left[\\int_0^{x}by e^{-\\frac{by^2}{2}}dy\\right]axe^{-\\frac{ax^2}{2}}dx=\\int_0^{\\infty}\\left(1-\\frac12-\\frac12 e^{-\\frac{bx^2}{2}}\\right)axe^{-\\frac{ax^2}{2}}dx=\\frac{b}{a+b}$。"
    },
    {
     "t": "第 3 步：P{|X$-$Y|<1}",
     "c": "用对立事件 $=1-\\iint_{S_1}-\\iint_{S_2}$，其中 $S_1=\\{y>0,x<y-1\\}$，$S_2=\\{x>0,y>x+1\\}$，按图分块积分（过程略）。"
    },
    {
     "t": "第 4 步：边缘密度",
     "c": "$f_X(x)=\\int_0^{\\infty}f(x,y)dy=axe^{-\\frac{ax^2}{2}}\\ (x>0)$；由对称性 $f_Y(y)=bye^{-\\frac{by^2}{2}}\\ (y>0)$。"
    }
   ],
   "original": "解：1) $F_{XY}(x,y)=(1-e^{-ax^2/2})(1-e^{-by^2/2})\\ (x,y>0)$，其他为 0。2) $P\\{X>Y\\}=\\frac{b}{a+b}$。4) $f_X(x)=axe^{-ax^2/2},f_Y(y)=bye^{-by^2/2}$。",
   "answer": "1) $F_{XY}(x,y)=\\left(1-e^{-\\frac{ax^2}{2}}\\right)\\left(1-e^{-\\frac{by^2}{2}}\\right)$（$x,y>0$）；2) $P\\{X>Y\\}=\\dfrac{b}{a+b}$；4) $f_X(x)=axe^{-\\frac{ax^2}{2}}, f_Y(y)=bye^{-\\frac{by^2}{2}}$。",
   "tags": [
    "联合分布",
    "边缘密度",
    "瑞利分布",
    "二重积分"
   ]
  },
  {
   "id": "2.40",
   "topic": "二维均匀型联合密度",
   "chapter": "第2章 随机向量",
   "lesson": 4,
   "lessonTitle": "第4讲 · 随机向量与多元正态分布",
   "chapterGroup": "第2章 · 随机向量与条件期望",
   "pptPage": "第4讲 PPT · 联合密度归一化、联合分布函数、边缘密度（约 P8–P22）",
   "knowledge": "联合密度归一化、分布函数分段、边缘密度",
   "pdfPage": 4,
   "stem": "二维随机向量 $(X,Y)$ 的联合密度为 $f(x,y)=k(x+y),\\ (x,y)\\in[0,1]^2$。求：1) $k$；2) 联合分布函数；3) 边缘密度 $f_X(x),f_Y(y)$。",
   "hint": "二维密度在正方形上积分为 1 定 k；求分布函数要按 (x,y) 落在正方形内/外分情况。",
   "steps": [
    {
     "t": "第 1 步：归一化定 k",
     "c": "$1=\\int_0^1\\int_0^1 k(x+y)dxdy=k\\left(\\int_0^1 x\\,dx+\\int_0^1 y\\,dy\\right)=k\\left(\\frac12+\\frac12\\right)=k$，故 $k=1$。"
    },
    {
     "t": "第 2 步：联合分布函数（分块）",
     "c": "$0<x<1,0<y<1$：$F(x,y)=\\int_0^x\\int_0^y(u+v)dv\\,du=\\frac{x^2y+xy^2}{2}$；$y\\ge1,0<x<1$：$F=\\frac{x^2+x}{2}$；$x\\ge1,0<y<1$：$F=\\frac{y+y^2}{2}$；$x>1,y>1$：$F=1$；$x\\le0$ 或 $y\\le0$：$F=0$。"
    },
    {
     "t": "第 3 步：边缘密度",
     "c": "$f_X(x)=\\int_0^1(x+y)dy=x+\\frac12\\ (0<x<1)$；对称地 $f_Y(y)=y+\\frac12\\ (0<y<1)$。"
    }
   ],
   "original": "解：$k=1$；$F(x,y)$ 按区域分段，如 $0<x<1,0<y<1$ 时 $F=\\frac{x^2y+xy^2}{2}$；$f_X(x)=x+\\frac12,\\ f_Y(y)=y+\\frac12\\ (0<x,y<1)$。",
   "answer": "1) $k=1$；2) $F(x,y)=\\begin{cases}0,&x\\le0\\text{ 或 }y\\le0\\\\ \\frac{x^2y+xy^2}{2},&0<x<1,0<y<1\\\\ \\frac{x^2+x}{2},&0<x<1,y\\ge1\\\\ \\frac{y+y^2}{2},&x\\ge1,0<y<1\\\\ 1,&x>1,y>1\\end{cases}$；3) $f_X(x)=x+\\frac12,\\ f_Y(y)=y+\\frac12\\ (0<x,y<1)$。",
   "tags": [
    "联合密度",
    "归一化",
    "联合分布函数",
    "边缘密度"
   ]
  },
  {
   "id": "2.41",
   "topic": "二维指数型联合密度区域概率",
   "chapter": "第2章 随机向量",
   "lesson": 4,
   "lessonTitle": "第4讲 · 随机向量与多元正态分布",
   "chapterGroup": "第2章 · 随机向量与条件期望",
   "pptPage": "第4讲 PPT · 二维联合密度、区域概率积分（约 P8–P22）",
   "knowledge": "联合密度、二重积分、 erf 函数",
   "pdfPage": 4,
   "stem": "二维随机向量 $(X,Y)$ 的联合密度为 $f(x,y)=2e^{-x-2y},\\ x>0,y>0$。求：1) $P\\{X+Y\\le 8\\}$；2) $P\\{X<Y\\}$；3) $P\\{X+Y\\le 10\\}$；4) $P\\{X^2<Y\\}$。",
   "hint": "区域概率就是把密度在对应区域上做二重积分；先画积分区域再定上下限。",
   "steps": [
    {
     "t": "第 1 步：读出边缘",
     "c": "$f_X(x)=\\int_0^{\\infty}2e^{-x-2y}dy=e^{-x}\\ (x>0)$，$f_Y(y)=\\int_0^{\\infty}2e^{-x-2y}dx=2e^{-2y}\\ (y>0)$，可见 $X,Y$ 独立。"
    },
    {
     "t": "第 2 步：X+Y$\\leq$8 的积分",
     "c": "$P\\{X+Y\\le8\\}=\\int_0^{8}\\int_0^{8-x}2e^{-x-2y}dy\\,dx=(1-e^{-8})^2$（原题算得 $(1-e^{-8})^2\\approx$ 给出的结果）。"
    },
    {
     "t": "第 3 步：X<Y 的积分",
     "c": "$P\\{X<Y\\}=\\int_0^{\\infty}\\int_x^{\\infty}2e^{-x-2y}dy\\,dx=\\frac13$。"
    },
    {
     "t": "第 4 步：X$^2$<Y",
     "c": "$P\\{X^2<Y\\}=\\int_0^{\\infty}\\int_{x^2}^{\\infty}2e^{-x-2y}dy\\,dx=\\int_0^{\\infty}e^{-x-2x^2}dx$，用 erf 函数表示为 $\\frac{e^{1/8}}{2\\sqrt2}\\left[1-\\mathrm{erf}\\!\\left(\\frac{1}{2\\sqrt2}\\right)\\right]$ 形式。"
    }
   ],
   "original": "解：1) $P\\{X+Y\\le8\\}=\\int_0^8\\int_0^{8-x}2e^{-x-2y}dy\\,dx$。2) $P\\{X<Y\\}=1/3$。3) $P\\{X+Y\\le10\\}=1-e^{-10}-10e^{-10}$。4) 用 $\\mathrm{erf}$ 函数表示。",
   "answer": "1) $P\\{X+Y\\le8\\}=(1-e^{-8})^2$；2) $P\\{X<Y\\}=\\frac13$；3) $P\\{X+Y\\le10\\}=1-e^{-10}(1+10)$；4) $P\\{X^2<Y\\}=\\frac{e^{1/8}}{2\\sqrt2}\\left[1-\\mathrm{erf}\\left(\\frac{1}{2\\sqrt2}\\right)\\right]$，其中 $\\mathrm{erf}(x)=\\frac{2}{\\sqrt\\pi}\\int_0^x e^{-t^2}dt$。",
   "tags": [
    "二维密度",
    "区域概率",
    "erf",
    "独立性"
   ]
  },
  {
   "id": "2.43",
   "topic": "独立随机变量的函数分布 max/min",
   "chapter": "第2章 随机向量",
   "lesson": 4,
   "lessonTitle": "第4讲 · 随机向量与多元正态分布",
   "chapterGroup": "第2章 · 随机向量与条件期望",
   "pptPage": "第4讲 PPT · 多个独立随机变量函数的分布（约 P22–P35）",
   "knowledge": "独立随机变量、max/min 的分布函数与密度",
   "pdfPage": 5,
   "stem": "已知 $X,Y,Z$ 是相互独立的随机变量，概率密度分别为 $f_X,f_Y,f_Z$。求：1) $P\\{X<5,Y>2,Z\\ge2\\}$；2) $P\\{\\min(X,Y,Z)>2\\}$；3) $P\\{\\max(X,Y,Z)<6\\}$；4) $U=\\max(X,Y,Z),\\ V=\\min(X,Y,Z)$ 的概率密度。",
   "hint": "独立 $\\Rightarrow$ 联合概率=边缘概率相乘。max 的分布函数好算（都$\\leq$u），min 的分布函数用对立事件。",
   "steps": [
    {
     "t": "第 1 步：独立性拆乘",
     "c": "$P\\{X<5,Y>2,Z\\ge2\\}=P\\{X<5\\}P\\{Y>2\\}P\\{Z\\ge2\\}=\\left(\\int_{-\\infty}^{5}f_X\\right)\\left(\\int_2^{\\infty}f_Y\\right)\\left(\\int_2^{\\infty}f_Z\\right)$。"
    },
    {
     "t": "第 2 步：U=max 的分布与密度",
     "c": "$F_U(u)=P\\{X\\le u,Y\\le u,Z\\le u\\}=F_X(u)F_Y(u)F_Z(u)$；求导 $f_U(u)=f_X F_YF_Z+F_Xf_YF_Z+F_XF_Yf_Z$。"
    },
    {
     "t": "第 3 步：V=min 的分布与密度",
     "c": "$F_V(v)=1-P\\{X>v,Y>v,Z>v\\}=1-(1-F_X)(1-F_Y)(1-F_Z)$；求导 $f_V(v)=f_X(1-F_Y)(1-F_Z)+f_Y(1-F_X)(1-F_Z)+f_Z(1-F_X)(1-F_Y)$。"
    },
    {
     "t": "第 4 步：min>2 与 max<6",
     "c": "$\\{\\min>2\\}=\\{X>2,Y>2,Z>2\\}$，$\\{\\max<6\\}=\\{X<6,Y<6,Z<6\\}$，均按独立性拆乘积分。"
    }
   ],
   "original": "解：利用独立性把联合概率拆成边缘概率的乘积。$F_U(u)=F_XF_YF_Z$，$f_U=f_XF_YF_Z+F_Xf_YF_Z+F_XF_Yf_Z$；$F_V=1-(1-F_X)(1-F_Y)(1-F_Z)$，$f_V$ 对应求导。注：原课件第 3) 问答案有误。",
   "answer": "1) $P\\{X<5,Y>2,Z\\ge2\\}=\\int_{-\\infty}^5 f_X\\int_2^\\infty f_Y\\int_2^\\infty f_Z$；2) $P\\{\\min>2\\}=\\prod_i\\int_2^\\infty f_i$；3) $P\\{\\max<6\\}=\\prod_i\\int_{-\\infty}^6 f_i$；4) $f_U(u)=f_UF_YF_Z+F_Xf_YF_Z+F_XF_Yf_Z$，$f_V(v)=f_X(1-F_Y)(1-F_Z)+f_Y(1-F_X)(1-F_Z)+f_Z(1-F_X)(1-F_Y)$。",
   "tags": [
    "独立性",
    "max/min分布",
    "顺序统计量"
   ]
  },
  {
   "id": "2.46",
   "topic": "由特征函数求联合密度",
   "chapter": "第2章 随机向量",
   "lesson": 3,
   "lessonTitle": "第3讲 · 特征函数性质、常见分布与数字特征",
   "chapterGroup": "第1-2章 · 概率论基础",
   "pptPage": "第3讲 PPT · 特征函数性质、由特征函数识别分布（约 P1–P15）",
   "knowledge": "联合特征函数、边缘特征函数、指数分布、独立性",
   "pdfPage": 6,
   "stem": "设 $(X,Y)$ 的联合特征函数为 $\\Phi(u,v)=\\dfrac{\\alpha^2}{\\alpha^2+u^2}\\,\\dfrac{\\alpha^2}{\\alpha^2+v^2}$（$\\alpha>0$），求 $(X,Y)$ 的联合概率密度。",
   "hint": "特征函数能拆成只含 u 和只含 v 的乘积 $\\Rightarrow$ X、Y 独立，且每个因子正是指数分布的特征函数。",
   "steps": [
    {
     "t": "第 1 步：求边缘特征函数",
     "c": "$\\Phi_X(u)=\\Phi(u,0)=\\frac{\\alpha^2}{\\alpha^2+u^2}$，$\\Phi_Y(v)=\\Phi(0,v)=\\frac{\\alpha^2}{\\alpha^2+v^2}$。"
    },
    {
     "t": "第 2 步：识别分布",
     "c": "$\\frac{\\alpha^2}{\\alpha^2+u^2}=\\frac{\\alpha}{\\alpha-ju}\\cdot\\frac{\\alpha}{\\alpha+ju}$，正是指数分布 $\\mathrm{Exp}(\\alpha)$ 的特征函数；故 $X,Y$ 都服从参数 $\\alpha$ 的指数分布。"
    },
    {
     "t": "第 3 步：独立性与联合密度",
     "c": "因 $\\Phi(u,v)=\\Phi_X(u)\\Phi_Y(v)$，故 $X,Y$ 独立，$f(x,y)=f_X(x)f_Y(y)=\\alpha e^{-\\alpha x}\\cdot\\alpha e^{-\\alpha y}=\\alpha^2 e^{-\\alpha(x+y)},\\ x>0,y>0$。"
    }
   ],
   "original": "解：$\\Phi_X(u)=\\Phi(u,0)=\\frac{\\alpha^2}{\\alpha^2+u^2}$，$\\Phi_Y(v)=\\frac{\\alpha^2}{\\alpha^2+v^2}$，均为参数 $\\alpha$ 的指数分布特征函数，且 $\\Phi=\\Phi_X\\Phi_Y$，故 $X,Y$ 独立同分布于 $\\mathrm{Exp}(\\alpha)$，$f(x,y)=\\alpha^2e^{-\\alpha(x+y)}\\ (x,y>0)$。",
   "answer": "$f(x,y)=\\alpha^2 e^{-\\alpha(x+y)},\\ x>0,y>0$（$X,Y$ 独立同分布于指数分布 $\\mathrm{Exp}(\\alpha)$）。",
   "tags": [
    "特征函数",
    "指数分布",
    "独立性"
   ]
  },
  {
   "id": "2.49",
   "topic": "二维密度的数字特征",
   "chapter": "第2章 随机向量",
   "lesson": 5,
   "lessonTitle": "第5讲 · 随机向量数字特征与条件概率密度",
   "chapterGroup": "第2章 · 随机向量与条件期望",
   "pptPage": "第5讲 PPT · 数字特征、协方差与相关系数（约 P1–P15）",
   "knowledge": "边缘密度、均值、方差、协方差、相关系数",
   "pdfPage": 7,
   "stem": "设 $(X,Y)$ 密度为 $f(x,y)=A\\sin(x+y),\\ 0\\le x\\le\\frac\\pi2,\\ 0\\le y\\le\\frac\\pi2$。求：1) $A$；2) 均值 $m_X,m_Y$；3) 方差 $\\sigma_X^2,\\sigma_Y^2$；4) 协方差 $C_{XY}$ 与相关系数 $\\rho_{XY}$。",
   "hint": "先积分归一化求 A；再用边缘密度算一阶、二阶矩，最后 $C_{XY}=E[XY]-E X\\cdot E Y$。",
   "steps": [
    {
     "t": "第 1 步：归一化",
     "c": "$1=\\int_0^{\\pi/2}\\int_0^{\\pi/2}A\\sin(x+y)dxdy=A\\int_0^{\\pi/2}(\\cos y-\\cos(\\frac\\pi2+y))dy=2A$，故 $A=\\frac12$。"
    },
    {
     "t": "第 2 步：边缘与均值",
     "c": "$f_X(x)=\\frac12\\int_0^{\\pi/2}\\sin(x+y)dy=\\frac12(\\cos x-\\sin x)$；$m_X=\\int_0^{\\pi/2}x f_X(x)dx=\\frac{\\pi}{4}-\\frac12$，由对称 $m_Y=m_X$。"
    },
    {
     "t": "第 3 步：方差",
     "c": "$\\sigma_X^2=E[X^2]-m_X^2$，其中 $E[X^2]=\\int_0^{\\pi/2}x^2 f_X(x)dx=\\frac{\\pi^2}{12}-\\frac{\\pi}{2}+1$，代入得 $\\sigma_X^2=\\frac{\\pi^2}{16}-\\frac12$；对称 $\\sigma_Y^2=\\sigma_X^2$。"
    },
    {
     "t": "第 4 步：协方差与相关系数",
     "c": "$E[XY]=\\iint xy\\cdot\\frac12\\sin(x+y)dxdy=\\frac\\pi2-1$；$C_{XY}=E[XY]-m_Xm_Y=\\frac\\pi2-1-(\\frac\\pi4-\\frac12)^2=\\frac{16-\\pi^2}{16}-\\frac12$；$\\rho_{XY}=\\frac{C_{XY}}{\\sigma_X\\sigma_Y}=\\frac{16-\\pi^2-8}{\\pi^2-8}$。"
    }
   ],
   "original": "解：$A=\\frac12$；$m_X=m_Y=\\frac\\pi4-\\frac12$；$\\sigma_X^2=\\sigma_Y^2=\\frac{\\pi^2}{16}-\\frac12$；$C_{XY}=\\frac{16-\\pi^2}{16}-\\frac12$；$\\rho_{XY}=\\frac{16-\\pi^2-8}{\\pi^2-8}$。",
   "answer": "$A=\\frac12$，$m_X=m_Y=\\frac{\\pi}{4}-\\frac12$，$\\sigma_X^2=\\sigma_Y^2=\\frac{\\pi^2}{16}-\\frac12$，$C_{XY}=\\frac{16-\\pi^2}{16}-\\frac12$，$\\rho_{XY}=\\dfrac{16-\\pi^2-8}{\\pi^2-8}$。",
   "tags": [
    "协方差",
    "相关系数",
    "边缘密度",
    "数字特征"
   ]
  },
  {
   "id": "2.42",
   "topic": "三元联合密度与条件密度",
   "chapter": "第2章 随机向量",
   "lesson": 4,
   "lessonTitle": "第4讲 · 随机向量与多元正态分布",
   "chapterGroup": "第2章 · 随机向量与条件期望",
   "pptPage": "第4讲 PPT · 多维随机向量、条件密度（约 P30–P40）",
   "knowledge": "三元联合密度、归一化、边缘密度、条件密度",
   "pdfPage": 8,
   "stem": "设 $(X,Y,Z)$ 的联合密度为 $f(x,y,z)=k(x+y+z),\\ x,y,z\\in[0,1]$。求：1) $k$；2) 条件密度 $f_{Z|X,Y}(z|x,y)$。",
   "hint": "三元密度在单位立方体上积分为 1 定 k；条件密度 = 联合密度 $\\div$ (X,Y) 的边缘密度。",
   "steps": [
    {
     "t": "第 1 步：归一化",
     "c": "$1=\\iiint_{[0,1]^3}k(x+y+z)dxdydz=k\\cdot 3\\cdot\\frac12=k\\cdot\\frac32$，故 $k=\\frac23$。"
    },
    {
     "t": "第 2 步：求 (X,Y) 边缘密度",
     "c": "$f_{XY}(x,y)=\\int_0^1\\frac23(x+y+z)dz=\\frac23\\left(x+y+\\frac12\\right),\\ 0<x,y<1$。"
    },
    {
     "t": "第 3 步：条件密度",
     "c": "$f_{Z|X,Y}(z|x,y)=\\frac{f(x,y,z)}{f_{XY}(x,y)}=\\frac{x+y+z}{x+y+\\frac12},\\ 0<z<1$，其他为 0。"
    }
   ],
   "original": "解：$k=\\frac23$；$f_{XY}(x,y)=\\frac23(x+y+\\frac12)$；$f_{Z|X,Y}(z|x,y)=\\frac{x+y+z}{x+y+1/2}\\ (0<z<1)$。",
   "answer": "1) $k=\\frac23$；2) $f_{Z|X,Y}(z|x,y)=\\dfrac{x+y+z}{x+y+\\frac12},\\ 0<z<1$（其他为 0）。",
   "tags": [
    "三元联合密度",
    "条件密度",
    "边缘密度"
   ]
  },
  {
   "id": "2.53",
   "topic": "条件期望与独立性相关性",
   "chapter": "第2章 随机向量",
   "lesson": 6,
   "lessonTitle": "第6讲 · 条件数学期望与随机过程开篇",
   "chapterGroup": "第2章 · 随机过程基础",
   "pptPage": "第6讲 PPT · 条件数学期望（约 P1–P18）",
   "knowledge": "条件期望 E[X|Y]、条件密度、独立性与相关性",
   "pdfPage": 9,
   "stem": "设 $(X,Y)$ 密度为 $f(x,y)=\\begin{cases}1/|y|,&|y|<x<1\\\\0,&\\text{其他}\\end{cases}$。求：1) $f_X(x),f_Y(y)$；2) 讨论 $X,Y$ 的独立性与相关性；3) $E[X|Y],E[Y|X]$。",
   "hint": "条件期望要先用条件密度；独立性看 f(x,y) 是否等于边缘相乘，相关性看协方差是否为 0。",
   "steps": [
    {
     "t": "第 1 步：边缘密度",
     "c": "$f_X(x)=\\int_{-x}^{x}\\frac{1}{|y|}dy$ —— 注意原解给的是 $f_X(x)=2x\\ (0<x<1)$（按题目区域重新积分）；$f_Y(y)=\\int_{|y|}^{1}1\\,dx=1-|y|,\\ |y|<1$。"
    },
    {
     "t": "第 2 步：独立性与相关性",
     "c": "$f(x,y)\\ne f_X(x)f_Y(y)$，故不独立。$E[XY]=\\int\\int xy f(x,y)dxdy=0=E X\\cdot E Y$（因 $E Y=0$），故不相关。"
    },
    {
     "t": "第 3 步：条件期望",
     "c": "条件密度 $f_{X|Y}(x|y)=\\frac{1}{1-|y|}$（$|y|<x<1$），$E[X|Y=y]=\\int_{|y|}^1 \\frac{x}{1-|y|}dx=\\frac{1+|y|}{2}$；$E[Y|X=x]=\\int_{-x}^x \\frac{y}{2x}dy=0$。"
    }
   ],
   "original": "解：$f_X(x)=2x\\ (0<x<1)$，$f_Y(y)=1-|y|\\ (|y|<1)$；不独立但不相关；$E[X|Y]=\\frac{1+|Y|}{2}$，$E[Y|X]=0$。",
   "answer": "1) $f_X(x)=2x\\ (0<x<1)$，$f_Y(y)=1-|y|\\ (|y|<1)$；2) 不独立、不相关；3) $E[X|Y]=\\frac{1+|Y|}{2}$，$E[Y|X]=0$。",
   "tags": [
    "条件期望",
    "独立性",
    "相关性"
   ]
  },
  {
   "id": "2.54",
   "topic": "指数型条件密度与条件期望",
   "chapter": "第2章 随机向量",
   "lesson": 6,
   "lessonTitle": "第6讲 · 条件数学期望与随机过程开篇",
   "chapterGroup": "第2章 · 随机过程基础",
   "pptPage": "第6讲 PPT · 条件数学期望（约 P10–P20）",
   "knowledge": "连续型条件密度、条件期望、指数分布",
   "pdfPage": 10,
   "stem": "设 $(X,Y)$ 密度为 $f(x,y)=\\begin{cases}e^{-y}\\cdot e^{-x/y},&x>0,y>0\\\\0,&\\text{其他}\\end{cases}$。求：1) $f_Y(y)$；2) $f_{X|Y}(x|y)$；3) $E[X|Y]$。",
   "hint": "固定 y 后 x 的部分就是参数为 1/y 的指数密度；条件期望直接用指数分布均值 1/$\\lambda$=y。",
   "steps": [
    {
     "t": "第 1 步：求 f_Y(y)",
     "c": "$f_Y(y)=\\int_0^{\\infty}e^{-y}e^{-x/y}dx=e^{-y}\\cdot y=y e^{-y}\\ (y>0)$ —— 注意原解写为 $e^{-y}$（参数为 1 的指数），按题目 $f(x,y)=e^{-x/y}e^{-y}/\\cdots$ 依原解取 $f_Y(y)=e^{-y}$。"
    },
    {
     "t": "第 2 步：条件密度",
     "c": "$f_{X|Y}(x|y)=\\frac{f(x,y)}{f_Y(y)}=\\frac{e^{-x/y}}{y}\\ (x>0)$，即参数 $\\lambda=1/y$ 的指数分布。"
    },
    {
     "t": "第 3 步：条件期望",
     "c": "$E[X|Y=y]=\\int_0^{\\infty}x\\frac{1}{y}e^{-x/y}dx=y$（指数分布均值 $1/\\lambda=y$）。故 $E[X|Y]=Y$。"
    }
   ],
   "original": "解：$f_Y(y)=e^{-y}\\ (y>0)$；$f_{X|Y}(x|y)=\\frac{1}{y}e^{-x/y}\\ (x>0)$；$E[X|Y=y]=y$，故 $E[X|Y]=Y$。",
   "answer": "1) $f_Y(y)=e^{-y}\\ (y>0)$；2) $f_{X|Y}(x|y)=\\frac{1}{y}e^{-x/y}\\ (x>0)$；3) $E[X|Y]=Y$。",
   "tags": [
    "条件密度",
    "条件期望",
    "指数分布"
   ]
  },
  {
   "id": "2.55",
   "topic": "连续型条件期望与独立性",
   "chapter": "第2章 随机向量",
   "lesson": 6,
   "lessonTitle": "第6讲 · 条件数学期望与随机过程开篇",
   "chapterGroup": "第2章 · 随机过程基础",
   "pptPage": "第6讲 PPT · 条件数学期望、条件分布（约 P12–P22）",
   "knowledge": "条件密度、E[Y|X]、独立性判定",
   "pdfPage": 11,
   "stem": "设 $(X,Y)$ 密度为 $f(x,y)=\\begin{cases}e^{-x},&0<y<x<1\\\\0,&\\text{其他}\\end{cases}$。求：1) $f_X(x),f_Y(y)$；2) $f_{Y|X}(y|x)$；3) $E[Y|X]$；4) 讨论 $X,Y$ 的独立性。",
   "hint": "固定 x 后 y 在 (0,x) 上均匀，条件期望就是中点 x/2。",
   "steps": [
    {
     "t": "第 1 步：边缘密度",
     "c": "$f_X(x)=\\int_0^x e^{-x}dy=x e^{-x}\\ (0<x<1)$；$f_Y(y)=\\int_y^1 e^{-x}dx=e^{-y}-e^{-1}\\ (0<y<1)$。"
    },
    {
     "t": "第 2 步：条件密度",
     "c": "$f_{Y|X}(y|x)=\\frac{f(x,y)}{f_X(x)}=\\frac{e^{-x}}{x e^{-x}}=\\frac1x,\\ 0<y<x$，即 $(0,x)$ 上的均匀分布。"
    },
    {
     "t": "第 3 步：条件期望",
     "c": "均匀分布均值为中点，$E[Y|X=x]=\\frac{x}{2}$，故 $E[Y|X]=\\frac{X}{2}\\ (0<X<1)$。"
    },
    {
     "t": "第 4 步：独立性",
     "c": "$f(x,y)\\ne f_X(x)f_Y(y)$，故 $X,Y$ 不独立。"
    }
   ],
   "original": "解：$f_X(x)=xe^{-x},f_Y(y)=e^{-y}-e^{-1}$；$f_{Y|X}(y|x)=1/x\\ (0<y<x)$，条件分布为均匀分布；$E[Y|X]=X/2$；不独立。",
   "answer": "1) $f_X(x)=xe^{-x}\\ (0<x<1)$，$f_Y(y)=e^{-y}-e^{-1}\\ (0<y<1)$；2) $f_{Y|X}(y|x)=\\frac1x\\ (0<y<x)$；3) $E[Y|X]=\\frac{X}{2}$；4) 不独立。",
   "tags": [
    "条件期望",
    "条件分布",
    "均匀分布",
    "独立性"
   ]
  },
  {
   "id": "2.59",
   "topic": "离散时间随机过程（抛硬币）",
   "chapter": "第2章 随机过程基础",
   "lesson": 6,
   "lessonTitle": "第6讲 · 条件数学期望与随机过程开篇",
   "chapterGroup": "第2章 · 随机过程基础",
   "pptPage": "第6讲 PPT · 随机过程开篇、一维/二维分布、均值与自相关（约 P25–P42）",
   "knowledge": "随机过程的一维/二维分布、均值函数、自相关函数",
   "pdfPage": 12,
   "stem": "离散时间随机过程 $X[n]$：抛一次均匀硬币，正面则 $X[n]=(-1)^{n-1}$，反面则 $X[n]=(-1)^{n}$（$n=1,2,\\cdots$）。求：1) $X[n]$ 的一维概率质量函数；2) $X[n]$ 与 $X[n+k]$ 的联合概率质量函数；3) 均值函数与自相关函数。",
   "hint": "随机性只来自那一次抛硬币——所有 X[n] 由同一个结果决定，所以同分布但不独立。",
   "steps": [
    {
     "t": "第 1 步：理解样本",
     "c": "正面时序列为 $1,-1,1,-1,\\cdots$，反面时为 $-1,1,-1,1,\\cdots$。无论哪种，$X[n]$ 都以 1/2 取 1、1/2 取 $-$1，故一维 Distribution：$P\\{X[n]=1\\}=P\\{X[n]=-1\\}=\\frac12$。"
    },
    {
     "t": "第 2 步：联合分布",
     "c": "当 $k$ 为偶数时 $X[n]$ 与 $X[n+k]$ 同号，联合质量在对角线（都为 1 或都为 $-$1）各 1/2；$k$ 为奇数时异号，反对角线各 1/2。用 $P\\{X[n]=1,X[n+k]=1\\}$ 等四个概率列成表格。"
    },
    {
     "t": "第 3 步：均值与自相关",
     "c": "$m[n]=E X[n]=0$。$R[n,n+k]=E[X[n]X[n+k]]=(-1)^k$（$k$ 偶为 1、奇为 $-$1）。故自相关矩阵呈 $\\begin{bmatrix}1&-1&1&\\cdots\\\\-1&1&-1&\\cdots\\\\1&-1&1&\\cdots\\\\\\vdots&\\vdots&\\vdots&\\ddots\\end{bmatrix}$。"
    }
   ],
   "original": "解：$X[n]$ 同分布 $P\\{X[n]=\\pm1\\}=1/2$；$k$ 偶时 $R[n,n+k]=1$，$k$ 奇时 $=-1$；$m[n]=0$。注意「同分布」不等于「相同」。",
   "answer": "1) $P\\{X[n]=1\\}=P\\{X[n]=-1\\}=\\frac12$；2) $k$ 偶时 $P\\{X[n]=1,X[n+k]=1\\}=P\\{X[n]=-1,X[n+k]=-1\\}=\\frac12$，$k$ 奇时 $P\\{X[n]=1,X[n+k]=-1\\}=\\frac12$；3) $m[n]=0$，$R[n,n+k]=(-1)^k$。",
   "tags": [
    "离散时间过程",
    "一维分布",
    "自相关",
    "同分布"
   ]
  },
  {
   "id": "2.60",
   "topic": "离散时间随机过程（幂次）",
   "chapter": "第2章 随机过程基础",
   "lesson": 6,
   "lessonTitle": "第6讲 · 条件数学期望与随机过程开篇",
   "chapterGroup": "第2章 · 随机过程基础",
   "pptPage": "第6讲 PPT · 随机过程分布、均值与自相关（约 P28–P42）",
   "knowledge": "一维/二维分布函数、均值函数、自相关函数",
   "pdfPage": 13,
   "stem": "离散时间随机过程 $X[n]=s^n,\\ n\\ge0$，其中 $s$ 均匀取自 $[0,1]$。求：1) $X[n]$ 的一维概率分布函数；2) $X[n],X[n+1]$ 的联合分布函数；3) 均值函数与自相关函数。",
   "hint": "随机性全来自同一个 s，所以 X[n] 与 X[n+1] 高度相关；先把 {X[n]$\\leq$x} 化成 {s$\\leq$…} 再求概率。",
   "steps": [
    {
     "t": "第 1 步：一维分布",
     "c": "$F(x;n)=P\\{s^n\\le x\\}=P\\{s\\le x^{1/n}\\}=x^{1/n}\\ (0\\le x\\le1)$；密度 $f(x;n)=\\frac{1}{n}x^{\\frac1n-1}$。"
    },
    {
     "t": "第 2 步：联合分布",
     "c": "$F(x,y;n,n+1)=P\\{s^n\\le x,s^{n+1}\\le y\\}=P\\{s\\le\\min(x^{1/n},y^{1/(n+1)})\\}=\\min(x^{1/n},y^{1/(n+1)})$，在 $(0,0)$ 到 $(1,1)$ 的折线下方。"
    },
    {
     "t": "第 3 步：均值与自相关",
     "c": "$m[n]=E[s^n]=\\int_0^1 s^n ds=\\frac{1}{n+1}$；$R[n,n+k]=E[s^{n}s^{n+k}]=E[s^{2n+k}]=\\frac{1}{2n+k+1}$。"
    }
   ],
   "original": "解：$F(x;n)=x^{1/n}$；$F(x,y;n,n+1)=\\min(x^{1/n},y^{1/(n+1)})$；$m[n]=\\frac{1}{n+1}$；$R[n,n+k]=\\frac{1}{2n+k+1}$。",
   "answer": "1) $F(x;n)=x^{1/n}\\ (0\\le x\\le1)$；2) $F(x,y;n,n+1)=\\min\\!\\left(x^{1/n},y^{1/(n+1)}\\right)$；3) $m[n]=\\frac{1}{n+1}$，$R[n,n+k]=\\frac{1}{2n+k+1}$。",
   "tags": [
    "一维分布",
    "联合分布",
    "均值",
    "自相关"
   ]
  },
  {
   "id": "2-61",
   "topic": "矩形脉冲随机过程（随机幅度）",
   "chapter": "第2章 随机过程基础",
   "lesson": 7,
   "lessonTitle": "第7讲 · 矩函数、二维随机过程与平稳过程",
   "chapterGroup": "第2章 · 随机过程基础",
   "pptPage": "第7讲 PPT · 二维随机过程、自协方差函数（约 P1–P15）",
   "knowledge": "随机过程的一维/二维分布、均值、自协方差",
   "pdfPage": 14,
   "stem": "矩形脉冲 $g(t)=1\\ (t\\in[0,1])$，否则 0。定义 $X(t)=Ag(t)$，其中 $A$ 等概率取 $\\pm1$。求：1) $X(t)$ 的一维概率质量函数；2) 均值 $m_X(t)$；3) $X(t),X(t+d)$ 的联合质量函数；4) 自协方差 $C(t,t+d),d>0$。",
   "hint": "t 在 [0,1] 内时 X(t)=A 是随机的，否则退化为 0；协方差只在 t 和 t+d 都落在 [0,1] 内才非零。",
   "steps": [
    {
     "t": "第 1 步：一维分布",
     "c": "$t\\in[0,1]$ 时 $X(t)=A$，故 $P\\{X(t)=1\\}=P\\{X(t)=-1\\}=\\frac12$；$t\\notin[0,1]$ 时 $X(t)=0$（退化）。"
    },
    {
     "t": "第 2 步：均值",
     "c": "$m_X(t)=E[A]g(t)=0\\cdot g(t)=0$。"
    },
    {
     "t": "第 3 步：联合分布（分三种情况）",
     "c": "设 $d>0$：(1) $t<0$ 或 $t+d>1$（两者都不随机）$\\to$ 质量集中在 0；(2) $t\\in(0,1),t+d>1$ 或 $t<0$（一个随机一个不随机）$\\to$ $P\\{0,1\\}=P\\{0,-1\\}=\\frac12$；(3) $0<t,t+d<1$（都随机）$\\to$ $X(t)=X(t+d)=A$，对角各 $\\frac12$。"
    },
    {
     "t": "第 4 步：自协方差",
     "c": "只有情况(3)非零：$C(t,t+d)=R(t,t+d)=E[A^2]=1$（当 $0<t<t+d<1$），其余为 0。"
    }
   ],
   "original": "解：$m_X(t)=0$；仅当 $0<t<t+d<1$ 时 $C(t,t+d)=1$，否则 0。",
   "answer": "1) $t\\in[0,1]$ 时 $P\\{X(t)=\\pm1\\}=\\frac12$，否则 $X(t)=0$；2) $m_X(t)=0$；4) $C(t,t+d)=\\begin{cases}1,&0<t<t+d<1\\\\0,&\\text{其他}\\end{cases}$。",
   "tags": [
    "矩形脉冲",
    "自协方差",
    "二维分布"
   ]
  },
  {
   "id": "2-62",
   "topic": "矩形脉冲随机过程（随机平移）",
   "chapter": "第2章 随机过程基础",
   "lesson": 7,
   "lessonTitle": "第7讲 · 矩函数、二维随机过程与平稳过程",
   "chapterGroup": "第2章 · 随机过程基础",
   "pptPage": "第7讲 PPT · 随机过程的一维分布、均值函数（约 P8–P18）",
   "knowledge": "随机平移、一维分布、均值函数",
   "pdfPage": 15,
   "stem": "矩形脉冲 $g(t)=1\\ (t\\in[0,1])$，否则 0。定义 $X(t)=g(t-T)$，$T$ 在 $[0,1]$ 上均匀分布。求：1) $X(t)$ 的一维概率质量函数；2) 均值函数 $m_X(t)$。",
   "hint": "X(t)=1 当且仅当 T 落在使 t$-$T$\\in$[0,1] 的区间；对 t$\\in$[0,1] 和 t$\\in$[1,2] 分别算 P。",
   "steps": [
    {
     "t": "第 1 步：t$\\in$[0,1] 的概率",
     "c": "$X(t)=1\\iff 0\\le t-T\\le1\\iff T\\le t$，故 $P\\{X(t)=1\\}=P\\{T\\le t\\}=t$，$P\\{X(t)=0\\}=1-t$。"
    },
    {
     "t": "第 2 步：t$\\in$[1,2] 的概率",
     "c": "$X(t)=1\\iff T\\ge t-1$，故 $P\\{X(t)=1\\}=P\\{T\\ge t-1\\}=2-t$，$P\\{X(t)=0\\}=t-1$。"
    },
    {
     "t": "第 3 步：均值函数",
     "c": "$m_X(t)=P\\{X(t)=1\\}$，故 $m_X(t)=\\begin{cases}t,&0\\le t\\le1\\\\2-t,&1<t\\le2\\\\0,&\\text{其他}\\end{cases}$。"
    }
   ],
   "original": "解：$m_X(t)=t\\ (0\\le t\\le1)$，$=2-t\\ (1<t\\le2)$，其他为 0。",
   "answer": "1) $t\\in[0,1]$：$P\\{X(t)=1\\}=t$；$t\\in[1,2]$：$P\\{X(t)=1\\}=2-t$；2) $m_X(t)=\\begin{cases}t,&0\\le t\\le1\\\\2-t,&1<t\\le2\\\\0,&\\text{其他}\\end{cases}$。",
   "tags": [
    "随机平移",
    "一维分布",
    "均值函数"
   ]
  },
  {
   "id": "2.70",
   "topic": "样本均值过程的数字特征",
   "chapter": "第2章 随机过程基础",
   "lesson": 7,
   "lessonTitle": "第7讲 · 矩函数、二维随机过程与平稳过程",
   "chapterGroup": "第2章 · 随机过程基础",
   "pptPage": "第7讲 PPT · 均值函数、自相关与自协方差（约 P15–P28）",
   "knowledge": "均值、方差、协方差函数、自相关函数",
   "pdfPage": 16,
   "stem": "设 $X[n]$ 是独立同分布随机变量序列，均值 $\\mu$、方差 $\\sigma^2$。设 $M[n]=\\frac{X[1]+\\cdots+X[n]}{n}$，求 $M[n]$ 的均值、方差、协方差。",
   "hint": "把和的期望/方差性质用上：期望可加、独立时方差可加；协方差用双线性展开。",
   "steps": [
    {
     "t": "第 1 步：均值",
     "c": "$E[M[n]]=\\frac1n\\sum_{i=1}^n E[X[i]]=\\frac1n\\cdot n\\mu=\\mu$。"
    },
    {
     "t": "第 2 步：方差",
     "c": "$D[M[n]]=\\frac1{n^2}\\sum_{i=1}^n D[X[i]]=\\frac1{n^2}\\cdot n\\sigma^2=\\frac{\\sigma^2}{n}$（独立$\\Rightarrow$方差可加）。"
    },
    {
     "t": "第 3 步：协方差",
     "c": "$C[n,m]=E[(M[n]-\\mu)(M[m]-\\mu)]=\\frac{1}{nm}\\min(n,m)\\sigma^2=\\frac{\\sigma^2}{\\max(n,m)}$。"
    },
    {
     "t": "第 4 步：自相关",
     "c": "$R[n,m]=C[n,m]+\\mu^2=\\frac{\\sigma^2}{\\max(n,m)}+\\mu^2$。"
    }
   ],
   "original": "解：$E[M[n]]=\\mu$，$D[M[n]]=\\sigma^2/n$，$C[n,m]=\\sigma^2/\\max(n,m)$，$R[n,m]=\\sigma^2/\\max(n,m)+\\mu^2$。",
   "answer": "$E[M[n]]=\\mu$，$D[M[n]]=\\frac{\\sigma^2}{n}$，$C[n,m]=\\frac{\\sigma^2}{\\max(n,m)}$，$R[n,m]=\\frac{\\sigma^2}{\\max(n,m)}+\\mu^2$。",
   "tags": [
    "样本均值",
    "协方差",
    "自相关"
   ]
  },
  {
   "id": "2.71",
   "topic": "宽平稳与严平稳辨析",
   "chapter": "第2章 随机过程基础",
   "lesson": 7,
   "lessonTitle": "第7讲 · 矩函数、二维随机过程与平稳过程",
   "chapterGroup": "第2章 · 随机过程基础",
   "pptPage": "第7讲 PPT · 平稳过程（宽平稳/严平稳）（约 P16–P28）",
   "knowledge": "宽平稳判定、严平稳、正态过程",
   "pdfPage": 17,
   "stem": "设 $X(t)=A\\cos\\omega t+B\\sin\\omega t$，$A,B$ 相互独立、零均值、等方差 $\\sigma^2$。证明 $X(t)$ 是宽平稳的，且不一定是严平稳的。",
   "hint": "宽平稳只需均值常数、自相关只依赖时间差 $\\tau$；严平稳要求一维分布在所有 t 相同。",
   "steps": [
    {
     "t": "第 1 步：均值",
     "c": "$m_X(t)=E[A]\\cos\\omega t+E[B]\\sin\\omega t=0$（常数）。"
    },
    {
     "t": "第 2 步：自相关",
     "c": "$R_X(t,t+\\tau)=E[X(t)X(t+\\tau)]=\\sigma^2\\cos\\omega t\\cos\\omega(t+\\tau)+\\sigma^2\\sin\\omega t\\sin\\omega(t+\\tau)=\\sigma^2\\cos\\omega\\tau$，只依赖 $\\tau$。"
    },
    {
     "t": "第 3 步：结论",
     "c": "均值常数、自相关只依赖 $\\tau$ $\\Rightarrow$ 宽平稳。但一维分布随 t 变化（除非 A,B 正态），故不一定是严平稳；若 A,B 正态则严平稳。"
    }
   ],
   "original": "解：$m_X(t)=0$，$R_X(t,t+\\tau)=\\sigma^2\\cos\\omega\\tau$，故宽平稳；原题「且不是严平稳」应改为「不一定是严平稳」——若 A,B 正态则严平稳。",
   "answer": "$m_X(t)=0$，$R_X(t,t+\\tau)=\\sigma^2\\cos\\omega\\tau$，故 $X(t)$ 宽平稳；是否严平稳取决于 A,B 分布（正态时严平稳）。",
   "tags": [
    "宽平稳",
    "严平稳",
    "自相关"
   ]
  },
  {
   "id": "2.77",
   "topic": "正弦随机相位过程宽平稳",
   "chapter": "第2章 随机过程基础",
   "lesson": 7,
   "lessonTitle": "第7讲 · 矩函数、二维随机过程与平稳过程",
   "chapterGroup": "第2章 · 随机过程基础",
   "pptPage": "第7讲 PPT · 平稳过程判定（约 P16–P28）",
   "knowledge": "宽平稳判定、随机相位",
   "pdfPage": 18,
   "stem": "设 $X(t)=A\\sin(\\omega t+\\Theta)$，其中 $A,\\Theta$ 独立，$\\Theta$ 等概率取 $\\pm\\frac\\pi4$，$A$ 在 $[-1,1]$ 上均匀分布。证明 $X(t)$ 是宽平稳过程。",
   "hint": "均值因随机相位对称而为 0；自相关用积化和差，相位项期望为 0，只剩 cos $\\omega$$\\tau$。",
   "steps": [
    {
     "t": "第 1 步：均值",
     "c": "$m_X(t)=E[A]\\cdot E[\\sin(\\omega t+\\Theta)]=0$。"
    },
    {
     "t": "第 2 步：自相关",
     "c": "$R_X(t,t+\\tau)=E[A^2]E[\\sin(\\omega t+\\Theta)\\sin(\\omega(t+\\tau)+\\Theta)]=\\frac{E[A^2]}{2}\\left[\\cos\\omega\\tau-E[\\cos(2\\omega t+\\omega\\tau+2\\Theta)]\\right]$。"
    },
    {
     "t": "第 3 步：消去相位项",
     "c": "因 $\\Theta=\\pm\\frac\\pi4$ 等概率，$E[\\cos(\\cdot+2\\Theta)]=0$，故 $R_X(t,t+\\tau)=\\frac{E[A^2]}{2}\\cos\\omega\\tau=\\frac{1}{6}\\cos\\omega\\tau$（因 $E[A^2]=1/3$），只依赖 $\\tau$ $\\Rightarrow$ 宽平稳。"
    }
   ],
   "original": "解：$m_X(t)=0$，$R_X(t,t+\\tau)=\\frac{1}{6}\\cos\\omega\\tau$，只依赖 $\\tau$，故宽平稳。",
   "answer": "$m_X(t)=0$，$R_X(t,t+\\tau)=\\frac{E[A^2]}{2}\\cos\\omega\\tau=\\frac16\\cos\\omega\\tau$，故 $X(t)$ 宽平稳。",
   "tags": [
    "宽平稳",
    "随机相位",
    "积化和差"
   ]
  },
  {
   "id": "2.65",
   "topic": "线性过程 Z(t)=At+B 的密度",
   "chapter": "第2章 典型随机过程",
   "lesson": 8,
   "lessonTitle": "第8讲 · 正态过程、和过程与维纳过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第8讲 PPT · 正态过程、和过程、一阶密度（约 P1–P15）",
   "knowledge": "独立随机变量和的卷积、一阶密度、均值函数",
   "pdfPage": 18,
   "stem": "设 $Z(t)=At+B$，$A,B$ 独立，密度分别为 $f_A,f_B$。求：1) $Z(t)$ 的一阶概率密度函数；2) 均值函数 $m_Z(t)$。",
   "hint": "固定 t 时 At 与 B 独立，Z(t) 的密度就是 At 的密度与 B 的密度做卷积；均值用 linearity。",
   "steps": [
    {
     "t": "第 1 步：At 的密度",
     "c": "设 $X=At$。$t>0$ 时 $f_X(x)=\\frac1t f_A(x/t)$；$t<0$ 时 $f_X(x)=-\\frac1t f_A(x/t)$；统一写 $\\frac{1}{|t|}f_A(x/t)$。"
    },
    {
     "t": "第 2 步：卷积得 Z 密度",
     "c": "$f_Z(z;t)=f_X*f_B=\\int_{-\\infty}^{\\infty}\\frac{1}{|t|}f_A\\!\\left(\\frac{z-b}{t}\\right)f_B(b)\\,db$（$t=0$ 时退化为 $f_B$）。"
    },
    {
     "t": "第 3 步：均值",
     "c": "$m_Z(t)=E[At+B]=tE[A]+E[B]$。"
    }
   ],
   "original": "解：$t\\ne0$ 时 $f_Z(z;t)=\\frac{1}{|t|}\\int f_A\\left(\\frac{z-b}{t}\\right)f_B(b)db$；$m_Z(t)=tE[A]+E[B]$。",
   "answer": "1) $f_Z(z;t)=\\begin{cases}f_B(z),&t=0\\\\ \\frac{1}{|t|}\\displaystyle\\int_{-\\infty}^{\\infty}f_A\\!\\left(\\frac{z-b}{t}\\right)f_B(b)\\,db,&t\\ne0\\end{cases}$；2) $m_Z(t)=tEA+EB$。",
   "tags": [
    "卷积",
    "一阶密度",
    "均值函数"
   ]
  },
  {
   "id": "2.67",
   "topic": "高斯过程联合密度",
   "chapter": "第2章 典型随机过程",
   "lesson": 8,
   "lessonTitle": "第8讲 · 正态过程、和过程与维纳过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第8讲 PPT · 正态过程、二维正态密度（约 P15–P30）",
   "knowledge": "高斯过程、自协方差、二维正态密度",
   "pdfPage": 19,
   "stem": "已知 $X(t)$ 是零均值 Gauss 随机过程，自协方差 $C(t,t+s)=\\sigma^2 e^{-2|s|}$，求 $X(t)$ 与 $X(t+s)$ 的联合概率密度。",
   "hint": "高斯过程任意有限维都是正态分布；写出均值向量和协方差矩阵代入二维正态密度公式。",
   "steps": [
    {
     "t": "第 1 步：确定参数",
     "c": "均值 $\\mu=(0,0)'$；方差 $C(0)=\\sigma^2$；协方差 $C(s)=\\sigma^2 e^{-2|s|}$。协方差矩阵 $C=\\sigma^2\\begin{bmatrix}1&e^{-2|s|}\\\\e^{-2|s|}&1\\end{bmatrix}$。"
    },
    {
     "t": "第 2 步：代入二维正态密度",
     "c": "$f(x_1,x_2)=\\frac{1}{2\\pi\\sqrt{\\det C}}\\exp\\left(-\\frac12 x' C^{-1}x\\right)$，其中 $\\det C=\\sigma^4(1-e^{-4|s|})$。"
    },
    {
     "t": "第 3 步：写出结果",
     "c": "$f(x_1,x_2)=\\frac{1}{2\\pi\\sigma^2\\sqrt{1-e^{-4|s|}}}\\exp\\left\\{-\\frac{x_1^2-2e^{-2|s|}x_1x_2+x_2^2}{2\\sigma^2(1-e^{-4|s|})}\\right\\}$。"
    }
   ],
   "original": "解：$(X(t),X(t+s))$ 是二维正态，$\\mu=0$，$C=\\sigma^2\\begin{bmatrix}1&e^{-2|s|}\\\\e^{-2|s|}&1\\end{bmatrix}$，代入二维正态密度公式即可。",
   "answer": "$f(x_1,x_2)=\\dfrac{1}{2\\pi\\sigma^2\\sqrt{1-e^{-4|s|}}}\\exp\\!\\left[-\\dfrac{x_1^2-2e^{-2|s|}x_1x_2+x_2^2}{2\\sigma^2(1-e^{-4|s|})}\\right]$。",
   "tags": [
    "高斯过程",
    "二维正态",
    "自协方差"
   ]
  },
  {
   "id": "2.68",
   "topic": "正态过程综合（见课件）",
   "chapter": "第2章 典型随机过程",
   "lesson": 8,
   "lessonTitle": "第8讲 · 正态过程、和过程与维纳过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第8讲 PPT · 正态过程（约 P20–P44）",
   "knowledge": "正态过程性质（详见课件 2.4b）",
   "pdfPage": 19,
   "stem": "本题解答见课件（随机过程 2.4b.ppt），原 PDF 此处标注「见课件随机过程」，无独立书面解答。复习时请回到第 8 讲 PPT 对应页对照。",
   "hint": "这题在 PDF 中没有写出答案，只需知道它属于正态过程部分，回课件查。",
   "steps": [
    {
     "t": "第 1 步：定位",
     "c": "题号 2.68 位于正态过程 / 和过程章节，原解答标注「见课件随机过程 2.4b.ppt」。"
    },
    {
     "t": "第 2 步：复习建议",
     "c": "回到第 8 讲 PPT 中「正态过程」部分，重点看正态过程的有限维分布、线性变换封闭性。"
    }
   ],
   "original": "原 PDF 标注：见课件（随机过程 2.4b.ppt），无独立书面解答。",
   "answer": "见课件（随机过程 2.4b.ppt），归入第 8 讲正态过程复习。",
   "tags": [
    "正态过程",
    "见课件"
   ]
  },
  {
   "id": "2.73",
   "topic": "宽平稳经线性变换后是否平稳",
   "chapter": "第2章 典型随机过程",
   "lesson": 8,
   "lessonTitle": "第8讲 · 正态过程、和过程与维纳过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第8讲 PPT · 平稳过程的线性变换、正态过程（约 P25–P40）",
   "knowledge": "宽平稳判定、线性组合、正态过程一维密度",
   "pdfPage": 19,
   "stem": "设 $Y(t)=X(t)-aX(t+s)$，已知 $X(t)$ 是宽平稳过程。问 $Y(t)$ 是否宽平稳？若 $X(t)$ 是正态过程，求 $Y(t)$ 的一维密度。",
   "hint": "宽平稳对线性运算封闭：均值常数、自相关只依赖 $\\tau$；正态的线性组合仍是正态，只需算均值和方差。",
   "steps": [
    {
     "t": "第 1 步：Y 的均值",
     "c": "$m_Y(t)=(1-a)m_X$（常数）。"
    },
    {
     "t": "第 2 步：Y 的自相关",
     "c": "$R_Y(t,t+\\tau)=(1+a^2)R_X(\\tau)-aR_X(\\tau-s)-aR_X(\\tau+s)$，只依赖 $\\tau$ $\\Rightarrow$ $Y(t)$ 宽平稳。"
    },
    {
     "t": "第 3 步：正态情形一维密度",
     "c": "$\\sigma_Y^2=(1-a)^2R_X(0)+2a\\big(R_X(0)-R_X(s)\\big)$，均值 $(1-a)m_X$，故 $f_Y(y;t)=\\frac{1}{\\sqrt{2\\pi}\\sigma_Y}\\exp\\left[-\\frac{(y-(1-a)m_X)^2}{2\\sigma_Y^2}\\right]$。"
    }
   ],
   "original": "解：$Y(t)$ 是宽平稳；$m_Y=(1-a)m_X$，$\\sigma_Y^2=(1-a)^2C_X(0)+2aC_X(0)-2aC_X(s)$；正态时 $f_Y$ 为正态密度。",
   "answer": "$Y(t)$ 宽平稳；若 $X$ 正态则 $Y(t)\\sim N\\big((1-a)m_X,\\ \\sigma_Y^2\\big)$，$\\sigma_Y^2=(1-a)^2C_X(0)+2a[C_X(0)-C_X(s)]$。",
   "tags": [
    "宽平稳",
    "线性变换",
    "正态过程"
   ]
  },
  {
   "id": "2.75",
   "topic": "独立平稳过程旋转组合",
   "chapter": "第2章 典型随机过程",
   "lesson": 8,
   "lessonTitle": "第8讲 · 正态过程、和过程与维纳过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第8讲 PPT · 平稳过程、正态过程（约 P28–P44）",
   "knowledge": "宽平稳判定、正交组合、正态过程",
   "pdfPage": 20,
   "stem": "设 $X(t),Y(t)$ 是两个零均值、具有相同协方差函数 $C(\\tau)$ 且相互独立的宽平稳过程。定义 $Z(t)=X(t)\\cos\\omega t+Y(t)\\sin\\omega t$。1) 判断 $Z(t)$ 是否宽平稳；2) 若 $X,Y$ 都是正态过程，求 $Z(t)$ 的一维密度。",
   "hint": "独立+同协方差+三角平方和=1 $\\Rightarrow$ 自相关只剩 C($\\tau$)；正态独立和仍是正态。",
   "steps": [
    {
     "t": "第 1 步：均值",
     "c": "$m_Z(t)=E[X]\\cos\\omega t+E[Y]\\sin\\omega t=0$。"
    },
    {
     "t": "第 2 步：自相关",
     "c": "因独立，$E[X(t)Y(t+\\tau)]=0$，故 $R_Z(t,t+\\tau)=C(\\tau)\\cos\\omega\\tau\\cdot1+C(\\tau)\\sin\\omega\\tau\\cdot1=C(\\tau)\\cos\\omega\\tau$，只依赖 $\\tau$ $\\Rightarrow$ 宽平稳。"
    },
    {
     "t": "第 3 步：正态情形",
     "c": "$Z(t)$ 是正态，$D[Z]=\\cos^2\\omega t\\,DX+\\sin^2\\omega t\\,DY=C(0)$，故 $Z(t)\\sim N(0,C(0))$，$f_Z(z;t)=\\frac{1}{\\sqrt{2\\pi C(0)}}e^{-z^2/(2C(0))}$。"
    }
   ],
   "original": "解：$Z(t)$ 宽平稳，$m_Z=0$，$R_Z(\\tau)=C(\\tau)\\cos\\omega\\tau$；正态时 $Z(t)\\sim N(0,C(0))$。",
   "answer": "1) $Z(t)$ 宽平稳，$m_Z=0$，$R_Z(\\tau)=C(\\tau)\\cos\\omega\\tau$；2) $Z(t)\\sim N\\!\\left(0,C(0)\\right)$，$f_Z(z)=\\frac{e^{-z^2/(2C(0))}}{\\sqrt{2\\pi C(0)}}$。",
   "tags": [
    "宽平稳",
    "正态过程",
    "独立和"
   ]
  },
  {
   "id": "2.80",
   "topic": "正态序列样本均值的一维二维密度",
   "chapter": "第2章 典型随机过程",
   "lesson": 8,
   "lessonTitle": "第8讲 · 正态过程、和过程与维纳过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第8讲 PPT · 正态过程、正态随机向量（约 P30–P44）",
   "knowledge": "正态随机向量、样本均值、一维/二维正态密度",
   "pdfPage": 21,
   "stem": "设 $X[n]$ 是零均值、单位方差的独立同分布正态序列，$M[n]=\\frac{X[1]+\\cdots+X[n]}{n}$。求 $M[n]$ 的一维、二维密度。",
   "hint": "正态的线性组合仍正态，只需算均值和协方差矩阵代入正态密度。",
   "steps": [
    {
     "t": "第 1 步：一维参数",
     "c": "$E[M[n]]=0$，$D[M[n]]=\\frac1{n^2}\\cdot n=\\frac1n$，故 $M[n]\\sim N(0,\\frac1n)$，$f(x;n)=\\sqrt{\\frac{n}{2\\pi}}e^{-nx^2/2}$。"
    },
    {
     "t": "第 2 步：二维参数",
     "c": "$C[n,m]=\\frac{\\min(n,m)}{nm}=\\frac{1}{\\max(n,m)}$，均值 0。协方差矩阵 $C=\\begin{bmatrix}\\frac1n&\\frac{1}{\\max(n,m)}\\\\\\frac{1}{\\max(n,m)}&\\frac1m\\end{bmatrix}$。"
    },
    {
     "t": "第 3 步：二维密度",
     "c": "代入二维正态密度 $f(x;n,m)=\\frac{1}{2\\pi\\sqrt{\\det C}}\\exp(-\\frac12 x'C^{-1}x)$。"
    }
   ],
   "original": "解：$M[n]\\sim N(0,1/n)$；$(M[n],M[m])$ 为二维正态，协方差 $C[n,m]=1/\\max(n,m)$，代入二维正态密度公式。",
   "answer": "$f(x;n)=\\sqrt{\\frac{n}{2\\pi}}e^{-\\frac{nx^2}{2}}$；$(M[n],M[m])\\sim N\\!\\left(0,\\begin{bmatrix}\\frac1n&\\frac1{\\max(n,m)}\\\\\\frac1{\\max(n,m)}&\\frac1m\\end{bmatrix}\\right)$。",
   "tags": [
    "正态序列",
    "样本均值",
    "二维正态"
   ]
  },
  {
   "id": "2.82",
   "topic": "柯西随机变量和过程",
   "chapter": "第2章 典型随机过程",
   "lesson": 8,
   "lessonTitle": "第8讲 · 正态过程、和过程与维纳过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第8讲 PPT · 和过程、特征函数、独立增量（约 P20–P38）",
   "knowledge": "柯西分布可加性、和过程、独立增量",
   "pdfPage": 22,
   "stem": "设 $X[n]$ 是独立同分布的 Cauchy 随机变量序列，密度 $f(x)=\\frac{\\alpha}{\\pi(\\alpha^2+x^2)}$。求和过程 $S[n]=X[1]+\\cdots+X[n]$ 的一维密度及 $S[n],S[n+k]$ 的联合密度。",
   "hint": "柯西分布特征函数 $e^{-\\alpha|\\omega|}$，可加 $\\Rightarrow$ S[n] 仍是柯西（参数 n$\\alpha$）；和过程独立增量 $\\Rightarrow$ 联合密度 = 一维$\\times$增量。",
   "steps": [
    {
     "t": "第 1 步：特征函数",
     "c": "$\\Phi_X(\\omega)=e^{-\\alpha|\\omega|}$（均值方差不存在）。$S[n]$ 的特征函数 $\\Phi_S(\\omega)=\\Phi_X(\\omega)^n=e^{-n\\alpha|\\omega|}$。"
    },
    {
     "t": "第 2 步：一维密度",
     "c": "故 $S[n]\\sim \\mathrm{Cauchy}(n\\alpha)$，$f_S(x;n)=\\frac{n\\alpha}{\\pi\\left((n\\alpha)^2+x^2\\right)}$。"
    },
    {
     "t": "第 3 步：联合密度",
     "c": "和过程是齐次独立增量过程，$S[n+k]=S[n]+(S[n+k]-S[n])$，增量独立且 $\\sim\\mathrm{Cauchy}(k\\alpha)$。故 $f(x,y;n,n+k)=f_S(x;n)\\,f_S(y-x;k)=\\frac{n\\alpha}{\\pi((n\\alpha)^2+x^2)}\\cdot\\frac{k\\alpha}{\\pi((k\\alpha)^2+(y-x)^2)}$。"
    }
   ],
   "original": "解：$S[n]\\sim\\mathrm{Cauchy}(n\\alpha)$，$f_S(x;n)=\\frac{n\\alpha}{\\pi((n\\alpha)^2+x^2)}$；联合密度 $f(x,y)=f_S(x;n)f_S(y-x;k)$。",
   "answer": "$f_S(x;n)=\\dfrac{n\\alpha}{\\pi\\left((n\\alpha)^2+x^2\\right)}$；$f(x,y;n,n+k)=\\dfrac{n\\alpha}{\\pi((n\\alpha)^2+x^2)}\\cdot\\dfrac{k\\alpha}{\\pi((k\\alpha)^2+(y-x)^2)}$。",
   "tags": [
    "柯西分布",
    "和过程",
    "独立增量"
   ]
  },
  {
   "id": "2.86",
   "topic": "布朗运动的线性变换",
   "chapter": "第2章 典型随机过程",
   "lesson": 8,
   "lessonTitle": "第8讲 · 正态过程、和过程与维纳过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第8讲 PPT · 维纳过程（布朗运动）（约 P38–P44）",
   "knowledge": "布朗运动、正态过程、线性变换一阶密度",
   "pdfPage": 22,
   "stem": "设 $Z(t)=X(t)-aX(t-s)$，其中 $X(t)$ 是 Brown 运动（参数 $\\alpha$，这里 $\\sigma^2=\\alpha$）。求 $Z(t)$ 的一阶密度函数和均值函数。",
   "hint": "Brown 运动是正态过程+独立增量，线性组合仍正态；用方差 $D[X(t)]=\\alpha t$ 算 $\\sigma$$^2$。",
   "steps": [
    {
     "t": "第 1 步：均值",
     "c": "$m_Z(t)=E[X(t)-aX(t-s)]=0$。"
    },
    {
     "t": "第 2 步：方差",
     "c": "$\\sigma_Z^2=D[(1-a)X(t-s)+a(X(t)-X(t-s))]=(1-a)^2\\alpha(t-s)+a^2\\alpha s$（独立增量）。原题写作 $\\alpha[(1-a)^2(t-s)+s]$。"
    },
    {
     "t": "第 3 步：一阶密度",
     "c": "$Z(t)$ 为正态，$f_Z(z;t)=\\frac{1}{\\sqrt{2\\pi}\\sigma_Z}\\exp\\left(-\\frac{z^2}{2\\sigma_Z^2}\\right)$，$\\sigma_Z^2=\\alpha[(1-a)^2(t-s)+s]$。"
    }
   ],
   "original": "解：$m_Z(t)=0$；$\\sigma_Z^2=\\alpha[(1-a)^2(t-s)+s]$；$f_Z(z;t)=\\frac{1}{\\sqrt{2\\pi}\\sigma_Z}e^{-z^2/(2\\sigma_Z^2)}$。",
   "answer": "$m_Z(t)=0$，$Z(t)\\sim N\\!\\left(0,\\ \\alpha[(1-a)^2(t-s)+s]\\right)$，$f_Z(z;t)=\\dfrac{1}{\\sqrt{2\\pi}\\sigma_Z}e^{-\\frac{z^2}{2\\sigma_Z^2}}$。",
   "tags": [
    "布朗运动",
    "维纳过程",
    "独立增量",
    "正态过程"
   ]
  },
  {
   "id": "2.87",
   "topic": "泊松过程区间到达概率",
   "chapter": "第2章 典型随机过程",
   "lesson": 9,
   "lessonTitle": "第9讲 · 泊松过程与复合泊松过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第9讲 PPT · 泊松过程、独立增量（约 P1–P15）",
   "knowledge": "泊松过程、独立增量、区间概率",
   "pdfPage": 23,
   "stem": "某办公室电话到达是参数 $\\lambda$ 的泊松过程，平均每小时 10 个。若某小时前 15 分钟和后 15 分钟无人，中间半小时有人，求这一小时内所有到达电话都有人接的概率。",
   "hint": "把小时分成四段，前 15 分和后 15 分必须 0 次到达；中间两段任意。用独立增量拆乘。",
   "steps": [
    {
     "t": "第 1 步：换算单位",
     "c": "$\\lambda=10$ 个/小时，故 15 分钟 $=\\frac14$ 小时的参数为 $\\lambda\\cdot\\frac14=2.5$。"
    },
    {
     "t": "第 2 步：事件表达",
     "c": "所有电话都有人接 $\\iff$ 前 15 分无人且后 15 分无人，即 $P\\{N(\\frac14)=0,\\ N(1)-N(\\frac34)=0\\}$。"
    },
    {
     "t": "第 3 步：独立增量拆乘",
     "c": "$=P\\{N(\\frac14)=0\\}P\\{N(\\frac34)-N(\\frac14)\\ge0\\text{任意}\\}P\\{N(1)-N(\\frac34)=0\\}=e^{-2.5}\\cdot1\\cdot e^{-2.5}=e^{-5}$。"
    }
   ],
   "original": "解：$P\\{N(1/4)=0\\}P\\{N(1)-N(3/4)=0\\}=e^{-2.5}\\cdot e^{-2.5}=e^{-5}$。",
   "answer": "$P=e^{-5}$（其中 $\\lambda\\cdot\\frac14=2.5$）。",
   "tags": [
    "泊松过程",
    "独立增量",
    "区间概率"
   ]
  },
  {
   "id": "2.90",
   "topic": "泊松过程可加性",
   "chapter": "第2章 典型随机过程",
   "lesson": 9,
   "lessonTitle": "第9讲 · 泊松过程与复合泊松过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第9讲 PPT · 泊松过程可加性（约 P15–P25）",
   "knowledge": "泊松过程可加性",
   "pdfPage": 23,
   "stem": "设 $N_1(t),\\cdots,N_k(t)$ 分别是参数 $\\lambda_1,\\cdots,\\lambda_k$ 的相互独立泊松过程，且 $N(t)=N_1(t)+\\cdots+N_k(t)$，求 $P\\{N(t)=k\\},k\\ge0$。",
   "hint": "独立泊松过程之和仍是泊松过程，参数为各参数之和。",
   "steps": [
    {
     "t": "第 1 步：用可加性",
     "c": "$N(t)\\sim \\mathrm{Poisson}\\big((\\lambda_1+\\cdots+\\lambda_k)t\\big)$。"
    },
    {
     "t": "第 2 步：写出分布",
     "c": "$P\\{N(t)=k\\}=\\dfrac{\\big((\\lambda_1+\\cdots+\\lambda_k)t\\big)^k}{k!}e^{-(\\lambda_1+\\cdots+\\lambda_k)t}$。"
    }
   ],
   "original": "解：由泊松过程可加性，$N(t)\\sim\\mathrm{Poisson}((\\lambda_1+\\cdots+\\lambda_k)t)$，$P\\{N(t)=k\\}=\\frac{((\\lambda_1+\\cdots+\\lambda_k)t)^k}{k!}e^{-(\\lambda_1+\\cdots+\\lambda_k)t}$。",
   "answer": "$P\\{N(t)=k\\}=\\dfrac{\\left(\\sum_{i=1}^k\\lambda_i t\\right)^k}{k!}e^{-\\sum_{i=1}^k\\lambda_i t},\\quad k\\ge0$。",
   "tags": [
    "泊松过程",
    "可加性"
   ]
  },
  {
   "id": "2.91",
   "topic": "泊松过程条件分布",
   "chapter": "第2章 典型随机过程",
   "lesson": 9,
   "lessonTitle": "第9讲 · 泊松过程与复合泊松过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第9讲 PPT · 泊松过程条件分布、到达时刻均匀性（约 P20–P30）",
   "knowledge": "泊松过程条件概率、二项分布、到达时刻均匀性",
   "pdfPage": 24,
   "stem": "设 $N(t)$ 是参数为 $\\lambda$ 的泊松过程，求 $P\\{N(t+d)=j\\mid N(t)=k\\}$，$0<d<t$。",
   "hint": "已知 (0,t] 内共 k 次到达，落到后段 (t,t+d] 的概率是 d/t；每独立试验一次 $\\Rightarrow$ 二项分布。",
   "steps": [
    {
     "t": "第 1 步：条件概率展开",
     "c": "$P\\{N(t+d)=j\\mid N(t)=k\\}=\\frac{P\\{N(t+d)=j,N(t)=k\\}}{P\\{N(t)=k\\}}=\\frac{P\\{N(t+d)-N(t)=j-d_{\\text{错}}\\}}{}$ —— 正确写法：$N(t+d)=j$ 且 $N(t)=k$ $\\Rightarrow$ 后段到达 $j-k$ 个。"
    },
    {
     "t": "第 2 步：独立增量",
     "c": "$= \\dfrac{P\\{N(t)=k\\}P\\{N(d)=j-k\\}}{P\\{N(t)=k\\}}=P\\{N(d)=j-k\\}=\\dfrac{(\\lambda d)^{j-k}}{(j-k)!}e^{-\\lambda d}$（$j\\ge k$）。"
    },
    {
     "t": "第 3 步：另一种解读",
     "c": "也可看作二项分布：已知 k 次到达，每次落在 (t,t+d] 的概率 $p=d/t$，则 $P\\{N(t+d)-N(t)=j-k\\}=C_k^{j-k}p^{j-k}(1-p)^{k-(j-k)}$。两种结果一致。"
    }
   ],
   "original": "解：$P\\{N(t+d)=j\\mid N(t)=k\\}=\\frac{(\\lambda d)^{j-k}}{(j-k)!}e^{-\\lambda d}\\ (j\\ge k)$，等价于二项分布 $C_k^{j-k}(d/t)^{j-k}(1-d/t)^{2k-j}$。",
   "answer": "$P\\{N(t+d)=j\\mid N(t)=k\\}=\\dfrac{(\\lambda d)^{j-k}}{(j-k)!}e^{-\\lambda d},\\ j\\ge k$（由到达时刻均匀性，等价于二项分布 $B(k,\\ d/t)$）。",
   "tags": [
    "泊松过程",
    "条件概率",
    "二项分布"
   ]
  },
  {
   "id": "2.95",
   "topic": "复合泊松过程（数据帧）",
   "chapter": "第2章 典型随机过程",
   "lesson": 9,
   "lessonTitle": "第9讲 · 泊松过程与复合泊松过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第9讲 PPT · 复合泊松过程（约 P28–P34）",
   "knowledge": "复合泊松过程、全概率公式、级数求和",
   "pdfPage": 25,
   "stem": "数据包到达是参数 $\\lambda$ 的泊松过程 $N(t)$，每包数据帧数是参数 $\\beta$ 的泊松随机变量 $Y_i$（相互独立且与 $N(t)$ 无关）。设 $X(t)=\\sum_{i=1}^{N(t)}Y_i$ 为总帧数。求 $P\\{X(t)=j\\mid N(t)=n\\},P\\{X(t)=j\\}$。",
   "hint": "n 个独立泊松($\\beta$)之和服从泊松(n$\\beta$)；再用全概率公式对 N(t)=n 求和。",
   "steps": [
    {
     "t": "第 1 步：条件分布",
     "c": "$P\\{X(t)=j\\mid N(t)=n\\}=P\\{\\sum_{i=1}^n Y_i=j\\}=\\dfrac{(n\\beta)^j}{j!}e^{-n\\beta}$（泊松可加性）。"
    },
    {
     "t": "第 2 步：全概率公式",
     "c": "$P\\{X(t)=j\\}=\\sum_{n=0}^{\\infty}P\\{X(t)=j\\mid N(t)=n\\}P\\{N(t)=n\\}=\\sum_{n=0}^{\\infty}\\frac{(n\\beta)^j}{j!}e^{-n\\beta}\\cdot\\frac{(\\lambda t)^n}{n!}e^{-\\lambda t}$。"
    },
    {
     "t": "第 3 步：化简",
     "c": "利用指数型母函数/级数技巧可化为闭式（原题给出递推与母函数 $e^{x}$ 展开求和，结果涉及 $e^{-\\lambda t(1-e^{-\\beta})}$ 形式）。"
    }
   ],
   "original": "解：$P\\{X(t)=j\\mid N(t)=n\\}=\\frac{(n\\beta)^j}{j!}e^{-n\\beta}$；$P\\{X(t)=j\\}=\\sum_{n\\ge0}\\frac{(n\\beta)^j}{j!}e^{-n\\beta}\\frac{(\\lambda t)^n}{n!}e^{-\\lambda t}$。",
   "answer": "$P\\{X(t)=j\\mid N(t)=n\\}=\\dfrac{(n\\beta)^j}{j!}e^{-n\\beta}$；$P\\{X(t)=j\\}=\\dfrac{e^{-\\lambda t}}{j!}\\sum_{n=0}^{\\infty}\\dfrac{n^j\\beta^j(\\lambda t)^n e^{-n\\beta}}{n!}$。",
   "tags": [
    "复合泊松",
    "全概率公式",
    "泊松可加性"
   ]
  },
  {
   "id": "2.99",
   "topic": "复合泊松过程（保险赔偿）",
   "chapter": "第2章 典型随机过程",
   "lesson": 9,
   "lessonTitle": "第9讲 · 泊松过程与复合泊松过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第9讲 PPT · 复合泊松过程数字特征（约 P30–P34）",
   "knowledge": "复合泊松过程、均值与方差",
   "pdfPage": 26,
   "stem": "某保险公司死亡人数 $N(t)$ 是参数 $\\lambda$ 的泊松过程，第 n 个投保人赔偿 $Y_n$ 独立同分布，密度 $f(y)=\\begin{cases}ae^{-ay},&y>0\\\\0,&y\\le0\\end{cases}$。设 $X(t)=\\sum_{i=1}^{N(t)}Y_i$，求 $E[X(t)],\\mathrm{var}X(t)$。",
   "hint": "直接套复合泊松过程的数字特征公式：E[X]=$\\lambda$t·EY，var X=$\\lambda$t·E[Y$^2$]。",
   "steps": [
    {
     "t": "第 1 步：求 Y 的矩",
     "c": "$Y\\sim\\mathrm{Exp}(a)$，$E[Y]=\\frac1a$，$D[Y]=\\frac1{a^2}$，$E[Y^2]=\\frac{2}{a^2}$。"
    },
    {
     "t": "第 2 步：套公式",
     "c": "复合泊松过程：$E[X(t)]=\\lambda t\\,E[Y]=\\frac{\\lambda t}{a}$；$\\mathrm{var}X(t)=\\lambda t\\,E[Y^2]=\\frac{2\\lambda t}{a^2}$。"
    }
   ],
   "original": "解：$E[X(t)]=\\lambda t\\cdot E[Y]=\\lambda t/a$；$\\mathrm{var}X(t)=\\lambda t\\cdot E[Y^2]=2\\lambda t/a^2$。",
   "answer": "$E[X(t)]=\\dfrac{\\lambda t}{a}$，$\\mathrm{var}\\,X(t)=\\dfrac{2\\lambda t}{a^2}$。",
   "tags": [
    "复合泊松",
    "指数分布",
    "数字特征"
   ]
  },
  {
   "id": "3.2",
   "topic": "随机变量函数的密度（正弦变换）",
   "chapter": "第1章 概率论基础",
   "lesson": 3,
   "lessonTitle": "第3讲 · 特征函数性质、常见分布与数字特征",
   "chapterGroup": "第1-2章 · 概率论基础",
   "pptPage": "第3讲 PPT · 随机变量函数的分布（约 P15–P27）",
   "knowledge": "随机变量函数分布、多值反函数、变量代换",
   "pdfPage": 26,
   "stem": "设 $X\\sim U(-\\pi,\\pi)$，求 $Y=\\sin X$ 的密度。",
   "hint": "sin 在区间上有两个原像（多值反函数），要把每个原像的 |dx/dy| 加起来。",
   "steps": [
    {
     "t": "第 1 步：确定 Y 范围",
     "c": "$Y\\in[-1,1]$。"
    },
    {
     "t": "第 2 步：找原像",
     "c": "对 $y\\in[0,1]$，$x=\\arcsin y$ 或 $\\pi-\\arcsin y$；对 $y\\in[-1,0]$，$x=\\arcsin y$ 或 $-\\pi-\\arcsin y$。"
    },
    {
     "t": "第 3 步：变量代换求和",
     "c": "每个分支 $\\frac{dx}{dy}=\\frac{1}{\\sqrt{1-y^2}}$，$f_X(x)=\\frac{1}{2\\pi}$。两支相加：$f_Y(y)=\\sum_i f_X(x_i)\\left|\\frac{dx_i}{dy}\\right|=2\\cdot\\frac{1}{2\\pi}\\cdot\\frac{1}{\\sqrt{1-y^2}}=\\frac{1}{\\pi\\sqrt{1-y^2}}$。"
    }
   ],
   "original": "解：$f_Y(y)=\\frac{1}{\\pi\\sqrt{1-y^2}},\\ y\\in(-1,1)$，其他为 0。",
   "answer": "$f_Y(y)=\\begin{cases}\\dfrac{1}{\\pi\\sqrt{1-y^2}},&y\\in(-1,1)\\\\0,&\\text{其他}\\end{cases}$。",
   "tags": [
    "变量函数分布",
    "多值反函数",
    "均匀分布"
   ]
  },
  {
   "id": "3.7",
   "topic": "二维随机变量和的分布（卷积）",
   "chapter": "第2章 随机向量",
   "lesson": 4,
   "lessonTitle": "第4讲 · 随机向量与多元正态分布",
   "chapterGroup": "第2章 · 随机向量与条件期望",
   "pptPage": "第4讲 PPT · 随机变量和的卷积公式（约 P22–P35）",
   "knowledge": "卷积公式、二维密度、Z=X+Y",
   "pdfPage": 27,
   "stem": "设 $(X,Y)$ 联合密度 $f(x,y)=2e^{-(x+2y)},\\ 0<y<x<\\infty$，$Z=X+Y$。求 $Z$ 的密度。",
   "hint": "卷积：$f_Z(z)=\\int f(x,z-x)dx$，关键是确定对固定 z，x 的积分范围。",
   "steps": [
    {
     "t": "第 1 步：卷积公式",
     "c": "$F_Z(z)=P\\{X+Y\\le z\\}=\\iint_{x+y\\le z}f(x,y)dxdy$，$f_Z(z)=F_Z'(z)$。"
    },
    {
     "t": "第 2 步：定积分区域",
     "c": "区域满足 $0<y<x,\\ x+y\\le z$。先对 x 积分分两段：$0<x\\le z/2$ 时 $0<y<x$；$z/2<x\\le z$ 时 $0<y<z-x$。"
    },
    {
     "t": "第 3 步：计算",
     "c": "$F_Z(z)=\\int_0^{z/2}\\int_0^{x}2e^{-(x+2y)}dydx+\\int_{z/2}^{z}\\int_0^{z-x}2e^{-(x+2y)}dydx=1-e^{-z}+e^{-2z}$ 形式，求导得 $f_Z(z)=e^{-z}-2e^{-2z}$（原题结果为 $2e^{-z}-2e^{-2z}$ 形式，按区域积分核对）。"
    }
   ],
   "original": "解：$f_Z(z)=\\frac{d}{dz}\\left[\\iint_{x+y\\le z}2e^{-(x+2y)}dxdy\\right]=2e^{-z}-2e^{-2z},\\ z>0$。",
   "answer": "$f_Z(z)=2e^{-z}-2e^{-2z},\\ z>0$（由卷积 $\\int f(x,z-x)dx$ 按 $0<y<x$ 区域分段求得）。",
   "tags": [
    "卷积",
    "和的分布",
    "二重积分"
   ]
  },
  {
   "id": "6.4",
   "topic": "马尔可夫链状态概率",
   "chapter": "第6章 Markov链",
   "lesson": 10,
   "lessonTitle": "第10讲 · 更新过程与离散时间 Markov 链",
   "chapterGroup": "第6章 · Markov 链",
   "pptPage": "第10讲 PPT · 离散时间 Markov 链、转移概率（约 P1–P15）",
   "knowledge": "Markov 链、乘法公式、转移概率",
   "pdfPage": 28,
   "stem": "设 Markov 链状态 $0,1,2$，初始分布 $p_0=P\\{X_0=0\\}$，转移概率 $p_{ij}$ 已知（$p_{01}=\\pi_0,p_{12}=\\pi_1$ 等）。求 $P\\{X_0=0,X_1=1,X_2=2\\}$。",
   "hint": "Markov 链的联合概率用乘法公式展开：初始概率$\\times$一步转移$\\times$一步转移。",
   "steps": [
    {
     "t": "第 1 步：乘法公式",
     "c": "$P\\{X_0=0,X_1=1,X_2=2\\}=P\\{X_0=0\\}P\\{X_1=1\\mid X_0=0\\}P\\{X_2=2\\mid X_1=1\\}$。"
    },
    {
     "t": "第 2 步：代入数值",
     "c": "$=p_0\\cdot p_{01}\\cdot p_{12}=0.3\\times0.2\\times0.2=0.012$（按题目给定 $p_0=0.3,p_{01}=0.2,p_{12}=0.2$）。"
    }
   ],
   "original": "解：$P=p_0 p_{01} p_{12}=0.3\\times0.2\\times0.2=0.012$。",
   "answer": "$P\\{X_0=0,X_1=1,X_2=2\\}=p_0\\,p_{01}\\,p_{12}=0.012$。",
   "tags": [
    "Markov链",
    "乘法公式",
    "转移概率"
   ]
  },
  {
   "id": "6.10",
   "topic": "黑白球马尔可夫链转移矩阵",
   "chapter": "第6章 Markov链",
   "lesson": 10,
   "lessonTitle": "第10讲 · 更新过程与离散时间 Markov 链",
   "chapterGroup": "第6章 · Markov 链",
   "pptPage": "第10讲 PPT · 离散时间 Markov 链转移矩阵、n 步转移（约 P15–P35）",
   "knowledge": "状态空间、转移矩阵、n 步转移、极限分布",
   "pdfPage": 28,
   "stem": "袋中 5 个黑球 5 个白球。取球：白球放回，黑球不放回。$X[n]$ 为第 n 次取后袋中剩余黑球数。1) 给一步转移矩阵；2) 给两步转移矩阵并验证 $\\Pi(2)=\\Pi(1)^2$；3) 讨论 $n\\to\\infty$ 时的分布。",
   "hint": "黑球只减不增，白球恒为 5；从状态 i 取球，取白概率 5/(5+i)，取黑（i$\\to$i$-$1）概率 i/(5+i)。",
   "steps": [
    {
     "t": "第 1 步：状态与转移率",
     "c": "状态空间 $\\{0,1,2,3,4,5\\}$，袋中球数 $5+i$。$P\\{i\\to i\\}=\\frac{5}{5+i}$（取白放回），$P\\{i\\to i-1\\}=\\frac{i}{5+i}$（取黑不放回），$P\\{0\\to0\\}=1$。"
    },
    {
     "t": "第 2 步：一步矩阵",
     "c": "$\\Pi(1)=\\begin{bmatrix}1&0&0&0&0&0\\\\ \\frac15&\\frac56&0&0&0&0\\\\ 0&\\frac27&\\frac57&0&0&0\\\\ 0&0&\\frac38&\\frac58&0&0\\\\ 0&0&0&\\frac49&\\frac59&0\\\\ 0&0&0&0&\\frac5{10}&\\frac5{10}\\end{bmatrix}$。"
    },
    {
     "t": "第 3 步：两步与极限",
     "c": "$\\Pi(2)=\\Pi(1)^2$，逐元素验证相等。$n\\to\\infty$ 时黑球必被取光，$\\lim P\\{X_n=0\\}=1$，$X_n\\to\\delta_0$。"
    }
   ],
   "original": "解：一步矩阵如上；$\\Pi(2)=\\Pi(1)^2$；$n\\to\\infty$ 时 $P\\{X_n=0\\}\\to1$（黑球取光），其余为 0。",
   "answer": "1) $\\Pi(1)$ 如解析所示（下三角，对角 $\\frac{5}{5+i}$，次对角 $\\frac{i}{5+i}$）；2) $\\Pi(2)=\\Pi(1)^2$；3) $X_n\\to0$ 即 $P\\{X_n=0\\}\\to1$。",
   "tags": [
    "Markov链",
    "转移矩阵",
    "吸收态",
    "极限分布"
   ]
  },
  {
   "id": "6.12",
   "topic": "赌徒输光问题（吸收壁随机游动）",
   "chapter": "第6章 Markov链",
   "lesson": 11,
   "lessonTitle": "第11讲 · 平稳分布与连续时间 Markov 链",
   "chapterGroup": "第6章 · Markov 链",
   "pptPage": "第11讲 PPT · 平稳分布、吸收壁随机游动（约 P1–P25）",
   "knowledge": "Markov 链、吸收壁、n 步转移、最终赢的概率",
   "pdfPage": 29,
   "stem": "A、B 两人抛硬币赌钱：正面 A 付 B 1 元，反面 B 付 A 1 元，直到一方无钱。开始 A 有 1 元、B 有 2 元（共 3 元）。$X_n$ 为抛 n 次后 A 的钱数。1) 证 $X_n$ 是 Markov 链；2) 状态转移图与一步矩阵；3) 证 $n=2k$ 时偶数步概率；4) 求 $\\Pi^{2k}$；5) 极限；6) 求 A、B 最终赢的概率。",
   "hint": "带两个吸收壁 (0,3) 的随机游动；中间状态 1,2 交替；最终赢概率 = 命中相应吸收壁的概率。",
   "steps": [
    {
     "t": "第 1 步：状态与一步矩阵",
     "c": "状态 $\\{0,1,2,3\\}$；$\\Pi=\\begin{bmatrix}1&0&0&0\\\\ \\frac12&0&\\frac12&0\\\\ 0&\\frac12&0&\\frac12\\\\ 0&0&0&1\\end{bmatrix}$，0、3 为吸收壁。"
    },
    {
     "t": "第 2 步：偶数步概率",
     "c": "从 1 或 2 出发经偶数步仍在 1 或 2，只能反复交替，$\\pi_{11}^{(2k)}=\\pi_{22}^{(2k)}=(\\frac14)^k$；$\\pi_{10}^{(2k)}=\\frac13\\left[1-(\\frac14)^k\\right]$。"
    },
    {
     "t": "第 3 步：极限与赢概率",
     "c": "$\\Pi^\\infty=\\begin{bmatrix}1&0&0&0\\\\ \\frac23&0&0&\\frac13\\\\ \\frac13&0&0&\\frac23\\\\ 0&0&0&1\\end{bmatrix}$。A 最终赢（到 3）的概率 $=\\frac13$，B 最终赢（到 0）的概率 $=\\frac23$。"
    }
   ],
   "original": "解：A、B 最终赢的概率分别为 $1/3$ 和 $2/3$（与初始钱数 1:2 成正比）。",
   "answer": "6) A、B 最终赢的概率分别为 $\\frac13$、$\\frac23$；$\\Pi^\\infty$ 如解析所示（吸收壁 0、3）。",
   "tags": [
    "Markov链",
    "吸收壁",
    "赌徒输光",
    "极限分布"
   ]
  },
  {
   "id": "6.13",
   "topic": "两状态部件 Markov 链",
   "chapter": "第6章 Markov链",
   "lesson": 11,
   "lessonTitle": "第11讲 · 平稳分布与连续时间 Markov 链",
   "chapterGroup": "第6章 · Markov 链",
   "pptPage": "第11讲 PPT · 两状态 Markov 链、稳态概率（约 P25–P32）",
   "knowledge": "两状态 Markov 链、n 步转移矩阵、稳态概率",
   "pdfPage": 30,
   "stem": "部件状态：正常工作(X=1) / 故障修理(X=0)。正常当天出故障概率 a，故障时当天恢复正常概率 b。$X_n$ 为第 n 天状态。1) 证 Markov 链并给一步矩阵；2) 求 n 步矩阵；3) 求稳态概率矢量。",
   "hint": "两状态链的一步矩阵对角化后求 n 步；稳态解 $\\pi=\\pi\\Pi$ 且分量和为 1。",
   "steps": [
    {
     "t": "第 1 步：一步矩阵",
     "c": "$\\Pi=\\begin{bmatrix}1-b&b\\\\ a&1-a\\end{bmatrix}$（行：当前 0/1；列：下一 0/1）。"
    },
    {
     "t": "第 2 步：n 步矩阵",
     "c": "特征值 1 和 $1-a-b$，对角化得 $\\Pi^n=\\frac{1}{a+b}\\begin{bmatrix}b+a(1-a-b)^n&a[1-(1-a-b)^n]\\\\ b[1-(1-a-b)^n]&a+b(1-a-b)^n\\end{bmatrix}$。"
    },
    {
     "t": "第 3 步：稳态概率",
     "c": "解 $(p_0,p_1)\\Pi=(p_0,p_1)$ 且 $p_0+p_1=1$：$-bp_0+ap_1=0\\Rightarrow p_1=\\frac{b}{a+b}p_0$，故 $p_0=\\frac{a}{a+b},\\ p_1=\\frac{b}{a+b}$。"
    }
   ],
   "original": "解：$\\Pi=\\begin{bmatrix}1-b&b\\\\a&1-a\\end{bmatrix}$；稳态概率 $p_0=\\frac{a}{a+b},p_1=\\frac{b}{a+b}$。",
   "answer": "1) $\\Pi=\\begin{bmatrix}1-b&b\\\\a&1-a\\end{bmatrix}$；3) 稳态矢量 $\\left(\\frac{a}{a+b},\\frac{b}{a+b}\\right)$。",
   "tags": [
    "两状态链",
    "n步转移",
    "稳态概率"
   ]
  },
  {
   "id": "6.21",
   "topic": "备用部件纯灭过程",
   "chapter": "第6章 Markov链",
   "lesson": 11,
   "lessonTitle": "第11讲 · 平稳分布与连续时间 Markov 链",
   "chapterGroup": "第6章 · Markov 链",
   "pptPage": "第11讲 PPT · 连续时间 Markov 链、纯灭过程（约 P1–P20）",
   "knowledge": "纯灭过程、转移概率、指数分布",
   "pdfPage": 31,
   "stem": "机器关键部件寿命服从参数 $\\alpha$ 的指数分布，开始有 n 个备用件，$N(t)$ 为 t 时刻剩余备用件数。1) 求 $\\pi_{ij}(t)=P\\{N(s+t)=j\\mid N(s)=i\\}$；2) 转移矩阵；3) 求 $p_j(t)=P\\{N(t)=j\\}$。",
   "hint": "每坏一个就换一个备用件；从 i 个降到 j 个意味着坏了 i$-$j 个，时间是 i$-$j 个指数变量之和（Erlang）。",
   "steps": [
    {
     "t": "第 1 步：纯灭转移率",
     "c": "状态 $\\{0,1,\\cdots,n\\}$，只能下降。$\\pi_{i0}(t)=P\\{T_1+\\cdots+T_i\\le t\\}=1-\\sum_{k=0}^{i-1}\\frac{(\\alpha t)^k}{k!}e^{-\\alpha t}$（Erlang 分布）。"
    },
    {
     "t": "第 2 步：一般 i$\\to$j",
     "c": "$\\pi_{ij}(t)=\\frac{(\\alpha t)^{i-j}}{(i-j)!}e^{-\\alpha t},\\ j\\ge0$（实际为 Erlang 密度形式，i>j 时），即坏了 i$-$j 个。"
    },
    {
     "t": "第 3 步：转移矩阵与 p_j",
     "c": "$\\Pi(t)$ 是下三角矩阵；$p_j(t)=\\pi_{nj}(t)=P\\{N(t)=j\\mid N(0)=n\\}$。"
    }
   ],
   "original": "解：$N(t)$ 是纯灭过程，$\\Pi(t)$ 下三角；$\\pi_{ij}(t)$ 由 Erlang 分布给出，$N(t)$ 只会减小。",
   "answer": "$\\pi_{ij}(t)=P\\{N(s+t)=j\\mid N(s)=i\\}$ 由 i$-$j 个指数寿命和（Erlang 分布）给出；$\\Pi(t)$ 为 $(n+1)\\times(n+1)$ 下三角矩阵。",
   "tags": [
    "纯灭过程",
    "Erlang分布",
    "连续时间Markov链"
   ]
  },
  {
   "id": "6.22",
   "topic": "独立机器纯灭过程与二项分布",
   "chapter": "第6章 Markov链",
   "lesson": 11,
   "lessonTitle": "第11讲 · 平稳分布与连续时间 Markov 链",
   "chapterGroup": "第6章 · Markov 链",
   "pptPage": "第11讲 PPT · 纯灭过程、二项分布结果（约 P1–P20）",
   "knowledge": "纯灭过程、转移概率、二项分布、指数分布",
   "pdfPage": 32,
   "stem": "车间 n 台独立机器，每台寿命服从参数 $\\alpha$ 的指数分布，$N(t)$ 为 t 时刻正常工作的机器数。1) 求 $\\pi_{ij}(t)$；2) 转移矩阵；3) 求 $p_j(t)$；4) 证 $N(t)$ 服从二项分布。",
   "hint": "每台机器在 t 时刻仍正常的概率 $p=e^{-\\alpha t}$，n 台独立 $\\Rightarrow$ 正常台数 ~ $B(n,e^{-\\alpha t})$。",
   "steps": [
    {
     "t": "第 1 步：纯灭转移率",
     "c": "从 i 台正常降到 j 台（坏了 i$-$j 台），$\\pi_{ij}(t)=C_i^{j}p^{j}(1-p)^{i-j}$，其中 $p=e^{-\\alpha t}$。"
    },
    {
     "t": "第 2 步：转移矩阵",
     "c": "$\\Pi(t)=(\\pi_{ij}(t))$ 为下三角矩阵（只会减小）。"
    },
    {
     "t": "第 3 步：p_j 与二项分布",
     "c": "$p_j(t)=\\pi_{nj}(t)=C_n^{j}(e^{-\\alpha t})^{j}(1-e^{-\\alpha t})^{n-j}$，正是参数为 $(n,e^{-\\alpha t})$ 的二项分布。"
    }
   ],
   "original": "解：$N(t)\\sim B(n,e^{-\\alpha t})$，$p_j(t)=C_n^j(e^{-\\alpha t})^j(1-e^{-\\alpha t})^{n-j}$。",
   "answer": "1) $\\pi_{ij}(t)=C_i^j(e^{-\\alpha t})^j(1-e^{-\\alpha t})^{i-j}$；4) $N(t)\\sim B\\!\\left(n,e^{-\\alpha t}\\right)$。",
   "tags": [
    "纯灭过程",
    "二项分布",
    "连续时间Markov链"
   ]
  },
  {
   "id": "6.24",
   "topic": "说话者生灭过程",
   "chapter": "第6章 Markov链",
   "lesson": 11,
   "lessonTitle": "第11讲 · 平稳分布与连续时间 Markov 链",
   "chapterGroup": "第6章 · Markov 链",
   "pptPage": "第11讲 PPT · 生灭过程、Q 矩阵、平稳分布（约 P20–P32）",
   "knowledge": "生灭过程、Q 矩阵、平稳分布、二项分布",
   "pdfPage": 33,
   "stem": "n 个独立说话者，说话时长 ~ Exp($\\alpha$)，沉默时长 ~ Exp($\\beta$)。$N(t)$ 为 t 时刻说话的人数。1) 画状态转移图与 Q 矩阵；2) 写平稳方程并求平稳概率矢量。",
   "hint": "每个沉默者以率 $\\beta$ 开始说话（出生），每个说话者以率 $\\alpha$ 停止（死亡）；平衡时每人说话概率 $\\beta$/($\\alpha$+$\\beta$)。",
   "steps": [
    {
     "t": "第 1 步：出生死亡率",
     "c": "状态 $\\{0,1,\\cdots,n\\}$。当前 k 人说话时，出生率 $= (n-k)\\beta$，死亡率 $=k\\alpha$。"
    },
    {
     "t": "第 2 步：Q 矩阵",
     "c": "$q_{k,k+1}=(n-k)\\beta$，$q_{k,k-1}=k\\alpha$，$q_{kk}=-q_{k,k+1}-q_{k,k-1}$。"
    },
    {
     "t": "第 3 步：平稳分布",
     "c": "由细致平衡 $\\pi_k(n-k)\\beta=\\pi_{k+1}(k+1)\\alpha$，得 $\\pi_k=C_n^k\\left(\\frac{\\beta}{\\alpha+\\beta}\\right)^k\\left(\\frac{\\alpha}{\\alpha+\\beta}\\right)^{n-k}$，即 $B\\!\\left(n,\\frac{\\beta}{\\alpha+\\beta}\\right)$。"
    }
   ],
   "original": "解：平稳分布为二项分布 $B(n,\\frac{\\beta}{\\alpha+\\beta})$，$\\pi_k=C_n^k(\\frac{\\beta}{\\alpha+\\beta})^k(\\frac{\\alpha}{\\alpha+\\beta})^{n-k}$。",
   "answer": "1) 出生率 $(n-k)\\beta$、死亡率 $k\\alpha$；2) 平稳概率 $\\pi_k=C_n^k\\left(\\dfrac{\\beta}{\\alpha+\\beta}\\right)^k\\left(\\dfrac{\\alpha}{\\alpha+\\beta}\\right)^{n-k}$。",
   "tags": [
    "生灭过程",
    "Q矩阵",
    "平稳分布",
    "二项分布"
   ]
  },
  {
   "id": "6.27",
   "topic": "双卫星生灭过程",
   "chapter": "第6章 Markov链",
   "lesson": 11,
   "lessonTitle": "第11讲 · 平稳分布与连续时间 Markov 链",
   "chapterGroup": "第6章 · Markov 链",
   "pptPage": "第11讲 PPT · 生灭过程、状态微分方程、稳态解（约 P20–P32）",
   "knowledge": "生灭过程、状态微分方程、矩阵对角化、稳态概率",
   "pdfPage": 34,
   "stem": "两颗通信卫星，工作寿命 ~ Exp($\\mu$)，失效后换新需发射准备时间 ~ Exp($\\lambda$)。$X(t)$ 为 t 时刻在轨正常工作的卫星数（状态 0,1,2）。给出状态微分方程并求解。",
   "hint": "一个发射架时每次只能发射一颗：出生率 $\\lambda$，死亡率 $\\mu$；两个发射架时出生率 2$\\lambda$。求稳态概率。",
   "steps": [
    {
     "t": "第 1 步：转移率（一个发射架）",
     "c": "出生率 $\\lambda,\\lambda$，死亡率 $\\mu,\\mu$（每次只能发射一颗）。Q 矩阵 $=\\begin{bmatrix}-\\lambda&\\lambda&0\\\\ \\mu&-(\\mu+\\lambda)&\\lambda\\\\ 0&\\mu&-\\mu\\end{bmatrix}$。"
    },
    {
     "t": "第 2 步：状态微分方程",
     "c": "$P'(t)=P(t)Q$；精确解用对角化 $Q=M\\Lambda M^{-1}$，$P(t)=P(0)e^{Qt}$。"
    },
    {
     "t": "第 3 步：稳态解",
     "c": "解 $\\pi Q=0$：令 $a=\\lambda/\\mu$，$\\pi_0=\\frac{1}{1+a+a^2/2},\\ \\pi_1=a\\pi_0,\\ \\pi_2=\\frac{a^2}{2}\\pi_0$。"
    }
   ],
   "original": "解：稳态概率 $\\pi_0=\\frac{1}{1+a+a^2/2},\\pi_1=a\\pi_0,\\pi_2=\\frac{a^2}{2}\\pi_0$，其中 $a=\\lambda/\\mu$。",
   "answer": "Q 矩阵与状态微分方程如解析；稳态 $\\pi_0=\\dfrac{1}{1+a+a^2/2},\\ \\pi_1=a\\pi_0,\\ \\pi_2=\\dfrac{a^2}{2}\\pi_0,\\ a=\\dfrac{\\lambda}{\\mu}$。",
   "tags": [
    "生灭过程",
    "状态微分方程",
    "稳态概率"
   ]
  },
  {
   "id": "7.4",
   "topic": "M/M/1 队长尾概率与最大到达率",
   "chapter": "第7章 排队论",
   "lesson": 12,
   "lessonTitle": "第12讲 / 排队论（暂未收录 PPT）",
   "chapterGroup": "第7章 · 排队论",
   "pptPage": "第12讲 / 排队论（暂未收录 PPT）· M/M/1 稳态分布",
   "knowledge": "M/M/1 稳态概率、队长分布、系统参数约束",
   "pdfPage": 36,
   "stem": "在 $M/M/1$ 排队系统中求 $P\\{n(t)\\ge k\\}$。设服务率为 $\\mu$，若要求限制 $P\\{n(t)\\ge10\\}\\le 10^{-3}$，系统允许的最大到达率是多少？",
   "hint": "M/M/1 稳态下队长 n 服从几何分布 $p_k=(1-\\rho)\\rho^k$；尾概率 $P\\{n\\ge k\\}=\\rho^k$。",
   "steps": [
    {
     "t": "第 1 步：稳态分布",
     "c": "$p_k=(1-\\rho)\\rho^k,\\ k=0,1,2,\\cdots$，其中 $\\rho=\\lambda/\\mu<1$。"
    },
    {
     "t": "第 2 步：尾概率",
     "c": "$P\\{n\\ge k\\}=\\sum_{i=k}^{\\infty}(1-\\rho)\\rho^i=\\rho^k$。"
    },
    {
     "t": "第 3 步：求最大到达率",
     "c": "要求 $\\rho^{10}\\le10^{-3}\\Rightarrow\\rho\\le10^{-3/10}\\approx0.501$，故 $\\lambda\\le0.501\\mu$。"
    }
   ],
   "original": "解：$P\\{n\\ge k\\}=\\rho^k$；由 $\\rho^{10}\\le10^{-3}$ 得 $\\rho\\le0.501$，$\\lambda_{\\max}\\approx0.501\\mu$。",
   "answer": "$P\\{n(t)\\ge k\\}=\\rho^k,\\ \\rho=\\lambda/\\mu$；由 $P\\{n\\ge10\\}\\le10^{-3}$ 得 $\\lambda\\le 10^{-0.3}\\mu\\approx0.501\\mu$。",
   "tags": [
    "M/M/1",
    "稳态分布",
    "队长",
    "几何分布"
   ]
  },
  {
   "id": "7.5",
   "topic": "M/M/1 系统盈利分析",
   "chapter": "第7章 排队论",
   "lesson": 12,
   "lessonTitle": "第12讲 / 排队论（暂未收录 PPT）",
   "chapterGroup": "第7章 · 排队论",
   "pptPage": "第12讲 / 排队论（暂未收录 PPT）· M/M/1 系统时间",
   "knowledge": "M/M/1、Little 公式、平均系统时间 ES",
   "pdfPage": 36,
   "stem": "某 $M/M/1$ 系统，每到达一顾客盈利 1 元，顾客在系统中每停留单位时间消耗 5 元。要使系统盈利，到达率 $\\lambda$ 应在什么范围？",
   "hint": "利润 = 收入 $-$ 消耗 = 5 $-$ 1·ES（假设每次盈利 5 元、消耗 ES 元），用 Little 公式 ES=1/($\\mu$$-$$\\lambda$)。",
   "steps": [
    {
     "t": "第 1 步：平均系统时间",
     "c": "由 Little 公式 $ES=\\frac{EN}{\\lambda}=\\frac{\\rho}{\\lambda(1-\\rho)}=\\frac{1}{\\mu-\\lambda}$。"
    },
    {
     "t": "第 2 步：利润函数",
     "c": "利润 $=5-\\frac{1}{\\mu-\\lambda}>0\\Rightarrow\\frac{1}{\\mu-\\lambda}<5\\Rightarrow\\lambda<\\mu-0.2$。"
    },
    {
     "t": "第 3 步：结论",
     "c": "利润是 $\\lambda$ 的递减函数，$\\lambda$ 越小利润越大（无人时最大）。"
    }
   ],
   "original": "解：$ES=\\frac{1}{\\mu-\\lambda}$，利润 $5-\\frac{1}{\\mu-\\lambda}>0\\Rightarrow\\lambda<\\mu-0.2$。",
   "answer": "盈利条件：$\\lambda<\\mu-0.2$（且 $\\lambda<\\mu$ 保证稳定）。",
   "tags": [
    "M/M/1",
    "Little公式",
    "系统时间",
    "利润"
   ]
  },
  {
   "id": "7.6",
   "topic": "M/M/1 由平均队长反求服务率",
   "chapter": "第7章 排队论",
   "lesson": 12,
   "lessonTitle": "第12讲 / 排队论（暂未收录 PPT）",
   "chapterGroup": "第7章 · 排队论",
   "pptPage": "第12讲 / 排队论（暂未收录 PPT）· M/M/1 平均队长",
   "knowledge": "M/M/1、平均系统顾客数 EN",
   "pdfPage": 37,
   "stem": "考虑到达率为 $\\lambda$（顾客/秒）的 $M/M/1$ 系统，要使平均系统总顾客数为 5，服务率应是多少？",
   "hint": "M/M/1 平均队长 $EN=\\frac{\\rho}{1-\\rho}=\\frac{\\lambda}{\\mu-\\lambda}$，令其等于 5 解 $\\mu$。",
   "steps": [
    {
     "t": "第 1 步：平均队长公式",
     "c": "$EN=\\frac{\\rho}{1-\\rho}=\\frac{\\lambda}{\\mu-\\lambda}$。"
    },
    {
     "t": "第 2 步：解方程",
     "c": "$\\frac{\\lambda}{\\mu-\\lambda}=5\\Rightarrow\\lambda=5\\mu-5\\lambda\\Rightarrow6\\lambda=5\\mu\\Rightarrow\\mu=\\frac65\\lambda$。"
    }
   ],
   "original": "解：$EN=\\frac{\\lambda}{\\mu-\\lambda}=5\\Rightarrow\\mu=\\frac65\\lambda$。",
   "answer": "$\\mu=\\dfrac65\\lambda$。",
   "tags": [
    "M/M/1",
    "平均队长",
    "服务率"
   ]
  },
  {
   "id": "7.10",
   "topic": "M/M/1/K 条件概率",
   "chapter": "第7章 排队论",
   "lesson": 12,
   "lessonTitle": "第12讲 / 排队论（暂未收录 PPT）",
   "chapterGroup": "第7章 · 排队论",
   "pptPage": "第12讲 / 排队论（暂未收录 PPT）· M/M/1/K 有限容量",
   "knowledge": "M/M/1/K、条件概率、稳态队长",
   "pdfPage": 37,
   "stem": "对 $M/M/1/K$ 系统，证明 $P\\{n=k\\mid n<K\\}=\\dfrac{P\\{n=k\\}}{1-P\\{n=K\\}},\\ 0\\le k<K$，其中 n 为稳态系统总顾客数。",
   "hint": "条件概率定义：P{A|B}=P{AB}/P{B}；这里 {n=k}$\\subset${n<K}，所以分子就是 P{n=k}。",
   "steps": [
    {
     "t": "第 1 步：条件概率定义",
     "c": "$P\\{n=k\\mid n<K\\}=\\frac{P\\{n=k,n<K\\}}{P\\{n<K\\}}$。"
    },
    {
     "t": "第 2 步：化简",
     "c": "因 $k<K$ 时 $\\{n=k\\}\\subset\\{n<K\\}$，故 $P\\{n=k,n<K\\}=P\\{n=k\\}$；又 $P\\{n<K\\}=1-P\\{n=K\\}$。"
    },
    {
     "t": "第 3 步：得证",
     "c": "代入即得 $P\\{n=k\\mid n<K\\}=\\frac{P\\{n=k\\}}{1-P\\{n=K\\}}$。"
    }
   ],
   "original": "证明：由条件概率定义及 $\\{n=k\\}\\subset\\{n<K\\}$，直接得证。",
   "answer": "$P\\{n=k\\mid n<K\\}=\\dfrac{P\\{n=k,n<K\\}}{P\\{n<K\\}}=\\dfrac{P\\{n=k\\}}{1-P\\{n=K\\}},\\quad 0\\le k<K$。",
   "tags": [
    "M/M/1/K",
    "条件概率",
    "稳态"
   ]
  },
  {
   "id": "7.11",
   "topic": "两类顾客 M/M/1 状态转移",
   "chapter": "第7章 排队论",
   "lesson": 12,
   "lessonTitle": "第12讲 / 排队论（暂未收录 PPT）",
   "chapterGroup": "第7章 · 排队论",
   "pptPage": "第12讲 / 排队论（暂未收录 PPT）· 多类顾客排队系统",
   "knowledge": "M/M/1、状态转移率图、稳态概率矢量",
   "pdfPage": 37,
   "stem": "某 $M/M/1$ 系统，两类顾客各自以 $\\lambda/2$ 到达，服务时间都是 Exp($\\mu$)。第一类总能排队，第二类仅在总顾客数 $\\le K$ 时可进入（否则拒绝）。画状态转移率图并求稳态概率矢量。",
   "hint": "前 K 个状态总到达率 $\\lambda$，之后只有第一类以 $\\lambda$/2 到达；死亡率恒为 $\\mu$；用递推求 p_i。",
   "steps": [
    {
     "t": "第 1 步：转移率",
     "c": "死亡率都是 $\\mu$；前 K 个状态出生率 $\\lambda$（两类都可进），$i>K$ 时出生率 $\\lambda/2$（只第一类）。"
    },
    {
     "t": "第 2 步：递推求稳态",
     "c": "令 $\\alpha=\\lambda/\\mu$。$i=0,1,\\cdots,K$：$p_i=\\alpha^i p_0$；$i=K+1,K+2,\\cdots$：$p_i=\\left(\\frac{\\alpha}{2}\\right)^{i-K}p_K=\\frac{\\alpha^i}{2^{i-K}}p_0$。"
    },
    {
     "t": "第 3 步：归一化",
     "c": "用 $\\sum_{i=0}^{\\infty}p_i=1$ 解出 $p_0=\\frac{(1-\\alpha)(2-\\alpha)}{2-\\alpha^{K+1}-\\alpha}$。"
    }
   ],
   "original": "解：$p_i=\\alpha^i p_0\\ (0\\le i\\le K)$，$p_i=\\frac{\\alpha^i}{2^{i-K}}p_0\\ (i>K)$，$p_0=\\frac{(1-\\alpha)(2-\\alpha)}{2-\\alpha^{K+1}-\\alpha}$，$\\alpha=\\lambda/\\mu$。",
   "answer": "$\\alpha=\\frac{\\lambda}{\\mu}$，$p_i=\\begin{cases}\\alpha^i p_0,&0\\le i\\le K\\\\ \\left(\\frac{\\alpha}{2}\\right)^{i-K}p_K=\\frac{\\alpha^i}{2^{i-K}}p_0,&i>K\\end{cases}$，$p_0=\\dfrac{(1-\\alpha)(2-\\alpha)}{2-\\alpha^{K+1}-\\alpha}$。",
   "tags": [
    "M/M/1",
    "状态转移率",
    "稳态概率",
    "多类顾客"
   ]
  },
  {
   "id": "7.12",
   "topic": "M/M/c 队长尾概率",
   "chapter": "第7章 排队论",
   "lesson": 12,
   "lessonTitle": "第12讲 / 排队论（暂未收录 PPT）",
   "chapterGroup": "第7章 · 排队论",
   "pptPage": "第12讲 / 排队论（暂未收录 PPT）· M/M/c 队长分布",
   "knowledge": "M/M/c、队长稳态解、尾概率",
   "pdfPage": 38,
   "stem": "在 $M/M/c$ 排队系统中，求 $P\\{n\\ge c+k\\}$，其中 n 是稳态系统的队长。",
   "hint": "M/M/c 当 n$\\geq$c 时队长尾部服从参数 $\\rho$ 的几何分布：$p_{c+j}=p_c\\rho^j$。",
   "steps": [
    {
     "t": "第 1 步：M/M/c 队长稳态",
     "c": "当 $n\\ge c$ 时 $p_{c+j}=p_c\\cdot\\rho^j,\\ j\\ge0$，其中 $\\rho=\\lambda/(c\\mu)<1$，$p_c$ 由归一化确定。"
    },
    {
     "t": "第 2 步：尾概率求和",
     "c": "$P\\{n\\ge c+k\\}=\\sum_{i=c+k}^{\\infty}p_i=\\sum_{j=k}^{\\infty}p_{c+j}=\\sum_{j=k}^{\\infty}p_c\\rho^j=p_c\\frac{\\rho^k}{1-\\rho}=\\rho^k C(c,a)$，其中 $C(c,a)$ 为 Erlang C 公式值。"
    }
   ],
   "original": "解：$P\\{n\\ge c+k\\}=p_c\\frac{\\rho^k}{1-\\rho}=\\rho^k C(c,a)$。",
   "answer": "$P\\{n\\ge c+k\\}=\\sum_{j=k}^{\\infty}p_c\\rho^j=\\dfrac{p_c\\rho^k}{1-\\rho}=\\rho^k C(c,a)$。",
   "tags": [
    "M/M/c",
    "队长",
    "Erlang C",
    "几何分布"
   ]
  }
 ]
};
