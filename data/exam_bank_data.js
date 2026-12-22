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
     "c": "最大的是 $S$ 的幂集 $\\mathcal B_2=2^S$，含全部 $2^5=32$ 个子集，自然对补、并运算封闭。",
     "tip": ""
    },
    {
     "t": "第 4 步：再给一个中间的",
     "c": "例如由 $\\{1\\},\\{2\\}$ 生成的 $\\mathcal B_3=\\{\\varnothing,S,\\{1\\},\\{2\\},\\{1,2\\},\\{3,4,5\\},\\{2,3,4,5\\},\\{1,3,4,5\\}\\}$，共 $2^3=8$ 个元素，对补、并运算封闭。（也可取 $\\{\\varnothing,S,A,\\bar{A}\\}$，其中 $A$ 为 $S$ 的任意子集。）"
    }
   ],
   "original": "最小 Borel 集：$B_1=\\{\\varnothing,S\\}$；最大 Borel 集：$B_2=\\{S\\text{ 的所有子集}\\}$（$|B_2|=2^5=32$）；其它 Borel 集：$B_3=\\{\\varnothing,S,A,\\bar{A}\\}$（$A$ 为 $S$ 的任意子集）；以及由 $\\{1\\},\\{2\\}$ 生成的 $B_4=\\{\\varnothing,S,\\{1\\},\\{2\\},\\{3,4,5\\},\\{1,2\\},\\{2,3,4,5\\},\\{1,3,4,5\\}\\}$（共 $2^3=8$ 个集合）。",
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
   "knowledge": "分布函数右连续、由 $F_X$ 求概率密度、连续型/混合型随机变量判别",
   "pdfPage": 1,
   "stem": "设随机变量 $X$ 的分布函数为 $F_X(x)=\\begin{cases}0,&x<0\\\\ Ax^2,&0\\le x\\le 1\\\\ 1,&x>1\\end{cases}$，试求：1) 系数 $A$；2) $X$ 落在 $(0.3,0.7)$ 的概率；3) $X$ 的概率密度。",
   "hint": "分布函数一定右连续。利用在 $x=1$ 处的右连续性就能定出 $A$；密度就是对 $F_X$ 求导。",
   "steps": [
    {
     "t": "第 1 步：用右连续性定 $A$",
     "c": "由分布函数右连续性，$F_X(1)=F_X(1^+)$。左式 $F_X(1)=A\\cdot 1^2=A$，右极限 $F_X(1^+)=1$，所以 $A=1$。代入后可见 $F_X(x)$ 在 $x=0$ 与 $x=1$ 处均连续，故 $X$ 实际上是连续型随机变量。",
     "tip": "分布函数一定右连续、但不一定左连续，解题前不能事先假定 $X$ 是连续型（它有可能是混合型）。"
    },
    {
     "t": "第 2 步：求区间概率",
     "c": "$P\\{0.3<X<0.7\\}=F_X(0.7^-)-F_X(0.3)$。因 $F_X$ 处处连续，$F_X(0.7^-)=F_X(0.7)=0.7^2=0.49$，故 $P\\{0.3<X<0.7\\}=0.49-0.09=0.4$。"
    },
    {
     "t": "第 3 步：对 $F_X$ 求导得密度",
     "c": "在 $0<x<1$ 上 $f_X(x)=F_X'(x)=(x^2)'=2x$；其余区间 $F_X$ 为常数，导数为 $0$。故 $f_X(x)=\\begin{cases}2x,&0<x<1\\\\0,&\\text{其他}\\end{cases}$。"
    }
   ],
   "original": "解：1) 由分布函数右连续，$1=F_X(1^+)=F_X(1)=A$。2) $P\\{X\\in(0.3,0.7)\\}=F_X(0.7^-)-F_X(0.3)=0.49-0.09=0.4$（原 PDF 误印为 $P\\{A\\in(0.3,0.7)\\}$）。3) $f_X(x)=\\frac{d}{dx}F_X(x)=\\begin{cases}2x,&0\\le x\\le 1\\\\0,&\\text{其他}\\end{cases}$。",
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
   "stem": "设 $N$ 是样本空间为 $S_X=\\{0,1,2,\\cdots\\}$、参数为 $p\\ (0<p<1)$ 的几何分布随机变量，试求：1) $P\\{N>k\\}\\ (k=0,1,2,\\cdots)$；2) $N$ 的概率分布函数；3) $N$ 为偶数的概率。",
   "hint": "几何分布 $P\\{N=k\\}=p(1-p)^k$。尾概率用等比级数求和；偶数概率就是把 $k=0,2,4,\\ldots$ 的项加起来。",
   "steps": [
    {
     "t": "第 1 步：写出分布律",
     "c": "由题意，$p_k=P\\{N=k\\}=p(1-p)^k,\\ k=0,1,2,\\cdots$（其中 $0<p<1$）。"
    },
    {
     "t": "第 2 步：求尾概率 $P\\{N>k\\}$",
     "c": "对非负整数 $k=0,1,2,\\cdots$，用等比级数求和：$P\\{N>k\\}=\\sum_{i=k+1}^{\\infty}p(1-p)^i=p(1-p)^{k+1}\\sum_{j=0}^{\\infty}(1-p)^j=p(1-p)^{k+1}\\cdot\\frac{1}{p}=(1-p)^{k+1}$。"
    },
    {
     "t": "第 3 步：求分布函数 $F_N(x)$",
     "c": "对非负整数 $k=0,1,2,\\cdots$，$P\\{N\\le k\\}=1-P\\{N>k\\}=1-(1-p)^{k+1}$。因此 $N$ 的分布函数为单增右连续阶梯函数，间断点为 $0,1,2,\\cdots$：$F_N(x)=\\begin{cases}0,&x<0\\\\1-(1-p)^{k+1},&k\\le x<k+1\\ (k=0,1,2,\\cdots)\\end{cases}$（也可简写为 $F_N(x)=1-(1-p)^{\\lfloor x\\rfloor+1},\\ x\\ge 0$）。"
    },
    {
     "t": "第 4 步：求 $N$ 为偶数的概率",
     "c": "$P\\{N\\text{ 为偶数}\\}=\\sum_{k=0}^{\\infty}P\\{N=2k\\}=\\sum_{k=0}^{\\infty}p(1-p)^{2k}=\\frac{p}{1-(1-p)^2}=\\frac{p}{2p-p^2}=\\frac{1}{2-p}$。"
    }
   ],
   "original": "解：$p_k=p(1-p)^k,\\ k=0,1,2,\\cdots$。1) $P\\{N>k\\}=(1-p)^{k+1}$。2) $P\\{N\\le k\\}=1-P\\{N>k\\}=1-(1-p)^{k+1}$，$N$ 的概率分布函数是一个单增阶梯函数，间断点为 $0,1,2,\\cdots$。3) $N$ 为偶数的概率 $=\\sum_{k=0}^{\\infty}P\\{N=2k\\}=\\sum_{k=0}^{\\infty}p(1-p)^{2k}=\\frac{1}{2-p}$。",
   "answer": "1) $P\\{N>k\\}=(1-p)^{k+1}\\ (k=0,1,2,\\cdots)$；2) $F_N(x)=\\begin{cases}0,&x<0\\\\1-(1-p)^{k+1},&k\\le x<k+1\\ (k=0,1,2,\\cdots)\\end{cases}$（在 $0,1,2,\\cdots$ 处跳跃的单增阶梯函数）；3) $P\\{N\\text{ 为偶数}\\}=\\dfrac{1}{2-p}$。",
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
   "hint": "密度积分为 $1$ 定 $A$；带绝对值要分 $x\\le 0$ 和 $x>0$ 两段积分。",
   "steps": [
    {
     "t": "第 1 步：归一化定 $A$",
     "c": "$1=\\int_{-\\infty}^{\\infty}Ae^{-|x|}dx=2A\\int_0^{\\infty}e^{-x}dx=2A\\Rightarrow A=\\frac{1}{2}$。"
    },
    {
     "t": "第 2 步：区间概率",
     "c": "$P\\{0<X<1\\}=\\frac{1}{2}\\int_0^1 e^{-x}dx=\\frac{1}{2}\\left(1-\\frac{1}{e}\\right)$。"
    },
    {
     "t": "第 3 步：分段求分布函数",
     "c": "$x\\le 0$ 时 $F_X(x)=\\frac{1}{2}\\int_{-\\infty}^{x}e^{t}dt=\\frac{1}{2}e^{x}$；$x>0$ 时 $F_X(x)=\\frac{1}{2}+\\frac{1}{2}\\int_0^{x}e^{-t}dt=1-\\frac{1}{2}e^{-x}$。"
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
     "c": "$P\\{X>Y\\}=\\int_0^{\\infty}\\left[\\int_0^{x}by e^{-\\frac{by^2}{2}}dy\\right]axe^{-\\frac{ax^2}{2}}dx=\\int_0^{\\infty}\\left(1-e^{-\\frac{bx^2}{2}}\\right)axe^{-\\frac{ax^2}{2}}dx=\\frac{b}{a+b}$。"
    },
    {
     "t": "第 3 步：P{|X-Y|<1}",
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
     "t": "第 2 步：$X+Y\\le8$ 的积分",
     "c": "$P\\{X+Y\\le8\\}=\\int_0^{8}\\int_0^{8-x}2e^{-x-2y}dy\\,dx=(1-e^{-8})^2$。"
    },
    {
     "t": "第 3 步：$X<Y$ 的积分",
     "c": "$P\\{X<Y\\}=\\int_0^{\\infty}\\int_x^{\\infty}2e^{-x-2y}dy\\,dx=\\frac13$。"
    },
    {
     "t": "第 4 步：$X^2<Y$",
     "c": "$P\\{X^2<Y\\}=\\int_0^{\\infty}\\int_{x^2}^{\\infty}2e^{-x-2y}dy\\,dx=\\int_0^{\\infty}e^{-x-2x^2}dx=\\frac{\\sqrt\\pi\\,e^{1/8}}{2\\sqrt2}\\left[1-\\mathrm{erf}\\!\\left(\\frac{1}{2\\sqrt2}\\right)\\right]$。"
    }
   ],
   "original": "解：1) $P\\{X+Y\\le8\\}=\\int_0^8\\int_0^{8-x}2e^{-x-2y}dy\\,dx=(1-e^{-8})^2$。2) $P\\{X<Y\\}=1/3$。3) $P\\{X+Y\\le10\\}=(1-e^{-10})^2$。4) $P\\{X^2<Y\\}=\\frac{\\sqrt\\pi\\,e^{1/8}}{2\\sqrt2}\\left[1-\\mathrm{erf}\\left(\\frac{1}{2\\sqrt2}\\right)\\right]$。",
   "answer": "1) $P\\{X+Y\\le8\\}=(1-e^{-8})^2$；2) $P\\{X<Y\\}=\\frac13$；3) $P\\{X+Y\\le10\\}=(1-e^{-10})^2=1-2e^{-10}+e^{-20}$；4) $P\\{X^2<Y\\}=\\dfrac{\\sqrt\\pi\\,e^{1/8}}{2\\sqrt2}\\left[1-\\mathrm{erf}\\left(\\dfrac{1}{2\\sqrt2}\\right)\\right]$，其中 $\\mathrm{erf}(x)=\\frac{2}{\\sqrt\\pi}\\int_0^x e^{-t^2}dt$。",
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
   "stem": "设 $(X,Y)$ 的联合特征函数为 $\\Phi(u,v)=\\dfrac{\\alpha^2}{(\\alpha-ju)(\\alpha-jv)}$（$\\alpha>0$），求 $(X,Y)$ 的联合概率密度。",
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
     "c": "$f_X(x)=\\frac12\\int_0^{\\pi/2}\\sin(x+y)dy=\\frac12(\\cos x+\\sin x)$；$m_X=\\int_0^{\\pi/2}x f_X(x)dx=\\frac{\\pi}{4}$，由对称 $m_Y=m_X$。"
    },
    {
     "t": "第 3 步：方差",
     "c": "$\\sigma_X^2=E[X^2]-m_X^2$，其中 $E[X^2]=\\int_0^{\\pi/2}x^2 f_X(x)dx=\\frac{\\pi^2}{8}+\\frac{\\pi}{2}-2$，代入得 $\\sigma_X^2=\\frac{\\pi^2}{16}+\\frac{\\pi}{2}-2$；对称 $\\sigma_Y^2=\\sigma_X^2$。"
    },
    {
     "t": "第 4 步：协方差与相关系数",
     "c": "$E[XY]=\\iint xy\\cdot\\frac12\\sin(x+y)dxdy=\\frac\\pi2-1$；$C_{XY}=E[XY]-m_Xm_Y=\\frac\\pi2-1-\\frac{\\pi^2}{16}$；$\\rho_{XY}=\\frac{C_{XY}}{\\sigma_X\\sigma_Y}=\\dfrac{\\frac\\pi2-1-\\frac{\\pi^2}{16}}{\\frac{\\pi^2}{16}+\\frac\\pi2-2}=\\dfrac{8\\pi-\\pi^2-16}{\\pi^2+8\\pi-32}$。"
    }
   ],
   "original": "解：$A=\\frac12$；$m_X=m_Y=\\frac\\pi4$；$\\sigma_X^2=\\sigma_Y^2=\\frac{\\pi^2}{16}+\\frac\\pi2-2$；$C_{XY}=\\frac\\pi2-1-\\frac{\\pi^2}{16}$；$\\rho_{XY}=\\dfrac{8\\pi-\\pi^2-16}{\\pi^2+8\\pi-32}$。",
   "answer": "$A=\\frac12$，$m_X=m_Y=\\frac{\\pi}{4}$，$\\sigma_X^2=\\sigma_Y^2=\\frac{\\pi^2}{16}+\\frac{\\pi}{2}-2$，$C_{XY}=\\frac{\\pi}{2}-1-\\frac{\\pi^2}{16}$，$\\rho_{XY}=\\dfrac{8\\pi-\\pi^2-16}{\\pi^2+8\\pi-32}$。",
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
   "stem": "设 $(X,Y)$ 密度为 $f(x,y)=\\begin{cases}1,&|y|<x<1\\\\0,&\\text{其他}\\end{cases}$。求：1) $f_X(x),f_Y(y)$；2) 讨论 $X,Y$ 的独立性与相关性；3) $E[X|Y],E[Y|X]$。",
   "hint": "条件期望要先用条件密度；独立性看 f(x,y) 是否等于边缘相乘，相关性看协方差是否为 0。",
   "steps": [
    {
     "t": "第 1 步：边缘密度",
     "c": "$f_X(x)=\\int_{-x}^{x}1\\,dy=2x\\ (0<x<1)$；$f_Y(y)=\\int_{|y|}^{1}1\\,dx=1-|y|,\\ |y|<1$。"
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
     "t": "第 1 步：求 $f_Y(y)$",
     "c": "$f_Y(y)=\\int_0^{\\infty}e^{-y}e^{-x/y}dx=e^{-y}\\cdot y=y\\,e^{-y}\\ (y>0)$（即 Gamma(2,1) 分布）。"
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
   "answer": "1) $f_Y(y)=y\\,e^{-y}\\ (y>0)$；2) $f_{X|Y}(x|y)=\\frac{1}{y}e^{-x/y}\\ (x>0)$；3) $E[X|Y]=Y$。",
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
   "stem": "离散时间随机过程 $X[n]$ 定义如下：抛一次均匀硬币，若出现正面，则 $X[n]=(-1)^n$；若出现反面，则 $X[n]=(-1)^{n+1}$（$n=1,2,\\cdots$）。试求：1) $X[n]$ 的一维概率质量函数；2) $X[n]$ 与 $X[n+k]$ 的联合概率质量函数；3) $X[n]$ 的均值函数和自相关函数。",
   "hint": "随机性只来自那一次抛硬币——所有 $X[n]$ 由同一次试验结果决定，因此它们同分布但并不独立（奇数项彼此相等，偶数项彼此相等且与奇数项互为相反数）。",
   "steps": [
    {
     "t": "第 1 步：理解样本与一维分布",
     "c": "出现正面时序列为 $-1,1,-1,1,\\cdots$，出现反面时为 $1,-1,1,-1,\\cdots$（可见 $X[1]=X[3]=\\cdots=X[2m+1]$，$X[2]=X[4]=\\cdots=X[2m]=-X[2m+1]$）。无论 $n$ 为奇数还是偶数，$X[n]$ 都以 $\\frac{1}{2}$ 概率取 $1$、$\\frac{1}{2}$ 概率取 $-1$，故一维概率质量函数为 $P\\{X[n]=1\\}=P\\{X[n]=-1\\}=\\frac{1}{2}$。"
    },
    {
     "t": "第 2 步：二维联合分布",
     "c": "当 $k$ 为偶数时，$X[n]$ 与 $X[n+k]$ 同号，联合概率质量集中在主对角线：$P\\{X[n]=1,X[n+k]=1\\}=P\\{X[n]=-1,X[n+k]=-1\\}=\\frac{1}{2}$，其余两项为 $0$。当 $k$ 为奇数时，$X[n]$ 与 $X[n+k]$ 异号，联合概率质量集中在副对角线：$P\\{X[n]=1,X[n+k]=-1\\}=P\\{X[n]=-1,X[n+k]=1\\}=\\frac{1}{2}$，其余两项为 $0$。"
    },
    {
     "t": "第 3 步：均值函数与自相关函数",
     "c": "均值函数 $m_X[n]=E[X[n]]=1\\cdot\\frac{1}{2}+(-1)\\cdot\\frac{1}{2}=0$。自相关函数 $R_X[n,n+k]=E[X[n]X[n+k]]=(-1)^k$（$k$ 为偶数时取 $1$，为奇数时取 $-1$）。记 $i,j$ 为任意正整数，自相关矩阵为 $R_X=\\begin{bmatrix}1&-1&1&\\cdots\\\\-1&1&-1&\\cdots\\\\1&-1&1&\\cdots\\\\\\vdots&\\vdots&\\vdots&\\ddots\\end{bmatrix}$。"
    }
   ],
   "original": "解：1) $X[n]$ 同分布，$P\\{X[n]=1\\}=P\\{X[n]=-1\\}=\\frac{1}{2}$；2) $k$ 偶时主对角线各 $\\frac{1}{2}$、$k$ 奇时副对角线各 $\\frac{1}{2}$；3) $m_X[n]=0$，$R_X[n,n+k]=(-1)^k$（注：原 PDF p.13–14 把自相关记号误印成了 $R_{XY}$，实为 $R_X$）。注意「$X$ 与 $Y$ 同分布」与「$X=Y$」的区别，前者可能独立。",
   "answer": "1) $P\\{X[n]=1\\}=P\\{X[n]=-1\\}=\\frac{1}{2}$；2) $k$ 为偶数时 $P\\{X[n]=1,X[n+k]=1\\}=P\\{X[n]=-1,X[n+k]=-1\\}=\\frac{1}{2}$（其余为 $0$），$k$ 为奇数时 $P\\{X[n]=1,X[n+k]=-1\\}=P\\{X[n]=-1,X[n+k]=1\\}=\\frac{1}{2}$（其余为 $0$）；3) $m_X[n]=0$，$R_X[n,n+k]=(-1)^k$。",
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
   "pdfPage": 14,
   "stem": "离散时间随机过程 $X[n]=s^n,\\ n\\ge0$，其中 $s$ 均匀取自 $[0,1]$。求：1) $X[n]$ 的一维概率分布函数；2) $X[n],X[n+1]$ 的联合分布函数；3) 均值函数与自相关函数。",
   "hint": "随机性全来自同一个 $s$，所以 $X[n]$ 与 $X[n+1]$ 高度相关；先把事件 $\\{X[n]\\le x\\}$ 转化成 $\\{s\\le\\cdots\\}$，再利用 $s\\sim U[0,1]$ 求概率（注意 $n=0$ 时 $X[0]\\equiv 1$ 需单独看）。",
   "steps": [
    {
     "t": "第 1 步：一维分布函数",
     "c": "当 $n\\ge 1$ 且 $x\\in[0,1]$ 时，$F_X(x;n)=P\\{s^n\\le x\\}=P\\{s\\le x^{1/n}\\}=x^{1/n}=\\sqrt[n]{x}$（$x<0$ 时为 $0$，$x>1$ 时为 $1$），对应概率密度为 $f_X(x;n)=\\frac{1}{n}x^{\\frac{1}{n}-1}\\ (0<x\\le 1)$。特例：当 $n=0$ 时 $X[0]=s^0=1$（退化分布），$F_X(x;0)=0\\ (x<1)$、$1\\ (x\\ge 1)$。"
    },
    {
     "t": "第 2 步：二维联合分布函数",
     "c": "当 $n\\ge 1$ 且 $x,y\\in[0,1]$ 时，$F_X(x,y;n,n+1)=P\\{s^n\\le x,s^{n+1}\\le y\\}=P\\{s\\le x^{1/n},s\\le y^{1/(n+1)}\\}=P\\{s\\le\\min(x^{1/n},y^{1/(n+1)})\\}=\\min\\!\\left(x^{1/n},y^{1/(n+1)}\\right)$。在正方形 $[0,1]^2$ 中，曲线 $x^{1/n}=y^{1/(n+1)}$（即 $y=x^{1+1/n}$，过 $(0,0)$ 与 $(1,1)$）下方满足 $x^{1/n}>y^{1/(n+1)}$，取 $y^{1/(n+1)}$；上方取 $x^{1/n}$。当 $n=0$ 时，$F_X(x,y;0,1)=P\\{1\\le x,s\\le y\\}=y\\ (x\\ge 1,0\\le y\\le 1)$。"
    },
    {
     "t": "第 3 步：均值函数与自相关函数",
     "c": "对任意 $n\\ge 0$，$m_X[n]=E[s^n]=\\int_0^1 s^n\\,ds=\\frac{1}{n+1}$。对任意 $n_1,n_2\\ge 0$，$R_X[n_1,n_2]=E[s^{n_1}s^{n_2}]=\\int_0^1 s^{n_1+n_2}\\,ds=\\frac{1}{n_1+n_2+1}$；特别地，$R_X[n,n+k]=\\frac{1}{2n+k+1}\\ (n+k\\ge 0)$。"
    }
   ],
   "original": "解：1) $x\\in[0,1]$ 时 $F_X(x;n)=x^{1/n}$（$n\\ge 1$，密度 $f_X(x;n)=\\frac{1}{n}x^{\\frac{1}{n}-1}$）；2) $x,y\\in[0,1]$ 时 $F_X(x,y;n,n+1)=\\min(x^{1/n},y^{1/(n+1)})$，分界曲线为 $x^{1/n}=y^{1/(n+1)}$（其他平凡情况略；原解答未单独列出 $n=0$ 退化情形）；3) $m_X[n]=\\frac{1}{n+1}$，$R_X[n,n+k]=\\frac{1}{2n+k+1}$，$R_X[n_1,n_2]=\\frac{1}{n_1+n_2+1}$。",
   "answer": "1) $n\\ge 1$ 时 $F_X(x;n)=\\begin{cases}0,&x<0\\\\x^{1/n},&0\\le x\\le 1\\\\1,&x>1\\end{cases}$（$n=0$ 时为 $x=1$ 处阶跃函数）；2) $n\\ge 1$ 且 $x,y\\in[0,1]$ 时 $F_X(x,y;n,n+1)=\\min\\!\\left(x^{1/n},y^{1/(n+1)}\\right)$（其余区域按边缘/常值延拓，$n=0$ 时 $x\\ge 1,y\\in[0,1]$ 为 $y$）；3) $m_X[n]=\\frac{1}{n+1}$，$R_X[n,n+k]=\\frac{1}{2n+k+1}$（一般式 $R_X[n_1,n_2]=\\frac{1}{n_1+n_2+1}$）。",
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
   "pdfPage": 15,
   "stem": "设矩形脉冲函数 $g(t)=\\begin{cases}1,&t\\in[0,1]\\\\0,&t\\notin[0,1]\\end{cases}$，定义随机过程 $X(t)=Ag(t)$，其中 $A$ 等概率地取 $1,-1$。试求：1) $X(t)$ 的一维概率质量函数；2) 均值函数 $m_X(t)$；3) $X(t)$ 与 $X(t+d)$ 的联合概率质量函数；4) 自协方差函数 $C_X(t,t+d)\\ (d>0)$。",
   "hint": "当 $t\\in[0,1]$ 时 $X(t)=A$ 是随机的，否则退化为常量 $0$；按 $t$ 与 $t+d$ 各自是否落入 $[0,1]$ 分三种情况讨论联合分布，自协方差只在两点都落入 $[0,1]$ 时非零。",
   "steps": [
    {
     "t": "第 1 步：一维概率质量函数",
     "c": "当 $t\\in[0,1]$ 时，$X(t)=A$，故 $P\\{X(t)=1\\}=P\\{X(t)=-1\\}=\\frac{1}{2}$；当 $t\\notin[0,1]$ 时，$X(t)=0$（退化分布，$P\\{X(t)=0\\}=1$）。"
    },
    {
     "t": "第 2 步：均值函数",
     "c": "因为 $E[A]=1\\cdot\\frac{1}{2}+(-1)\\cdot\\frac{1}{2}=0$，所以对任意 $t$ 均有 $m_X(t)=E[A]g(t)=0$。"
    },
    {
     "t": "第 3 步：联合概率质量函数（分三种情况）",
     "c": "由对称性不妨设 $d>0$：(1) 两者都不随机，即 $t+d<0$（两左）或 $t>1$（两右）或 $t<0<1<t+d$（一左一右），此时 $X(t)=X(t+d)=0$，故 $P\\{X(t)=0,X(t+d)=0\\}=1$；(2) 一个随机、一个不随机：若 $t<0\\le t+d\\le 1$，则 $X(t)=0,X(t+d)=A$，有 $P\\{X(t)=0,X(t+d)=\\pm 1\\}=\\frac{1}{2}$；若 $0\\le t\\le 1<t+d$，则 $X(t)=A,X(t+d)=0$，有 $P\\{X(t)=\\pm 1,X(t+d)=0\\}=\\frac{1}{2}$；(3) 两者都随机，即 $0\\le t<t+d\\le 1$，此时 $X(t)=X(t+d)=A$，有 $P\\{X(t)=1,X(t+d)=1\\}=P\\{X(t)=-1,X(t+d)=-1\\}=\\frac{1}{2}$（其余组合概率为 $0$）。"
    },
    {
     "t": "第 4 步：自协方差函数",
     "c": "因为 $m_X(t)=0$，所以 $C_X(t,t+d)=R_X(t,t+d)=E[X(t)X(t+d)]=E[A^2]g(t)g(t+d)=g(t)g(t+d)$。对 $d>0$，仅在情况 (3) 即 $0\\le t<t+d\\le 1$ 时非零，值为 $E[A^2]=1$；其余情况均为 $0$。"
    }
   ],
   "original": "解：1) $t\\in[0,1]$ 时同 $A$，否则为 $0$；2) $m_X(t)=0$；3) 分两不随机、一随机一不随机、两都随机三种情况；4) 仅当 $0\\le t<t+d\\le 1$ 时 $C_X(t,t+d)=E[A^2]=1$，其余为 $0$（注：原 PDF p.16 第 3、4 问把条件简写为开区间 $0<t<t+d<1$，严格按 $g(t)$ 在闭区间 $[0,1]$ 取 $1$ 的定义应含端点；原 PDF 题干「自协相关函数」即自协方差函数）。",
   "answer": "1) $t\\in[0,1]$ 时 $P\\{X(t)=\\pm 1\\}=\\frac{1}{2}$，否则 $P\\{X(t)=0\\}=1$；2) $m_X(t)=0$；3) 设 $d>0$：$t+d<0$ 或 $t>1$ 或 $t<0<1<t+d$ 时 $P\\{0,0\\}=1$；$t<0\\le t+d\\le 1$ 时 $P\\{0,\\pm 1\\}=\\frac{1}{2}$；$0\\le t\\le 1<t+d$ 时 $P\\{\\pm 1,0\\}=\\frac{1}{2}$；$0\\le t<t+d\\le 1$ 时 $P\\{1,1\\}=P\\{-1,-1\\}=\\frac{1}{2}$；4) $C_X(t,t+d)=\\begin{cases}1,&0\\le t<t+d\\le 1\\\\0,&\\text{其他}\\end{cases}$。",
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
   "pdfPage": 16,
   "stem": "矩形脉冲 $g(t)=1\\ (t\\in[0,1])$，否则 0。定义 $X(t)=g(t-T)$，$T$ 在 $[0,1]$ 上均匀分布。求：1) $X(t)$ 的一维概率质量函数；2) 均值函数 $m_X(t)$。",
   "hint": "$X(t)=1$ 当且仅当 $T$ 满足 $0\\le t-T\\le 1$（即 $t-1\\le T\\le t$）；结合 $T\\sim U[0,1]$，对 $t\\in[0,1]$、$t\\in[1,2]$ 与 $t\\notin[0,2]$ 分段求概率即可。",
   "steps": [
    {
     "t": "第 1 步：$t\\in[0,1]$ 时的分布",
     "c": "因 $T\\in[0,1]$，当 $t\\in[0,1]$ 时 $t-1\\le 0\\le T$ 恒成立，故 $X(t)=1\\iff 0\\le t-T\\le 1\\iff T\\le t$。从而 $P\\{X(t)=1\\}=P\\{T\\le t\\}=t$，$P\\{X(t)=0\\}=P\\{T>t\\}=1-t$。"
    },
    {
     "t": "第 2 步：$t\\in[1,2]$ 与 $t\\notin[0,2]$ 时的分布",
     "c": "当 $t\\in[1,2]$ 时 $T\\le 1\\le t$ 恒成立，故 $X(t)=1\\iff t-1\\le T\\le 1$，从而 $P\\{X(t)=1\\}=P\\{T\\ge t-1\\}=1-(t-1)=2-t$，$P\\{X(t)=0\\}=t-1$。当 $t\\notin[0,2]$ 时 $t-T$ 不可能落入 $[0,1]$，此时 $X(t)=0$ 不随机，即 $P\\{X(t)=0\\}=1$，$P\\{X(t)=1\\}=0$。"
    },
    {
     "t": "第 3 步：均值函数",
     "c": "因 $X(t)$ 只取 $0$ 或 $1$，有 $m_X(t)=E[X(t)]=1\\cdot P\\{X(t)=1\\}+0\\cdot P\\{X(t)=0\\}=P\\{X(t)=1\\}$，故 $m_X(t)=\\begin{cases}t,&0\\le t\\le 1\\\\2-t,&1<t\\le 2\\\\0,&\\text{其他}\\end{cases}$。"
    }
   ],
   "original": "解：$m_X(t)=t\\ (0\\le t\\le1)$，$=2-t\\ (1<t\\le2)$，其他为 0。",
   "answer": "1) $t\\in[0,1]$ 时 $P\\{X(t)=1\\}=t,\\ P\\{X(t)=0\\}=1-t$；$t\\in[1,2]$ 时 $P\\{X(t)=1\\}=2-t,\\ P\\{X(t)=0\\}=t-1$；$t\\notin[0,2]$ 时 $P\\{X(t)=0\\}=1$；2) $m_X(t)=\\begin{cases}t,&0\\le t\\le 1\\\\2-t,&1<t\\le 2\\\\0,&\\text{其他}\\end{cases}$。",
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
   "hint": "宽平稳只需验证二阶矩有限、均值是常数、自相关只依赖时间差 $\\tau$；要证「不一定是严平稳」，只需举一个非正态反例说明 $X(t)$ 的一维分布随 $t$ 改变，并补充当 $A,B$ 为正态时它反而是严平稳的。",
   "steps": [
    {
     "t": "第 1 步：验证均值函数",
     "c": "$m_X(t)=E[A\\cos\\omega t+B\\sin\\omega t]=E[A]\\cos\\omega t+E[B]\\sin\\omega t=0$（常数）。"
    },
    {
     "t": "第 2 步：验证自相关函数与宽平稳",
     "c": "由 $A,B$ 独立且零均值、方差均为 $\\sigma^2$，得 $E[AB]=E[A]E[B]=0$，$E[A^2]=E[B^2]=\\sigma^2$。于是 $R_X(t,t+\\tau)=E[X(t)X(t+\\tau)]=E[A^2]\\cos\\omega t\\cos\\omega(t+\\tau)+E[B^2]\\sin\\omega t\\sin\\omega(t+\\tau)=\\sigma^2\\cos\\omega\\tau$，只依赖时间差 $\\tau$，且 $E[X^2(t)]=R_X(t,t)=\\sigma^2<\\infty$。故 $X(t)$ 是宽平稳过程。"
    },
    {
     "t": "第 3 步：反例证不一定是严平稳，并说明正态特例",
     "c": "设 $\\omega\\ne 0$。严平稳要求对任意 $t$ 一维分布相同。取反例（同原 PDF p.18）：$P\\{A=\\pm 1\\}=\\frac{1}{2}$，$P\\{B=\\frac{1}{3}\\}=\\frac{9}{10},\\ P\\{B=-3\\}=\\frac{1}{10}$，易验 $E[A]=E[B]=0$、$D[A]=D[B]=1$；但 $X(0)=A$ 与 $X(\\frac{\\pi}{2\\omega})=B$ 分布不同（即便 $A,B$ 同分布取 $\\pm 1$，$X(\\frac{\\pi}{4\\omega})=\\frac{\\sqrt{2}}{2}(A+B)$ 取三值也与 $X(0)$ 不同），故此时非严平稳。反之，若 $A,B\\overset{\\text{i.i.d.}}{\\sim}N(0,\\sigma^2)$，则 $X(t)$ 是宽平稳高斯过程，其任意维联合分布完全由均值和自相关决定，因此必为严平稳。综上，$X(t)$ 宽平稳但不一定是严平稳。"
    }
   ],
   "original": "解：$m_X(t)=0$，$R_X(t_1,t_2)=\\sigma^2\\cos\\omega(t_1-t_2)=\\sigma^2\\cos\\omega\\tau$，故宽平稳。原 PDF 题干原印「且不是严平稳的」，原 PDF 已红字更正为「且不一定是严平稳的」：取 $A\\sim\\binom{-1\\ \\ 1}{1/2\\ \\ 1/2}$、$B\\sim\\binom{1/3\\ \\ -3}{9/10\\ \\ 1/10}$ 时 $X(0)$ 与 $X(\\frac{\\pi}{2\\omega})$ 分布不同故非严平稳；若 $A,B$ 独立正态，则 $X(t)$ 为宽平稳正态过程因而严平稳。",
   "answer": "$m_X(t)=0$，$R_X(t,t+\\tau)=\\sigma^2\\cos\\omega\\tau$，故 $X(t)$ 是宽平稳过程；是否严平稳取决于 $A,B$ 的分布（非正态如 $A,B$ 取不同零均值等方差两点分布时不严平稳，独立同分布正态 $N(0,\\sigma^2)$ 时严平稳）。",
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
   "stem": "设 $X(t)=A\\sin(t+\\Theta)$，其中 $A,\\Theta$ 相互独立，$P\\{\\Theta=\\pm\\frac{\\pi}{4}\\}=\\frac{1}{2}$，$A$ 在 $[-1,1]$ 上均匀分布。证明：$X(t)$ 是宽平稳过程。",
   "hint": "均值 $m_X(t)=0$ 是因为 $A\\sim U[-1,1]$ 有 $E[A]=0$（注意 $E[\\sin(t+\\Theta)]=\\frac{\\sqrt{2}}{2}\\sin t\\neq 0$）；自相关用积化和差展开后，$2\\Theta=\\pm\\frac{\\pi}{2}$ 使含 $t$ 的余弦项正负抵消，只剩 $\\cos\\tau$。",
   "steps": [
    {
     "t": "第 1 步：求 $A$ 的一、二阶矩与均值函数",
     "c": "由 $A\\sim U[-1,1]$（密度为 $\\frac{1}{2}$），得 $E[A]=\\int_{-1}^1 \\frac{a}{2}\\,da=0$，$E[A^2]=\\int_{-1}^1 \\frac{a^2}{2}\\,da=\\frac{1}{3}$。由 $A,\\Theta$ 独立，均值函数 $m_X(t)=E[A]\\cdot E[\\sin(t+\\Theta)]=0\\cdot E[\\sin(t+\\Theta)]=0$（常数）。"
    },
    {
     "t": "第 2 步：用积化和差展开自相关函数",
     "c": "$R_X(t,t+\\tau)=E[X(t)X(t+\\tau)]=E[A^2]\\cdot E[\\sin(t+\\Theta)\\sin(t+\\tau+\\Theta)]=\\frac{E[A^2]}{2}\\left(\\cos\\tau-E[\\cos(2t+\\tau+2\\Theta)]\\right)$。"
    },
    {
     "t": "第 3 步：消去含 $t$ 相位项并得出结论",
     "c": "因 $\\Theta$ 等概率取 $\\pm\\frac{\\pi}{4}$，故 $2\\Theta$ 等概率取 $\\pm\\frac{\\pi}{2}$，于是 $E[\\cos(2t+\\tau+2\\Theta)]=\\frac{1}{2}\\cos\\!\\left(2t+\\tau+\\frac{\\pi}{2}\\right)+\\frac{1}{2}\\cos\\!\\left(2t+\\tau-\\frac{\\pi}{2}\\right)=\\frac{1}{2}[-\\sin(2t+\\tau)+\\sin(2t+\\tau)]=0$。代入 $E[A^2]=\\frac{1}{3}$ 得 $R_X(t,t+\\tau)=\\frac{1}{6}\\cos\\tau$，只依赖 $\\tau$ 且 $E[X^2(t)]=\\frac{1}{6}<\\infty$，故 $X(t)$ 是宽平稳过程。"
    }
   ],
   "original": "解：$m_X(t)=E[A]E[\\sin(t+\\Theta)]=0$，$R_X(t_1,t_2)=\\frac{1}{6}\\cos(t_1-t_2)=\\frac{1}{6}\\cos\\tau$，故宽平稳。注：原 PDF p.18 题干为 $X(t)=A\\sin(t+\\Theta)$（不含 $\\omega$），但原解答从积化和差一步起笔误多写了 $\\omega$（且误写成 $\\cos\\omega(t_1+t_2+2\\Theta)$）；按原题干严谨结果为 $\\frac{1}{6}\\cos\\tau$（若题干推广为 $A\\sin(\\omega t+\\Theta)$，则结果为 $\\frac{1}{6}\\cos\\omega\\tau$）。",
   "answer": "$m_X(t)=0$，$R_X(t,t+\\tau)=\\frac{E[A^2]}{2}\\cos\\tau=\\frac{1}{6}\\cos\\tau$（只依赖时间差 $\\tau$ 且二阶矩有限），故 $X(t)$ 是宽平稳过程。",
   "tags": [
    "宽平稳",
    "随机相位",
    "积化和差"
   ]
  },
  {
   "id": "2.65",
   "topic": "线性过程 $Z(t)=At+B$ 的密度",
   "chapter": "第2章 典型随机过程",
   "lesson": 8,
   "lessonTitle": "第8讲 · 正态过程、和过程与维纳过程",
   "chapterGroup": "第2章 · 典型随机过程",
   "pptPage": "第8讲 PPT · 正态过程、和过程、一阶密度（约 P1–P15）",
   "knowledge": "独立随机变量和的卷积、一阶密度、均值函数",
   "pdfPage": 18,
   "stem": "设 $Z(t)=At+B$，其中 $A,B$ 是相互独立的随机变量，其概率密度分别为 $f_A(x),f_B(y)$。试求：1) $Z(t)$ 的一阶概率密度函数；2) 均值函数 $m_Z(t)$。",
   "hint": "固定 $t$ 时 $At$ 与 $B$ 独立，$Z(t)$ 的密度就是 $At$ 的密度与 $B$ 的密度做卷积（$t=0$ 时直接退化为 $B$）；求均值直接用期望的线性性质，不要拿密度硬算。",
   "steps": [
    {
     "t": "第 1 步：求 $At$ 的密度",
     "c": "设 $X=At$。当 $t=0$ 时，$X=0$，$Z(0)=B$，一阶密度直接为 $f_Z(z;0)=f_B(z)$。当 $t>0$ 时，$F_X(x)=P\\{At\\le x\\}=F_A(x/t)$，求导得 $f_X(x)=\\frac{1}{t}f_A\\!\\left(\\frac{x}{t}\\right)$；当 $t<0$ 时，$F_X(x)=P\\{A\\ge x/t\\}=1-F_A(x/t)$，求导得 $f_X(x)=-\\frac{1}{t}f_A\\!\\left(\\frac{x}{t}\\right)$。合并写作 $f_X(x)=\\frac{1}{|t|}f_A\\!\\left(\\frac{x}{t}\\right)$（$t\\ne 0$）。"
    },
    {
     "t": "第 2 步：卷积求 $Z(t)$ 的一阶密度",
     "c": "因 $A,B$ 独立，故固定 $t$ 时 $X=At$ 与 $B$ 独立，$t\\ne 0$ 时 $f_Z(z;t)=(f_X*f_B)(z)=\\int_{-\\infty}^{\\infty}\\frac{1}{|t|}f_A\\!\\left(\\frac{z-b}{t}\\right)f_B(b)\\,db$（$t=0$ 时退化为 $f_B(z)$）。"
    },
    {
     "t": "第 3 步：直接求均值函数",
     "c": "利用期望的线性性质（切忌用卷积密度硬积分）：$m_Z(t)=E[At+B]=tE[A]+E[B]$。"
    }
   ],
   "original": "解：1) 当 $t=0$ 时，$f_Z(x;t)=f_B(x)$；当 $t\\ne 0$ 时，$f_Z(x;t)=\\frac{1}{|t|}f_A\\!\\left(\\frac{x}{t}\\right)*f_B(x)=\\frac{1}{|t|}\\int_{-\\infty}^{\\infty}f_A\\!\\left(\\frac{x-b}{t}\\right)f_B(b)\\,db$；2) $m_Z(t)=E(At+B)=tEA+EB$（注意不要利用密度硬算）。",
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
   "stem": "已知 $X(t)$ 是零均值的 Gauss 随机过程，且其自协方差（自相关）函数为 $C_X(t_1,t_2)=\\sigma^2 e^{-|t_2-t_1|}$，试求 $X(t)$ 和 $X(t+s)$（$s\\ne 0$）的联合概率密度函数。",
   "hint": "高斯过程任意有限维都是正态分布；写出均值向量和协方差矩阵代入二维正态密度公式。",
   "steps": [
    {
     "t": "第 1 步：确定均值向量与协方差矩阵",
     "c": "高斯过程的任意有限维分布都是正态分布，故 $(X(t),X(t+s))'$ 为二维正态向量。由零均值知 $\\mu=(0,0)'$；方差 $C_X(t,t)=C_X(t+s,t+s)=\\sigma^2$；协方差 $C_X(t,t+s)=\\sigma^2 e^{-|(t+s)-t|}=\\sigma^2 e^{-|s|}$（$s>0$ 时即为 $\\sigma^2 e^{-s}$）。因此协方差矩阵为 $C=\\begin{bmatrix}\\sigma^2&\\sigma^2 e^{-|s|}\\\\\\sigma^2 e^{-|s|}&\\sigma^2\\end{bmatrix}=\\sigma^2\\begin{bmatrix}1&e^{-|s|}\\\\e^{-|s|}&1\\end{bmatrix}$。"
    },
    {
     "t": "第 2 步：计算行列式与逆矩阵",
     "c": "当 $s\\ne 0$ 时，$\\det C=\\sigma^4(1-e^{-2|s|})>0$，$C^{-1}=\\frac{1}{\\sigma^2(1-e^{-2|s|})}\\begin{bmatrix}1&-e^{-|s|}\\\\-e^{-|s|}&1\\end{bmatrix}$。"
    },
    {
     "t": "第 3 步：代入二维正态密度公式",
     "c": "由 $f_X(x;t,t+s)=\\frac{1}{2\\pi(\\det C)^{1/2}}\\exp\\left\\{-\\frac{1}{2}(x-\\mu)'C^{-1}(x-\\mu)\\right\\}$，展开得 $f_X(x_1,x_2;t,t+s)=\\frac{1}{2\\pi\\sigma^2\\sqrt{1-e^{-2|s|}}}\\exp\\left\\{-\\frac{x_1^2-2e^{-|s|}x_1 x_2+x_2^2}{2\\sigma^2(1-e^{-2|s|})}\\right\\}$（$s\\ne 0$）。"
    }
   ],
   "original": "解：$(X(t),X(t+s))$ 是二维正态向量，$f_X(x;t,t+s)=\\frac{1}{2\\pi(\\det C)^{1/2}}\\exp\\left\\{-\\frac{1}{2}(x-\\mu)'C^{-1}(x-\\mu)\\right\\}$，其中 $\\mu=\\begin{pmatrix}0\\\\0\\end{pmatrix}$，$C=\\sigma^2\\begin{bmatrix}1&e^{-|s|}\\\\e^{-|s|}&1\\end{bmatrix}$（原 PDF 隐含 $s>0$ 记作 $e^{-s}$）。",
   "answer": "$f_X(x_1,x_2;t,t+s)=\\dfrac{1}{2\\pi\\sigma^2\\sqrt{1-e^{-2|s|}}}\\exp\\!\\left\\{-\\dfrac{x_1^2-2e^{-|s|}x_1 x_2+x_2^2}{2\\sigma^2(1-e^{-2|s|})}\\right\\}$（$s\\ne 0$；若 $s>0$ 则 $|s|=s$）。",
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
   "stem": "本题解答见课件「2.4 随机过程 b.ppt」，原 PDF（p19）此处仅标注「2.68 见课件 2.4 随机过程 b.ppt。」，无独立书面解答。复习时请回到第 8 讲对应 PPT 对照。",
   "hint": "这题在 PDF 中没有写出答案，只需知道它属于正态过程部分，回课件查。",
   "steps": [
    {
     "t": "第 1 步：定位",
     "c": "题号 2.68 位于正态过程章节，原 PDF（p19）标注「见课件 2.4 随机过程 b.ppt。」。"
    },
    {
     "t": "第 2 步：复习建议",
     "c": "回到第 8 讲 PPT 中「正态过程」部分，重点复习正态过程的有限维分布与线性变换封闭性。"
    }
   ],
   "original": "原 PDF（p19）标注：2.68 见课件 2.4 随机过程 b.ppt。",
   "answer": "见课件「2.4 随机过程 b.ppt」（无独立书面解答，归入第 8 讲正态过程复习）。",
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
     "t": "第 1 步：求 $Y(t)$ 的均值",
     "c": "$m_Y(t)=E[X(t)-aX(t+s)]=m_X(t)-am_X(t+s)=(1-a)m_X$，为与 $t$ 无关的常数。"
    },
    {
     "t": "第 2 步：求 $Y(t)$ 的自相关函数并判平稳",
     "c": "令 $\\tau=t_2-t_1$，则 $R_Y(t_1,t_2)=E\\big[(X(t_1)-aX(t_1+s))(X(t_2)-aX(t_2+s))\\big]=R_X(t_1,t_2)+a^2 R_X(t_1+s,t_2+s)-aR_X(t_1,t_2+s)-aR_X(t_1+s,t_2)=(1+a^2)R_X(\\tau)-a\\big(R_X(\\tau+s)+R_X(\\tau-s)\\big)$，仅依赖时间差 $\\tau$，故 $Y(t)$ 是宽平稳随机过程。"
    },
    {
     "t": "第 3 步：正态情形下求一维密度",
     "c": "正态过程的线性组合仍为正态，故对每个 $t$，$Y(t)$ 服从正态分布。其均值为 $m_Y=(1-a)m_X$；由宽平稳知 $R_X(-s)=R_X(s)$，故方差 $\\sigma_Y^2=C_Y(0)=R_Y(0)-m_Y^2=(1+a^2)R_X(0)-2aR_X(s)-(1-a)^2 m_X^2=(1+a^2)\\big[R_X(0)-m_X^2\\big]-2a\\big[R_X(s)-m_X^2\\big]=(1+a^2)C_X(0)-2aC_X(s)$。从而一维密度为 $f_Y(x;t)=\\frac{1}{\\sqrt{2\\pi}\\sigma_Y}\\exp\\left\\{-\\frac{[x-(1-a)m_X]^2}{2\\sigma_Y^2}\\right\\}$。"
    }
   ],
   "original": "解：1) $m_Y(t)=(1-a)m_X$，$R_Y(t_1,t_2)=(1+a^2)R_X(\\tau)-a\\big(R_X(\\tau+s)+R_X(\\tau-s)\\big)$（$\\tau=t_2-t_1$），故 $Y(t)$ 是宽平稳随机过程；2) $\\sigma_Y^2=(1+a^2)\\sigma_X^2-2aC_X(s)=(1+a^2)C_X(0)-2aC_X(s)$，$f_Y(x;t)=\\frac{1}{\\sqrt{2\\pi}\\sigma_Y}e^{-\\frac{[x-(1-a)m_X]^2}{2\\sigma_Y^2}}$。",
   "answer": "1) $Y(t)$ 是宽平稳随机过程；2) 若 $X(t)$ 为正态过程，则 $Y(t)\\sim N\\big((1-a)m_X,\\ \\sigma_Y^2\\big)$，一维密度为 $f_Y(x;t)=\\dfrac{1}{\\sqrt{2\\pi}\\sigma_Y}\\exp\\!\\left\\{-\\dfrac{[x-(1-a)m_X]^2}{2\\sigma_Y^2}\\right\\}$，其中 $\\sigma_Y^2=(1+a^2)C_X(0)-2aC_X(s)$。",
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
   "stem": "设 $X(t)$ 和 $Y(t)$ 是两个零均值、具有相同协方差函数 $C_X(\\tau)$ 且相互独立的宽平稳随机过程。定义 $Z(t)=X(t)\\cos\\omega t+Y(t)\\sin\\omega t$。1) 判断 $Z(t)$ 是否为宽平稳随机过程；2) 若 $X(t)$ 和 $Y(t)$ 都是正态过程，求 $Z(t)$ 的一维密度。",
   "hint": "独立且零均值 $\\Rightarrow$ 交叉项为 $0$；再用余弦差角公式 $\\cos\\omega t_1\\cos\\omega t_2+\\sin\\omega t_1\\sin\\omega t_2=\\cos(\\omega\\tau)$ 得自相关 $R_Z(\\tau)=C_X(\\tau)\\cos(\\omega\\tau)$；求方差时取 $\\tau=0$（或用 $\\cos^2+\\sin^2=1$）得 $C_X(0)$；正态独立和仍是正态。",
   "steps": [
    {
     "t": "第 1 步：求均值函数",
     "c": "$m_Z(t)=E[Z(t)]=E[X(t)]\\cos\\omega t+E[Y(t)]\\sin\\omega t=0$（常数）。"
    },
    {
     "t": "第 2 步：求自相关函数并判平稳",
     "c": "因 $X(t),Y(t)$ 零均值且相互独立，有 $E[X(t_1)Y(t_2)]=E[X(t_1)]E[Y(t_2)]=0$，且 $R_X(\\tau)=R_Y(\\tau)=C_X(\\tau)$。令 $\\tau=t_1-t_2$，展开得 $R_Z(t_1,t_2)=E\\big[(X(t_1)\\cos\\omega t_1+Y(t_1)\\sin\\omega t_1)(X(t_2)\\cos\\omega t_2+Y(t_2)\\sin\\omega t_2)\\big]=\\cos\\omega t_1\\cos\\omega t_2\\,C_X(\\tau)+\\sin\\omega t_1\\sin\\omega t_2\\,C_X(\\tau)=C_X(\\tau)\\cos[\\omega(t_1-t_2)]=C_X(\\tau)\\cos(\\omega\\tau)$，仅依赖 $\\tau$，故 $Z(t)$ 是宽平稳随机过程。"
    },
    {
     "t": "第 3 步：正态情形下求一维密度",
     "c": "独立正态随机变量的线性组合仍为正态，均值 $m_Z(t)=0$，方差 $\\sigma_Z^2(t)=D[Z(t)]=\\cos^2\\omega t\\,D[X(t)]+\\sin^2\\omega t\\,D[Y(t)]=C_X(0)$（也可直接由 $C_Z(0)=R_Z(0)=\\cos 0\\cdot C_X(0)=C_X(0)$ 得到）。故 $Z(t)\\sim N(0,C_X(0))$，一维密度为 $f_Z(x;t)=\\frac{1}{\\sqrt{2\\pi C_X(0)}}e^{-\\frac{x^2}{2C_X(0)}}$。"
    }
   ],
   "original": "解：1) $m_Z(t)=0$，$R_Z(t_1,t_2)=C_X(t_1,t_2)[\\cos\\omega t_1\\cos\\omega t_2+\\sin\\omega t_1\\sin\\omega t_2]=\\cos(\\omega\\tau)C_X(\\tau)$，故 $Z(t)$ 是宽平稳随机过程；2) $\\sigma_Z^2(t)=C_X(0)$，$f_Z(x;t)=\\frac{1}{\\sqrt{2\\pi C_X(0)}}e^{-\\frac{1}{2C_X(0)}x^2}$。",
   "answer": "1) $Z(t)$ 是宽平稳随机过程（$m_Z(t)=0$，$R_Z(\\tau)=C_X(\\tau)\\cos(\\omega\\tau)$）；2) $Z(t)\\sim N\\big(0,C_X(0)\\big)$，一维密度为 $f_Z(x;t)=\\dfrac{1}{\\sqrt{2\\pi C_X(0)}}e^{-\\frac{x^2}{2C_X(0)}}$。",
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
   "stem": "设 $X[n]$ 是独立同分布的 Cauchy 随机变量序列，密度为 $f_X(x)=\\frac{\\alpha}{\\pi(\\alpha^2+x^2)}$（$\\alpha>0$）。求和过程 $S[n]=X[1]+\\cdots+X[n]$ 的一维概率密度函数，以及 $S[n],S[n+k]$（$k\\ge 1$）的联合概率密度函数。",
   "hint": "柯西分布特征函数为 $e^{-\\alpha|\\omega|}$，具可加性 $\\Rightarrow$ $S[n]$ 仍服从参数为 $n\\alpha$ 的柯西分布；和过程具有齐次独立增量性 $\\Rightarrow$ 联合密度等于一维密度乘以增量密度。",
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
   "stem": "设 $Z(t)=X(t)-aX(t-s)$（$t>s>0$），其中 $X(t)$ 是参数为 $\\alpha$（即 $D[X(t)]=\\alpha t$）的 Brown 过程。试求 $Z(t)$ 的一阶概率密度函数和均值函数 $m_Z(t)$。",
   "hint": "Brown 过程是零均值、齐次独立增量的正态过程，线性组合仍正态；把 $X(t)-aX(t-s)$ 拆成两段不重叠区间 $(1-a)X(t-s)+\\big(X(t)-X(t-s)\\big)$，再用 $D[X(t)]=\\alpha t$ 求 $\\sigma_Z^2(t)$。",
   "steps": [
    {
     "t": "第 1 步：求均值函数",
     "c": "Brown 过程零均值，$m_Z(t)=E[X(t)-aX(t-s)]=0$。"
    },
    {
     "t": "第 2 步：利用独立增量求方差",
     "c": "因 $t>s>0$，将 $Z(t)$ 改写为不重叠时间段的独立和：$Z(t)=X(t)-aX(t-s)=(1-a)X(t-s)+\\big(X(t)-X(t-s)\\big)$。由独立增量性与齐次性得 $\\sigma_Z^2(t)=D[Z(t)]=(1-a)^2 D[X(t-s)]+D[X(t)-X(t-s)]=(1-a)^2\\alpha(t-s)+\\alpha s=\\alpha\\big[(1-a)^2(t-s)+s\\big]$。"
    },
    {
     "t": "第 3 步：写出正态一阶密度",
     "c": "由于正态过程的线性组合仍服从正态分布，故 $Z(t)\\sim N\\big(0,\\sigma_Z^2(t)\\big)$，$f_Z(z;t)=\\frac{1}{\\sqrt{2\\pi}\\sigma_Z(t)}\\exp\\left(-\\frac{z^2}{2\\sigma_Z^2(t)}\\right)$，其中 $\\sigma_Z^2(t)=\\alpha\\big[(1-a)^2(t-s)+s\\big]$。"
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
     "t": "第 1 步：换算时间单位与参数",
     "c": "$\\lambda=10$ 个/小时，一刻钟即 $15$ 分钟 $=\\frac{1}{4}$ 小时，对应区间上的泊松参数为 $\\lambda\\cdot\\frac{1}{4}=2.5$。"
    },
    {
     "t": "第 2 步：事件等价转化",
     "c": "这一小时内所有到达的电话都有人接 $\\iff$ 无人的前 $15$ 分钟与后 $15$ 分钟均**无电话到达**（中间半小时有人，到达几个都能接），即事件 $\\{N(\\frac{1}{4})=0,\\ N(1)-N(\\frac{3}{4})=0\\}$。"
    },
    {
     "t": "第 3 步：利用独立增量性与平稳增量性求解",
     "c": "由独立增量性与平稳增量性，$P\\{N(\\frac{1}{4})=0,\\ N(1)-N(\\frac{3}{4})=0\\}=P\\{N(\\frac{1}{4})=0\\}\\cdot P\\{N(1)-N(\\frac{3}{4})=0\\}=P\\{N(\\frac{1}{4})=0\\}\\cdot P\\{N(\\frac{1}{4})=0\\}=e^{-2.5}\\cdot e^{-2.5}=e^{-5}$（$\\approx 0.00674$）。"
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
     "t": "第 1 步：利用泊松过程可加性",
     "c": "相互独立的泊松过程之和仍是泊松过程，其到达率为各分量到达率之和，记作 $\\lambda=\\lambda_1+\\lambda_2+\\cdots+\\lambda_k$（注：原题将过程个数与下方计数变量均记为 $k$，引入总速率 $\\lambda$ 可避免混淆）。因此对固定 $t$，$N(t)\\sim\\mathrm{Poisson}(\\lambda t)$。"
    },
    {
     "t": "第 2 步：写出一维分布",
     "c": "$P\\{N(t)=k\\}=\\dfrac{(\\lambda t)^k}{k!}e^{-\\lambda t}$（$k\\ge 0$），其中 $\\lambda=\\lambda_1+\\lambda_2+\\cdots+\\lambda_k$。"
    }
   ],
   "original": "解：由 Poisson 过程可加性，$N(t)$ 的一维分布是参数为 $\\lambda t=(\\lambda_1+\\lambda_2+\\cdots+\\lambda_k)t$ 的 Poisson 分布，故 $P\\{N(t)=k\\}=\\frac{(\\lambda t)^k}{k!}e^{-\\lambda t}$，其中 $\\lambda=\\lambda_1+\\lambda_2+\\cdots+\\lambda_k$。",
   "answer": "$P\\{N(t)=k\\}=\\dfrac{(\\lambda t)^k}{k!}e^{-\\lambda t}$（$k\\ge 0$），其中 $\\lambda=\\lambda_1+\\lambda_2+\\cdots+\\lambda_k$。",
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
   "stem": "设 $N(t)$ 是参数为 $\\lambda$ 的 Poisson 过程，试求 $P\\{N(t-d)=j\\mid N(t)=k\\}$，$0<d<t$。",
   "hint": "用条件概率定义把事件拆成不重叠两段 $[0,t-d]$ 与 $(t-d,t]$，再利用独立增量性与平稳增量性化简，参数 $\\lambda$ 会完全消去，得到二项分布 $B\\!\\left(k,\\frac{t-d}{t}\\right)$。",
   "steps": [
    {
     "t": "第 1 步：条件概率展开并拆分为独立增量",
     "c": "当 $0\\le j\\le k$ 时，事件 $\\{N(t-d)=j,\\ N(t)=k\\}$ 等价于 $\\{N(t-d)=j,\\ N(t)-N(t-d)=k-j\\}$。由独立增量性与平稳增量性得 $P\\{N(t-d)=j\\mid N(t)=k\\}=\\dfrac{P\\{N(t-d)=j\\}\\cdot P\\{N(t)-N(t-d)=k-j\\}}{P\\{N(t)=k\\}}=\\dfrac{P\\{N(t-d)=j\\}\\cdot P\\{N(d)=k-j\\}}{P\\{N(t)=k\\}}$。"
    },
    {
     "t": "第 2 步：代入泊松分布化简",
     "c": "$=\\dfrac{\\frac{[\\lambda(t-d)]^j}{j!}e^{-\\lambda(t-d)}\\cdot\\frac{(\\lambda d)^{k-j}}{(k-j)!}e^{-\\lambda d}}{\\frac{(\\lambda t)^k}{k!}e^{-\\lambda t}}=\\dfrac{k!}{j!(k-j)!}(t-d)^j d^{k-j} t^{-k}=C_k^j\\left(\\dfrac{t-d}{t}\\right)^j\\left(\\dfrac{d}{t}\\right)^{k-j}$。令 $p=\\dfrac{t-d}{t}$，即 $C_k^j p^j(1-p)^{k-j}$（$j=0,1,\\cdots,k$）。"
    },
    {
     "t": "第 3 步：直观理解（到达时刻均匀性）",
     "c": "在已知 $(0,t]$ 内共到达 $k$ 次的条件下，这 $k$ 个到达时刻等价于 $k$ 个独立同分布于 $U(0,t)$ 的随机变量；每次到达落在 $(0,t-d]$ 内的概率均为 $p=\\frac{t-d}{t}$，因此落在 $(0,t-d]$ 内的到达次数自然服从二项分布 $B\\!\\left(k,\\frac{t-d}{t}\\right)$。"
    }
   ],
   "original": "解：$P\\{N(t-d)=j\\mid N(t)=k\\}=\\frac{P\\{N(t-d)=j\\}P\\{N(d)=k-j\\}}{P\\{N(t)=k\\}}=C_k^j\\left(\\frac{t-d}{t}\\right)^j\\left(\\frac{d}{t}\\right)^{k-j}=C_k^j p^j(1-p)^{k-j}$，其中 $p=\\frac{t-d}{t}$，$j=0,\\cdots,k$。",
   "answer": "$P\\{N(t-d)=j\\mid N(t)=k\\}=C_k^j p^j(1-p)^{k-j}=C_k^j\\left(\\dfrac{t-d}{t}\\right)^j\\left(\\dfrac{d}{t}\\right)^{k-j}$，其中 $p=\\dfrac{t-d}{t}$，$j=0,1,\\cdots,k$（服从二项分布 $B\\!\\left(k,\\frac{t-d}{t}\\right)$）。",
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
   "stem": "数据包到达某计算机满足参数为 $\\lambda$ 的 Poisson 过程 $N(t)$。设每个数据包含有的数据帧数 $Y_i$ 是参数为 $\\beta$ 的 Poisson 随机变量（相互独立，且与 $N(t)$ 无关），设 $X(t)=\\sum_{i=1}^{N(t)}Y_i$ 为在 $[0,t]$ 内到达的数据帧总数。试求 $P\\{X(t)=j\\mid N(t)=n\\}$ 与 $P\\{X(t)=j\\}$。",
   "hint": "$n$ 个独立的 $\\mathrm{Poisson}(\\beta)$ 随机变量之和服从 $\\mathrm{Poisson}(n\\beta)$；再用全概率公式对 $N(t)=n$ 求和，可利用幂级数求导递推化简。",
   "steps": [
    {
     "t": "第 1 步：条件分布",
     "c": "因 $Y_i$ 与 $N(t)$ 独立且 $Y_i\\stackrel{\\text{i.i.d.}}{\\sim}\\mathrm{Poisson}(\\beta)$，由泊松分布可加性知 $\\sum_{i=1}^n Y_i\\sim\\mathrm{Poisson}(n\\beta)$，故 $P\\{X(t)=j\\mid N(t)=n\\}=P\\!\\left\\{\\sum_{i=1}^n Y_i=j\\right\\}=\\dfrac{(n\\beta)^j}{j!}e^{-n\\beta}$（$j\\ge 0$；当 $n=0$ 时按 $0^0=1$ 约定，$j=0$ 概率为 $1$，$j\\ge 1$ 概率为 $0$）。"
    },
    {
     "t": "第 2 步：全概率公式求边缘分布",
     "c": "$P\\{X(t)=j\\}=\\sum_{n=0}^{\\infty}P\\{X(t)=j\\mid N(t)=n\\}P\\{N(t)=n\\}=\\sum_{n=0}^{\\infty}\\dfrac{(n\\beta)^j}{j!}e^{-n\\beta}\\cdot\\dfrac{(\\lambda t)^n}{n!}e^{-\\lambda t}=e^{-\\lambda t}\\dfrac{\\beta^j}{j!}\\sum_{n=0}^{\\infty}\\dfrac{n^j}{n!}\\left(\\dfrac{\\lambda t}{e^{\\beta}}\\right)^n$。"
    },
    {
     "t": "第 3 步：幂级数递推化简（原 PDF 技巧）",
     "c": "令 $A_j=e^{-\\lambda t}\\frac{\\beta^j}{j!}$，$x=\\lambda t e^{-\\beta}$，$F_j(x)=\\sum_{n=0}^{\\infty}\\frac{n^j}{n!}x^n$，则 $P\\{X(t)=j\\}=A_j F_j(x)$。由 $F_0(x)=e^x$ 及递推公式 $F_j(x)=x F'_{j-1}(x)$ 可依次算出任意阶闭式，例如 $F_1(x)=xe^x$，$F_2(x)=e^x(x^2+x)$，$F_3(x)=e^x(x^3+3x^2+x)$（当 $j=0$ 时即为 $e^{-\\lambda t(1-e^{-\\beta})}$）。"
    }
   ],
   "original": "解：$P\\{X(t)=j\\mid N(t)=n\\}=\\frac{(n\\beta)^j}{j!}e^{-n\\beta}$；$P\\{X(t)=j\\}=\\sum_{n\\ge0}\\frac{(n\\beta)^j}{j!}e^{-n\\beta}\\frac{(\\lambda t)^n}{n!}e^{-\\lambda t}$。",
   "answer": "$P\\{X(t)=j\\mid N(t)=n\\}=\\dfrac{(n\\beta)^j}{j!}e^{-n\\beta}$；$P\\{X(t)=j\\}=e^{-\\lambda t}\\dfrac{\\beta^j}{j!}\\sum_{n=0}^{\\infty}\\dfrac{n^j}{n!}\\left(\\lambda t e^{-\\beta}\\right)^n=A_j F_j(x)$，其中 $A_j=e^{-\\lambda t}\\dfrac{\\beta^j}{j!}$，$x=\\lambda t e^{-\\beta}$，$F_0(x)=e^x$，$F_j(x)=xF'_{j-1}(x)$。",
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
   "stem": "考虑某保险公司的全部赔偿。设在 $[0,t]$ 内投保死亡的人数 $N(t)$ 是平均率为 $\\lambda$ 的 Poisson 过程；设 $Y_n$ 是第 $n$ 个投保人的赔偿价值，$Y_n$ 独立同分布（且与 $N(t)$ 独立），密度为 $f_Y(y)=\\begin{cases}ae^{-ay},&y>0\\\\0,&y\\le 0\\end{cases}$（$a>0$）。设 $X(t)=\\sum_{i=1}^{N(t)}Y_i$ 表示 $[0,t]$ 内保险公司必须付出的全部赔偿，试求 $E[X(t)]$ 与 $\\mathrm{var}\\,X(t)$。",
   "hint": "识别 $X(t)$ 为复合泊松过程，直接套用数字特征公式：$E[X(t)]=\\lambda t\\,E[Y]$，$\\mathrm{var}\\,X(t)=\\lambda t\\,E[Y^2]$（注意方差里乘的是二阶原点矩 $E[Y^2]$ 而非方差 $D[Y]$）。",
   "steps": [
    {
     "t": "第 1 步：求单次赔偿 $Y$ 的一阶、二阶原点矩",
     "c": "$Y_n$ 服从参数为 $a$ 的指数分布 $\\mathrm{Exp}(a)$，故 $E[Y]=\\frac{1}{a}$，$D[Y]=\\frac{1}{a^2}$，从而二阶原点矩 $E[Y^2]=D[Y]+(E[Y])^2=\\frac{1}{a^2}+\\frac{1}{a^2}=\\frac{2}{a^2}$。"
    },
    {
     "t": "第 2 步：代入复合泊松过程数字特征公式",
     "c": "$E[X(t)]=\\lambda t\\,E[Y]=\\frac{\\lambda t}{a}$；$\\mathrm{var}\\,X(t)=\\lambda t\\,E[Y^2]=\\frac{2\\lambda t}{a^2}$。"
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
   "hint": "$\\sin x$ 在 $(-\\pi,\\pi)$ 上对每个 $y\\in(-1,1)$ 有两个原像（多值反函数），要把每个原像对应的 $f_X(x_i)\\left|\\frac{dx_i}{dy}\\right|$ 加起来。",
   "steps": [
    {
     "t": "第 1 步：确定 $Y$ 范围",
     "c": "$Y=\\sin X\\in[-1,1]$，故 $y\\notin[-1,1]$ 时 $f_Y(y)=0$（端点 $y=\\pm 1$ 为零测点）。"
    },
    {
     "t": "第 2 步：分两段找原像",
     "c": "在 $(-\\pi,\\pi)$ 内：对 $y\\in(0,1)$，有两个原像 $x_1=\\arcsin y$ 与 $x_2=\\pi-\\arcsin y$；对 $y\\in(-1,0)$，有两个原像 $x_1=\\arcsin y$ 与 $x_2=-\\pi-\\arcsin y$。"
    },
    {
     "t": "第 3 步：变量代换求和",
     "c": "第一支 $\\frac{dx_1}{dy}=\\frac{1}{\\sqrt{1-y^2}}$，第二支 $\\frac{dx_2}{dy}=-\\frac{1}{\\sqrt{1-y^2}}$，两支导数的绝对值均为 $\\left|\\frac{dx_i}{dy}\\right|=\\frac{1}{\\sqrt{1-y^2}}$，且 $f_X(x_i)=\\frac{1}{2\\pi}$。两支相加得 $f_Y(y)=\\sum_{i=1}^{2}f_X(x_i)\\left|\\frac{dx_i}{dy}\\right|=2\\cdot\\frac{1}{2\\pi}\\cdot\\frac{1}{\\sqrt{1-y^2}}=\\frac{1}{\\pi\\sqrt{1-y^2}},\\ y\\in(-1,1)$。"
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
     "c": "$f_Z(z)=\\int_{z/2}^{z}2e^{-(x+2(z-x))}dx=\\int_{z/2}^{z}2e^{x-2z}dx=2e^{-2z}\\big(e^{z}-e^{z/2}\\big)=2e^{-z}-2e^{-3z/2}$（$z>0$）。"
    }
   ],
   "original": "解：$f_Z(z)=\\frac{d}{dz}\\left[\\iint_{x+y\\le z}2e^{-(x+2y)}dxdy\\right]=2e^{-z}-2e^{-3z/2},\\ z>0$。",
   "answer": "$f_Z(z)=2e^{-z}-2e^{-3z/2},\\ z>0$（由卷积 $\\int f(x,z-x)dx$ 按 $0<y<x$ 区域分段求得）。",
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
   "stem": "设 Markov 链 $\\{X_n\\}$ 的状态空间为 $\\{0,1,2\\}$，已知初始分布 $p_0=P\\{X_0=0\\}=0.3$，一步转移概率 $\\pi_{01}=P\\{X_1=1\\mid X_0=0\\}=0.2$，$\\pi_{12}=P\\{X_2=2\\mid X_1=1\\}=0$，求概率 $P\\{X_0=0,X_1=1,X_2=2\\}$。",
   "hint": "用 Markov 链的乘法公式把联合概率拆成“初始分布 × 一步转移 × 一步转移”，再代入已知数值。",
   "steps": [
    {
     "t": "第 1 步：乘法公式",
     "c": "$P\\{X_0=0,X_1=1,X_2=2\\}=P\\{X_0=0\\}P\\{X_1=1\\mid X_0=0\\}P\\{X_2=2\\mid X_1=1\\}=p_0\\,\\pi_{01}\\,\\pi_{12}$。"
    },
    {
     "t": "第 2 步：代入数值",
     "c": "$=0.3\\times0.2\\times0=0$。因为 $\\pi_{12}=0$，所以该事件概率为 $0$。"
    }
   ],
   "original": "解：$P\\{X_0=0,X_1=1,X_2=2\\}=p_0\\,\\pi_{01}\\,\\pi_{12}=0.3\\times0.2\\times0=0$。",
   "answer": "$P\\{X_0=0,X_1=1,X_2=2\\}=p_0\\,\\pi_{01}\\,\\pi_{12}=0.3\\times0.2\\times0=0$。",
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
   "stem": "袋中有 5 个黑球 5 个白球。重复做下列试验：从袋中随机取一个球，若球是白色的则放回袋中，若球是黑色的则不放回。设 $X_n$ 是第 $n$ 次取球后袋中所剩黑球的数目。1) 给出 $X_n$ 的一步状态转移矩阵 $\\Pi(1)$；2) 给出两步状态转移矩阵 $\\Pi(2)=\\Pi(1)^2$，计算 $\\pi_{54}^{(2)}$，验证它与用一步状态转移矩阵乘方得到的结果是否一致；3) 当 $n\\to\\infty$ 时，$X_n$ 的概率分布将如何？证明你的猜想。",
   "hint": "黑球只减不增，白球始终是 5 个；从状态 $i$ 取球时袋中共有 $5+i$ 个球，取到白球（$i\\to i$）的概率是 $\\frac{5}{5+i}$，取到黑球（$i\\to i-1$）的概率是 $\\frac{i}{5+i}$，状态 0 为吸收态。",
   "steps": [
    {
     "t": "第 1 步：状态空间与一步转移概率",
     "c": "状态空间 $S=\\{0,1,2,3,4,5\\}$。当剩余 $i$ 个黑球时袋中共有 $5+i$ 个球：取到白球放回，状态不变，概率 $P\\{i\\to i\\}=\\frac{5}{5+i}$；取到黑球不放回，黑球数减 1，概率 $P\\{i\\to i-1\\}=\\frac{i}{5+i}$。$i=0$ 时 $P\\{0\\to0\\}=1$。"
    },
    {
     "t": "第 2 步：写出一步转移矩阵 $\\Pi(1)$",
     "c": "$\\Pi(1)=\\begin{bmatrix}1&0&0&0&0&0\\\\ \\frac16&\\frac56&0&0&0&0\\\\ 0&\\frac27&\\frac57&0&0&0\\\\ 0&0&\\frac38&\\frac58&0&0\\\\ 0&0&0&\\frac49&\\frac59&0\\\\ 0&0&0&0&\\frac5{10}&\\frac5{10}\\end{bmatrix}$。"
    },
    {
     "t": "第 3 步：两步转移矩阵 $\\Pi(2)=\\Pi(1)^2$",
     "c": "逐项相乘得 $\\Pi(2)=\\begin{bmatrix}1&0&0&0&0&0\\\\ \\frac{11}{36}&\\frac{25}{36}&0&0&0&0\\\\ \\frac1{21}&\\frac{65}{147}&\\frac{25}{49}&0&0&0\\\\ 0&\\frac3{28}&\\frac{225}{448}&\\frac{25}{64}&0&0\\\\ 0&0&\\frac16&\\frac{85}{162}&\\frac{25}{81}&0\\\\ 0&0&0&\\frac29&\\frac{19}{36}&\\frac14\\end{bmatrix}$。其中 $\\pi_{54}^{(2)}=\\pi_{54}(1)\\pi_{44}(1)+\\pi_{55}(1)\\pi_{54}(1)=\\frac5{10}\\cdot\\frac59+\\frac5{10}\\cdot\\frac5{10}=\\frac{19}{36}$，与矩阵第 6 行第 5 列元素一致。"
    },
    {
     "t": "第 4 步：$n\\to\\infty$ 的极限分布",
     "c": "只要还有黑球（$i\\ge1$），每次以概率 $\\frac{5}{5+i}\\le\\frac56$ 取到白球停留在原状态、以正概率取到黑球使黑球数减少 1，因此有限步内必然取光全部黑球；到达 0 后不再改变。故 $P\\{X_n=0\\}\\to1$，$P\\{X_n\\ne0\\}\\to0$（$n\\to\\infty$），且 $\\Pi(n)\\to\\begin{bmatrix}1&0&0&0&0&0\\\\1&0&0&0&0&0\\\\1&0&0&0&0&0\\\\1&0&0&0&0&0\\\\1&0&0&0&0&0\\\\1&0&0&0&0&0\\end{bmatrix}$。"
    }
   ],
   "original": "解：1) $X_n$ 的状态空间为 $\\{0,1,2,3,4,5\\}$；白色球始终有 5 个，所以袋中共有 $5+X_n$ 个球，一步状态转移矩阵为 $\\Pi(1)=\\begin{bmatrix}1&0&0&0&0&0\\\\ \\frac16&\\frac56&0&0&0&0\\\\ 0&\\frac27&\\frac57&0&0&0\\\\ 0&0&\\frac38&\\frac58&0&0\\\\ 0&0&0&\\frac49&\\frac59&0\\\\ 0&0&0&0&\\frac5{10}&\\frac5{10}\\end{bmatrix}$。2) 两步状态转移矩阵 $\\Pi(2)=\\Pi(1)^2=\\begin{bmatrix}1&0&0&0&0&0\\\\ \\frac{11}{36}&\\frac{25}{36}&0&0&0&0\\\\ \\frac1{21}&\\frac{65}{147}&\\frac{25}{49}&0&0&0\\\\ 0&\\frac3{28}&\\frac{225}{448}&\\frac{25}{64}&0&0\\\\ 0&0&\\frac16&\\frac{85}{162}&\\frac{25}{81}&0\\\\ 0&0&0&\\frac29&\\frac{19}{36}&\\frac14\\end{bmatrix}$，$\\pi_{54}^{(2)}=\\frac5{10}\\cdot\\frac59+\\frac5{10}\\cdot\\frac5{10}=\\frac{19}{36}$，与用一步矩阵乘方得到的结果一致。3) 由于黑球不放回，最后总会取光，当 $n\\to\\infty$ 时 $P\\{X_n=0\\}\\to1$，$P\\{X_n\\ne0\\}\\to0$。",
   "answer": "1) $\\Pi(1)=\\begin{bmatrix}1&0&0&0&0&0\\\\ \\frac16&\\frac56&0&0&0&0\\\\ 0&\\frac27&\\frac57&0&0&0\\\\ 0&0&\\frac38&\\frac58&0&0\\\\ 0&0&0&\\frac49&\\frac59&0\\\\ 0&0&0&0&\\frac5{10}&\\frac5{10}\\end{bmatrix}$；2) $\\Pi(2)=\\Pi(1)^2$ 如上，$\\pi_{54}^{(2)}=\\frac{19}{36}$，两种算法结果一致；3) $P\\{X_n=0\\}\\to1$，$P\\{X_n\\ne0\\}\\to0$。",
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
   "stem": "A 和 B 两人做游戏：当抛均匀硬币出现正面时，A 付给 B 1 元；若抛硬币出现反面时，B 付给 A 1 元；游戏直到一方无钱可付为止。设开始时，A 有 1 元，B 有 2 元，因此最终赢的一方共有 3 元。设 $X_n$ 是 A 在抛 $n$ 次硬币后所具有的钱数。1) 证明 $X_n$ 是 Markov 链；2) 画出 $X_n$ 的状态转移图，并给出一步状态转移矩阵 $\\Pi$；3) 根据状态转移图证明当 $n=2k$ 为偶数时有 $\\pi_{ii}^{(n)}=\\left(\\frac12\\right)^n\\ (i=1,2)$，$\\pi_{10}^{(n)}=\\pi_{23}^{(n)}=\\frac23\\left[1-\\left(\\frac14\\right)^k\\right]$；4) 求 $n=2k$ 步状态转移矩阵 $\\Pi^{2k}$；5) 计算 $n\\to\\infty$ 时 $\\Pi^n$ 的极限；6) 分别求 A 和 B 最终赢的概率。",
   "hint": "带两个吸收壁（状态 $0$ 与 $3$）的对称随机游动：中间状态 $1,2$ 每步只去相邻状态，$0,3$ 为吸收壁。偶数步时若未吸收，$1,2$ 只能往返交替（每两步回到原处的概率为 $\\frac12\\cdot\\frac12=\\frac14$）；最终赢的概率就是被相应吸收壁吸收的概率。",
   "steps": [
    {
     "t": "第 1 步：状态空间与一步矩阵",
     "c": "状态空间 $\\{0,1,2,3\\}$（$X_n$ 为 A 的钱数）。$\\Pi=\\begin{bmatrix}1&0&0&0\\\\ \\frac12&0&\\frac12&0\\\\ 0&\\frac12&0&\\frac12\\\\ 0&0&0&1\\end{bmatrix}$，其中 $0,3$ 为吸收壁。"
    },
    {
     "t": "第 2 步：偶数步概率",
     "c": "从 $i=1$ 或 $2$ 出发，$n=2k$ 步后仍回到 $i$ 的唯一路径是在 $1\\leftrightarrow2$ 之间反复交替（每两步概率 $\\frac14$），故 $\\pi_{11}^{(2k)}=\\pi_{22}^{(2k)}=\\left(\\frac14\\right)^k=\\left(\\frac12\\right)^{2k}$。从 1 到 0 的路径为：第 1 步到 0（概率 $\\frac12$），或前 2 步交替、第 3 步到 0（概率 $(\\frac12)^3$），……，或前 $2k-2$ 步交替、第 $2k-1$ 步到 0（概率 $(\\frac12)^{2k-1}$），故 $\\pi_{10}^{(2k)}=\\frac12+\\frac12\\cdot\\frac14+\\cdots+\\frac12\\cdot(\\frac14)^{k-1}=\\frac23\\left[1-(\\frac14)^k\\right]$。由对称性 $\\pi_{23}^{(2k)}=\\pi_{10}^{(2k)}=\\frac23\\left[1-(\\frac14)^k\\right]$，且 $\\pi_{12}^{(2k)}=\\pi_{21}^{(2k)}=0$，$\\pi_{13}^{(2k)}=\\pi_{20}^{(2k)}=\\frac13\\left[1-(\\frac14)^k\\right]$。"
    },
    {
     "t": "第 3 步：$\\Pi^{2k}$、极限与赢的概率",
     "c": "拼成矩阵：$\\Pi^{2k}=\\begin{bmatrix}1&0&0&0\\\\ \\frac23[1-(\\frac14)^k]&(\\frac14)^k&0&\\frac13[1-(\\frac14)^k]\\\\ \\frac13[1-(\\frac14)^k]&0&(\\frac14)^k&\\frac23[1-(\\frac14)^k]\\\\ 0&0&0&1\\end{bmatrix}$，令 $k\\to\\infty$ 得 $\\Pi^{\\infty}=\\begin{bmatrix}1&0&0&0\\\\ \\frac23&0&0&\\frac13\\\\ \\frac13&0&0&\\frac23\\\\ 0&0&0&1\\end{bmatrix}$。初态 $X_0=1$ 即 $P(0)=(0,1,0,0)$，所以 $P(0)\\Pi^{\\infty}=(\\frac23,0,0,\\frac13)$：A 最终赢（先到 3）的概率为 $\\frac13$，B 最终赢（先到 0）的概率为 $\\frac23$。"
    }
   ],
   "original": "解：$X_n$ 的状态空间为 $\\{0,1,2,3\\}$，$0,3$ 为两个吸收壁；一步矩阵 $\\Pi$ 如上。当 $n=2k$ 时 $\\pi_{ii}^{(n)}=(\\frac12)^n\\ (i=1,2)$，$\\pi_{10}^{(n)}=\\frac12+(\\frac12)^3+\\cdots+(\\frac12)^{2k-1}=\\frac23[1-(\\frac14)^k]=\\pi_{23}^{(n)}$。$\\Pi^{2k}$ 与 $\\lim_{n\\to\\infty}\\Pi^n$ 如上；由 $P(0)=(0,1,0,0)$ 得 $P(0)\\lim\\Pi^n=(\\frac23,0,0,\\frac13)$，故 A、B 最终赢的概率分别为 $\\frac13$、$\\frac23$。",
   "answer": "2) $\\Pi=\\begin{bmatrix}1&0&0&0\\\\ \\frac12&0&\\frac12&0\\\\ 0&\\frac12&0&\\frac12\\\\ 0&0&0&1\\end{bmatrix}$；3) $\\pi_{ii}^{(n)}=(\\frac12)^n\\ (i=1,2)$，$\\pi_{10}^{(n)}=\\pi_{23}^{(n)}=\\frac23[1-(\\frac14)^k]$；4) $\\Pi^{2k}=\\begin{bmatrix}1&0&0&0\\\\ \\frac23[1-(\\frac14)^k]&(\\frac14)^k&0&\\frac13[1-(\\frac14)^k]\\\\ \\frac13[1-(\\frac14)^k]&0&(\\frac14)^k&\\frac23[1-(\\frac14)^k]\\\\ 0&0&0&1\\end{bmatrix}$；5) $\\Pi^{\\infty}=\\begin{bmatrix}1&0&0&0\\\\ \\frac23&0&0&\\frac13\\\\ \\frac13&0&0&\\frac23\\\\ 0&0&0&1\\end{bmatrix}$；6) A、B 最终赢的概率分别为 $\\frac13$、$\\frac23$。",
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
   "stem": "某系统的某个部件的状态有两个：正常工作和故障修理。已知正常工作的该部件在某天出故障的概率是 $a$，该部件处于故障修理状态在某天恢复正常工作的概率是 $b$。设 $X_n$ 是第 $n$ 天该部件的状态（记正常工作为 $X_n=1$，故障修理为 $X_n=0$）。1) 证明 $X_n$ 是一个两状态的 Markov 链，求一步状态转移矩阵 $\\Pi$；2) 求 $X_n$ 的 $n$ 步状态转移矩阵 $\\Pi^n$；3) 求 $X_n$ 的稳态概率矢量。",
   "hint": "两状态链：把一步矩阵对角化（特征值为 $1$ 与 $1-a-b$）可求 $\\Pi^n$；稳态解 $\\pi\\Pi=\\pi$ 且 $\\pi_0+\\pi_1=1$。",
   "steps": [
    {
     "t": "第 1 步：状态与一步矩阵",
     "c": "设正常工作对应 $X_n=1$，故障修理对应 $X_n=0$，状态空间 $S=\\{0,1\\}$。由题意：故障（0）次日仍故障的概率 $1-b$、恢复正常（1）的概率 $b$；正常（1）次日仍正常的概率 $1-a$、出故障（0）的概率 $a$。按“行=当前状态（0,1）、列=下一状态（0,1）”排列得 $\\Pi=\\begin{bmatrix}1-b&b\\\\ a&1-a\\end{bmatrix}$。"
    },
    {
     "t": "第 2 步：对角化求 $\\Pi^n$",
     "c": "$\\Pi$ 的特征值为 $1$ 与 $1-a-b$，对应特征向量可取 $\\begin{bmatrix}1\\\\1\\end{bmatrix}$ 与 $\\begin{bmatrix}b\\\\-a\\end{bmatrix}$，即 $\\Pi=\\begin{bmatrix}1&b\\\\1&-a\\end{bmatrix}\\begin{bmatrix}1&0\\\\0&1-a-b\\end{bmatrix}\\begin{bmatrix}1&b\\\\1&-a\\end{bmatrix}^{-1}$。于是 $\\Pi^n=\\begin{bmatrix}1&b\\\\1&-a\\end{bmatrix}\\begin{bmatrix}1&0\\\\0&(1-a-b)^n\\end{bmatrix}\\begin{bmatrix}1&b\\\\1&-a\\end{bmatrix}^{-1}=\\dfrac1{a+b}\\begin{bmatrix}a+b(1-a-b)^n&b[1-(1-a-b)^n]\\\\ a[1-(1-a-b)^n]&b+a(1-a-b)^n\\end{bmatrix}$（仍按状态顺序 $0,1$）。"
    },
    {
     "t": "第 3 步：稳态概率",
     "c": "解 $(p_0,p_1)\\Pi=(p_0,p_1)$ 且 $p_0+p_1=1$：由 $-bp_0+ap_1=0$ 得 $p_1=\\frac{b}{a}p_0$，代入 $p_0+p_1=1$ 得 $p_0=\\frac{a}{a+b}$，$p_1=\\frac{b}{a+b}$，即稳态概率矢量为 $\\left(\\frac{a}{a+b},\\frac{b}{a+b}\\right)$。"
    }
   ],
   "original": "解：设正常工作对应 $X_n=1$、故障修理对应 $X_n=0$，$S=\\{0,1\\}$。1) $\\Pi=\\begin{bmatrix}1-b&b\\\\a&1-a\\end{bmatrix}$。2) 特征值为 $1$ 和 $1-a-b$，特征向量为 $(1,1)^{\\mathrm T}$ 与 $(b,-a)^{\\mathrm T}$，故 $\\Pi^n=\\dfrac1{a+b}\\begin{bmatrix}a+b(1-a-b)^n&b[1-(1-a-b)^n]\\\\a[1-(1-a-b)^n]&b+a(1-a-b)^n\\end{bmatrix}$。3) 由 $(p_0,p_1)\\Pi=(p_0,p_1)$、$p_0+p_1=1$ 解得 $(p_0,p_1)=\\left(\\frac{a}{a+b},\\frac{b}{a+b}\\right)$。",
   "answer": "1) $\\Pi=\\begin{bmatrix}1-b&b\\\\a&1-a\\end{bmatrix}$（状态顺序 $0$=故障、$1$=正常）；2) $\\Pi^n=\\dfrac1{a+b}\\begin{bmatrix}a+b(1-a-b)^n&b[1-(1-a-b)^n]\\\\a[1-(1-a-b)^n]&b+a(1-a-b)^n\\end{bmatrix}$；3) 稳态矢量 $\\left(\\frac{a}{a+b},\\frac{b}{a+b}\\right)$。",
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
   "stem": "设某机器的某关键部件能正常工作的时间服从参数为 $\\alpha$ 的指数分布。设开始有 $n$ 个备用关键部件，用 $N(t)$ 表示时刻 $t$ 剩下的备用关键部件数。1) 求 $\\pi_{ij}(t)=P\\{N(s+t)=j\\mid N(s)=i\\}$；2) 给出状态转移矩阵；3) 求 $p_j(t)=P\\{N(t)=j\\}$。",
   "hint": "关键部件坏一个就换一个新件，从任一状态 $i\\ge1$ 下一次失效的等待时间都是 $\\mathrm{Exp}(\\alpha)$，因此 $N(t)$ 是纯灭过程（各状态死亡率均为 $\\alpha$，状态 0 为吸收态）。$i\\to j\\ (j\\ge1)$ 相当于 $t$ 内恰好发生 $i-j$ 次失效；$j=0$ 则是 $t$ 内至少发生 $i$ 次失效，即 $i$ 个指数寿命之和的分布函数。",
   "steps": [
    {
     "t": "第 1 步：状态空间与 $\\pi_{i0}(t)$",
     "c": "状态空间 $S=\\{0,1,\\cdots,n\\}$，$N(0)=n$。每坏一个关键部件就换一个备用件，故 $N(t)$ 是纯灭过程，状态 0 为吸收态，$\\pi_{00}(t)=1$。一般地，$\\pi_{i0}(t)$ 表示“开始有 $i$ 个备用件，$t$ 后全部用完”的概率，即 $\\pi_{i0}(t)=P\\{T_1+\\cdots+T_i<t\\}=1-e^{-\\alpha t}\\sum_{k=0}^{i-1}\\frac{(\\alpha t)^k}{k!}$（Erlang 分布函数，可用分部积分递推证明）。"
    },
    {
     "t": "第 2 步：一般 $\\pi_{ij}(t)$",
     "c": "记 $T_1,\\cdots,T_i$ 为独立同分布的 $\\mathrm{Exp}(\\alpha)$ 寿命。当 $i=j$ 时，$t$ 内无失效，故 $\\pi_{ii}(t)=e^{-\\alpha t}$。当 $i>j\\ge1$ 时，$N(s+t)=j$ 当且仅当 $(s,s+t]$ 内恰好发生 $i-j$ 次失效而第 $i-j+1$ 次尚未发生，即 $S_{i-j}<t<S_{i-j+1}$，其中 $S_m=T_1+\\cdots+T_m$。令 $X=S_{i-j}$，其密度 $f_X(x)=\\frac{\\alpha(\\alpha x)^{i-j-1}}{(i-j-1)!}e^{-\\alpha x}$，$Y=T_{i-j+1}\\sim\\mathrm{Exp}(\\alpha)$ 与 $X$ 独立，则 $\\pi_{ij}(t)=P\\{X<t<X+Y\\}=\\int_0^t f_X(x)e^{-\\alpha(t-x)}\\,dx=\\frac{(\\alpha t)^{i-j}}{(i-j)!}e^{-\\alpha t}$；当 $i<j$ 时 $\\pi_{ij}(t)=0$（只能下降）。"
    },
    {
     "t": "第 3 步：转移矩阵与 $p_j(t)$",
     "c": "$\\Pi(t)=(\\pi_{ij}(t))$ 是 $(n+1)\\times(n+1)$ 下三角矩阵。由 $N(0)=n$ 得 $p_j(t)=\\pi_{nj}(t)=P\\{N(t)=j\\mid N(0)=n\\}$：对 $j\\ge1$，$p_j(t)=\\frac{(\\alpha t)^{n-j}}{(n-j)!}e^{-\\alpha t}$；对 $j=0$，$p_0(t)=1-e^{-\\alpha t}\\sum_{k=0}^{n-1}\\frac{(\\alpha t)^k}{k!}$。"
    }
   ],
   "original": "解：关键部件坏一个就换一个新件，状态空间 $S=\\{0,1,\\cdots,n\\}$，$N(t)$ 是纯灭过程。1) $\\pi_{00}(t)=1$；$\\pi_{i0}(t)=P\\{T_1+\\cdots+T_i<t\\}=1-e^{-\\alpha t}\\sum_{k=0}^{i-1}\\frac{(\\alpha t)^k}{k!}$；对 $i\\ge j\\ge1$ 有 $\\pi_{ij}(t)=\\frac{(\\alpha t)^{i-j}}{(i-j)!}e^{-\\alpha t}$；$i<j$ 时 $\\pi_{ij}(t)=0$。2) $\\Pi(t)$ 为下三角矩阵。3) $p_j(t)=P\\{N(t)=j\\}=\\pi_{nj}(t)$（显式结果同上）。",
   "answer": "1) $i\\ge j\\ge1$ 时 $\\pi_{ij}(t)=\\dfrac{(\\alpha t)^{i-j}}{(i-j)!}e^{-\\alpha t}$；$j=0$ 时 $\\pi_{i0}(t)=1-e^{-\\alpha t}\\sum_{k=0}^{i-1}\\dfrac{(\\alpha t)^k}{k!}$；$i<j$ 时 $\\pi_{ij}(t)=0$。2) $\\Pi(t)$ 为 $(n+1)\\times(n+1)$ 下三角矩阵。3) $p_j(t)=\\pi_{nj}(t)$：$j\\ge1$ 时为 $\\frac{(\\alpha t)^{n-j}}{(n-j)!}e^{-\\alpha t}$，$j=0$ 时为 $1-e^{-\\alpha t}\\sum_{k=0}^{n-1}\\frac{(\\alpha t)^k}{k!}$。",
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
   "stem": "设某车间内有 $n$ 台独立工作的机器，每台机器能正常工作的时间服从参数为 $\\alpha$ 的指数分布。设 $N(t)$ 表示时刻 $t$ 正常工作的机器数。1) 求 $\\pi_{ij}(t)=P\\{N(s+t)=j\\mid N(s)=i\\}$；2) 给出状态转移矩阵；3) 求 $p_j(t)=P\\{N(t)=j\\}$；4) 证明 $N(t)$ 是参数为 $p=e^{-\\alpha t}$ 的二项分布随机变量。",
   "hint": "这是纯灭过程（出生率全为 $0$，死亡率依次为 $\\alpha,2\\alpha,\\cdots,n\\alpha$）。每台机器在时长 $t$ 内仍正常的概率为 $p=e^{-\\alpha t}$，且 $n$ 台相互独立，所以正常台数服从二项分布 $B(n,e^{-\\alpha t})$。",
   "steps": [
    {
     "t": "第 1 步：状态与转移概率",
     "c": "状态空间 $S=\\{0,1,\\cdots,n\\}$，$N(t)$ 是纯灭过程。对 $i\\ge j$，$\\pi_{ij}(t)=P\\{N(s+t)=j\\mid N(s)=i\\}=C_i^j p^j(1-p)^{i-j}$，其中 $p=e^{-\\alpha t}$（$i$ 台中每台独立地以概率 $p$ 在加长的 $t$ 时间内存活，恰有 $j$ 台正常）；$i<j$ 时 $\\pi_{ij}(t)=0$。"
    },
    {
     "t": "第 2 步：转移矩阵",
     "c": "$\\Pi(t)=(\\pi_{ij}(t))_{0\\le i,j\\le n}$ 为下三角矩阵（$N(t)$ 只会逐渐减小）。"
    },
    {
     "t": "第 3 步：$p_j(t)$ 与二项分布",
     "c": "初始 $N(0)=n$，故 $p_j(t)=\\pi_{nj}(t)=C_n^j(e^{-\\alpha t})^j(1-e^{-\\alpha t})^{n-j}$，$j=0,1,\\cdots,n$，正是参数为 $(n,e^{-\\alpha t})$ 的二项分布。"
    }
   ],
   "original": "解：$\\pi_{ij}(t)=C_i^j(e^{-\\alpha t})^j(1-e^{-\\alpha t})^{i-j}$（$i\\ge j$），$i<j$ 时为 $0$；$\\Pi(t)$ 为下三角矩阵；$p_j(t)=\\pi_{nj}(t)=C_n^j(e^{-\\alpha t})^j(1-e^{-\\alpha t})^{n-j}$，故 $N(t)\\sim B(n,e^{-\\alpha t})$。",
   "answer": "1) $i\\ge j$ 时 $\\pi_{ij}(t)=C_i^j(e^{-\\alpha t})^j(1-e^{-\\alpha t})^{i-j}$，$i<j$ 时为 $0$；2) $\\Pi(t)$ 为下三角矩阵；3) $p_j(t)=C_n^j(e^{-\\alpha t})^j(1-e^{-\\alpha t})^{n-j}$；4) $N(t)\\sim B(n,e^{-\\alpha t})$。",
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
   "stem": "设某说话者的状态有二：说话和沉默。设说话状态的时间服从参数 $\\alpha$ 的指数分布，沉默状态的时间服从参数 $\\beta$ 的指数分布。设有 $n$ 个独立的说话者，$N(t)$ 表示时刻 $t$ 处于说话状态的说话者人数。1) 画出状态转移率图和状态转移率矩阵 $Q$；2) 写出平稳状态微分方程，并求出平稳状态概率矢量。",
   "hint": "每个沉默者以率 $\\beta$ 开始说话（出生），每个说话者以率 $\\alpha$ 停止说话（死亡）；平衡时每个说话者处于说话状态的概率为 $\\frac{\\beta}{\\alpha+\\beta}$。",
   "steps": [
    {
     "t": "第 1 步：状态与出生、死亡率",
     "c": "状态空间为 $\\{0,1,\\cdots,n\\}$（注意不是把单个说话者的两个状态当作状态）。当前 $k$ 人说话时有 $n-k$ 人沉默，出生率（$k\\to k+1$）为 $(n-k)\\beta$，死亡率（$k\\to k-1$）为 $k\\alpha$；即出生率依次为 $n\\beta,(n-1)\\beta,\\cdots,\\beta$，死亡率依次为 $\\alpha,2\\alpha,\\cdots,n\\alpha$。"
    },
    {
     "t": "第 2 步：$Q$ 矩阵与状态微分方程",
     "c": "$Q=\\begin{bmatrix}-n\\beta&n\\beta&0&\\cdots&0\\\\ \\alpha&-[\\alpha+(n-1)\\beta]&(n-1)\\beta&\\cdots&0\\\\ 0&2\\alpha&-[2\\alpha+(n-2)\\beta]&\\cdots&0\\\\ \\vdots&\\vdots&\\vdots&\\ddots&\\vdots\\\\ 0&0&\\cdots&n\\alpha&-n\\alpha\\end{bmatrix}$，状态微分方程为 $P'(t)=P(t)Q$。"
    },
    {
     "t": "第 3 步：平稳方程与平稳概率",
     "c": "平稳状态满足 $\\begin{cases}pQ=0\\\\ \\sum_{i=0}^n p_i=1\\end{cases}$。由状态转移率图（细致平衡）得递推 $p_k(n-k)\\beta=p_{k+1}(k+1)\\alpha$，即 $p_{k+1}=\\frac{n-k}{k+1}\\cdot\\frac{\\beta}{\\alpha}\\,p_k$。令 $a=\\frac{\\beta}{\\alpha}$，归纳得 $p_k=C_n^k a^k p_0$，再由 $p_0\\sum_{k=0}^n C_n^k a^k=p_0(1+a)^n=1$ 得 $p_0=(1+a)^{-n}$，所以 $p_k=C_n^k a^k(1+a)^{-n}=C_n^k\\left(\\frac{\\beta}{\\alpha+\\beta}\\right)^k\\left(\\frac{\\alpha}{\\alpha+\\beta}\\right)^{n-k}$，$k=0,1,\\cdots,n$，即 $B\\left(n,\\frac{\\beta}{\\alpha+\\beta}\\right)$。"
    }
   ],
   "original": "解：1) $N(t)$ 的状态空间为 $\\{0,1,\\cdots,n\\}$，出生率为 $(n-k)\\beta$，死亡率为 $k\\alpha$，$Q$ 如上；状态微分方程 $P'(t)=P(t)Q$。2) 平稳方程为 $pQ=0$、$\\sum_{i=0}^n p_i=1$；由 $p_k(n-k)\\beta=p_{k+1}(k+1)\\alpha$ 得 $p_k=C_n^k\\left(\\frac{\\beta}{\\alpha+\\beta}\\right)^k\\left(\\frac{\\alpha}{\\alpha+\\beta}\\right)^{n-k}$，$N(t)$ 的极限分布为二项分布 $B\\left(n,\\frac{\\beta}{\\alpha+\\beta}\\right)$。",
   "answer": "1) $Q$ 如上，出生率 $(n-k)\\beta$、死亡率 $k\\alpha$；2) $\\pi_k=C_n^k\\left(\\frac{\\beta}{\\alpha+\\beta}\\right)^k\\left(\\frac{\\alpha}{\\alpha+\\beta}\\right)^{n-k},\\ k=0,1,\\cdots,n$（即 $B(n,\\frac{\\beta}{\\alpha+\\beta})$）。",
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
   "stem": "两个通信卫星放入轨道。每个卫星的工作寿命服从参数 $\\mu$ 的指数分布，一旦失效就换新的，所需的发射和准备时间服从参数 $\\lambda$ 的指数分布。设 $X(t)$ 表示时刻 $t$ 在轨道中正常工作的卫星数，它显然是一个状态为 $\\{0,1,2\\}$ 的生灭过程。试给出 CK 状态微分方程并求解（以只有一个发射架、每次只能发射一颗卫星为例，初始两颗卫星均在轨，即 $X(0)=2$）。",
   "hint": "一个发射架时每次只能发射一颗卫星：出生率依次为 $\\lambda,\\lambda$（$0\\to1$ 与 $1\\to2$），死亡率依次为 $\\mu,2\\mu$（$1\\to0$ 是一颗失效；$2\\to1$ 是两颗中任一颗失效，率为 $2\\mu$）。稳态用 $a=\\lambda/\\mu$ 表示。",
   "steps": [
    {
     "t": "第 1 步：状态转移率与 $Q$ 矩阵",
     "c": "状态空间 $\\{0,1,2\\}$。按“一个发射架、每次只能发射一颗卫星”的假设：出生率为 $\\lambda,\\lambda$（$0\\to1$ 与 $1\\to2$），死亡率为 $\\mu,2\\mu$（$1\\to0$ 与 $2\\to1$）。故 $Q=\\begin{bmatrix}-\\lambda&\\lambda&0\\\\ \\mu&-(\\mu+\\lambda)&\\lambda\\\\ 0&2\\mu&-2\\mu\\end{bmatrix}$。（若有两个发射架可同时发射，出生率则改为 $2\\lambda,\\lambda$。）"
    },
    {
     "t": "第 2 步：CK 状态微分方程与精确解",
     "c": "CK 方程为 $P'(t)=P(t)Q$。精确解法是将 $Q$ 对角化：求出 $Q$ 的特征值 $0,s_1,s_2$ 及对应的特征向量矩阵 $M$，则 $e^{Qt}=M\\,\\mathrm{diag}(1,e^{s_1t},e^{s_2t})\\,M^{-1}$，于是 $P(t)=P(0)e^{Qt}$，其中初始分布 $P(0)=(0,0,1)$（即 $X(0)=2$）。"
    },
    {
     "t": "第 3 步：稳态解",
     "c": "令 $a=\\dfrac{\\lambda}{\\mu}$，解 $\\pi Q=0$ 得 $\\pi_1=a\\pi_0$，$\\pi_2=\\dfrac{a^2}{2}\\pi_0$；再由归一化 $\\pi_0+\\pi_1+\\pi_2=1$ 得 $\\pi_0=\\dfrac{1}{1+a+a^2/2}$，$\\pi_1=a\\pi_0$，$\\pi_2=\\dfrac{a^2}{2}\\pi_0$。"
    }
   ],
   "original": "解：以一个发射架为例，出生率为 $\\lambda,\\lambda$，死亡率为 $\\mu,2\\mu$。CK 状态微分方程为 $P'(t)=P(t)Q$，$Q=\\begin{bmatrix}-\\lambda&\\lambda&0\\\\ \\mu&-(\\mu+\\lambda)&\\lambda\\\\ 0&2\\mu&-2\\mu\\end{bmatrix}$。精确解：将 $Q$ 对角化，特征值为 $0,s_1,s_2$，$e^{Qt}=M\\,\\mathrm{diag}(1,e^{s_1t},e^{s_2t})M^{-1}$，$P(t)=P(0)e^{Qt}$，初始分布 $P(0)=(0,0,1)$。稳态解：设 $a=\\lambda/\\mu$，$\\pi_1=a\\pi_0$，$\\pi_2=\\frac{a^2}{2}\\pi_0$，$\\pi_0=\\frac{1}{1+a+a^2/2}$。",
   "answer": "以一个发射架为例：$Q=\\begin{bmatrix}-\\lambda&\\lambda&0\\\\ \\mu&-(\\mu+\\lambda)&\\lambda\\\\ 0&2\\mu&-2\\mu\\end{bmatrix}$，$P'(t)=P(t)Q$，$e^{Qt}=M\\,\\mathrm{diag}(1,e^{s_1t},e^{s_2t})M^{-1}$，$P(t)=P(0)e^{Qt}$，$P(0)=(0,0,1)$；稳态 $\\pi_0=\\dfrac{1}{1+a+a^2/2}$，$\\pi_1=a\\pi_0$，$\\pi_2=\\dfrac{a^2}{2}\\pi_0$，其中 $a=\\dfrac{\\lambda}{\\mu}$。",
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
   "hint": "$M/M/1$ 稳态下队长 $n$ 服从几何分布 $p_k=(1-\\rho)\\rho^k$；尾概率 $P\\{n\\ge k\\}=\\rho^k$。",
   "steps": [
    {
     "t": "第 1 步：稳态分布",
     "c": "$p_k=(1-\\rho)\\rho^k,\\ k=0,1,2,\\cdots$，其中 $\\rho=\\lambda/\\mu<1$。"
    },
    {
     "t": "第 2 步：尾概率",
     "c": "$P\\{n(t)\\ge k\\}=\\sum_{i=k}^{\\infty}(1-\\rho)\\rho^i=(1-\\rho)\\frac{\\rho^k}{1-\\rho}=\\rho^k\\ (k=0,1,2,\\cdots)$。"
    },
    {
     "t": "第 3 步：求最大到达率",
     "c": "要求 $\\rho^{10}=\\frac{\\lambda^{10}}{\\mu^{10}}\\le 10^{-3}\\Rightarrow \\rho\\le 10^{-3/10}\\approx 0.5012$，故最大允许到达率为 $\\lambda_{\\max}=10^{-3/10}\\mu\\approx 0.5012\\mu$。"
    }
   ],
   "original": "解：稳态概率 $p_0=1-\\rho,\\ p_k=(1-\\rho)\\rho^k$；$P\\{n(t)\\ge k\\}=\\sum_{i=k}^{\\infty}p_i=\\rho^k$；由 $\\rho^{10}=\\frac{\\lambda^{10}}{\\mu^{10}}\\le 0.001$ 得 $\\lambda\\le \\sqrt[10]{0.001}\\,\\mu=10^{-3/10}\\mu$。",
   "answer": "$P\\{n(t)\\ge k\\}=\\rho^k\\ (\\rho=\\lambda/\\mu)$；由 $P\\{n(t)\\ge 10\\}\\le 10^{-3}$ 得允许的最大到达率为 $\\lambda_{\\max}=10^{-3/10}\\mu\\approx 0.5012\\mu$（即 $\\lambda\\le 10^{-3/10}\\mu$）。",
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
   "stem": "在某 $M/M/1$ 排队系统中（设到达率为 $\\lambda$，服务率为 $\\mu$），每到达一个顾客系统将盈利 $5$ 元，而每个顾客在系统中每停留一个单位时间将消耗系统 $1$ 元。若要使得系统能盈利，则到达率 $\\lambda$ 应处于什么范围？",
   "hint": "平均每个顾客的净盈利 $=$ 收入 $-$ 平均停留消耗 $= 5 - 1\\cdot ES$，再用 Little 公式 $ES=\\frac{1}{\\mu-\\lambda}$ 令净盈利大于 $0$。",
   "steps": [
    {
     "t": "第 1 步：求平均系统时间 $ES$",
     "c": "在稳态 $M/M/1$ 系统（$\\rho=\\lambda/\\mu<1$）中，由 Little 公式得每个顾客的平均系统停留时间为 $ES=\\frac{EN}{\\lambda}=\\frac{\\rho}{\\lambda(1-\\rho)}=\\frac{1}{\\mu(1-\\rho)}=\\frac{1}{\\mu-\\lambda}$。"
    },
    {
     "t": "第 2 步：建立盈利条件",
     "c": "每个顾客平均消耗 $1\\cdot ES=\\frac{1}{\\mu-\\lambda}$ 元、带来盈利 $5$ 元，故单客平均净盈利为 $5-\\frac{1}{\\mu-\\lambda}>0\\Rightarrow \\frac{1}{\\mu-\\lambda}<5\\Rightarrow \\mu-\\lambda>0.2\\Rightarrow \\lambda<\\mu-0.2$。"
    },
    {
     "t": "第 3 步：整理范围与单调性",
     "c": "结合到达率 $\\lambda>0$ 及稳定性条件 $\\lambda<\\mu$（由 $\\lambda<\\mu-0.2$ 自动满足），得 $0<\\lambda<\\mu-0.2$（此时需满足 $\\mu>0.2$）。单客平均净盈利 $5-\\frac{1}{\\mu-\\lambda}$ 是 $\\lambda$ 的严格递减函数，故 $\\lambda$ 越小单客净盈利越大。"
    }
   ],
   "original": "解：$ES=\\frac{1}{\\mu-\\lambda}$，利润 $5-\\frac{1}{\\mu-\\lambda}>0\\Rightarrow\\lambda<\\mu-0.2$。",
   "answer": "盈利条件：$0<\\lambda<\\mu-0.2$（要求 $\\mu>0.2$，且自动满足稳态条件 $\\lambda<\\mu$）。",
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
   "stem": "对一个 $M/M/1/K$ 系统，证明 $P\\{n=k\\mid n<K\\}=\\dfrac{P\\{n=k\\}}{1-P\\{n=K\\}},\\ 0\\le k<K$，其中 $n$ 为达到稳态时的系统总顾客数。",
   "hint": "用条件概率定义 $P\\{A\\mid B\\}=\\frac{P\\{AB\\}}{P\\{B\\}}$；当 $0\\le k<K$ 时 $\\{n=k\\}\\subset\\{n<K\\}$，且系统最多容纳 $K$ 人，故 $P\\{n<K\\}=1-P\\{n=K\\}$。",
   "steps": [
    {
     "t": "第 1 步：条件概率定义",
     "c": "$P\\{n=k\\mid n<K\\}=\\frac{P\\{n=k,\\,n<K\\}}{P\\{n<K\\}}$。"
    },
    {
     "t": "第 2 步：利用包含关系与容量上限化简",
     "c": "因 $0\\le k<K$ 时 $\\{n=k\\}\\subset\\{n<K\\}$，故 $P\\{n=k,\\,n<K\\}=P\\{n=k\\}$；又因 $M/M/1/K$ 系统容量上限为 $K$（$n\\in\\{0,1,\\cdots,K\\}$），$\\{n<K\\}$ 与 $\\{n=K\\}$ 互为对立事件，所以 $P\\{n<K\\}=1-P\\{n=K\\}$。"
    },
    {
     "t": "第 3 步：得证",
     "c": "代入即得 $P\\{n=k\\mid n<K\\}=\\frac{P\\{n=k\\}}{1-P\\{n=K\\}},\\ 0\\le k<K$。"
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
   "stem": "在某 $M/M/1$ 排队系统中，设有两类顾客各自独立地以 $\\lambda/2$ 的到达率到达，两类顾客的服务时间都是以 $\\mu$ 为参数的指数分布。设第一类顾客总是可以进入队列排队，而第二类顾客在总顾客数 $\\le K$ 时才可以进入队列，否则被拒绝。试画出系统总顾客数 $N(t)$ 的状态转移率图，并求出 $N(t)$ 的稳态概率矢量。",
   "hint": "前 $K$ 个出生率（状态 $0\\to 1,\\cdots,K-1\\to K$）为总到达率 $\\lambda$，从状态 $K$ 起（$i\\ge K$）只有第一类顾客进入，出生率降为 $\\lambda/2$；死亡率恒为 $\\mu$；用生灭过程局部平衡递推求 $p_i$。",
   "steps": [
    {
     "t": "第 1 步：确定转移率并画状态转移率图",
     "c": "所有状态 $i\\ge 1$ 的死亡率均为 $\\mu$；按原解答口径（进入后总顾客数 $\\le K$，即前 $K$ 个出生率为 $\\lambda$）：当 $i=0,1,\\cdots,K-1$ 时两类顾客均可进入，出生率 $\\lambda_i=\\frac{\\lambda}{2}+\\frac{\\lambda}{2}=\\lambda$；当 $i\\ge K$ 时仅第一类顾客进入，出生率 $\\lambda_i=\\frac{\\lambda}{2}$。状态转移率图可表示为：$0 \\underset{\\mu}{\\overset{\\lambda}{\\rightleftharpoons}} 1 \\underset{\\mu}{\\overset{\\lambda}{\\rightleftharpoons}} \\cdots \\underset{\\mu}{\\overset{\\lambda}{\\rightleftharpoons}} K \\underset{\\mu}{\\overset{\\lambda/2}{\\rightleftharpoons}} K+1 \\underset{\\mu}{\\overset{\\lambda/2}{\\rightleftharpoons}} \\cdots$。",
     "tip": "若将题干理解为「到达前状态 $i\\le K$ 仍允许第二类进入」（前 $K+1$ 个出生率为 $\\lambda$），只需把最终公式中的 $K$ 全部换成 $K+1$。"
    },
    {
     "t": "第 2 步：局部平衡递推求稳态概率",
     "c": "令 $\\alpha=\\frac{\\lambda}{\\mu}$。由局部平衡方程 $\\lambda_{i-1}p_{i-1}=\\mu p_i$ 得：对 $i=0,1,\\cdots,K$，$p_i=\\frac{\\lambda}{\\mu}p_{i-1}=\\cdots=\\alpha^i p_0$；对 $i=K+1,K+2,\\cdots$，$p_i=\\frac{\\lambda}{2\\mu}p_{i-1}=\\cdots=\\left(\\frac{\\alpha}{2}\\right)^{i-K}p_K=\\frac{\\alpha^i}{2^{i-K}}p_0$。"
    },
    {
     "t": "第 3 步：归一化求 $p_0$（注意稳态条件）",
     "c": "级数收敛（稳态存在）要求 $\\frac{\\alpha}{2}<1$，即 $\\alpha<2\\ (\\lambda<2\\mu)$。由 $\\sum_{i=0}^{\\infty}p_i=1$：当 $\\alpha\\neq 1$ 时，$1=p_0\\left[\\frac{1-\\alpha^{K+1}}{1-\\alpha}+\\alpha^K\\frac{\\alpha/2}{1-\\alpha/2}\\right]=p_0\\left[\\frac{1-\\alpha^{K+1}}{1-\\alpha}+\\frac{\\alpha^{K+1}}{2-\\alpha}\\right]=p_0\\frac{2-\\alpha^{K+1}-\\alpha}{(1-\\alpha)(2-\\alpha)}$，故 $p_0=\\frac{(1-\\alpha)(2-\\alpha)}{2-\\alpha^{K+1}-\\alpha}$。当 $\\alpha=1$（$\\lambda=\\mu$）时直接求和（或取极限）得 $p_0\\left[(K+1)+\\sum_{j=1}^{\\infty}2^{-j}\\right]=(K+2)p_0=1\\Rightarrow p_0=\\frac{1}{K+2}$。"
    }
   ],
   "original": "解：$p_i=\\alpha^i p_0\\ (0\\le i\\le K)$，$p_i=\\frac{\\alpha^i}{2^{i-K}}p_0\\ (i>K)$，$p_0=\\frac{(1-\\alpha)(2-\\alpha)}{2-\\alpha^{K+1}-\\alpha}$，$\\alpha=\\lambda/\\mu$。",
   "answer": "设 $\\alpha=\\frac{\\lambda}{\\mu}$，稳态存在条件为 $\\alpha<2$（即 $\\lambda<2\\mu$）：$p_i=\\begin{cases}\\alpha^i p_0,&0\\le i\\le K\\\\ \\dfrac{\\alpha^i}{2^{i-K}}p_0,&i\\ge K+1\\end{cases}$，其中 $p_0=\\begin{cases}\\dfrac{(1-\\alpha)(2-\\alpha)}{2-\\alpha^{K+1}-\\alpha},&0<\\alpha<2\\text{ 且 }\\alpha\\neq 1\\\\ \\dfrac{1}{K+2},&\\alpha=1\\end{cases}$。",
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
   "stem": "在 $M/M/c$ 排队系统中，求 $P\\{n\\ge c+k\\}$，其中 $n$ 是稳态系统的队长。",
   "hint": "$M/M/c$ 当 $n\\ge c$ 时队长尾部服从公比为 $\\rho=\\frac{\\lambda}{c\\mu}$ 的几何衰减：$p_{c+j}=p_c\\rho^j$（$j\\ge 0$）。",
   "steps": [
    {
     "t": "第 1 步：$M/M/c$ 稳态队长尾部",
     "c": "设到达率为 $\\lambda$、单个服务台服务率为 $\\mu$，话务量 $a=\\frac{\\lambda}{\\mu}$，系统利用率 $\\rho=\\frac{\\lambda}{c\\mu}=\\frac{a}{c}<1$。当 $n\\ge c$ 时，稳态概率满足 $p_{c+j}=p_c\\cdot\\rho^j\\ (j\\ge 0)$，其中 $p_c=\\frac{a^c}{c!}p_0$。"
    },
    {
     "t": "第 2 步：尾概率求和并化为 Erlang C 形式",
     "c": "对整数 $k\\ge 0$，$P\\{n\\ge c+k\\}=\\sum_{i=c+k}^{\\infty}p_i=\\sum_{j=k}^{\\infty}p_{c+j}=p_c\\sum_{j=k}^{\\infty}\\rho^j=p_c\\frac{\\rho^k}{1-\\rho}=\\rho^k C(c,a)$，其中 $C(c,a)=P\\{n\\ge c\\}=\\frac{p_c}{1-\\rho}$ 为 Erlang C 公式（顾客到达时需等待的概率）。"
    }
   ],
   "original": "解：$P\\{n\\ge c+k\\}=p_c\\frac{\\rho^k}{1-\\rho}=\\rho^k C(c,a)$。",
   "answer": "$P\\{n\\ge c+k\\}=\\sum_{j=k}^{\\infty}p_c\\rho^j=\\dfrac{p_c\\rho^k}{1-\\rho}=\\rho^k C(c,a)\\ (k=0,1,2,\\cdots)$，其中 $a=\\dfrac{\\lambda}{\\mu}$， $\\rho=\\dfrac{\\lambda}{c\\mu}<1$， $C(c,a)=P\\{n\\ge c\\}=\\dfrac{p_c}{1-\\rho}$ 为 Erlang C 等待概率。",
   "tags": [
    "M/M/c",
    "队长",
    "Erlang C",
    "几何分布"
   ]
  }
 ]
};
