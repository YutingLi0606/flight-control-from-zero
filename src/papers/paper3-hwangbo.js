/* Paper detail (#paper2): Hwangbo, Sa, Siegwart, Hutter (2017),
   Control of a Quadrotor with Reinforcement Learning, IEEE RA-L 2(4):2096-2103.
   Page grammar follows src/papers/learning-to-fly.js: numbered paper-body sections, original figures with reading
   notes, redrawn SVG charts from reported numbers, paper tables, and the shared PX4 control-level explorer. */
(() => {
  K.addPaper({ id: 'paper3', num: '论文解读',
    description: '18 维状态直接映射到 4 个推力：确定性策略梯度、自然梯度与信任域把端到端强化学习飞四旋翼做成可重复的结果；倒置 5 m/s 抛掷能翻正，单步前向 7 μs。',
    title: 'Control of a Quadrotor with Reinforcement Learning',
    sub: '18 维状态 → 4 个推力：端到端强化学习飞四旋翼',
    render(el) {
      el.classList.add('paper-body');
      el.innerHTML = `
      <p class="paper-kicker">论文精读 · 强化学习 / 端到端控制 / 低层控制</p>
      <p class="lede">2017 年的这篇 RA-L 让一个 5,636 个参数的小网络直接看 <b>18 个状态数</b>，输出 <b>4 个桨的推力</b>：没有位置环、姿态环、角速度环，没有混控，也不做系统辨识。它最出圈的结果是把四旋翼<b>倒着以约 5 m/s 扔出去</b>，同一个策略把它翻正并稳住；最容易被误读的数字是 <b>7 μs</b>（单步前向）和 <b>4%</b>（特定初始分布下的 100 次仿真）。</p>
      <div class="paper-callout"><b>一句话抓住全文：</b>它把“看见什么 → 四个桨出多大力”压成一个映射，并用<b>确定性策略 + 优势函数 + 自然梯度 + 信任域</b>让训练“保守但不发散”。论文证明的是<b>低层端到端可行、推理极便宜</b>，不是“比经典控制器更准”。</div>
      <div class="paper-flow method">
        <div><b>7 μs</b><span>单核 Xeon 上策略前向一步；线性 MPC 一步约 1,000 μs。</span></div>
        <div><b>4% / 71%</b><span>100 次随机初始状态的失败率：本文策略 / 线性 MPC。</span></div>
        <div><b>≈5 m/s</b><span>手动抛掷的初速度；电机在离手之后才开。</span></div>
        <div><b>25 min</b><span>一块 Titan X 训练到收敛；10 分钟后目视已可用。</span></div>
      </div>
      <div id="paper-toc"></div>

      <div class="paper-part"><span>一</span>问题与设定</div>
      <section class="paper-section">
        <h2>1. 它在控制链的哪一层</h2>
        <p>常见飞控把问题拆成一条竖链：位置环给出姿态与推力目标，姿态环给出角速度目标，角速度环算力矩，混控器再把推力和力矩分到四个电机。每一层都能单独设计和调参，代价是换一架飞机、挂一个负载，往往要重新辨识参数、重新调增益。</p>
        <p>这篇论文问的是：<b>能不能不要这条链，让网络从“看到什么”直接学到“四个电机出多大力”？</b>策略输入是状态，输出就是四个桨的推力；最终策略没有预设的级联结构，也没有外层 PID。</p>
        <div id="paper3-control-levels"></div>
        <div class="paper-callout"><b>它在控制链的哪一层：</b>它绕过了位置、姿态、角速度环，也自己完成了混控；但输出是<b>四个推力（N）</b>，不是 PX4 <code>ActuatorMotors</code> 的归一化电机指令。推力到转速、电调和电机响应仍由真实硬件完成，而论文的仿真没有建模这一段（见第 12 节）。层级相近不等于接口相同。</div>
        <p><a href="#c6">回到第 6 章，查看 PX4 指令层级 →</a> · <a href="#c3">第 3 章 · 推力、力矩与混控 →</a></p>
        <p class="paper-note">另一条完全不同的路线是用模型而不是学习：本站另有一篇 <a href="#paper2">Adaptive INDI</a> 的逐图解读，正好可以对照“传感器测得的多还是模型算得多”。</p>
      </section>

      <section class="paper-section">
        <h2>2. 18 维状态、4 个推力：网络长什么样</h2>
        <p><b>状态（18 维）：</b>姿态用 3×3 旋转矩阵的 9 个元素，加上位置、线速度、角速度各 3 个。<b>动作（4 维）：</b>四个桨的推力。网络只学这一个映射，其余什么都不学。</p>
        <p>姿态为什么用旋转矩阵，而不是更常见的四元数？单位四元数 q 和 −q 表示同一个旋转（双重覆盖）。要么把两种符号的数据都喂进去（等于双倍数据），要么把定义域限制在 S³ 的一个半球、在边界上得到一个不连续的函数。旋转矩阵有 9 个数、只有 3 个自由度，非常冗余，但对同一个旋转只有一种写法，网络面对的函数是连续的。论文原话是“高度冗余，但简单、没有这个坑”。</p>
        <div class="paper-diagram" aria-label="18 维状态经策略网络得到四个推力">
          <div class="node"><b>18 维状态</b>R（9）+ p、v、ω（各 3）</div><span class="arr">→</span>
          <div class="node"><b>策略网络 π</b>2 × 64 tanh，5,636 参数</div><span class="arr">→</span>
          <div class="node"><b>4 个推力</b>T₁ … T₄（N），无外层控制器</div>
        </div>
        <div class="paper-flow method">
          <div><b>旋转矩阵</b><span>9 个数表示姿态；避开四元数的双重覆盖，输入连续。</span></div>
          <div><b>位置 / 速度</b><span>各 3 个数；都做缩放，让输入近似零均值、单位方差。</span></div>
          <div><b>角速度</b><span>机体系 3 个数；倒置恢复很依赖它。</span></div>
          <div><b>四个推力</b><span>输出层线性；每个桨只能正推，负值在仿真里截到 0。</span></div>
        </div>
        <figure class="paper-figure">
          <img src="assets/img/papers/paper3-hwangbo/fig2.png" alt="策略网络与价值网络结构" loading="lazy">
          <figcaption><b>原文 Fig. 2</b> · 本文使用的两个神经网络：(a) 策略网络 18→64→64→4；(b) 价值网络 18→64→64→1。两个网络结构相同，只是输出维度不同。</figcaption>
        </figure>
        <p><b>5,636 是怎么来的：</b>18×64 + 64 = 1,216；64×64 + 64 = 4,160；64×4 + 4 = 260；合计 5,636。后面讲自然梯度时会看到雅可比矩阵是 <b>4×5636</b>——就是这个数。作者明确说结构<b>没有优化过</b>，也没有试不同的层数和节点数：小网络在他们经验里足够通用。</p>
        <div id="p2-lab-att"></div>
      </section>

      <section class="paper-section">
        <h2>3. 仿真里的世界：一个会截断负推力的浮动刚体</h2>
        <p>这里要先分清一件容易混的事：<b>训练是 model-free 的</b>（更新策略时不用动力学模型求梯度），<b>但仿真器本身是一个模型</b>。这篇论文的模型非常薄——一个浮动刚体加四个推力，<b>忽略所有气动阻力</b>：</p>
        <div class="formula">$$J^{\\mathsf{T}}\\,\\mathbf{T} = M\\,\\mathbf{a} + \\mathbf{h} \\tag{7}$$</div>
        <p>J 是四个旋翼中心堆叠的雅可比矩阵，T 是四个推力，M 是惯量矩阵，a 是广义加速度，h 是科氏力与重力项。只有一个浮动刚体时，它退化成牛顿–欧拉方程。因为没测惯量，作者干脆把惯量矩阵简化成对角阵。</p>
        <p>螺旋桨只能产生正推力，所以仿真里一旦算出负值就截到 0。积分步长 <b>0.01 s</b>，用 boxplus 算子处理姿态，避免大机动时积分失真。作者特意强调：这个模型“不打算建模四旋翼的每个细节”，而结果说明<b>不做精细建模也可能有好性能</b>。</p>
        <div class="paper-caveat"><b>这段是理解全文的关键：</b>后面出现的“没有系统辨识”“model-free”，指的是<b>训练算法不依赖模型</b>，不是说仿真里没有模型。真机上那四个没建模的差异（电机调速、近地面气动、电池与重心、通信延迟），正是这篇论文与 Molchanov 2019 的分界线。</div>
      </section>

      <section class="paper-section">
        <h2>4. 训练问题与那个“脚手架”PD</h2>
        <p>任务是<b>回到惯性系原点</b>，而不是跟踪一条轨迹。执行时把输入状态减去航点位置，同一个策略就变成航点跟踪——这样不必专门为航点训练。初始状态全随机：位置、姿态、线速度、角速度都在一个“合理范围”里采样，保证能探索到可行状态空间。</p>
        <p>训练时另加一个低增益的姿态 PD，它的输出与策略输出<b>相加</b>后作为总指令：</p>
        <div class="formula">$$\\boldsymbol{\\tau}_b = k_p\\,\\mathbf{R}^{\\mathsf{T}}\\mathbf{q} + k_d\\,\\mathbf{R}^{\\mathsf{T}}\\boldsymbol{\\omega} \\tag{8}$$</div>
        <p>k<sub>p</sub> 与 k<sub>d</sub> 的所有元素设成 <b>−0.2</b> 和 <b>−0.06</b>，z 轴增益取其它轴的六分之一。用 R<sup>T</sup>q（旋转矩阵与欧拉向量）而不是直接对欧拉角做 PD，是为了在全姿态范围内（包括奇异点附近）都给出“沿最短路径”的力矩。</p>
        <div id="p2-lab-pd"></div>
        <p>为什么需要它？作者观察到两件事：早期探索会飞到角速度极大的区域，仿真出现 NaN；四旋翼倒置时梯度又小又不连续，基于梯度的算法要学很久。PD 让训练能起步，也在高角速度时兜底。另外还有一个“刚好抵消重力”的推力偏置。</p>
        <div class="paper-callout"><b>PD 只是训练脚手架，不是最终控制器的一部分：</b>作者明确说，这个 PD 单独跑会产生非常高的代价（初始化速度大，飞机直接飞走），最终策略表现出的行为比 PD 复杂得多。<b>但论文没有做“去掉 PD 重训”的消融</b>——这一点要等到 Molchanov 2019 才被系统地做掉。</div>
      </section>

      <section class="paper-section">
        <h2>5. 代价函数：为什么位置权重是 20 倍</h2>
        <div class="formula">$$r_t = 4{\\times}10^{-3}\\lVert\\mathbf{p}_t\\rVert + 2{\\times}10^{-4}\\lVert\\mathbf{a}_t\\rVert + 3{\\times}10^{-4}\\lVert\\boldsymbol{\\omega}_t\\rVert + 5{\\times}10^{-4}\\lVert\\mathbf{v}_t\\rVert,\\qquad \\gamma = 0.99 \\tag{9}$$</div>
        <p>位置项是动作项的 20 倍、角速度项的约 13 倍、线速度项的 8 倍。作者的说法很直白：<b>只关心“飞到没飞到”</b>，其余系数是凑出来的，让每一项大约只有位置项的十分之一量级。</p>
        <p>代价里没有姿态项、没有平滑项。这带来一个副作用：<b>偏航角不受约束</b>。本文对此不作处理；Molchanov 2019 发现训练出的策略会自己收敛到一个“home”偏航角，并把它当成一个有趣的现象写进了论文。</p>
        <div id="p2-lab-cost"></div>
      </section>

      <div class="paper-part"><span>二</span>方法：怎么训</div>
      <section class="paper-section">
        <h2>6. 为什么用确定性策略</h2>
        <p>论文给了三个理由：<b>①</b> 在确定性系统里，on-policy 样本的价值/优势估计方差为零，学习过程更稳；<b>②</b> 策略梯度可以写成更简单的形式，计算更省；<b>③</b> 我们不希望一架四旋翼被随机策略控制——那会带来不可预测的表现。</p>
        <div class="formula">$$\\nabla_{\\theta}L(\\pi_{\\theta}) = \\mathbb{E}_{\\,s\\sim d^{\\pi}}\\!\\left[\\nabla_{\\theta}\\pi_{\\theta}(s)\\;\\nabla_{a}A^{\\pi}(s,a)\\big|_{a=\\pi_{\\theta}(s)}\\right] \\tag{3}$$</div>
        <p>用 baseline 函数 V(s) 把动作价值 Q 换成优势 A = Q − V：A 回答的是“这个动作比当前策略的平均动作好多少”，方差更小。代价是<b>确定性策略没有探索规则</b>——它不会自己随机试错，探索必须另外设计（第 8 节）。作者也承认，随机策略梯度通常能解更广的问题，局部最优更少。</p>
      </section>

      <section class="paper-section">
        <h2>7. 自然梯度、信任域与 SVD 伪逆</h2>
        <p>普通梯度在<b>参数空间</b>量距离。自然梯度改在<b>动作分布</b>上量距离（Mahalanobis 度量），对应的 Hessian 记作 D<sub>θθ</sub>。每一步的目标是让总优势变大，同时限制<b>每个样本</b>的更新贡献：</p>
        <div class="formula">$$\\bar{L}(\\theta)=\\sum_{k=0}^{K}A^{\\pi}\\!\\left(s_k,\\pi(s_k\\mid\\theta)\\right),\\qquad \\theta_{j+1}\\leftarrow\\theta_j-\\frac{\\alpha}{K}\\sum_{k=0}^{K}n_k,\\qquad \\text{s.t. }(\\alpha n_k)^{\\mathsf{T}}D_{\\theta\\theta}(\\alpha n_k)<\\delta\\;\\;\\forall k \\tag{5}$$</div>
        <p>为什么要限制？因为梯度估计可能极大：噪声向量 (a<sup>f</sup> − a<sup>p</sup>) 很小时，优势除以它的范数会炸掉。信任域 δ 把这种样本的贡献压住。n<sub>k</sub> 是逐样本自然梯度，满足 D<sub>θθ</sub> n<sub>k</sub> = g<sub>k</sub>。</p>
        <div id="p2-lab-trust"></div>
        <p>问题在于 D<sub>θθ</sub> <b>不满秩</b>，不能直接求逆。TRPO 用共轭梯度近似；本文用 <b>SVD 求伪逆</b>，给出精确解：</p>
        <div class="formula">$$H_{\\theta\\theta}^{+} = \\left(J^{\\mathsf{T}}D_{aa}J\\right)^{+} = V\\left(\\Sigma_v^{+}\\right)^{2}V^{\\mathsf{T}} \\tag{6}$$</div>
        <p>其中 L<sub>aa</sub> 是 D<sub>aa</sub> 的 Cholesky 因子，对 L<sup>T</sup><sub>aa</sub>J 做 thin SVD 得到 V 和 Σ<sub>v</sub>。Σ<sup>+</sup><sub>v</sub> 只是逐元素取倒数，所以真正贵的是 SVD；它的复杂度 O(min(mn², m²n))，对动作维度是平方、对参数个数是线性。</p>
        <div class="paper-flow method">
          <div><b>0.35 ms</b><span>本文（SVD 伪逆）每个样本的求解时间。</span></div>
          <div><b>1.1 ms</b><span>共轭梯度 10 次迭代，同一个 4×5636 雅可比。</span></div>
          <div><b>20%</b><span>Cholesky + SVD 占整个策略优化的时间比例。</span></div>
          <div><b>4×5636</b><span>策略雅可比的形状；这也是“小网络”带来的好处。</span></div>
        </div>
        <div class="paper-caveat"><b>别把“精确”读成“一定更好”：</b>作者自己说，共轭梯度在实践中也接近精确（误差不超过 10<sup>−10</sup>），差别要在协方差矩阵病态时才显著。这里的取舍是<b>实现简单 + 可预测</b>，不是精度上的碾压。</div>
      </section>

      <section class="paper-section">
        <h2>8. 探索：initial / junction / branch</h2>
        <p>轨迹被分成三类：<b>initial</b>（从初始分布出发，on-policy）、<b>junction</b>（在某个状态给动作加零均值高斯噪声，走几步，off-policy）、<b>branch</b>（从 junction 的某个状态出发，再按策略走，on-policy）。</p>
        <div class="paper-diagram" aria-label="探索策略：初始轨迹、junction、分支">
          <div class="node"><b>Initial</b>按当前策略走完整条</div><span class="arr">→</span>
          <div class="node"><b>Junction</b>加高斯噪声，走几步</div><span class="arr">→</span>
          <div class="node"><b>Branch</b>从岔路状态再按策略走</div>
        </div>
        <figure class="paper-figure">
          <img src="assets/img/papers/paper3-hwangbo/fig3.png" alt="探索策略示意" loading="lazy">
          <figcaption><b>原文 Fig. 3</b> · 探索策略。初始轨迹和分支轨迹是 on-policy，junction 轨迹是加噪的 off-policy；优势估计用“一次 junction 跳变 + 一条 branch 的回报”。</figcaption>
        </figure>
        <p>这套设计的好处是<b>无偏</b>：junction 只负责提供岔路状态，branch 负责提供“按策略继续走”的回报。噪声深度 2 是一个调参项；作者说在本问题里初始状态随机已经解决了状态探索，所以 1 步和 2 步的 junction 表现差不多，换到别的任务可能要更长。</p>
        <p>规模：每次迭代 <b>512 条初始轨迹 + 1,024 条分支轨迹</b>，对应约 <b>100 万个时间步</b>。听起来很大，但因为多个仿真在 CPU 上并行、网络<b>批量前向</b>，一次迭代不到 <b>10 秒</b>（一块 Titan X）。</p>
      </section>

      <section class="paper-section">
        <h2>9. 价值网络：用 Monte-Carlo 回报，不用 TD</h2>
        <div class="formula">$$v_i = \\sum_{t=i}^{T-1}\\gamma^{\\,t-i}r_t + \\gamma^{\\,T-i}V(s_T\\mid\\eta) \\tag{4}$$</div>
        <p>价值网络用 on-policy 轨迹的整条回报来训练，轨迹末尾用当前价值网络估一个尾值。损失用 <b>Huber</b> 而不是平方误差；每个学习步跑 <b>200 次</b>优化迭代，损失低于 <b>0.0001</b> 就提前停。</p>
        <p>为什么不用 TD(λ)？在不含噪声的系统里、只在回合结束时更新，Monte-Carlo 估计<b>总是更准</b>（无偏、零方差来源）。TD(λ) 的优势在噪声系统里、λ 调得好时才出现。这句话是全文方法论的缩影：<b>作者在利用“仿真确定且无噪声”这个前提</b>，而不是在追求通用性。</p>
      </section>

      <div class="paper-part"><span>三</span>结果：飞得怎么样</div>
      <section class="paper-section">
        <h2>10. 学得多快：50 分钟曲线与算力去向</h2>
        <p>训练 10 分钟后策略目视已经可用，但平均代价在 25 分钟内还在缓慢下降。作者同时跑了 TRPO 和 DDPG 做对照：<b>DDPG 在合理时间内不收敛</b>；<b>TRPO 能达到同样的代价（0.2∼0.25）</b>，但花的时间长得多——按“每次仿真的墙钟时间”比两者接近，按“实际训练时间”比本文快得多。</p>
        <figure class="paper-figure">
          <img src="assets/img/papers/paper3-hwangbo/fig4.png" alt="三种算法的训练曲线" loading="lazy">
          <figcaption><b>原文 Fig. 4</b> · 三种算法、每种 5 次运行的训练曲线；纵轴是平均总代价（越低越好），横轴是分钟。本文约 10 分钟降到 0.25 附近，TRPO 更慢，DDPG 不收敛。</figcaption>
        </figure>
        <figure class="paper-figure">
          <img src="assets/img/papers/paper3-hwangbo/fig5.png" alt="计算资源消耗占比" loading="lazy">
          <figcaption><b>原文 Fig. 5</b> · 计算资源消耗。外环是三大类占比，内环是子类占比。</figcaption>
        </figure>
        <figure class="paper-figure">
          <svg viewBox="0 0 680 150" role="img" aria-labelledby="p2-cpu-title p2-cpu-desc">
            <title id="p2-cpu-title">训练算力的三大类占比</title><desc id="p2-cpu-desc">策略训练占 62.5%，仿真占 33.7%，价值网络训练占 3.7%。</desc>
            <g font-size="13" fill="var(--ink)">
              <text x="150" y="47" text-anchor="end">策略训练</text>
              <text x="150" y="87" text-anchor="end">仿真</text>
              <text x="150" y="127" text-anchor="end">价值训练</text>
            </g>
            <rect x="165" y="28" width="450" height="24" rx="6" fill="none" stroke="var(--line)"/>
            <rect x="165" y="28" width="281" height="24" rx="6" fill="var(--accent)"/>
            <text x="456" y="46" font-size="14" fill="var(--ink)">62.5%</text>
            <rect x="165" y="68" width="450" height="24" rx="6" fill="none" stroke="var(--line)"/>
            <rect x="165" y="68" width="152" height="24" rx="6" fill="var(--warn)"/>
            <text x="327" y="86" font-size="14" fill="var(--ink)">33.7%</text>
            <rect x="165" y="108" width="450" height="24" rx="6" fill="none" stroke="var(--line)"/>
            <rect x="165" y="108" width="17" height="24" rx="6" fill="var(--soft)"/>
            <text x="192" y="126" font-size="14" fill="var(--ink)">3.7%</text>
          </svg>
          <figcaption>按原文 Fig. 5 报告的占比重绘：策略训练 62.5%、仿真 33.7%、价值训练 3.7%。策略训练内部以雅可比计算（63.9% 中的大部分）和 Cholesky/SVD（32.9%）为主。</figcaption>
        </figure>
        <p>这张图解释了一个反直觉的设计：<b>样本多不等于贵</b>。每次迭代采 100 万个时间步，但策略网络只更新一次，省掉了大量反向传播；贵的部分反而是策略更新里的雅可比与 SVD。这也是作者说“计算时间只有 7 μs、而且训练总时间不长”的底气。</p>
      </section>

      <section class="paper-section">
        <h2>11. 4% 对 71%：这个数字能说明什么</h2>
        <p>把四旋翼随机放到 100 个初始状态：<b>姿态在 SO(3) 上均匀采样</b>，位置、线速度、角速度在 <b>[−1, 1]</b> 内均匀采样。“失败”的定义是<b>碰到地面</b>。学到的策略失败 <b>4 次</b>，线性 MPC 基线失败 <b>71 次</b>。</p>
        <figure class="paper-figure">
          <svg viewBox="0 0 680 190" role="img" aria-labelledby="p2-fail-title p2-fail-desc">
            <title id="p2-fail-title">失败率对比</title><desc id="p2-fail-desc">100 次随机初始状态下，学到的策略失败 4 次，线性 MPC 失败 71 次。</desc>
            <g font-size="13" fill="var(--ink)">
              <text x="150" y="52" text-anchor="end">学到的策略</text>
              <text x="150" y="106" text-anchor="end">线性 MPC</text>
            </g>
            <rect x="165" y="33" width="450" height="26" rx="6" fill="none" stroke="var(--line)"/>
            <rect x="165" y="33" width="18" height="26" rx="6" fill="var(--accent)"/>
            <text x="193" y="52" font-size="15" fill="var(--ink)">4 %</text>
            <rect x="165" y="87" width="450" height="26" rx="6" fill="none" stroke="var(--line)"/>
            <rect x="165" y="87" width="319" height="26" rx="6" fill="var(--bad)"/>
            <text x="492" y="106" font-size="15" fill="var(--ink)">71 %</text>
            <text x="165" y="146" font-size="12" fill="var(--soft)">100 次随机初始状态：姿态均匀在 SO(3) 上，其余在 [−1, 1] 均匀；“失败”= 碰到地面。</text>
            <text x="165" y="166" font-size="12" fill="var(--soft)">倒置且全速向下这类初始条件，物理上救不回来。</text>
          </svg>
          <figcaption>按原文正文数字重绘：同一组 100 次随机初始状态，学到的策略失败 4 次，线性 MPC 失败 71 次。</figcaption>
        </figure>
        <div id="p2-lab-fail"></div>
        <div class="paper-table-wrap"><table class="paper-table" style="min-width:620px">
          <thead><tr><th>实验（平台 / 条件）</th><th>结果</th><th>读的时候要带上</th></tr></thead>
          <tbody>
            <tr><td>仿真恢复（随机初始状态 ×100）</td><td><b>4%</b> 失败</td><td>姿态均匀 SO(3)、其余 [−1, 1]；线性 MPC 71%</td></tr>
            <tr><td>航点跟踪（1 m × 1 m，4 个航点）</td><td>稳态误差 <b>1.3 cm</b></td><td>这个数是<b>仿真</b>里的；真机只说“有一点误差，但不严重”</td></tr>
            <tr><td>抛掷恢复（Hummingbird，倒置）</td><td>翻正并稳住</td><td>手动抛掷，约 5 m/s；电机在离手后才开</td></tr>
            <tr class="ours"><td>策略前向（单核 Xeon E5-1620）</td><td><b>7 μs</b></td><td>单步推理；线性 MPC 一步约 1,000 μs</td></tr>
          </tbody>
        </table></div>
        <div class="paper-caveat"><b>引用时请把条件一起带上：</b>4% 是<b>特定初始分布</b>上的 100 次测试，不是安全保证；1.3 cm 是仿真稳态误差，不是真机精度；7 μs 是推理，不是训练时间。论文自己也没有声称“比经典控制器更准”——它说的是“在随机初始状态上更可靠、且推理便宜”。</div>
      </section>

      <section class="paper-section">
        <h2>12. 真机：Vicon、1.3 cm 与四个没建模的差异</h2>
        <p>仿真训练好的策略<b>没有再优化</b>，直接上真机。平台是 Ascending Technologies 的 Hummingbird：<b>0.665 kg</b>，尺寸 0.44 × 0.44 × 0.12 m，惯量 0.007 / 0.007 / 0.012 kg·m²；机载一棵 Intel Computer Stick（0.059 kg，1.44 GHz 四核 Atom）。仿真用的就是这组参数。</p>
        <p>状态由 Vicon 动捕提供，再用一个多传感器融合框架把机载 IMU 的测量融进去，补偿 Vicon 的延迟和更新率。实验框架用 Ascend Tech 的 mav framework。</p>
        <figure class="paper-figure">
          <img src="assets/img/papers/paper3-hwangbo/fig6.png" alt="真机实验系统图" loading="lazy">
          <figcaption><b>原文 Fig. 6</b> · 实验系统图，不同颜色对应不同频率。p、q 是位置与姿态，p*、p̂ 是目标与估计位置，T 与 ω 是推力（N）与转速（rad/s），Φ、Φ̇、<sup>B</sup>a 是机体系下的 IMU 测量。</figcaption>
        </figure>
        <p>航点跟踪走一个 1 m × 1 m 的正方形四个顶点，轨迹见 Fig. 7。作者的原话是“有一点跟踪误差，但不显著”；因为策略<b>没有见过任何外部扰动</b>，跟踪误差高于高增益的经典控制器是预期之中的。</p>
        <figure class="paper-figure">
          <img src="assets/img/papers/paper3-hwangbo/fig7.png" alt="航点跟踪轨迹" loading="lazy">
          <figcaption><b>原文 Fig. 7</b> · 1 m × 1 m 正方形四个航点上的跟踪轨迹（Odom 为估计轨迹，Ref 为参考）。</figcaption>
        </figure>
        <p>论文列了四个仿真里没有、真机上真实存在的差异，后来的 sim-to-real 论文几乎都在补这几条：</p>
        <div class="paper-flow method">
          <div><b>电机调速</b><span>加速快、减速慢，且没有转速反馈、没做辨识。</span></div>
          <div><b>近地面气动</b><span>离地很近时气动明显变化，仿真为简化未建模。</span></div>
          <div><b>电池与重心</b><span>换电池会改变重量分布，悬停转速一直在变。</span></div>
          <div><b>通信与估计</b><span>无线延迟、状态估计误差直接影响闭环表现。</span></div>
        </div>
      </section>

      <section class="paper-section">
        <h2>13. 手抛 5 m/s：论文最出圈的几秒</h2>
        <p>作者手动把飞机以很苛刻的姿态抛出（倒置、大线速度、大角速度），<b>离手之后才开启电机</b>。抛出瞬间记录初始状态，再把同样的状态放进仿真里复现同一次抛掷，看两边差多少。</p>
        <figure class="paper-figure">
          <img src="assets/img/papers/paper3-hwangbo/fig1.png" alt="手抛后稳定" loading="lazy">
          <figcaption><b>原文 Fig. 1</b> · 四旋翼从手抛中稳定下来；电机在离开手之后才开启。</figcaption>
        </figure>
        <figure class="paper-figure">
          <img src="assets/img/papers/paper3-hwangbo/fig8.png" alt="抛掷实验与仿真对比" loading="lazy">
          <figcaption><b>原文 Fig. 8</b> · 三次抛掷的实验/仿真对比。三条轨迹都从接近倒置的姿态开始，四旋翼在半空中翻转；初速度约 5 m/s，频闪图间隔 0.1 s。</figcaption>
        </figure>
        <p>结果有点反直觉：<b>真机比仿真更稳</b>。作者把原因归到两件仿真里没有的东西——<b>气动阻力</b>和<b>陀螺效应</b>，它们在大角速度下帮忙耗散能量。</p>
        <div class="paper-callout"><b>这条观察值得记住：</b>sim-to-real gap 不总是“仿真太乐观”。这个例子里，仿真<b>低估</b>了真实世界的稳定性。所以“仿真里能飞”与“真机能飞”之间不存在单向的保证，只能靠实验对齐。</div>
      </section>

      <div class="paper-part"><span>四</span>评价与延伸</div>
      <section class="paper-section">
        <h2>14. 贡献、边界与复现顺序</h2>
        <div class="paper-table-wrap"><table class="paper-table compact" style="min-width:650px">
          <thead><tr><th>论文主张</th><th>方法依据</th><th>实验依据</th></tr></thead>
          <tbody>
            <tr><td>低层端到端策略可以不依赖预设级联结构</td><td>18 维状态 → 4 个推力，无位置/姿态/角速度环</td><td>仿真航点、真机航点、抛掷恢复</td></tr>
            <tr><td>确定性策略 + 自然梯度 + 信任域“保守但稳”</td><td>Eq. (3)(5)(6)；SVD 伪逆代替共轭梯度</td><td>Fig. 4：训练过程无发散，25 分钟收敛</td></tr>
            <tr><td>推理极便宜</td><td>5,636 参数的小网络，Eigen 矩阵运算实现</td><td>7 μs/步，线性 MPC 约 1,000 μs/步</td></tr>
            <tr><td>对苛刻初始状态鲁棒</td><td>随机初始化 + 全姿态探索</td><td>100 次随机初态失败 4 次；约 5 m/s 抛掷翻正</td></tr>
          </tbody>
        </table></div>
        <ul>
          <li><b>贡献：</b>证明低层端到端策略可行，给出“无模型训练 + 薄仿真模型”的完整流程。</li>
          <li><b>贡献：</b>提出一套可复现的、不追求快但追求不崩的训练算法，并给出了算力构成的实测。</li>
          <li><b>边界：</b>训练时没有任何外部扰动（风、挂载、地面效应），跟踪精度不如经典控制器。</li>
          <li><b>边界：</b>只在一架 Hummingbird 上验证；仿真参数就是这架飞机的，换机型要不要重训，本文没有回答。</li>
          <li><b>边界：</b>训练用了辅助 PD，仿真也没有电机动态；“加速快、减速慢”这件事没建模。</li>
          <li><b>边界：</b>4% 是特定初始分布上的 100 次测试，不是安全保证。</li>
        </ul>
        <p><b>如果要复现，建议的顺序：</b>① 先把仿真器与积分（0.01 s、boxplus）对齐；② 加随机初始化与 PD 脚手架，确认训练能起步；③ 用 Monte-Carlo 回报把价值网络训到稳定；④ 上自然梯度 + 信任域，先把 δ 设小、确认不发散；⑤ 在仿真里跑“100 次随机初态”的失败率，再上真机。</p>
        <p>下一篇（<a href="#paper4">Molchanov 2019</a>）沿着这些缺口往前走：拿掉辅助 PD、换三架不同尺寸的飞机、把“哪些仿真因素影响迁移”逐项做消融。</p>
      </section>


      <section class="paper-section">
        <h2>15. 这条线后来怎么走</h2>
        <p>把这篇放回时间线：2017 年它证明“低层端到端能飞”，之后的论文基本沿着三个问题往前走——<b>训练还要不要辅助控制器</b>、<b>仿真要建模到什么程度</b>、<b>遇到没见过的扰动怎么办</b>。下面五篇是这条线上最值得接着读的。</p>
        <div class="paper-table-wrap"><table class="paper-table compact" style="min-width:640px">
          <thead><tr><th>论文</th><th>它接着回答的问题</th><th>相对本文改了什么</th></tr></thead>
          <tbody>
            <tr><td><a href="#paper4">Sim-to-(Multi)-Real</a><br><span class="paper-note">Molchanov 2019 · IROS</span></td><td>辅助 PD 是必需的吗？仿真里该建模什么？</td><td>拿掉 PD、换三架不同尺寸的飞机，并把电机滞后、噪声、域随机化逐项消融。</td></tr>
            <tr><td><a href="#paper1">Learning to Fly in Seconds</a><br><span class="paper-note">Eschmann 2024 · RA-L</span></td><td>训练能不能从 25 分钟压到几分钟？</td><td>TD3 + 不对称 Actor–Critic，直接输出电机 RPM，训练在分钟级完成。</td></tr>
            <tr><td><a href="https://arxiv.org/abs/2205.06908" target="_blank" rel="noopener noreferrer">Neural-Fly ↗</a><br><span class="paper-note">O'Connell 2022 · Science Robotics</span></td><td>训练分布外的强风怎么办？</td><td>用少量真实飞行数据在线学一个低维适应项，让同一个策略在强风里保持跟踪。</td></tr>
            <tr><td><a href="https://arxiv.org/abs/2310.09053" target="_blank" rel="noopener noreferrer">DATT ↗</a><br><span class="paper-note">2023 · CoRL</span></td><td>能不能既稳又跟得准？</td><td>把目标从“稳定”换成“精确跟踪”，用元学习适应未知负载与风。</td></tr>
            <tr><td><a href="https://doi.org/10.1038/s41586-023-06419-4" target="_blank" rel="noopener noreferrer">Champion-level drone racing ↗</a><br><span class="paper-note">Kaufmann 2023 · Nature</span></td><td>端到端是唯一解吗？</td><td>把学习策略和基于模型的轨迹规划拼在一起，在真实赛道打败人类冠军。</td></tr>
          </tbody>
        </table></div>
        <p>顺着读的顺序建议：先看 <a href="#paper4">Molchanov 2019</a>（最近的一步，回答“脚手架要不要”），再看 <a href="#paper1">Learning to Fly in Seconds</a>（回答“训练能多快”），最后才是 Neural-Fly 与 DATT——那时你已经能分清“策略本身”和“在线适应层”各自在做什么。</p>
      </section>
      <section class="paper-section">
        <h2>16. 和课程内容怎么连起来</h2>
        <div class="paper-links">
          <a href="#c2">第 2 章 · 坐标系与姿态表示</a>
          <a href="#c6">第 6 章 · PX4 飞控软件</a>
          <a href="#c7">第 7 章 · 反馈控制与 PID</a>
          <a href="#c8">第 8 章 · 级联控制</a>
          <a href="#c10">第 10 章 · 状态反馈与 LQR</a>
          <a href="#c12">第 12 章 · 几何控制 SE(3)</a>
          <a href="#c18">第 18 章 · 论文里的数学物理</a>
        </div>
        <p>读这篇时最值得对照的两件事：<b>①</b> 第 8 章的级联结构在这里被整个绕过了，但第 1 节那张层级图告诉我们“绕过”具体绕过了哪几层；<b>②</b> 第 12 章的几何控制在 SE(3) 上设计控制器，这篇论文用旋转矩阵做输入，动机（避免双重覆盖、保持连续）是相通的。</p>
      </section>

      <section class="paper-section">
        <h2>17. 论文信息与资料</h2>
        <p>Jemin Hwangbo, Inkyu Sa, Roland Siegwart, Marco Hutter，<i>Control of a Quadrotor with Reinforcement Learning</i>，<i>IEEE Robotics and Automation Letters</i> 2(4):2096–2103，2017。</p>
        <div class="paper-links">
          <a href="https://arxiv.org/abs/1707.05110" target="_blank" rel="noopener noreferrer">arXiv:1707.05110 ↗</a>
          <a href="https://youtu.be/zIi4yHYJdJY" target="_blank" rel="noopener noreferrer">实验视频 ↗</a>
        </div>
        <p class="paper-note">本页论文插图来自 arXiv:1707.05110（原文 Fig. 1–8），版权归原作者与 IEEE，仅作带来源标注的教学引用；图注为本站翻译整理。条形图与占比图为按原文数字重绘。实验条件、数字与结论以原文为准。</p>
        <p><a href="#papers">← 返回论文精选</a></p>
      </section>`;
      K.controlLevels(el.querySelector('#paper3-control-levels'), {
        value: 'act',
        hint: '先选“CTBR”，再选“直接给电机”：观察位置、姿态、角速度环和电机分配何时交给外部控制器。本文输出的是四个推力（N），比 PX4 的 ActuatorMotors 还高一层换算，但控制链上同样绕过了这些环。'
      });
      K.paperLabAttitude(el.querySelector('#p2-lab-att'));
      K.paperLabPD(el.querySelector('#p2-lab-pd'));
      K.paperLabCost(el.querySelector('#p2-lab-cost'));
      K.paperLabTrust(el.querySelector('#p2-lab-trust'));
      K.paperLabFail(el.querySelector('#p2-lab-fail'));
      K.paperToc(el);
      K.texAll(el);
    } });
})();
