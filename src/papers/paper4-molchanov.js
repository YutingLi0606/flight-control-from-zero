/* Paper detail (#paper3): Molchanov, Chen, Hoenig, Preiss, Ayanian, Sukhatme (2019),
   Sim-to-(Multi)-Real: Transfer of Low-Level Robust Control Policies to Multiple Quadrotors, IROS 2019.
   Page grammar follows src/papers/learning-to-fly.js. All numbers are the paper's (Tables I-IV); figures are redrawn. */
(() => {
  K.addPaper({ id: 'paper4', num: '论文解读',
    description: 'PPO 训练的低层策略，不用任何辅助 PD，直接输出归一化推力；同一个网络迁移到 33 / 73 / 124 g 三架四旋翼，并系统拆解哪些仿真因素真正影响迁移。',
    title: 'Sim-to-(Multi)-Real: Transfer of Low-Level Robust Control Policies to Multiple Quadrotors',
    sub: '一个策略，三架不同尺寸的四旋翼：从仿真到多台真机',
    render(el) {
      el.classList.add('paper-body');
      el.innerHTML = `
      <p class="paper-kicker">论文精读 · Sim-to-Real / 域随机化 / 低层控制</p>
      <p class="lede">这篇 IROS 2019 用 PPO 在仿真里训练一个<b>低层策略</b>，<b>不用任何辅助 PD</b>，直接输出四个电机的归一化推力；然后把同一个网络拿到 <b>33 / 73 / 124 g</b> 三架真机上飞。它真正值钱的部分不是“能飞”，而是<b>逐项拆解</b>：电机滞后、传感器噪声、域随机化到底各自带来多少差别——结论有几条和直觉相反。</p>
      <div class="paper-callout"><b>一句话抓住全文：</b>把“能不能迁移”拆成可测量的小问题：状态用误差、动作用归一化推力、训练时补上滞后与噪声、随机化别开太大。结果是——<b>不建模电机滞后也能飞</b>（0.19 m 对 0.21 m），<b>随机化 20% 比全随机更好</b>，而<b>抛掷恢复</b>才是这套策略最明显的强项。</div>
      <div class="paper-flow method">
        <div><b>3 架</b><span>33 / 73 / 124 g，同一块 Crazyflie 2.0 主板、同一个策略。</span></div>
        <div><b>0.19 m</b><span>Crazyflie 八字轨迹平均误差；手调 Mellinger 0.11 m。</span></div>
        <div><b>80%</b><span>Crazyflie 上抛掷恢复率；中度姿态变化（≤35°）接近 100%。</span></div>
        <div><b>20%</b><span>围绕标称值的随机化幅度最优；全随机反而更差。</span></div>
      </div>
      <div id="paper-toc"></div>

      <div class="paper-part"><span>一</span>问题与设定</div>
      <section class="paper-section">
        <h2>1. 它和 Hwangbo 2017 差在哪</h2>
        <p>上一篇（<a href="#paper3">Hwangbo 2017</a>）已经证明“18 维状态 → 四个推力”能飞、能接抛掷。这篇论文接着回答三个更“工程”的问题：<b>①</b> 能不能<b>不要辅助 PD</b>，把稳定性和控制全部交给网络；<b>②</b> 同一个网络能不能跑<b>不同尺寸、不同推重比</b>的飞机；<b>③</b> 仿真里到底哪些因素决定了迁移成败。</p>
        <div class="paper-flow method">
          <div><b>无辅助 PD</b><span>网络直接输出归一化推力，没有外层稳定器兜底。</span></div>
          <div><b>一个网络三架机</b><span>跨度 33→124 g、推重比 1.9→2.7。</span></div>
          <div><b>逐项消融</b><span>代价项、电机滞后、噪声、随机化幅度，一样一样来。</span></div>
          <div><b>sim-to-sim 先过一遍</b><span>上真机前，先在 Gazebo + RotorS 里验证。</span></div>
        </div>
        <p>作者也把自己的定位写得很清楚：不比 Hwangbo 更“端到端”，而是<b>更系统</b>——把“仿真里该不该建模某个因素”变成一个可以用表格回答的问题。</p>
        <div id="paper4-control-levels"></div>
        <div class="paper-callout"><b>它在控制链的哪一层：</b>策略直接给出每个电机的归一化推力，位置、姿态、角速度环和混控<b>全部由网络承担</b>；但它输出的是 [0,1] 的推力指令、跑在 Crazyflie 固件上，和 PX4 的 <code>ActuatorMotors</code> 消息不是同一个接口。层级相近，不等于接口相同。</div>
        <p><a href="#c3">第 3 章 · 推力、力矩与混控 →</a> · <a href="#c6">第 6 章 · PX4 飞控软件 →</a></p>
      </section>

      <section class="paper-section">
        <h2>2. 状态用误差，动作用归一化推力</h2>
        <p><b>状态（18 维）：</b>位置误差 e<sub>p</sub>、世界系线速度误差 e<sub>v</sub>、机体系角速度误差 e<sub>ω</sub>，加上从机体到世界的旋转矩阵 R。注意它输入的是<b>误差</b>而不是绝对状态，所以执行时只要把坐标系平移一下，同一个策略就能当轨迹跟踪用——不需要为“跟踪”单独训练。</p>
        <div class="paper-symbols">
          <div><b>e<sub>p</sub></b> 位置误差，世界系，m</div>
          <div><b>e<sub>v</sub></b> 线速度误差，世界系，m/s</div>
          <div><b>e<sub>ω</sub></b> 角速度误差，机体系，rad/s</div>
          <div><b>R</b> 机体 → 世界的旋转矩阵（9 个数）</div>
          <div><b>a</b> 网络输出，4 维，近似零均值</div>
          <div><b>f̂</b> 归一化推力 ½(a+1) ∈ [0,1]⁴</div>
          <div><b>û</b> 归一化转速 √f̂</div>
          <div><b>f<sub>max</sub></b> 单桨最大推力 0.25·g·m·r<sub>t2w</sub></div>
        </div>
        <p><b>动作：</b>网络输出 a ∈ ℝ⁴，先仿射到 [0, 1]，再开方变成归一化转速：</p>
        <div class="formula">$$\\hat{f} = \\tfrac{1}{2}(a+1)\\in[0,1]^4,\\qquad \\hat{u}=\\sqrt{\\hat{f}} \\tag{6}$$</div>
        <div class="formula">$$f = f_{\\max}\\left(\\hat{u}^{\\prime}+\\epsilon^{u}\\right)^{2},\\qquad f_{\\max}=0.25\\,g\\,m\\,r_{t2w} \\tag{10,11}$$</div>
        <p>为什么用<b>归一化</b>推力，而不是直接输出牛顿？因为不同飞机的推重比不同：悬停时 f̂ = 1/r<sub>t2w</sub>，三架飞机分别是约 <b>0.53 / 0.50 / 0.37</b>。把输入尺度归一化之后，同一个网络的行为对不同推重比仍然“讲得通”，不需要任何系统辨识。这一步是“一个策略飞三架”的前提。</p>
        <p>为什么是 ½(a+1) 而不是 sigmoid？为了让动作分布<b>近似零均值、单位方差</b>——这对 PPO 的随机策略很重要。开方则是因为推力正比于转速平方。</p>
        <div id="p3-lab-thrust"></div>
        <figure class="paper-figure">
          <img src="assets/img/papers/paper4-molchanov/fig2.png" alt="广义四旋翼模型俯视图" loading="lazy">
          <figcaption><b>原文 Fig. 2</b> · 广义四旋翼模型的俯视图。5 个部件（baselink、payload、4 条臂、4 个电机、4 个旋翼）；始终假设 × 构型，机头朝 +X、左侧朝 +Y；电机从右前开始顺时针编号，右前电机逆时针转、产生推力 f<sub>1</sub>。</figcaption>
        </figure>
        <p>为什么死守 × 构型？因为 + 与 × 的电机—轴对应关系不同。<b>如果不告诉策略当前是哪种构型，一个网络不可能同时控制两种</b>——作者把这个限制明确写进了假设。这也是“低层策略”的真实代价：它把结构写死进了输入输出。</p>
        <div class="paper-table-wrap"><table class="paper-table" style="min-width:560px">
          <thead><tr><th>机型</th><th>重量</th><th>机身宽</th><th>桨半径</th><th>推重比</th><th>八字轨迹 e<sub>t</sub></th></tr></thead>
          <tbody>
            <tr><td>Crazyflie 2.0</td><td>33 g</td><td>65 mm</td><td>22 mm</td><td>1.9</td><td><b>0.19 m</b></td></tr>
            <tr><td>Small</td><td>73 g</td><td>85 mm</td><td>33 mm</td><td>2.0</td><td>0.21 m</td></tr>
            <tr><td>Medium</td><td>124 g</td><td>90 mm</td><td>35 mm</td><td>2.7</td><td>0.47 m</td></tr>
          </tbody>
        </table></div>
        <p>三架飞机用同一块 <b>STM32F405（168 MHz）</b>主板和同一套固件；论文给的 27 g 是原厂 Crazyflie 2.0 的重量，实验用的这架是 <b>33 g</b>。Medium 的输出转速被<b>人为限到 60%</b>，用来补偿它更高的推重比——这是人做的，不是策略学会的。</p>
      </section>

      <section class="paper-section">
        <h2>3. 动力学：四个推力、一个反扭矩、一个 × 构型</h2>
        <p>模型是标准的牛顿–欧拉方程，没有任何气动项：</p>
        <div class="formula">$$m\\ddot{\\mathbf{x}} = m\\mathbf{g} + \\mathbf{R}\\mathbf{F},\\qquad \\dot{\\boldsymbol{\\omega}} = I^{-1}\\left(\\boldsymbol{\\tau} - \\boldsymbol{\\omega}\\times I\\boldsymbol{\\omega}\\right),\\qquad \\dot{\\mathbf{R}} = [\\boldsymbol{\\omega}]_{\\times}\\mathbf{R} \\tag{1,2,3}$$</div>
        <p>总力矩分成两部分：推力产生的 τ<sub>th</sub>，以及四个桨正反转速度差产生的反扭矩 τ<sub>p</sub>：</p>
        <div class="formula">$$\\boldsymbol{\\tau}_p = r_{t2t}\\,[+1,-1,+1,-1]^{\\mathsf{T}}\\odot\\mathbf{f} \\tag{5}$$</div>
        <p>+1 表示逆时针、−1 表示顺时针。这一项是偏航动力学的来源，也是“四旋翼为什么能偏航”的答案——在第 3 章里讲过同一件事。</p>
        <p>数值上有个小细节值得学：用一阶欧拉积分，R 会漂出 SO(3)，所以他们<b>每 0.5 s 或正交性误差超过 0.01 时</b>重新正交化。用的不是 Gram–Schmidt，而是 SVD：R<sub>⊥</sub> = UV<sup>T</sup>，它是“离 R 最近的旋转矩阵”的精确解（Frobenius 范数下）。</p>
        <div class="paper-callout"><b>和课程对照：</b>这里的模型就是第 4 章的刚体动力学 + 第 3 章的混控矩阵，只是把混控“反向”写进了输入定义。<b>没有气动、没有电机动态的原始版本</b>，正是后面要补的两件事。</div>
      </section>

      <section class="paper-section">
        <h2>4. 执行器不是理想的：滞后与噪声</h2>
        <p>“电机转速瞬间跟随指令”这个假设，对人手动飞还行，对一个<b>没训练好的随机策略</b>就是灾难：网络会利用这个物理上不存在的性质，学出“指令一变推力就变”的坏习惯。所以他们加了两样东西。</p>
        <p><b>① 一阶滞后</b>（T 是 2% 调节时间，标称 0.15 s，且 T ≥ 4dt）：</p>
        <div class="formula">$$\\hat{u}'_t = \\frac{4\\,\\Delta t}{T}\\left(\\hat{u}_t - \\hat{u}'_{t-1}\\right) + \\hat{u}'_{t-1} \\tag{7}$$</div>
        <p><b>② 电机噪声</b>用离散 Ornstein–Uhlenbeck 过程：</p>
        <div class="formula">$$\\epsilon^{u}_t = \\epsilon^{u}_{t-1} + \\theta\\left(\\mu - \\epsilon^{u}_{t-1}\\right) + \\sigma\\,\\mathrm{N}(0,1) \\tag{9}$$</div>
        <figure class="paper-figure">
          <svg viewBox="0 0 680 220" role="img" aria-labelledby="p3-lag-title p3-lag-desc">
            <title id="p3-lag-title">电机一阶滞后响应</title><desc id="p3-lag-desc">阶跃指令下，理想电机立即到 1，实际电机按一阶指数逐渐跟随。</desc>
            <path d="M58 24V180H640" fill="none" stroke="var(--soft)" stroke-width="1.5"/>
            <g fill="var(--soft)" font-size="12">
              <text x="14" y="34">1</text><text x="14" y="174">0</text>
              <text x="58" y="202">0.0 s</text><text x="190" y="202">0.1</text><text x="320" y="202">0.2</text><text x="450" y="202">0.3</text><text x="580" y="202">0.4</text>
            </g>
            <path d="M60 176H110V44H636" fill="none" stroke="var(--bad)" stroke-width="2" stroke-dasharray="6 5"/>
            <path d="M60 176C88 176 98 150 120 116C150 70 185 48 240 44H636" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
            <text x="410" y="34" fill="var(--bad)" font-size="12">理想电机（瞬时）</text>
            <text x="250" y="72" fill="var(--accent)" font-size="12">实际转速 û′，T = 0.15 s</text>
            <text x="250" y="96" fill="var(--soft)" font-size="12">命令阶跃后，转速按一阶指数跟上</text>
          </svg>
          <figcaption>按原文式 (7) 重绘的一阶滞后示意（曲线形状为示意，不是实测数据）。T 定义为阶跃后误差收敛到 2% 以内的时间，标称 0.15 s。</figcaption>
        </figure>
        <div id="p3-lab-lag"></div>
        <p>传感器噪声也一并建模：位置、姿态、线速度用零均值高斯，陀螺用 Furrer 等人的模型，参数是拿“飞机静止在地面上”时的数据估的。也就是说，<b>噪声不是拍脑袋给的，是从静止数据里量的</b>——这一点在复现时最容易被忽略。</p>
        <div class="paper-caveat"><b>反直觉结论 #1：</b>不加电机滞后，策略照样能迁移。跟踪误差从 0.19 m 变成 <b>0.21 m</b>，只是更容易过冲。也就是说，“建模得更真”不是迁移成功的必要条件，但它让策略更温和、更可预测。仿真里加什么，不取决于“物理上有没有”，而取决于“不加的时候策略会不会学出坏习惯”。</div>
      </section>

      <section class="paper-section">
        <h2>5. 域的边界：随机化怎么开</h2>
        <p>训练时<b>每条轨迹</b>采样一组动力学参数。作者试了两种采样方式：<b>①</b> 围绕 Crazyflie 2.0 的标称值随机化（相信我们有大致正确的估计）；<b>②</b> 在给定上下限里采样（相信我们只知道边界）。第二种做法先采机身宽度 l<sub>body,w</sub>，其余几何参数按它推；质量由各部件密度算；惯量用平行轴定理。</p>
        <div class="paper-table-wrap"><table class="paper-table" style="min-width:620px">
          <thead><tr><th>变量</th><th>单位</th><th>标称值</th><th>全随机范围</th><th>它控制什么</th></tr></thead>
          <tbody>
            <tr><td>质量 m</td><td>kg</td><td>0.028</td><td>≤ 5</td><td>覆盖 33–124 g 的三架真机</td></tr>
            <tr><td>机身宽 l<sub>body,w</sub></td><td>m</td><td>0.065</td><td>U(0.05, 0.2)</td><td>其余几何参数由它推</td></tr>
            <tr><td>调节时间 T</td><td>s</td><td>0.15</td><td>U(0.1, 0.2)</td><td>电机滞后</td></tr>
            <tr><td>推重比 r<sub>t2w</sub></td><td>—</td><td>1.9</td><td>U(1.8, 2.5)</td><td>最大推力 f<sub>max</sub></td></tr>
            <tr><td>扭矩系数 r<sub>t2t</sub></td><td>s<sup>−2</sup></td><td>0.006</td><td>U(0.005, 0.02)</td><td>偏航反扭矩</td></tr>
          </tbody>
        </table></div>
        <p>注意范围：标称值附近做的“±10 / 20 / 30%”是<b>另一组实验</b>（Table IV 第 6–8 行），Table I 里的 U(·) 是“全随机”那一组（第 11 行）。这两组不能混着引用。</p>
      </section>

      <div class="paper-part"><span>二</span>方法：怎么训</div>
      <section class="paper-section">
        <h2>6. PPO 与代价函数</h2>
        <p>算法用 PPO（Garage 实现），网络 2×64 tanh，<b>不用任何辅助 PID/PD</b>。训练设置：每轮采 <b>40 条 7 s</b> 的仿真轨迹（约 4.7 分钟飞行），仿真里策略 <b>100 Hz</b>、动力学 <b>200 Hz</b>；多数策略训 <b>3000 轮</b>，带随机化的训 <b>6000 轮</b>；每个场景训 <b>5 个种子</b>，先按训练期平均位置误差选两个，再目视选更平滑的那个（作者自己承认这是主观指标）。</p>
        <p>代价函数比上一篇多了一项姿态角：</p>
        <div class="formula">$$c_t = \\left(\\lVert e_p\\rVert^{2} + \\alpha_v\\lVert e_v\\rVert^{2} + \\alpha_\\omega\\lVert e_\\omega\\rVert^{2} + \\alpha_a\\lVert a\\rVert^{2} + \\alpha_R\\cos^{-1}\\!\\frac{\\operatorname{Tr}R-1}{2}\\right)\\Delta t \\tag{14}$$</div>
        <p>α<sub>R</sub> 那一项就是“当前姿态与单位姿态之间的旋转角”。整篇论文最实用的部分，就是把这几个 α 挨个拧一遍，看仿真和真机分别怎么变。</p>
      </section>

      <section class="paper-section">
        <h2>7. 代价消融：αω 有一个很窄的窗口</h2>
        <p>固定 α<sub>a</sub> = 0.05，扫 α<sub>ω</sub>；表中的 e<sub>h</sub> 是悬停位置误差（m）、ē<sub>θ</sub> 是忽略偏航的姿态误差（度）、f<sub>o</sub> 是滚转/俯仰 FFT 里最显著的振荡频率（Hz）。</p>
        <div class="paper-table-wrap"><table class="paper-table compact" style="min-width:660px">
          <thead><tr><th rowspan="2">#</th><th rowspan="2">代价参数</th><th colspan="3">RotorS（仿真）</th><th colspan="3">Crazyflie（真机）</th></tr>
          <tr><th>e<sub>h</sub></th><th>ē<sub>θ</sub></th><th>f<sub>o</sub></th><th>e<sub>h</sub></th><th>ē<sub>θ</sub></th><th>f<sub>o</sub></th></tr></thead>
          <tbody>
            <tr><td>1</td><td>α<sub>ω</sub> 0.00，α<sub>a</sub> 0.05</td><td colspan="6">训练失败</td></tr>
            <tr><td>2</td><td>α<sub>ω</sub> 0.05，α<sub>a</sub> 0.05</td><td colspan="3">No Takeoff</td><td>0.14</td><td>3.52</td><td>1.0</td></tr>
            <tr class="ours"><td>3</td><td>α<sub>ω</sub> 0.10，α<sub>a</sub> 0.05（基线）</td><td>0.05</td><td>0.84</td><td>1.0</td><td><b>0.09</b></td><td>2.07</td><td>0.9</td></tr>
            <tr><td>4</td><td>α<sub>ω</sub> 0.25，α<sub>a</sub> 0.05</td><td>0.05</td><td>0.02</td><td>0.7</td><td>0.21</td><td>2.59</td><td>0.6</td></tr>
            <tr><td>5</td><td>α<sub>ω</sub> 0.50，α<sub>a</sub> 0.05</td><td>0.08</td><td>0.07</td><td>0.5</td><td>0.30</td><td>2.34</td><td>0.5</td></tr>
            <tr><td>6</td><td>α<sub>ω</sub> 1.00，α<sub>a</sub> 0.05</td><td colspan="6">训练失败</td></tr>
            <tr><td>7</td><td>+ α<sub>R</sub> 0.25</td><td>0.06</td><td>0.02</td><td>1.1</td><td>0.14</td><td>1.67</td><td>1.0</td></tr>
            <tr><td>8</td><td>+ α<sub>R</sub> 0.50</td><td><b>0.04</b></td><td><b>0.01</b></td><td>0.8</td><td>0.14</td><td><b>1.51</b></td><td>0.8</td></tr>
            <tr><td>9</td><td>α<sub>v</sub> 0.125（对照 Hwangbo 2017）</td><td>0.04</td><td>4.31</td><td>1.2</td><td>0.14</td><td>3.73</td><td>1.0</td></tr>
          </tbody>
        </table></div>
        <p>读这张表的三个要点：</p>
        <div id="p3-lab-alpha"></div>
        <ul>
          <li><b>α<sub>ω</sub> 有一个窗口：</b>0 会训练失败，1.0 也会失败，0.05 在仿真里直接“No Takeoff”；最后选 <b>0.1</b>，因为它在真机上的位置误差最小（0.09 m），而仿真里表现最好的 0.25 在真机上反而只有 0.21 m。<b>按仿真调参，会调错。</b></li>
          <li><b>加姿态项 α<sub>R</sub></b> 能改善角误差并稳住偏航，但真机位置误差略微变差（0.09 → 0.14 m）。这是“姿态可控”与“位置准”的取舍。</li>
          <li><b>加上线速度项 α<sub>v</sub></b>（也就是更接近上一篇的代价）并没有更好：参数更多、更难调，结果略差。所以本文最终用 <b>α<sub>ω</sub> = 0.1、α<sub>a</sub> = 0.05、α<sub>R</sub> = α<sub>v</sub> = 0</b>，比 Hwangbo 的代价还简单。</li>
        </ul>
      </section>

      <section class="paper-section">
        <h2>8. 先过一遍 sim-to-sim</h2>
        <p>上真机之前，策略先在 <b>Gazebo + RotorS</b> 里跑一遍。这一步不是仪式：Gazebo 用 ODE 物理引擎（不是他们自己实现的牛顿–欧拉积分），RotorS 建模了被他们忽略的阻力，还自带一批没有实物对应的机型。</p>
        <p>它的作用有两个：验证自己的仿真器没有写错；在没有实机的情况下先看策略在“更真的仿真”里会不会崩。<b>“sim-to-sim 先过，再 sim-to-real”</b>，是一个成本很低、但很多论文省略的步骤。</p>
      </section>

      <div class="paper-part"><span>三</span>结果：三架飞机上表现如何</div>
      <section class="paper-section">
        <h2>9. 跟踪：0.19 m 对 0.11 m</h2>
        <p>任务是一条 5.5 s 的八字：最高 1.6 m/s、5.4 m/s²、24° 滚转，包含起飞和降落。对照组是 Crazyswarm 里手调增益的 Mellinger 控制器。</p>
        <div class="paper-table-wrap"><table class="paper-table" style="min-width:600px">
          <thead><tr><th>控制器</th><th>平均位置误差</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td>Mellinger（默认增益）</td><td><b>0.11 m</b></td><td>手调非线性跟踪器，带积分记忆</td></tr>
            <tr><td>Mellinger（无记忆）</td><td>0.20 m</td><td>把积分项增益设零</td></tr>
            <tr><td>本文网络（T = 0.15 s）</td><td>0.19 m</td><td>没有专门训练跟踪</td></tr>
            <tr><td>网络（忽略电机滞后）</td><td>0.21 m</td><td>经常过冲</td></tr>
            <tr><td>网络（无传感器/电机噪声）</td><td>0.24 m</td><td>噪声建模略有帮助</td></tr>
          </tbody>
        </table></div>
        <p>结论要说得准确：<b>低层策略的强项是鲁棒，不是精度</b>。它和“无记忆”的 Mellinger 打平（0.19 对 0.20），但比完整的手调跟踪器差（0.19 对 0.11）。而且网络的位置误差标准差几乎是非线性控制器的<b>两倍</b>（0.11 对 0.06）。</p>
        <figure class="paper-figure">
          <img src="assets/img/papers/paper4-molchanov/fig3.png" alt="八字轨迹跟踪对比" loading="lazy">
          <figcaption><b>原文 Fig. 3</b> · Crazyflie 2.0 用不同控制器跟踪同一条八字轨迹（目标 5.5 s 一圈）。NN 与 Mellinger 的轨迹形状接近，差别在细节抖动与过冲。</figcaption>
        </figure>
        <div class="paper-caveat"><b>别把“competitive”读成“超越”：</b>作者的原话是“仍有竞争力的跟踪表现”，前提是<b>这个网络从没为跟踪训练过</b>。如果你要的是厘米级轨迹跟踪，这篇的结论反而支持“用经典控制器”。</div>
      </section>

      <section class="paper-section">
        <h2>10. 一个网络，三架飞机</h2>
        <p>同一个 Crazyflie 策略（Table IV 第 4 行）直接跑在三架飞机上：在 Crazyflie 上最好，在 Small 上也很好，在 <b>Medium 上位置误差明显变大（0.47 m）</b>——因为推重比从 1.9 跳到 2.7，而网络没见过这种“更猛”的执行器。</p>
        <div class="paper-table-wrap"><table class="paper-table compact" style="min-width:640px">
          <thead><tr><th rowspan="2">#</th><th rowspan="2">策略</th><th colspan="2">CF</th><th colspan="2">Small</th><th colspan="2">Medium</th></tr>
          <tr><th>ē<sub>θ</sub></th><th>e<sub>t</sub></th><th>ē<sub>θ</sub></th><th>e<sub>t</sub></th><th>ē<sub>θ</sub></th><th>e<sub>t</sub></th></tr></thead>
          <tbody>
            <tr><td>1</td><td>Mellinger</td><td>1.93</td><td>0.11</td><td>1.11</td><td>0.14</td><td>0.78</td><td><b>0.04</b></td></tr>
            <tr><td>2</td><td>Mellinger（无记忆）</td><td>3.68</td><td>0.20</td><td>1.23</td><td>0.16</td><td>5.53</td><td>0.07</td></tr>
            <tr><td>3</td><td>Mellinger（统一增益）</td><td>3.17</td><td>0.19</td><td>1.12</td><td>0.19</td><td>5.29</td><td>0.32</td></tr>
            <tr class="ours"><td>4</td><td>NN（Crazyflie 训练）</td><td>1.53</td><td>0.19</td><td>1.13</td><td>0.21</td><td>2.99</td><td>0.47</td></tr>
            <tr><td>5</td><td>NN（忽略电机滞后）</td><td>1.90</td><td>0.21</td><td>0.93</td><td>0.21</td><td>2.25</td><td>0.42</td></tr>
            <tr><td>7</td><td>NN（±20% 随机化）</td><td>1.53</td><td>0.20</td><td>1.12</td><td>0.21</td><td><b>1.67</b></td><td><b>0.33</b></td></tr>
            <tr><td>11</td><td>NN（全随机）</td><td>1.70</td><td>0.25</td><td>1.63</td><td>0.24</td><td>1.61</td><td>0.35</td></tr>
          </tbody>
        </table></div>
        <p class="paper-note">ē<sub>θ</sub> 是忽略偏航的姿态误差（度），e<sub>t</sub> 是八字轨迹平均位置误差（m）。原表还给出三架飞机的振荡频率 f<sub>o</sub>（都 ≤1.2 Hz），这里省略。</p>
        <p><b>两个值得注意的现象：</b>① 手调的 Mellinger 换到 Medium 上反而最好（0.04 m），但把增益“统一”到三架之后崩到 0.32 m——说明<b>经典控制器跨机型的瓶颈是调参，不是算法</b>；② 学习到的策略在三架上的振荡频率都 ≤1.2 Hz，而 Mellinger 的两个变体在某些机型上到 5–6 Hz，肉眼可见地抖。</p>
      </section>

      <section class="paper-section">
        <h2>11. 随机化到底值不值：20% 最好</h2>
        <p>这是在标称参数周围加随机化（±10% / ±20% / ±30%），以及“只随机推重比”和“全随机”的对照。纵轴是八字轨迹的平均位置误差，越低越好。</p>
        <figure class="paper-figure">
          <svg viewBox="0 0 680 300" role="img" aria-labelledby="p3-et-title p3-et-desc">
            <title id="p3-et-title">不同训练策略在三架飞机上的跟踪误差</title>
            <desc id="p3-et-desc">Mellinger 基线在 CF/Small/Medium 上为 0.11/0.14/0.04 米；Crazyflie 训练的网络为 0.19/0.21/0.47；±20% 随机化为 0.20/0.21/0.33；±30% 为 0.23/0.24/0.33；全随机为 0.25/0.24/0.35。</desc>
            <g stroke="var(--line)" stroke-width="1">
              <path d="M60 250H660"/><path d="M60 170H660" stroke-dasharray="3 4"/><path d="M60 90H660" stroke-dasharray="3 4"/>
            </g>
            <g fill="var(--soft)" font-size="11">
              <text x="46" y="254" text-anchor="end">0</text>
              <text x="46" y="174" text-anchor="end">0.2</text>
              <text x="46" y="94" text-anchor="end">0.4</text>
              <text x="60" y="272" text-anchor="middle">Mellinger</text>
              <text x="180" y="272" text-anchor="middle">NN 仅 CF</text>
              <text x="300" y="272" text-anchor="middle">NN ±20%</text>
              <text x="420" y="272" text-anchor="middle">NN ±30%</text>
              <text x="540" y="272" text-anchor="middle">NN 全随机</text>
            </g>
            <g>
              <rect x="72" y="206" width="22" height="44" rx="4" fill="var(--accent)"/><rect x="98" y="194" width="22" height="56" rx="4" fill="var(--warn)"/><rect x="124" y="234" width="22" height="16" rx="4" fill="var(--soft)"/>
              <rect x="192" y="174" width="22" height="76" rx="4" fill="var(--accent)"/><rect x="218" y="166" width="22" height="84" rx="4" fill="var(--warn)"/><rect x="244" y="62" width="22" height="188" rx="4" fill="var(--soft)"/>
              <rect x="312" y="170" width="22" height="80" rx="4" fill="var(--accent)"/><rect x="338" y="166" width="22" height="84" rx="4" fill="var(--warn)"/><rect x="364" y="118" width="22" height="132" rx="4" fill="var(--soft)"/>
              <rect x="432" y="158" width="22" height="92" rx="4" fill="var(--accent)"/><rect x="458" y="154" width="22" height="96" rx="4" fill="var(--warn)"/><rect x="484" y="118" width="22" height="132" rx="4" fill="var(--soft)"/>
              <rect x="552" y="150" width="22" height="100" rx="4" fill="var(--accent)"/><rect x="578" y="154" width="22" height="96" rx="4" fill="var(--warn)"/><rect x="604" y="110" width="22" height="140" rx="4" fill="var(--soft)"/>
            </g>
            <g font-size="11" fill="var(--ink)">
              <text x="124" y="52" text-anchor="middle">0.47</text>
              <text x="364" y="108" text-anchor="middle">0.33</text>
              <text x="484" y="108" text-anchor="middle">0.33</text>
            </g>
            <g font-size="11" fill="var(--soft)">
              <rect x="120" y="284" width="10" height="10" fill="var(--accent)"/><text x="136" y="293">CF</text>
              <rect x="176" y="284" width="10" height="10" fill="var(--warn)"/><text x="192" y="293">Small</text>
              <rect x="248" y="284" width="10" height="10" fill="var(--soft)"/><text x="264" y="293">Medium</text>
            </g>
          </svg>
          <figcaption>按原文 Table IV 的 e<sub>t</sub> 重绘：同一策略在三架飞机上的八字轨迹平均位置误差（m）。±20% 随机化把 Medium 从 0.47 拉到 0.33，代价是 Crazyflie / Small 基本没变（0.20 / 0.21）。</figcaption>
        </figure>
        <div id="p3-lab-rand"></div>
        <p>作者的结论有三层，每一层都值得抄下来：</p>
        <ul>
          <li><b>随机化有用，但要小：</b>±20% 最好；±10% 不够（CF 0.30、Medium 0.47），±30% 在 Small 上反而变差（ē<sub>θ</sub> 4.33°）。</li>
          <li><b>好处不只是“随机了推重比”：</b>只随机推重比（1.5–2.5 或 1.8–2.5）效果都不如 ±20% 的整组参数随机化。</li>
          <li><b>全随机最一致，但最不平庸地差：</b>三架都在 0.24–0.35 之间，没有短板也没有亮点。<b>“更鲁棒”和“更好”不是同一件事。</b></li>
        </ul>
        <div class="paper-caveat"><b>反直觉结论 #2：</b>随机化幅度不是越大越鲁棒。范围开太大，策略要为大量“永远不会遇到”的飞机留余量，反而在真实飞机上变钝。工程上的做法是：<b>先估一个大致正确的标称值，再在它周围开 20% 左右</b>。</div>
      </section>

      <section class="paper-section">
        <h2>12. 鲁棒性：抛掷、落地、和那个“home”偏航角</h2>
        <p>只拿 Crazyflie 训练的那个基线网络，在三架飞机上做重复抛掷。Mellinger 没有参加这项对比——它对偏离目标 0.5 m 以上的初始状态基本救不回来。</p>
        <div class="paper-flow method">
          <div><b>Crazyflie</b><span>全部抛掷恢复 80%；姿态变化 ≤35° 时接近 100%；落地后仍有一半以上能救回。</span></div>
          <div><b>Small / Medium</b><span>中度抛掷 ≥90% 恢复；更猛的平均约 50%。</span></div>
          <div><b>轻推</b><span>从悬停状态下轻推、拉扯，不会导致失败。</span></div>
          <div><b>初速度</b><span>训练时最大 1 m/s，实测常超过 3 m/s；最极端一次约 4 m/s。</span></div>
        </div>
        <figure class="paper-figure">
          <img src="assets/img/papers/paper4-molchanov/fig4.png" alt="抛掷恢复轨迹" loading="lazy">
          <figcaption><b>原文 Fig. 4</b> · 一次从随机抛掷中恢复的轨迹，初始线速度约 4 m/s。起飞点、姿态与落点都不在训练分布里。</figcaption>
        </figure>
        <p>还有两个“意外发现”。第一，<b>所有策略都学出了一个偏好的偏航角</b>——虽然代价里没有任何偏航项（只有角速度项），网络还是倾向于把机头对回某个“家”的方向。作者的解释是：如果永远朝同一个方向，就不必去推理 xy 平面内的旋转对称性。第二，策略能处理<b>远高于训练分布</b>的初速度、能从地面起飞（克服了近地面气流）、能从训练初始位置盒之外飞回来。</p>
        <div class="paper-callout"><b>这才是这篇论文最硬的结论：</b>泛化不是靠“见过所有情况”，而是靠输入表示（误差 + 旋转矩阵）和动作归一化把问题“摆正”，让分布外状态落在一个合理的邻域里。代价项调得再细，也换不来这一层。</div>
      </section>

      <div class="paper-part"><span>四</span>评价与延伸</div>
      <section class="paper-section">
        <h2>13. 贡献、边界与复现顺序</h2>
        <div class="paper-table-wrap"><table class="paper-table compact" style="min-width:660px">
          <thead><tr><th>论文主张</th><th>方法依据</th><th>实验依据</th></tr></thead>
          <tbody>
            <tr><td>无辅助 PD 也能训出稳定低层策略</td><td>网络直接输出归一化推力，PPO + 随机初始化</td><td>三架飞机悬停、跟踪、抛掷</td></tr>
            <tr><td>一个策略可跨机型</td><td>归一化推力 + 状态用误差 + 旋转矩阵</td><td>Table IV：33 / 73 / 124 g 全部能飞</td></tr>
            <tr><td>建模电机滞后与噪声只是“略有帮助”</td><td>Eq. (7)(9) 的一阶滞后与 OU 噪声</td><td>0.19 vs 0.21 m；无噪声 0.24 m</td></tr>
            <tr><td>随机化有用但要小</td><td>标称值周围 ±20% 采样</td><td>Medium 0.47→0.33；±30% 在 Small 上变差</td></tr>
            <tr><td>策略对分布外状态鲁棒</td><td>随机初始化 + 全姿态探索</td><td>抛掷 80–100%、落地后救回、&gt;3 m/s</td></tr>
          </tbody>
        </table></div>
        <ul>
          <li><b>贡献：</b>给出一个“无辅助控制器、跨三机型”的低层策略，并把 sim-to-real 的影响因素做成了可复用的实验表。</li>
          <li><b>边界：</b>没有做真实的系统辨识，三架飞机的参数仍是估的；结论只对 Crazyflie 系（同一块主板、同一套固件）成立。</li>
          <li><b>边界：</b>跟踪精度不如手调控制器，且方差更大；“competitive”是在“没有为跟踪训练过”的前提下说的。</li>
          <li><b>边界：</b>× 构型写死在输入输出里；+ 构型、破损电机、大重心偏移都不在范围内。</li>
          <li><b>边界：</b>Medium 的转速被人为限到 60%，这不是策略自己学出来的适配。</li>
        </ul>
        <p><b>复现顺序：</b>① 先把归一化推力与 × 构型的输入输出定义对齐；② 用 PPO 在无随机化、带噪声的仿真里训到能悬停；③ 加电机滞后与传感器噪声，确认不退化；④ 先过 Gazebo + RotorS；⑤ 上 Crazyflie，再依次换大飞机；⑥ 最后才开随机化，并只开到 ±20%。</p>
      </section>


      <section class="paper-section">
        <h2>14. 三条 sim-to-real 路线，和这篇的位置</h2>
        <p>把“缩小仿真与现实的差距”拆开看，其实只有三条路。这篇站在第二条上，而且用消融给出了它的边界。</p>
        <div class="paper-table-wrap"><table class="paper-table compact" style="min-width:640px">
          <thead><tr><th>路线</th><th>做法</th><th>代表工作</th><th>代价 / 风险</th></tr></thead>
          <tbody>
            <tr><td><b>① 把仿真做准</b></td><td>系统辨识、气动建模，让模型逼近真机</td><td>NeuroBEM、Neural-Fly 的建模部分</td><td>需要精密实验台；换机型要重做</td></tr>
            <tr class="ours"><td><b>② 域随机化</b></td><td>在参数分布上训练，让策略见多识广</td><td>本文、<a href="#paper1">Learning to Fly in Seconds</a></td><td>范围要小；策略变保守，精度换鲁棒</td></tr>
            <tr><td><b>③ 在线适应</b></td><td>用真实数据微调，或加一个自适应层</td><td>Neural-Fly、DATT、L1Quad</td><td>需要少量真实数据与安全保护</td></tr>
          </tbody>
        </table></div>
        <p>本文的实验其实给出了路线 ② 的两条边界：<b>随机化幅度不是越大越好</b>（±20% 最优，全随机更一致但更差）；<b>不建模电机滞后也能飞</b>（0.19 m 对 0.21 m），说明域随机化的收益是“让策略更温和”，而不是“不给就飞不起来”。</p>
        <div class="paper-flow method">
          <div><b>要抗扰、要安全</b><span>先走路线 ②：把范围开小，围绕一个大致正确的标称值。</span></div>
          <div><b>要精度</b><span>路线 ① 或 ③：要么把模型做准，要么让策略在线适应。</span></div>
          <div><b>换机型</b><span>先确认输入输出是归一化的，否则换一架飞机就要重训。</span></div>
          <div><b>上真机之前</b><span>先过一遍 sim-to-sim（第 8 节），成本很低。</span></div>
        </div>
        <p>如果想继续读：<a href="#paper3">Hwangbo 2017</a> 是这条线的起点；<a href="#paper1">Learning to Fly in Seconds</a> 把“无辅助 PD + 快速训练”做到极致；Neural-Fly 与 DATT 则分别把路线 ③ 用在抗风和精确跟踪上；如果你更想看“用模型而不是学习”的那条线，本站的 <a href="#paper2">Adaptive INDI</a> 正好是它的代表。</p>
      </section>
      <section class="paper-section">
        <h2>15. 和课程内容怎么连起来</h2>
        <div class="paper-links">
          <a href="#c3">第 3 章 · 推力、力矩与混控</a>
          <a href="#c4">第 4 章 · 四旋翼动力学</a>
          <a href="#c6">第 6 章 · PX4 飞控软件</a>
          <a href="#c7">第 7 章 · 反馈控制与 PID</a>
          <a href="#c15">第 15 章 · 增量与自适应</a>
          <a href="#c18">第 18 章 · 论文里的数学物理</a>
        </div>
        <p>和课程对照，有三处特别值得并排看：<b>①</b> 第 3 章的混控矩阵，在这里被网络“隐式”地学掉了；<b>②</b> 第 4 章的动力学，就是 Eq. (1)–(3)，只是加上了一阶执行器；<b>③</b> 第 15 章的 INDI/自适应，走的是另一条路——用在线辨识补模型误差，而这篇用<b>域随机化 + 归一化</b>把误差提前吃掉。两条路线的取舍，是第 18 章讨论的核心。</p>
      </section>

      <section class="paper-section">
        <h2>16. 论文信息与资料</h2>
        <p>Artem Molchanov*, Tao Chen*, Wolfgang Hönig, James A. Preiss, Nora Ayanian, Gaurav S. Sukhatme，<i>Sim-to-(Multi)-Real: Transfer of Low-Level Robust Control Policies to Multiple Quadrotors</i>，<i>IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)</i>，2019。（* 共同一作）</p>
        <div class="paper-links">
          <a href="https://arxiv.org/abs/1903.04628" target="_blank" rel="noopener noreferrer">arXiv:1903.04628 ↗</a>
          <a href="https://sites.google.com/view/sim-to-multi-quad" target="_blank" rel="noopener noreferrer">项目页与视频 ↗</a>
        </div>
        <p class="paper-note">本页论文插图来自 arXiv:1903.04628（原文 Fig. 2–4），版权归原作者与 IEEE，仅作带来源标注的教学引用；图注为本站翻译整理。条形图与滞后示意为按原文数据/公式重绘。表格数字取自原文 Table I、III、IV。</p>
        <p><a href="#papers">← 返回论文精选</a></p>
      </section>`;
      K.controlLevels(el.querySelector('#paper4-control-levels'), {
        value: 'act',
        hint: '这篇是“直接给电机”那一档：策略输出归一化推力，位置、姿态、角速度环和混控全部由网络承担。对照 Hwangbo 2017，注意两者输出分别是推力和归一化电机指令——层级相近，接口不同。'
      });
      K.paperLabThrust(el.querySelector('#p3-lab-thrust'));
      K.paperLabLag(el.querySelector('#p3-lab-lag'));
      K.paperLabAlpha(el.querySelector('#p3-lab-alpha'));
      K.paperLabRand(el.querySelector('#p3-lab-rand'));
      K.paperToc(el);
      K.texAll(el);
    } });
})();
