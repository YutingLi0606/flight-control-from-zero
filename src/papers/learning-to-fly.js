/* Learning to Fly in Seconds · 2024 IEEE RA-L
 * Drop-in replacement for the existing paper1 route.
 * All Figure / Table images reside in assets/img/papers/learning-to-fly/.
 */
(() => {
  'use strict';
  const L2F_CSS = `
.l2f{--ink:#163b43;--teal:#147f80;--orange:#d56f50;--paper:#f7f5ee;--border:#d9e4e0;--muted:#527177;color:var(--ink);font-family:Inter,"Noto Sans SC","PingFang SC","Microsoft Yahei",sans-serif;font-size:15px;line-height:1.84;max-width:1120px;margin:0 auto}
.l2f *{box-sizing:border-box}.l2f p{margin:10px 0 16px}.l2f strong,.l2f b{color:#103a42}.l2f .lead{font-size:clamp(16px,1.7vw,19px);max-width:850px;line-height:1.85}
.l2f .eyebrow{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.17em;color:var(--teal)}
.l2f .hero{padding:34px clamp(22px,4vw,54px) 30px;background:linear-gradient(127deg,#f5f7ef,#e9f2ee 67%,#faeadd);border:1px solid var(--border);border-radius:24px}
.l2f .hero h1{font-family:Georgia,"Noto Serif SC",serif;line-height:1.08;font-size:clamp(32px,5vw,54px);letter-spacing:-.03em;margin:9px 0;color:#123e46}
.l2f .hero h1 span{display:block;font-family:inherit;font-size:clamp(17px,2.2vw,24px);font-weight:500;letter-spacing:0;margin-top:14px}
.l2f .metadata{color:var(--muted);font-size:13px;margin-top:14px}.l2f .hero-fig{display:block;max-width:730px;width:100%;margin:12px auto 0;border:1px solid #e2e8e5;border-radius:12px;background:white}
.l2f .statgrid,.l2f .threecol,.l2f .twocol{display:grid;gap:14px}.l2f .statgrid{grid-template-columns:repeat(4,minmax(0,1fr));margin:20px 0 2px}.l2f .threecol{grid-template-columns:repeat(3,minmax(0,1fr))}.l2f .twocol{grid-template-columns:repeat(2,minmax(0,1fr))}
.l2f .stat{background:#fff;border:1px solid var(--border);border-radius:13px;padding:14px}.l2f .stat strong{font-size:24px;color:var(--teal);line-height:1.25;display:block}.l2f .stat span{font-size:12px;color:var(--muted)}
.l2f .nav{display:flex;flex-wrap:wrap;gap:7px;margin:18px 0 12px;padding:10px;border:1px solid var(--border);border-radius:14px;background:#f8faf8;position:sticky;top:6px;z-index:5;box-shadow:0 6px 22px #143c4610}
.l2f .nav button{font:inherit;font-weight:650;color:#2f636b;background:white;border:1px solid #d6e3df;border-radius:9px;padding:5px 11px;cursor:pointer;font-size:12px}.l2f .nav button:hover,.l2f .nav button:focus{outline:2px solid #a9dbcd;background:#ecf6f1}
.l2f section{scroll-margin-top:85px;padding:27px clamp(8px,1.2vw,16px) 21px;border-bottom:1px solid #dce8e3}
.l2f section h2{font-size:clamp(23px,3vw,30px);line-height:1.32;margin:5px 0 16px;color:#173d44;letter-spacing:-.018em}
.l2f section h3{font-size:19px;line-height:1.4;margin:25px 0 11px;color:#146b72}.l2f section h4{font-size:15px;margin:20px 0 8px;color:#183d44}
.l2f .secno{font-family:Georgia,serif;color:var(--orange);font-size:13px;display:block;letter-spacing:.12em}
.l2f .card{background:#fff;border:1px solid var(--border);border-radius:14px;padding:17px 18px;min-width:0}.l2f .card h4{margin:0 0 8px;font-size:16px}
.l2f .card p:last-child{margin-bottom:0}.l2f .card .mini{font-size:12px;color:var(--muted)}
.l2f .callout{padding:16px 19px;background:#ecf7f2;border-left:4px solid var(--teal);border-radius:8px;margin:17px 0}
.l2f .warning{background:#fff5ed;border-left-color:var(--orange)}.l2f .caption,.l2f figcaption{font-size:12px;line-height:1.55;color:#5e7679;margin:9px 2px 0}
.l2f figure{margin:18px 0 23px;padding:15px;border:1px solid var(--border);background:white;border-radius:15px}
.l2f figure a{display:block;cursor:zoom-in}.l2f figure img{width:100%;height:auto;object-fit:contain;display:block;margin:0 auto}
.l2f figure.narrow img{max-width:710px}.l2f .figure-pair{display:grid;grid-template-columns:1fr 1fr;gap:16px}.l2f .figure-pair figure{margin:5px 0 17px}
.l2f .diagram{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;border:1px dashed #a0c4bf;border-radius:14px;background:#f7fbf9;padding:18px;margin:16px 0}
.l2f .diagram .node{flex:1 1 120px;background:white;padding:12px;text-align:center;border:1px solid var(--border);border-radius:11px;min-width:130px}
.l2f .diagram .node strong{display:block;color:var(--teal)}.l2f .diagram .arrow{color:var(--orange);font-weight:900}
.l2f .td3-flow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin:16px 0 18px}
.l2f .td3-box{background:#fff;border:1px solid var(--border);border-radius:14px;padding:14px 14px 12px;position:relative;min-height:132px}
.l2f .td3-box strong{display:block;color:var(--teal);margin-bottom:5px;font-size:15px}
.l2f .td3-box .step{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.04em;color:#fff;background:var(--teal);border-radius:999px;padding:2px 8px;margin-bottom:7px}
.l2f .td3-box .tinyarrow{position:absolute;right:-12px;top:50%;transform:translateY(-50%);font-size:22px;color:var(--orange);font-weight:900}
.l2f .formula-steps{display:grid;gap:10px;margin:15px 0}
.l2f .formula-card{background:#fff;border:1px solid var(--border);border-radius:12px;padding:12px 14px}
.l2f .formula-card h5{margin:0 0 7px;font-size:14px;color:#145b62}
.l2f .formula-card .math{font-family:Georgia,"Times New Roman",serif;font-size:18px;line-height:1.8;color:#173d43;overflow-x:auto}
.l2f .formula-card p{font-size:13px;line-height:1.65;color:var(--muted);margin:6px 0 0}
.l2f .tablewrap{max-width:100%;overflow-x:auto;margin:16px 0 20px;border:1px solid var(--border);border-radius:12px;background:white}
.l2f table{width:100%;border-collapse:collapse;font-size:13px;line-height:1.6}.l2f th,.l2f td{padding:10px 12px;border-bottom:1px solid #e6eeeb;text-align:left;vertical-align:top}
.l2f th{background:#eaf4f0;color:#245963;font-weight:750;white-space:nowrap}.l2f tr:last-child td{border-bottom:0}.l2f tbody tr:nth-child(even){background:#fafcfb}.l2f tbody tr.ours{background:#e1f4ee;font-weight:700}
.l2f table.compact th,.l2f table.compact td{padding:7px 9px}.l2f table.scrollwide{min-width:790px}.l2f .muted{color:var(--muted)}.l2f .tiny{font-size:12px}
.l2f .equation{background:#173d43;color:#fff;border-radius:12px;padding:16px 18px;margin:15px 0;overflow-x:auto;white-space:normal;font-family:Georgia,"Times New Roman",serif;font-size:clamp(14px,1.6vw,19px);line-height:2}
.l2f .equation .eqline{display:block}.l2f .equation small{font:12px/1.5 Inter,"Noto Sans SC",sans-serif;color:#addbd3;display:block;margin-top:5px}
.l2f .tag{display:inline-block;border:1px solid #c1ded6;background:#ecf7f2;color:#2a6f70;font-weight:700;font-size:11px;letter-spacing:.025em;padding:2px 9px;border-radius:99px;margin:2px 4px 2px 0}
.l2f .tag.orange{color:#a85a39;background:#fff1e7;border-color:#f0d2c1}
.l2f ul,.l2f ol{padding-left:23px}.l2f li{margin-bottom:8px}.l2f .anchors a,.l2f a{color:#147a81;text-decoration-color:#8bc7be;text-underline-offset:3px}.l2f details{border:1px solid var(--border);border-radius:11px;background:#fff;padding:12px 15px;margin:10px 0}
.l2f summary{cursor:pointer;font-weight:750;color:#145b62}.l2f details[open]{background:#f9fcfb}
.l2f .footer{padding:22px 12px 18px;color:var(--muted);font-size:12px}
.l2f .axis{display:grid;grid-template-columns:155px 1fr;gap:12px;background:#fff;border:1px solid var(--border);border-radius:13px;padding:16px;margin:12px 0}
.l2f .axis strong{display:block;color:var(--teal)}.l2f .axis .num{font:700 24px Georgia,serif;color:var(--orange)}
.l2f .sourcepill{font-size:11px;letter-spacing:.04em;color:#607b7f;font-weight:600}
.l2f .refnotes{font-size:12px;color:var(--muted);line-height:1.65}

/* TD3 v3 training-graph and accessible formula layouts */
.l2f .td3-defs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;margin:16px 0 22px}
.l2f .td3-defs>div{border:1px solid #d5e7e1;border-radius:11px;background:#f8fbfa;padding:10px 11px;min-width:0}
.l2f .td3-defs b{font-size:15px;display:block;color:#166c73}.l2f .td3-defs small{display:block;font-size:11px;color:#57767a;line-height:1.5;margin-top:3px}
.l2f .td3-interact{display:flex;align-items:stretch;gap:8px;margin:13px 0 9px}.l2f .td3-interact>span{flex:1;min-width:0;background:#fff;border:1px solid #d5e5e1;border-radius:11px;padding:12px 9px;line-height:1.4}
.l2f .td3-interact b{display:block;color:#166e72;font-size:13px}.l2f .td3-interact small{font-size:11px;color:#57767a;display:block;margin-top:6px;line-height:1.45}.l2f .td3-interact i{font-size:23px;font-style:normal;align-self:center;color:#d77b51}
.l2f .td3-architecture{padding:13px 12px;margin:12px 0 20px;background:#fff}.l2f .td3-svg-scroll{overflow-x:auto;max-width:100%;border-radius:11px}.l2f .td3-svg-scroll svg{display:block;min-width:840px;width:100%;height:auto;background:white}
.l2f .td3-svg-scroll svg text{font-family:Inter,"Noto Sans SC","PingFang SC",sans-serif;text-anchor:middle;fill:#264c56}
.l2f .td3-svg-scroll svg .td3-svg-section{font-weight:800;fill:#196f72;text-anchor:start;font-size:19px}.l2f .td3-svg-scroll svg .td3-svg-section.orange{fill:#a45a37}
.l2f .td3-svg-scroll svg .td3-svg-sub{text-anchor:start;font-size:14px;fill:#446e76;font-weight:700}.l2f .td3-svg-scroll svg .td3-svg-label{font-size:14px;font-weight:720}
.l2f .td3-svg-scroll svg .td3-svg-code{font-family:Georgia,"Times New Roman",serif;font-size:16px;font-weight:700;fill:#1a656a}
.l2f .td3-svg-scroll svg .td3-svg-small{font-size:12px;fill:#6c7779}.l2f .td3-svg-scroll svg .td3-svg-hint{font-size:12px;fill:#7953a3}
.l2f .td3-svg-scroll svg .td3-svg-arrowlabel{font-size:13px;font-weight:700;fill:#8164ad}.l2f .td3-svg-scroll svg .td3-svg-note{text-anchor:start;font-size:13px;fill:#a05f37}
.l2f .td3-svg-node{fill:#fff;stroke:#bfd7d2;stroke-width:1.6}.l2f .td3-svg-actor{fill:#e0f2ef;stroke:#259395;stroke-width:2}.l2f .td3-svg-critic{fill:#e8f5f1;stroke:#46a4a0;stroke-width:1.8}
.l2f .td3-svg-good{fill:#e9f4fd;stroke:#8cbbd0;stroke-width:1.7}.l2f .td3-svg-error{fill:#f9eef2;stroke:#b87b95;stroke-width:1.7;stroke-dasharray:6 4}
.l2f .td3-svg-target{fill:#fff2e8;stroke:#db9d77;stroke-width:1.9}.l2f .td3-svg-y{fill:#fce3d2;stroke:#cb8156;stroke-width:1.8}
.l2f .td3-svg-teal-line path{fill:none;stroke:#258d90;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;marker-end:url(#td3v3-arrow-teal)}
.l2f .td3-svg-orange-line path,.l2f .td3-svg-orange-path{fill:none;stroke:#d77b51;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;marker-end:url(#td3v3-arrow-orange)}
.l2f .td3-svg-purple-path{fill:none;stroke:#8771b1;stroke-width:2.8;stroke-dasharray:8 6;stroke-linecap:round;marker-end:url(#td3v3-arrow-purple)}
.l2f .td3-key-tricks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:18px 0}.l2f .td3-key-tricks .card h4{margin:7px 0 8px}.l2f .td3-key-tricks p{font-size:13px;line-height:1.7}
.l2f .td3-formula-steps .formula-card{border-left:3px solid #1d898a;padding:17px 19px}.l2f .td3-formula-steps .formula-card:nth-child(2){border-left-color:#d77b51}.l2f .td3-formula-steps .formula-card:nth-child(3){border-left-color:#8771b1}.l2f .td3-formula-steps .formula-card:nth-child(4){border-left-color:#4f93bb}
.l2f .td3-formula-steps .formula-card h5{font-size:15px;color:#245963;display:flex;align-items:baseline;gap:9px;margin:0 0 8px}
.l2f .td3-fnum{display:inline-flex;align-items:center;justify-content:center;border-radius:99px;background:#e2f0ed;color:#166b71;min-width:23px;height:23px;font-size:12px;font-weight:800;flex:none}
.l2f .td3-formula-steps .formula-card .math{font-size:clamp(15px,1.8vw,20px);padding:9px 2px;line-height:1.9;white-space:nowrap;overflow-x:auto;max-width:100%}
.l2f .td3-formula-steps .formula-card p{font-size:13px;line-height:1.85}
@media(max-width:840px){.l2f .td3-defs{grid-template-columns:repeat(3,minmax(0,1fr))}.l2f .td3-key-tricks{grid-template-columns:1fr}}
@media(max-width:600px){.l2f .td3-defs{grid-template-columns:repeat(2,minmax(0,1fr))}.l2f .td3-interact{display:grid;grid-template-columns:1fr 1fr;gap:7px}.l2f .td3-interact i{display:none}.l2f .td3-formula-steps .formula-card{padding:14px 11px}}

@media(max-width:840px){.l2f .statgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.l2f .threecol{grid-template-columns:1fr}.l2f .figure-pair{grid-template-columns:1fr}.l2f .nav{top:0}.l2f .nav button{padding:5px 8px}.l2f .twocol{grid-template-columns:1fr}}
@media(max-width:560px){.l2f .hero{padding:24px 17px}.l2f section{padding:25px 3px 18px}.l2f .stat strong{font-size:19px}.l2f .diagram{display:block}.l2f .diagram .node{margin:8px 0}.l2f .diagram .arrow{display:block;text-align:center;transform:rotate(90deg)}.l2f .axis{grid-template-columns:1fr}.l2f table{font-size:12px}.l2f .nav{max-height:116px;overflow:auto}}

/* v4 · Word feedback: four research highlights, transparent research question, explicit flatness taxonomy */
.l2f .stat{display:flex;flex-direction:column;min-height:186px;gap:5px;background:linear-gradient(155deg,#fff 68%,#f5faf7)}
.l2f .stat .stat-kicker{font-size:10px;letter-spacing:.09em;font-weight:800;color:#7e928c;text-transform:uppercase}
.l2f .stat strong{font-size:clamp(21px,2.45vw,31px);white-space:nowrap;margin-top:3px}
.l2f .stat b{font-size:14px;line-height:1.45;color:#153f47}
.l2f .stat .stat-note{font-size:12px;line-height:1.65;color:#5a777b;margin-top:4px}
.l2f .intro-sequence{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:16px 0 0;font-size:12px;font-weight:700;color:#245c62}
.l2f .intro-sequence span{background:#fff9f1;border:1px solid #ead9bd;border-radius:99px;padding:4px 12px}
.l2f .intro-sequence i{font-style:normal;color:#c58159}
.l2f .reason-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:17px 0}
.l2f .reason-grid .card{border-top:3px solid #5baca4}
.l2f .reason-grid .card:nth-child(2){border-top-color:#d99970}
.l2f .reason-grid .card p{font-size:14px;line-height:1.8}
.l2f .inline-key{font-weight:800;color:#126e74}
.l2f .process-strip{display:flex;flex-wrap:wrap;align-items:stretch;gap:8px;margin:15px 0 18px}
.l2f .process-strip .segment{flex:1 1 125px;min-width:0;border:1px solid #cdded9;border-radius:12px;padding:12px 11px;background:#f8fbf9;text-align:center}
.l2f .process-strip .segment b{display:block;font-size:14px;color:#206f77}
.l2f .process-strip .segment small{display:block;font-size:11px;line-height:1.6;color:#607c80;margin-top:5px}
.l2f .process-strip .go{font-size:19px;align-self:center;color:#c6815d;font-weight:900}
.l2f .challenge-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:17px 0}
.l2f .challenge-grid .card h4{color:#286a6e}
.l2f .challenge-grid .card p{font-size:13px;line-height:1.8}
.l2f .answer-map{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;margin:18px 0}
.l2f .answer-map .card{background:#f7faf8}
.l2f .answer-map .card h4{color:#14797c;margin:0 0 8px}
.l2f .answer-map .card p{font-size:13px;line-height:1.75}
.l2f .flatness-definition{border:1px solid #cde3de;border-radius:15px;background:#f6fbf8;padding:18px 20px;margin:14px 0 18px}
.l2f .flatness-definition p{font-size:14px;line-height:1.85}
.l2f .flatness-definition .flat-formula{padding:12px 14px;background:white;border:1px solid #dbe8e4;border-radius:9px;overflow-x:auto;color:#1a6469;font-family:Georgia,'Times New Roman',serif;font-size:18px;line-height:1.9;white-space:nowrap;margin:10px 0}
.l2f .flatness-definition .flat-formula small{display:block;font-size:12px;font-family:Inter,'Noto Sans SC',sans-serif;color:#637c7b;white-space:normal;line-height:1.7}
.l2f .flatness-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px;margin:15px 0}
.l2f .flatness-steps .card{background:#fbfdfa;padding:13px 14px}
.l2f .flatness-steps .tag{margin-bottom:5px}
.l2f .flatness-steps .card h4{font-size:14px;color:#1b7278;margin:5px 0 7px}
.l2f .flatness-steps .card p{font-size:12px;line-height:1.75}
.l2f .taxonomy-table{min-width:830px}
.l2f .taxonomy-table th:nth-child(1){width:75px}
.l2f .taxonomy-table td:nth-child(1){font-family:Georgia,serif;font-size:17px;color:#ca7951;font-weight:700;white-space:nowrap}
.l2f .taxonomy-table td:nth-child(2){min-width:190px}
.l2f .taxonomy-table td:nth-child(3){min-width:195px}
.l2f .taxonomy-table tr.detail-row td{background:#f4f9f7}
.l2f .taxonomy-table tr.ours td{background:#dbf1e9}
.l2f .taxonomy-table .rowhint{display:block;font-size:11px;color:#6b8587;margin-top:5px;line-height:1.5}
.l2f .comparison-note{border-left:3px solid #d18f67;background:#fff8f1;padding:14px 16px;border-radius:8px;margin:17px 0}
.l2f .math-inline{display:inline-block;padding:0 6px;border-radius:6px;background:#eef7f4;border:1px solid #d9e9e4;color:#145e65;font-family:Georgia,'Times New Roman',serif;font-size:.98em;line-height:1.45}
/* Compact, equal-height taxonomy comparison (3.2 only). */
.l2f .taxonomy-layout{display:grid;grid-template-columns:minmax(0,2.45fr) minmax(220px,1fr);gap:14px;align-items:stretch;margin:14px 0 18px}
.l2f .taxonomy-layout .tablewrap{margin:0;min-width:0}
.l2f .taxonomy-layout .taxonomy-table{min-width:0;table-layout:fixed;font-size:12px;line-height:1.6}
.l2f .taxonomy-layout .taxonomy-table th{white-space:normal}
.l2f .taxonomy-layout .taxonomy-table th,.l2f .taxonomy-layout .taxonomy-table td{padding:8px 9px;overflow-wrap:anywhere}
.l2f .taxonomy-layout .taxonomy-table th:nth-child(1){width:8%}
.l2f .taxonomy-layout .taxonomy-table th:nth-child(2){width:30%}
.l2f .taxonomy-layout .taxonomy-table th:nth-child(3){width:24%}
.l2f .taxonomy-layout .taxonomy-table th:nth-child(4){width:38%}
.l2f .taxonomy-layout .taxonomy-table td:nth-child(2),.l2f .taxonomy-layout .taxonomy-table td:nth-child(3){min-width:0}
.l2f .taxonomy-layout .taxonomy-table .math-inline{max-width:100%;white-space:normal}
.l2f .taxonomy-side{display:flex;flex-direction:column;min-width:0;background:#f8fbfa;border:1px solid #d6e7e2;border-radius:12px;padding:12px;position:static}
.l2f .taxonomy-side h4{margin:0 0 12px;color:#165f67;font-size:14px;text-align:center;line-height:1.45}
.l2f .px4-flow{flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:20px;min-height:0}
.l2f .px4-stage{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;background:#fff;border:1px solid #d9e7e3;border-radius:9px;padding:10px 6px;gap:4px}
.l2f .px4-stage .lv{display:inline-block;font-size:10px;line-height:1.25;font-weight:800;color:#146f76;background:#e9f5f1;border:1px solid #cfe5df;border-radius:999px;padding:2px 7px}
.l2f .px4-stage h5{margin:0;color:#163d44;font-size:13px;line-height:1.45;font-weight:750}
.l2f .px4-stage .ctrl{font-size:11px;line-height:1.45;color:#9a5d3f}
.l2f .px4-stage code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px;color:#28656a;overflow-wrap:anywhere}
.l2f .px4-stage .flow-symbol{font-size:11px;line-height:1.45;color:#58767a}
.l2f .px4-stage.flow-ours{background:#dbf1e9;border-color:#91c8b5}
.l2f .px4-connector{flex:1;min-height:18px;position:relative;display:flex;justify-content:center;align-items:stretch;margin:-15px 0}
.l2f .px4-connector::before{content:'';width:1.5px;background:#d79977}
.l2f .px4-connector::after{content:'';position:absolute;left:50%;bottom:0;width:7px;height:7px;border-right:1.5px solid #c67a52;border-bottom:1.5px solid #c67a52;transform:translate(-50%,0) rotate(45deg)}
.l2f .taxonomy-linknote{font-size:11px;line-height:1.5;color:#5c787d;text-align:center;margin-top:12px}
@media(max-width:840px){.l2f .taxonomy-layout{grid-template-columns:1fr}.l2f .taxonomy-layout .taxonomy-table{min-width:830px;table-layout:auto}.l2f .taxonomy-layout .taxonomy-table th{white-space:nowrap}.l2f .px4-flow{gap:18px}.l2f .px4-connector{flex:none;height:18px;margin:-13px 0}.l2f .taxonomy-side{padding:12px}}


@media(max-width:840px){.l2f .flatness-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.l2f .challenge-grid{grid-template-columns:1fr}}
@media(max-width:600px){.l2f .reason-grid,.l2f .answer-map{grid-template-columns:1fr}.l2f .stat{min-height:0}.l2f .stat strong{font-size:23px}.l2f .flatness-definition{padding:13px 12px}.l2f .flatness-steps{grid-template-columns:1fr 1fr}.l2f .process-strip .go{display:none}}

/* TD3 v4 · indexed transitions, separate training paths and timing */
.l2f .td3v4-teal,.l2f .td3v4-orange,.l2f .td3v4-purple{fill:none;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}
.l2f .td3v4-teal{stroke:#258d90;marker-end:url(#td3v4-teal)}
.l2f .td3v4-orange{stroke:#d77b51;marker-end:url(#td3v4-orange)}
.l2f .td3v4-purple{stroke:#8771b1;stroke-dasharray:6 5;marker-end:url(#td3v4-purple)}
.l2f .td3-v4 .td3-svg-scroll svg{min-width:960px}
.l2f .td3-v4 .td3-svg-label{font-size:13px}
.l2f .td3-v4 .td3-svg-code{font-size:15px}
.l2f .td3-v4 .td3-svg-section{font-size:18px}
.l2f .td3-v4 .td3-legend{display:flex;flex-wrap:wrap;gap:8px 20px;margin:12px 3px 3px;font-size:12px;color:var(--muted)}
.l2f .td3-v4 .td3-legend span::before{content:'';display:inline-block;width:21px;vertical-align:middle;margin-right:6px;border-top:3px solid #258d90}
.l2f .td3-v4 .td3-legend .orange::before{border-color:#d77b51}
.l2f .td3-v4 .td3-legend .purple::before{border-color:#8771b1;border-top-style:dashed}
.l2f .td3-v4 .td3-timing th:not(:first-child),.l2f .td3-v4 .td3-timing td:not(:first-child){text-align:center}
.l2f .td3-v4 .td3-timing .on{background:#e1f2eb;color:#146b72;font-weight:800}
.l2f .td3-v4 .td3-timing .off{color:#899b9c}
.l2f .td3-v4 .td3-code{white-space:pre;overflow-x:auto;background:#173d43;color:#e6f5ee;padding:16px;border-radius:12px;font:12px/1.75 ui-monospace,SFMono-Regular,Consolas,monospace}
.l2f .td3-v4 .td3-example{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0}
.l2f .td3-v4 .td3-example .card{padding:12px 14px}
.l2f .td3-v4 .td3-example strong{display:block;font-size:22px;color:var(--teal)}
@media(max-width:600px){.l2f .td3-v4 .td3-example{grid-template-columns:1fr}}

/* Readability refinements: headline hierarchy, stat overflow and dynamics equations. */
.l2f .hero .stat{min-width:0}
.l2f .hero .stat strong{white-space:normal;overflow-wrap:anywhere;max-width:100%;line-height:1.22}
.l2f .hero .stat strong .stat-unit{display:block;font-family:inherit;font-size:clamp(12px,1.3vw,16px);font-weight:650;line-height:1.4;color:#49646c;margin-top:3px}
.l2f .hero .stat-speed strong{font-size:clamp(19px,2.1vw,27px);letter-spacing:-.025em}
.l2f section h2{color:#172b3b}
.l2f section h3{color:#263e53}
.l2f section h4{color:#344653}
.l2f .challenge-grid .card h4,.l2f .answer-map .card h4,.l2f .flatness-steps .card h4{color:#344653}
.l2f .taxonomy-side h4,.l2f .formula-card h5,.l2f .td3-formula-steps .formula-card h5{color:#334e60}
.l2f .quaternion-inline{font-family:Georgia,'Times New Roman',serif;white-space:normal;overflow-wrap:anywhere;color:#244858}
.l2f .dynamics-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:14px 0}
.l2f .dynamics-card{min-width:0;background:#fff;border:1px solid var(--border);border-radius:12px;padding:13px 14px}
.l2f .dynamics-card h4{margin:0 0 9px;color:#263e53;font-size:15px}
.l2f .dynamics-card .equation{margin:0 0 9px;padding:11px 12px;font-size:clamp(14px,1.45vw,17px);line-height:1.9}
.l2f .dynamics-card .eqline{white-space:nowrap}
.l2f .dynamics-card p{font-size:12px;line-height:1.7;margin:6px 0;color:#52666d}
.l2f .dynamics-card p:last-child{margin-bottom:0}
.l2f .dynamics-card .frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;margin:0 .1em}
.l2f .dynamics-card .frac>span:first-child{border-bottom:1px solid currentColor;padding:0 .18em .12em}
.l2f .dynamics-card .frac>span:last-child{padding:.1em .18em 0}
.l2f .dynamics-card .eqline b{color:inherit}
@media(max-width:650px){.l2f .dynamics-grid{grid-template-columns:1fr}}

/* Course integration: keep the supplied light article design scoped to this route. */
.lesson.l2f-page { max-width: 1120px; }
.lesson.l2f-page > .eyebrow, .lesson.l2f-page > h1 { display: none; }
.l2f { width:100%; min-width:0; background:var(--paper); padding:clamp(10px,2vw,24px); border-radius:20px; color-scheme:light;
  --bg:#f7f5ee; --panel:#fff; --soft:#527177; --line:#d9e4e0; --grid:#eaf4f0;
  --accent:#147f80; --tint:#ecf7f2; --warn:#a85a39; --warnbg:#fff5ed; --ok:#2e8452; --bad:#c2433a; }
.l2f .hero { display:block; }
.l2f .nav { height:auto; width:auto; border-right:1px solid var(--border); overflow-y:visible; }
.l2f section h2 { display:block; }
.l2f section h2::before { content:none; }
.l2f .card { display:block; }
.l2f .card:hover { transform:none; box-shadow:none; border-color:var(--border); }
.l2f .formula-card { min-width:0; }
@media(max-width:560px){.l2f .nav{overflow:auto}.l2f section{scroll-margin-top:135px}}
`;
  if (!document.getElementById('l2f-paper1-style')) {
    const style = document.createElement('style');
    style.id = 'l2f-paper1-style';
    style.textContent = L2F_CSS;
    document.head.appendChild(style);
  }

  K.addPaper({
    id: 'paper1',
    num: '论文解读',
    title: 'Learning to Fly in Seconds',
    sub: '端到端 RPM 控制｜18 秒训练｜开源高速仿真｜50 次种子验证',
    description: '2024 IEEE RA-L：四个核心贡献、RPM 端到端控制的动机与难点、微分平坦性、完整 taxonomy、TD3/AAC 与真机结果。',
    render(el) {
      el.classList.add('paper-body');
      el.closest('.lesson')?.classList.add('l2f-page');
      el.innerHTML = `
<div class="l2f">
  <header class="hero">
    <div class="eyebrow">Paper briefing · IEEE RA-L 2024 · Reinforcement Learning / Sim-to-Real</div>
    <h1>Learning to Fly in Seconds<span>从状态观测到四电机 RPM：把强化学习真正接到电机控制端</span></h1>
    <p class="metadata">Jonas Eschmann · Dario Albani · Giuseppe Loianno｜IEEE Robotics and Automation Letters 9(7), 6336–6343 (2024)</p>
    <p class="lead">这篇论文要回答一个直观却很难的问题：<b>能不能不用传统的位置→姿态→角速度级联控制器，让一个小型神经网络直接给四个电机下达目标转速，并且只用很短的仿真训练，就让真实 Crazyflie 飞起来？</b>作者不仅提出训练方案，也公开了高速动力学仿真器，并用多随机种子和真机实验检验效果。</p>
    <div class="intro-sequence" aria-label="报告主线"><span>为什么要直接控制 RPM？</span><i>→</i><span>为什么这么难？</span><i>→</i><span>如何 18 秒训练？</span><i>→</i><span>实机是否可靠？</span></div>
    <figure class="narrow"><a href="assets/img/papers/learning-to-fly/graphical-abstract.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/graphical-abstract.png" alt="论文首页概览：端到端 RPM 训练、仿真与真实 Crazyflie 部署" loading="lazy"></a><figcaption>论文首页 Graphical Abstract（第 1 页，原图）。这里的端到端是指<b>状态观测 → RPM 指令</b>，不表示从原始图像直接到电机控制。</figcaption></figure>
    <h3 style="font-size:15px;color:#263e53;margin:19px 0 10px">先记住论文的四项亮点</h3>
    <div class="statgrid" aria-label="论文四项核心亮点">
      <div class="stat"><span class="stat-kicker">01 / 端到端电机控制</span><strong>4 × RPM</strong><b>Actor 直接输出四个电机的目标转速</b><span class="stat-note">不借用传统级联控制器来完成姿态环、角速度环与电机分配；对应 Fig. 1 的 5.1 层。</span></div>
      <div class="stat"><span class="stat-kicker">02 / 极短训练时间</span><strong>18 s</strong><b>约 30 万次环境交互即学会较可靠地飞行</b><span class="stat-note">2020 MacBook Pro 上的仿真 RL 训练墙钟时间；不是实机在线学习时间。</span></div>
      <div class="stat stat-speed"><span class="stat-kicker">03 / 开源高速仿真</span><strong>≈12.84 亿</strong><b>公开轻量级多旋翼动力学仿真器与训练代码</b><span class="stat-note">独立 GPU 基准：约 12.84 亿动力学步/秒，按 100 Hz 换算；不等于 RL 训练吞吐。</span></div>
      <div class="stat"><span class="stat-kicker">04 / 可靠性验证</span><strong>50 seeds</strong><b>用不同随机种子重复训练并观察最差运行</b><span class="stat-note">Fig. 3–4 报告 50 次训练曲线；随后通过实机测试和消融验证，而非只展示一次成功。</span></div>
    </div>
    <p class="caption">四项亮点依据论文摘要、引言及实验章节整理；“5 个月/秒”为 Nvidia T2000 笔记本 GPU 上的独立仿真性能测试，与 18 s 训练采用的实验指标不同。</p>
  </header>
  <nav class="nav" aria-label="论文分享章节导航">
    <button type="button" data-section="p1-question">01 研究问题</button>
    <button type="button" data-section="p1-prior">02 已有工作</button>
    <button type="button" data-section="p1-taxonomy">03 控制分类</button>
    <button type="button" data-section="p1-method">04 核心方法</button>
    <button type="button" data-section="p1-experiment">05 实验与结果</button>
    <button type="button" data-section="p1-summary">06 总结与讨论</button>
  </nav>

  <section id="p1-question">
    <span class="secno">01 / CORE QUESTION</span>
    <h2>核心研究问题：为什么要把神经网络接到四个电机？</h2>
    <div class="callout"><b>研究目标：</b>在真实平台只提供可测状态与历史电机命令的条件下，能否学习一个直接输出 <b>4 个 RPM setpoints</b> 的低层策略，兼顾<b>极低样本量、可重复的训练结果、微控制器实时部署和 Sim-to-Real</b>？</div>

    <h3>1.1 输出4个RPM的setpoints，为什么不继续使用经典的级联控制？</h3>
    <div class="process-strip" aria-label="经典级联控制的指令传递过程">
      <div class="segment"><b>位置 / 速度目标</b><small>Position / Velocity</small></div><span class="go">→</span>
      <div class="segment"><b>期望姿态 / 总推力</b><small>Attitude &amp; Thrust</small></div><span class="go">→</span>
      <div class="segment"><b>角速度 / 机体力矩</b><small>Body Rates / Torques</small></div><span class="go">→</span>
      <div class="segment"><b>电机分配</b><small>Rotor Allocation</small></div><span class="go">→</span>
      <div class="segment"><b>四个电机转速</b><small>Motor RPM</small></div>
    </div>
    <p>级联飞控的优点是<b>模块清楚、可解释、成熟可靠</b>但每一层都预设了某种接口：高层传递姿态、推力、角速度等中间目标时，电机饱和、驱动延迟等底层信息未必能完整反馈给高层优化。论文作者认为，这会限制整体控制策略可表达的行为。</p>
    <div class="reason-grid">
      <div class="card"><span class="tag">作者的动机</span><h4>减少中间接口造成的信息与约束损失</h4><p>当电机存在<b>推力边界、耦合与延迟</b>时，高层生成的目标未必能充分表达所有执行器可行性约束。直接输出电机指令，可以让策略针对最终飞行效果学习联合决策。</p></div>
      <div class="card"><span class="tag orange">理论启发</span><h4>在策略函数上保留更大的表达空间</h4><p>控制是状态（或观测）到动作的映射。根据Bellman 最优性原理，控制问题的最优策略可以用“状态->动作”的函数来表示，神经网络可以逼近复杂非线性映射，表达这种最优策略。但这不代表经典控制在所有情况下都落后。</p></div>
    </div>
    <p>采用优化式控制也能把更多约束联合考虑进去，但要在 Crazyflie 这类资源受限的微控制器上快速、持续求解。因此论文选择<b>离线训练 + 在线轻量网络推理</b>：按笔记中的网络配置，Actor 为 <b>146 → 64 → 64 → 4</b> 的MLP（146 维包含 32 次四电机动作历史）。</p>

    <h3>1.2 直接输出 RPM，究竟难在哪里？</h3>
    <div class="challenge-grid">
      <div class="card"><h4>难点 A：跨过整条非线性动力学链</h4><p>同一个 RPM 指令的作用要经过<b>电机惯性 → 转子推力/反扭矩 → 刚体角加速度 → 姿态 → 平动加速度 → 位置</b>。从位置转换到电机转速需要大量非线性变换，同时质量、惯量、和电机时间常数等额外参数都会影响结果。</p></div>
      <div class="card"><h4>难点 B：低层动作的好坏不容易马上体现在位置奖励上</h4><p>位置是加速度的二次时间积分，电机指令到角运动还要经过更多环节。快速正负交替的探索动作可能被<b>电机低通响应和动力学积分</b>削弱；在短时位置奖励中难分辨哪个动作真正有用，导致样本复杂度高。</p></div>
      <div class="card"><h4>难点 C：Sim to Real 转换困难</h4><p>真实平台一般不能直接读取准确的各电机实际 RPM，且还有传感器噪声、干扰和建模误差。只在完美仿真状态上训练的策略，可能无法通过 Sim-to-Real 检验。</p></div>
    </div>
    <div class="process-strip" aria-label="电机命令最终影响位置的完整物理过程">
      <div class="segment"><b>ω<sub>sp</sub></b><small>Actor 的 4 个 RPM 设定值</small></div><span class="go">→</span>
      <div class="segment"><b>ω<sub>m</sub></b><small>电机一阶响应；不是瞬时跟随</small></div><span class="go">→</span>
      <div class="segment"><b>T, τ</b><small>推力、力矩与参数非线性</small></div><span class="go">→</span>
      <div class="segment"><b>R, a</b><small>姿态与加速度变化</small></div><span class="go">→</span>
      <div class="segment"><b>p, reward</b><small>位置误差最后才反映动作效果</small></div>
    </div>
    <div class="comparison-note"><b>举个直观例子：</b>100 Hz 控制时每 0.01 s 就可以改变一次命令；而文中电机响应时间常数约 <b>0.15 s</b>。若探索指令每几个控制周期就正负反复切换，电机实际转速未必跟得上，位置误差变化也更慢。论文提到类似 ε-greedy 的高频探索行为会被前级动力学抑制。</div>

    <h3>1.3 作者怎样同时解决“快、稳、能部署”？</h3>
    <div class="answer-map">
      <div class="card"><h4>① 高速动力学仿真 + RLtools</h4><p>用 C++ 模板优化的<b>轻量仿真器</b>实现高吞吐状态推进，配合 RLtools 减少训练系统开销。<b>独立动力学基准</b>达到约 12.84 亿步/秒</p></div>
      <div class="card"><h4>② off-policy TD3：反复学习同一批经验</h4><p>连续四电机动作由 Actor 产生；经历存入 Replay Buffer，反复抽样训练。双 Critic、目标动作平滑和延迟 Actor 更新缓解不稳定估值。</p></div>
      <div class="card"><h4>③ AAC + 动作历史：利用仿真真值而不依赖它部署</h4><p>训练时 Critic 可以看到真实 RPM 与外部扰动；Actor 只读取真实平台可获得的状态信息，并加入最近的电机指令历史以部分补偿实际电机转速不可观测。</p></div>
      <div class="card"><h4>④ 课程学习 + 探索噪声调度：先学飞，再练准</h4><p>从较宽松的奖励约束过渡到更严格的位置和动作惩罚，并调整探索噪声。消融实验表明，AAC 与课程学习对早期收敛有明显帮助；电机延迟建模和动作历史对真实部署尤其重要。</p></div>
    </div>
    <div class="callout"><b>研究问题与实验如何对应？</b>“能否迅速学会飞行”看 Fig. 3–4；“为什么这些模块必要”看 Table II 消融；“是否真正能实机控制”看 Fig. 5–6 和 Table III。这样后续每一项实验都有明确要回答的问题。</div>
  </section>

  <section id="p1-prior">
    <span class="secno">02 / RELATED WORKS</span>
    <h2>已有工作：从高层指令到直接 RPM 控制</h2>

    <h3>2.1 使用较高层控制指令：速度 / 姿态 / 角速度</h3>
    <p>多数面向导航、避障等下游任务的强化学习方法采用速度指令；更敏捷的飞行（竞速、穿越狭窄空间等）常采用姿态与总推力，或 CTBR（Collective Thrust and Body Rates，总推力与机体系角速度）。这类策略将低层稳定控制交给已有飞控，从而降低学习难度与仿真到真实的差距。</p>
    <div class="card">
      <span class="tag">Level 3.1 · CTBR</span><span class="tag">PPO · On-policy</span><span class="tag orange">后续论文分享</span>
      <h4 style="margin-top:9px"><a href="https://doi.org/10.1038/s41586-023-06419-4" target="_blank" rel="noopener noreferrer">Champion-level drone racing using deep reinforcement learning</a> · Kaufmann et al. [25], Nature, 2023</h4>
      <p>Swift 将机体状态和赛道门观测映射为质量归一化CTBR指令，并利用传统 Betaflight 低层飞控执行。通过 PPO on-policy 训练以及真实数据辅助校正仿真，系统实现冠军级真实无人机竞速。</p>
      <p><b>优点：</b>按照本文分类体系，理想 CTBR 接口将角速度以下的复杂旋转动力学、惯量、电机延迟等交给低层控制器，策略主要处理旋转运动学与平移动力学等关系。</p>
    </div>
    <h4>依赖低层控制器的不足</h4>
    <div class="reason-grid">
      <div class="card"><h4>级联接口限制表达能力</h4><p>如果不考虑执行器约束，上层策略可能无法充分表达所有可行的控制动作。这会导致在联合优化所有层时遇到困难。传统接口可能限制整体优化。</p></div>
      <div class="card"><h4>高性能控制的计算代价</h4><p>若通过非线性 MPC 等在线优化方法显式纳入更多动力学与约束，求解开销可能较高。</p></div>
    </div>
    <div class="callout warning"><b>直接取消低层控制器后，本文面临两类难题：</b><br>
    ① <b>策略构建与迁移：</b>完整动力学的非线性、参数误差和电机响应影响学习与真实部署；训练对超参数、奖励设计较敏感。<br>
    ② <b>探索与样本效率：</b>电机端高频探索经过低通响应和多阶积分后，较难在位置等高层奖励中体现，需要更有效地收集和利用数据。</div>

    <h3>2.2 直接输出单旋翼推力：Level 4.2 · SRT</h3>
    <p>SRT（Single Rotor Thrusts）让学习策略直接生成四个旋翼的推力指令，替代常规位置、姿态、角速度控制以及推力分配的功能。但推力到转速的转换与执行仍然存在。理想情况下推力近似与转速平方成正比；SRT 动作接口不要求策略直接输出 RPM，因而简化了这一非线性映射的学习问题。</p>
    <div class="twocol">
      <div class="card">
        <span class="tag">Level 4.2</span><span class="tag orange">后续论文分享</span>
        <h4 style="margin-top:9px"><a href="https://arxiv.org/abs/1707.05110" target="_blank" rel="noopener noreferrer">Control of a Quadrotor With Reinforcement Learning</a> · Hwangbo et al. [26], 2017</h4>
        <p><b>贡献：</b>早期端到端低层控制示范，使用神经网络从状态直接计算单旋翼推力，在实机中实现航点跟踪及困难初始姿态恢复。</p>
        <p><b>接口说明：</b>策略输出推力，实机框架将其换算为各电机转速指令（原论文 Fig. 6），所以策略归入 SRT，而非直接 RPM。</p>
        <p><b>本文指出的限制：</b>复杂的确定性 on-policy 探索过程依赖可重置到指定状态的仿真器；交互样本超过 1 亿步。</p>
      </div>
      <div class="card">
        <span class="tag">Level 4.2 / 5.1</span><span class="tag orange">后续论文分享</span>
        <h4 style="margin-top:9px"><a href="https://arxiv.org/abs/1903.04628" target="_blank" rel="noopener noreferrer">Sim-to-(Multi)-Real: Transfer of Low-Level Robust Control Policies to Multiple Quadrotors</a> · Molchanov et al. [27], 2019</h4>
        <p><b>贡献：</b>通过动力学域随机化、噪声建模和 PPO 训练低层鲁棒控制策略，使同一策略迁移到三架物理参数不同的四旋翼，并验证悬停、轨迹跟踪和扰动恢复。</p>
        <p><b>接口说明：</b>网络输出归一化单旋翼推力。</p>
        <p><b>本文指出的限制：</b>需要特定机型的推重比和推力限制等信息；Table I 报告约 8400 万步、30 小时训练。</p>
      </div>
    </div>
    <p class="muted tiny">同类工作还包括 [28–30]。其中 Gronauer et al. [30] 是本文 Table III 的另一学习基线，Table I 报告约 1600 万步、1.2 小时；后面的实验章节保留完整比较。文献 [20] 的速度、CTBR、SRT 对照则说明，在其具体实验中 SRT 的实机迁移比 CTBR 更困难。</p>

    <h3>2.3 直接输出电机转速：Level 5.1 · RPM</h3>
    <div class="card">
      <span class="tag">Level 5.1 · RPM</span><span class="tag">PPO + 在线适应</span>
      <h4 style="margin-top:9px"><a href="https://arxiv.org/abs/2209.09232" target="_blank" rel="noopener noreferrer">Learning a Single Near-Hover Position Controller for Vastly Different Quadcopters</a> · Zhang et al. [31], 2023</h4>
      <p>目标是学习一个可部署到质量、尺寸、电机参数显著不同的四旋翼上的近悬停位置控制系统，并在运行中适应未知扰动。它的底层学习策略输出电机转速，但高层位置控制器仍生成 CTBR 指令。</p>
      <div class="diagram" aria-label="Zhang 方法的控制结构">
        <div class="node"><strong>目标位置 + 状态</strong>参考任务</div><span class="arrow">→</span><div class="node"><strong>高层控制器</strong>输出 CTBR</div><span class="arrow">→</span><div class="node"><strong>Base Policy</strong>状态 + CTBR + 隐含动力学特征</div><span class="arrow">→</span><div class="node"><strong>Motors</strong>目标转速指令</div>
      </div>
      <p>两阶段训练：</p>
      <p><b>第一阶段：基础控制策略训练（强化学习）</b></p>
      <p>
        在仿真环境中，环境参数编码器 μ 将已知的真实动力学参数
        e<sub>t</sub> 压缩为潜变量 z<sub>t</sub>。
        基础控制策略 π 根据当前状态 x<sub>t</sub> 和潜变量
        z<sub>t</sub>，输出四个电机的目标转速 a<sub>t</sub>。
        两个网络通过 PPO 进行联合训练。
      </p>
      <p><b>第二阶段：自适应模块训练（监督学习）</b></p>
      <p>
        由于真实环境中难以直接获取动力学参数 e<sub>t</sub>，
        因此固定第一阶段训练好的基础策略 π 和编码器 μ，
        训练自适应模块 φ，利用最近 k 步的状态与动作历史，
        预测潜变量 ẑ<sub>t</sub>。
        通过最小化预测潜变量与编码器输出之间的均方误差
        （MSE），使自适应模块能够替代环境参数编码器。
      </p>
      <h4>与本文相比的关键区别</h4>
      <ul>
        <li>仍然需要高层控制器给出 CTBR；并不是由位置误差直接生成电机指令的单一学习策略。</li>
        <li>采用 PPO 同策略训练，Base Policy 与参数编码器训练约 1 亿步、2 小时；之后适应模块再进行约 1000 万步数据收集与监督训练（约 20 分钟）。</li>
        <li>依靠大范围动力学域随机化与最近 400 组状态-动作历史，目标是跨机型通用控制与在线适应。</li>
        <li>主要针对近悬停位置控制，不能直接将其成功结论推广至高速敏捷轨迹；本文作者将这一任务范围视为与自身方法的区别。</li>
      </ul>
    </div>
    <h3>2.4 本文借鉴的技术</h3>
    <p><b>方法与工具来源：</b>本文使用 <a href="https://arxiv.org/abs/1802.09477" target="_blank" rel="noopener noreferrer">TD3 [32]</a> 的离策略经验复用与双 Critic，借鉴 <a href="https://arxiv.org/abs/1710.06542" target="_blank" rel="noopener noreferrer">Asymmetric Actor–Critic [33]</a> 的训练特权信息；仿真方面与 Flightmare [11] 同样重视动力学吞吐，使用 RLtools [35] 实现快速训练。微分平坦性和经典控制的理论背景放在第三部分，不与上述三类策略混列。</p>
    <figure class="narrow"><a href="assets/img/papers/learning-to-fly/table-01-training-times.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/table-01-training-times.png" alt="论文 Table I：不同工作所需训练时间、控制等级和训练样本数量" loading="lazy"></a><figcaption>原论文 Table I：各工作训练时间、控制层级与交互样本数。硬件、任务、算法和训练终止条件不同，不能当成严格同条件的速度基准。</figcaption></figure>
  </section>


  <section id="p1-taxonomy">
    <span class="secno">03 / MULTIROTOR DYNAMICS &amp; CONTROL</span>
    <h2>多旋翼动力学与控制分类体系：从 Position 到 Motor effort</h2>
    <p>先理解一个总原则：<b>控制接口越靠近电机，策略能直接决定的动作越底层；它也就需要自己承担更多中间动力学和参数不确定性。</b>论文 Fig. 1 从位置到电机驱动依次列出层级。为了说明这些层级为什么可以用 Position 的高阶导数联系起来，需要先引入<b>微分平坦性（Differential Flatness）</b>。</p>


<h3>3.1 什么是微分平坦性？先给定义，再看四旋翼</h3>
    <div class="flatness-definition">
      <p><b>一般定义：</b>对于动力学系统 <span class="math-inline">dx/dt = f(x,u)</span>，若存在一组数量等于独立输入数的<b>平坦输出</b> <span class="math-inline">y<sub>f</sub></span>，使系统的状态 <span class="math-inline">x</span> 和控制输入 <span class="math-inline">u</span> 都能在适当的正则区域内，写成 <span class="math-inline">y<sub>f</sub></span> 及其<b>有限阶时间导数</b>的函数，而不需要通过求解额外的微分方程恢复它们，就称系统（局部）微分平坦。</p>
      <div class="flat-formula">x = F(y<sub>f</sub>, dy<sub>f</sub>/dt, …, d<sup>k</sup>y<sub>f</sub>/dt<sup>k</sup>)　；　u = G(y<sub>f</sub>, dy<sub>f</sub>/dt, …, d<sup>l</sup>y<sub>f</sub>/dt<sup>l</sup>)<small>网页里把带“点”的符号改写成显式导数，以避免不同浏览器 / 字体下上标点显示不稳。含义不变：只需选定平坦输出轨迹及足够多阶导数，便可以反推与其相容的状态 / 控制输入；还须满足可行性、非奇异性等条件。</small></div>
      <p><b>对于标准刚体四旋翼：</b>在常见理想化模型及非奇异条件下，可以选择 <b>y<sub>f</sub> = [x, y, z, ψ]</b>，也就是<b>三维位置 p 和偏航角 ψ</b>，而不只是位置 p 本身。给定位置、速度、加速度、Jerk、Snap 以及偏航相关导数，可以计算需要的总推力、姿态、机体角速度和力矩。</p>
    </div>
    <h3>3.2 论文 Fig. 1：每个层级独立对照，并映射到 PX4 控制链</h3>
    <figure class="narrow"><a href="assets/img/papers/learning-to-fly/fig-01-taxonomy.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/fig-01-taxonomy.png" alt="Learning to Fly in Seconds 原论文 Fig. 1：0 到 5.2 的多旋翼控制层级" loading="lazy"></a></figure>
    <div class="taxonomy-layout">
      <div class="tablewrap"><table class="taxonomy-table compact">
        <thead><tr><th>级别</th><th>论文原文接口</th><th>通俗理解 / 典型指令</th><th>数学联系与新增挑战</th></tr></thead>
        <tbody>
          <tr><td>0</td><td><b>Position</b><span class="rowhint">位置目标 p</span></td><td>给“飞到哪里”</td><td>任务层给出位置参考；在 PX4 中通常先进入位置控制层，由位置误差生成速度目标。</td></tr>
          <tr><td>1</td><td><b>Velocity</b><span class="rowhint">速度 v = dp/dt</span></td><td>给“沿哪个方向、多快飞”</td><td>速度是位置的一阶导；PX4 位置控制层继续根据速度误差生成加速度设定值。</td></tr>
          <tr><td>2</td><td><b>Acceleration</b><span class="rowhint">加速度 a = d<sup>2</sup>p/dt<sup>2</sup></span></td><td>给“希望产生怎样的平动加速度”</td><td>加速度经积分变成速度和位置；结合偏航参考，可进一步计算姿态与总推力设定值。</td></tr>
          <tr class="detail-row"><td>2.1</td><td><b>Attitude/orientation &amp; thrust</b><span class="rowhint">姿态 <code>q_sp</code> / <code>R_sp</code> + 总推力 <code>thrust_sp</code></span></td><td>给期望姿态和总推力</td><td>这是 PX4 姿态环的输入。姿态决定推力方向，因此它是“平动加速度需求”映射到机体姿态的关键一步。</td></tr>
          <tr><td>3</td><td><b>Jerk</b><span class="rowhint">j = d<sup>3</sup>p/dt<sup>3</sup></span></td><td>加速度变化率（加加速度）</td><td>Jerk 与推力变化率 <span class="math-inline">dT/dt</span> 以及推力轴方向变化有关，可帮助理解为什么角速度会影响加速度变化。</td></tr>
          <tr class="detail-row"><td>3.1</td><td><b>Angular rate &amp; thrust (CTBR)</b><span class="rowhint"><code>px4.rate_sp</code> + collective thrust</span></td><td>给机体角速度 + 总推力</td><td>姿态误差经过姿态控制器，可得到目标角速度。角速度与推力变化信息共同决定推力方向如何转动，也就决定了加速度变化率。</td></tr>
          <tr><td>4</td><td><b>Snap</b><span class="rowhint">s = d<sup>4</sup>p/dt<sup>4</sup></span></td><td>Jerk 的变化率</td><td>进一步包含角加速度与推力高阶变化；从“加速度怎么变”推进到“角速度怎么变”。</td></tr>
          <tr class="detail-row"><td>4.1</td><td><b>Body torque &amp; thrust</b><span class="rowhint">目标角加速度 → 力矩 τ<sub>ref</sub></span></td><td>给机体三轴力矩 + 总推力</td><td>在角速度环中，目标角速度与实际角速度的差异可以转成目标角加速度；再结合惯量矩阵 J，可计算目标力矩。</td></tr>
          <tr class="detail-row"><td>4.2</td><td><b>Individual rotor thrusts (SRT)</b><span class="rowhint">四个旋翼的推力参考 f<sub>ref,1…4</sub></span></td><td>直接给四个旋翼各自产生的推力</td><td>已知总推力和三轴力矩后，可通过混控 / control allocation 分配到四个旋翼的目标推力；这里明确引入机臂长度、布局和旋转方向。</td></tr>
          <tr class="detail-row"><td>4.3</td><td><b>RPMs</b><span class="rowhint">实际转速 ω<sub>m,i</sub></span></td><td>直接针对四个旋翼<b>实际转速</b>描述动力学</td><td>推力与反扭矩通常近似满足 <span class="math-inline">f<sub>i</sub> ≈ k<sub>f</sub> ω<sub>m,i</sub><sup>2</sup></span>；这一步强调“实际 RPM”与“目标 RPM”不同。</td></tr>
          <tr><td>5</td><td><b>Crackle</b><span class="rowhint">c = d<sup>5</sup>p/dt<sup>5</sup></span></td><td>Snap 的变化率（位置五阶导）</td><td>可以把它理解为“更底层执行器动态”在任务空间中的更高阶投影，用来帮助理解电机动态继续向上层传播的影响。</td></tr>
          <tr class="ours"><td>5.1</td><td><b>Motor commands / RPM setpoints</b><span class="rowhint">★ 本文 Actor 输出：目标 RPM ω<sub>sp,1…4</sub></span></td><td>给四电机<b>目标 RPM</b></td><td>目标不等于实际 RPM；这正是本文要直接学习的动作接口，也是电机延迟、一阶动力学和探索困难最集中的地方。</td></tr>
          <tr class="detail-row"><td>5.2</td><td><b>Motor effort</b><span class="rowhint">驱动努力 / PWM / 电压相关量</span></td><td>更底层的电机驱动努力</td><td>电机根据目标转速和驱动量、再结合电机延迟与供电约束，最终形成实际转速、实际推力和反扭矩；这不是本文直接学习的动作接口。</td></tr>
        </tbody>
      </table></div>

      <aside class="taxonomy-side" aria-label="PX4 控制链流程图">
        <h4>PX4 控制链 · 层级对照</h4>
        <div class="px4-flow">
          <div class="px4-stage">
            <span class="lv">0 · 1 · 2</span>
            <span class="ctrl">位置控制层</span>
            <h5>位置目标 → 速度目标<br>→ 加速度设定值</h5>
          </div>
          <div class="px4-connector" aria-hidden="true"></div>
          <div class="px4-stage">
            <span class="lv">2.1</span>
            <span class="ctrl">加速度 / 偏航映射</span>
            <h5>目标姿态 + 总推力</h5>
            <span class="flow-symbol"><code>q_sp / thrust_sp</code></span>
          </div>
          <div class="px4-connector" aria-hidden="true"></div>
          <div class="px4-stage">
            <span class="lv">3 · 3.1</span>
            <span class="ctrl">姿态环</span>
            <h5>目标角速度 + 总推力</h5>
            <span class="flow-symbol"><code>px4.rate_sp</code> · Jerk</span>
          </div>
          <div class="px4-connector" aria-hidden="true"></div>
          <div class="px4-stage">
            <span class="lv">4 · 4.1</span>
            <span class="ctrl">角速度环</span>
            <h5>角速度误差 → 目标力矩</h5>
            <span class="flow-symbol"><code>τ_ref</code> · Snap</span>
          </div>
          <div class="px4-connector" aria-hidden="true"></div>
          <div class="px4-stage">
            <span class="lv">4.2</span>
            <span class="ctrl">控制分配</span>
            <h5>四个旋翼目标推力</h5>
            <span class="flow-symbol"><code>f_ref,1…4</code></span>
          </div>
          <div class="px4-connector" aria-hidden="true"></div>
          <div class="px4-stage flow-ours">
            <span class="lv">5 · 5.1</span>
            <span class="ctrl">推力–转速映射</span>
            <h5>四个目标 RPM</h5>
            <span class="flow-symbol"><code>RPM_sp</code> · 本文输出</span>
          </div>
          <div class="px4-connector" aria-hidden="true"></div>
          <div class="px4-stage">
            <span class="lv">5.2 · 4.3</span>
            <span class="ctrl">电机驱动 / 电机延迟</span>
            <h5>实际 RPM → 推力 / 反扭矩</h5>
            <span class="flow-symbol"><code>RPM_m</code></span>
          </div>
        </div>
        <div class="taxonomy-linknote">编号对应左表；Jerk / Snap / Crackle 为动力学关联，并非独立 PX4 控制环。</div>
      </aside>
    </div>
    <p class="refnotes">本节扩展阅读：<a href="https://underactuated.mit.edu/trajopt.html" target="_blank" rel="noopener noreferrer">MIT Underactuated Robotics · Differential Flatness</a>；<a href="https://doi.org/10.1109/ICRA.2011.5980409" target="_blank" rel="noopener noreferrer">Mellinger &amp; Kumar, Minimum Snap (2011)</a>；<a href="https://arxiv.org/abs/1712.02402" target="_blank" rel="noopener noreferrer">Faessler et al., Differential Flatness with Rotor Drag (2018)</a>；<a href="https://doi.org/10.1109/LRA.2024.3396025" target="_blank" rel="noopener noreferrer">本文 Fig. 1（2024）</a>。</p>
    <p class="anchors tiny"><a href="#c3">联系第 3 章：力矩与混控</a> · <a href="#c4">第 4 章：动力学</a> · <a href="#c7">第 7 章：反馈控制</a></p>
  </section>

  <section id="p1-method">
    <span class="secno">04 / METHODOLOGY</span>
    <h2>核心方法：TD3 + AAC + Curriculum Learning</h2>
    <div class="diagram" aria-label="端到端训练闭环">
      <div class="node"><strong>Simulator</strong>带电机延迟的动力学 + 扰动</div><span class="arrow">→</span>
      <div class="node"><strong>Actor πθ</strong>部署可得观测 + 动作历史 → 4 RPM</div><span class="arrow">→</span>
      <div class="node"><strong>Replay Buffer</strong>经验重用</div><span class="arrow">→</span>
      <div class="node"><strong>Two Critics</strong>特权观测 + TD3 更新</div>
    </div>
    <figure><a href="assets/img/papers/learning-to-fly/fig-02-aac-overview.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/fig-02-aac-overview.png" alt="原论文 Fig.2：仿真训练、Actor与Critic特权信息、动作历史和部署示意图" loading="lazy"></a><figcaption>原论文 Fig. 2（第 4 页）：左侧仿真器，Actor 输入动作历史与带噪状态，Critic 可见实际 RPM 和扰动；部署时仅保留 Actor。图内 Actor/Critic 是概念模块，不代表只使用一个 Critic，TD3 实际采用双 Q 网络。</figcaption></figure>

    <h3>4.1 系统建模：17 维状态与电机一阶惯性</h3>
    <div class="equation">s = { p<sub>3</sub>, q<sub>4</sub>, v<sub>3</sub>, ω<sub>3</sub>, ω<sub>m,4</sub> } ∈ ℝ<sup>17</sup><small>p 位置、q 四元数姿态、v 线速度、ω 机体角速度、ωm 四个电机的实际转速。</small></div>
    <p>仿真内部姿态使用四元数 <b>q（4 维）</b>，但送入网络前转换为旋转矩阵 <b>R（9 维）</b>，避免 q 与 −q 对应同一旋转造成的双重覆盖歧义。例如，无人机绕 Z 轴正向旋转 90°，采用标量在前的顺序 (w, x, y, z)，可写为 <span class="quaternion-inline">q<sub>1</sub> ≈ [0.7071, 0, 0, 0.7071]<sup>T</sup></span>，各分量取反后 <span class="quaternion-inline">q<sub>2</sub> = −q<sub>1</sub> ≈ [−0.7071, 0, 0, −0.7071]<sup>T</sup></span>。虽然 <b>q<sub>1</sub> ≠ q<sub>2</sub></b>，却有 <b>R(q<sub>1</sub>) = R(q<sub>2</sub>)</b>，即同一物理姿态。因此 Actor 与 Critic 均使用 R 而非原始 q。</p>
    <div class="equation">dω<sub>m</sub>/dt = (ω<sub>sp</sub> − ω<sub>m</sub>)/τ<sub>m</sub>；　ω<sub>m</sub>(t) = ω<sub>sp</sub> + (ω<sub>m</sub>(0)−ω<sub>sp</sub>)e<sup>−t/τm</sup><small>一阶低通模型；论文采用 τm = 0.15 s（合适范围约 0.05–0.25 s），目标 RPM 不会瞬间成为实际 RPM。</small></div>
    <p>作者说明电机低通响应比数百 Hz 低层控制周期慢得多，动作常需要 <b>5–25 个控制步</b>后才明显影响观测；若忽略真实延迟，学习到的控制策略在实机上可能完全失效。</p>
    <h4>完整四旋翼动力学方程</h4>
    <p class="tiny muted">以下根据本页原有动力学截图整理，采用显式时间导数；向量用粗体表示，电机动作以映射后的 RPM 为单位。系统状态 s 的 17 维构成见上方。</p>
    <div class="dynamics-grid">
      <div class="dynamics-card"><h4>① 位置与姿态运动学</h4><div class="equation"><span class="eqline"><span class="frac"><span>d<b>p</b></span><span>dt</span></span> = <b>v</b></span><span class="eqline"><span class="frac"><span>d<b>q</b></span><span>dt</span></span> = <b>q</b> ∘ [0, <b>ω</b>/2]<sup>T</sup></span></div><p>符号：p 为世界系位置，v 为线速度，q 为单位姿态四元数，ω 为机体系角速度；∘ 为四元数乘法。</p><p><b>理解：</b>线速度决定位置变化，角速度决定姿态变化。</p></div>
      <div class="dynamics-card"><h4>② 平移动力学</h4><div class="equation"><span class="eqline"><span class="frac"><span>d<b>v</b></span><span>dt</span></span> = <span class="frac"><span>1</span><span>m</span></span>[R(q) (∑<sub>i=1</sub><sup>4</sup> <b>r</b><sub>f<sub>i</sub></sub> f<sub>i</sub>) + <b>f</b><sub>r</sub>] + <b>g</b></span></div><p>符号：m 为质量；R(q) 将机体系向量转到世界系；r<sub>f<sub>i</sub></sub> 为第 i 个旋翼的推力方向，f<sub>i</sub> 为推力大小；f<sub>r</sub> 为世界系外力扰动，g 为重力加速度。</p><p><b>理解：</b>旋翼合力转换到世界系后，与外力及重力共同决定平动加速度。</p></div>
      <div class="dynamics-card"><h4>③ 单旋翼推力模型</h4><div class="equation"><span class="eqline">f<sub>i</sub> = ∑<sub>j=0</sub><sup>2</sup> K<sub>f<sub>j</sub></sub> ω<sub>m<sub>i</sub></sub><sup>j</sup></span><span class="eqline">= K<sub>f<sub>0</sub></sub> + K<sub>f<sub>1</sub></sub>ω<sub>m<sub>i</sub></sub> + K<sub>f<sub>2</sub></sub>ω<sub>m<sub>i</sub></sub><sup>2</sup></span></div><p>符号：ω<sub>m<sub>i</sub></sub> 为第 i 个旋翼的实际转速；K<sub>f<sub>0</sub></sub>、K<sub>f<sub>1</sub></sub>、K<sub>f<sub>2</sub></sub> 为拟合系数。</p><p><b>理解：</b>由实际 RPM 计算推力，原模型采用二次多项式，不只是简单的转速平方项。</p></div>
      <div class="dynamics-card"><h4>④ 刚体旋转动力学</h4><div class="equation"><span class="eqline"><span class="frac"><span>d<b>ω</b></span><span>dt</span></span> = J<sup>−1</sup>(<b>τ</b> + <b>τ</b><sub>r</sub> + (J<b>ω</b>) × <b>ω</b>)</span></div><p>符号：J 为机体惯量矩阵，τ 为旋翼产生的机体系合力矩，τ<sub>r</sub> 为机体系外力矩扰动，× 为向量叉乘。</p><p><b>理解：</b>合力矩与刚体旋转耦合项共同决定角加速度。</p></div>
      <div class="dynamics-card"><h4>⑤ 四旋翼合力矩</h4><div class="equation"><span class="eqline"><b>τ</b> = ∑<sub>i=1</sub><sup>4</sup> [(<b>r</b><sub>p<sub>i</sub></sub> × <b>r</b><sub>f<sub>i</sub></sub>) f<sub>i</sub> + <b>r</b><sub>τ<sub>i</sub></sub> K<sub>d</sub> f<sub>i</sub>]</span></div><p>符号：r<sub>p<sub>i</sub></sub> 为旋翼相对质心的位置，r<sub>τ<sub>i</sub></sub> 为反扭矩方向，K<sub>d</sub> 为反扭矩与推力的比例系数。</p><p><b>理解：</b>每个旋翼贡献两部分力矩：力臂与推力的叉乘，以及旋翼产生的反扭矩。</p></div>
      <div class="dynamics-card"><h4>⑥ 电机响应与控制动作</h4><div class="equation"><span class="eqline"><span class="frac"><span>d<b>ω</b><sub>m</sub></span><span>dt</span></span> = T<sub>m</sub><sup>−1</sup>(<b>ω</b><sub>sp</sub> − <b>ω</b><sub>m</sub>)</span><span class="eqline"><b>ω</b><sub>sp</sub> := <b>a</b><sub>RPM</sub></span></div><p>符号：ω<sub>m</sub> 为实际转速向量，ω<sub>sp</sub> 为目标转速向量，T<sub>m</sub> 为电机时间常数矩阵（各电机相同时 T<sub>m</sub> = τ<sub>m</sub>I）；a<sub>RPM</sub> 为映射到物理转速单位的四维动作。</p><p><b>理解：</b>电机延迟使实际转速逐渐跟随目标转速，而非瞬间达到目标值。</p></div>
    </div>
    <details><summary>展开：更完整动力学方图</summary>
      <figure><a href="assets/img/papers/learning-to-fly/note-dynamics-equations.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/note-dynamics-equations.png" loading="lazy" alt="用户笔记中的四旋翼状态导数、推力、转速、电机惯性动力学方程截图"></a></figure>
      <p>典型模型中转子推力与实际旋翼转速平方有关，机体角速度由刚体转动方程驱动；外部扰动力 f<sub>r</sub> 直接作用于平动，扰动力矩 τ<sub>r</sub> 直接作用于转动。数值系数取决于平台。</p>
    </details>

    <h3>4.2 不对称 Actor–Critic：为什么训练与部署观测不同？</h3>
    <div class="twocol">
      <div class="card">
        <span class="tag">部署时使用</span><h4>Actor：π<sub>θ</sub>(o<sub>a</sub>)</h4>
        <div class="equation">o<sub>a</sub> = { p, R, v, ω, H }<small>18 + 4N<sub>H</sub> 维 → 输出 4 个 RPM setpoints</small></div>
        <p>不能直接依赖实际转速 ω<sub>m</sub>、扰动力、扰动力矩；这些在真实 Crazyflie 上不易获取。加入最近 <b>N<sub>H</sub></b> 次动作历史 H（每次 4 维），让网络从过去命令推断电机滞后信息。</p>
      </div>
      <div class="card">
        <span class="tag orange">仅训练时使用</span><h4>Critic：Q<sub>φ1</sub>, Q<sub>φ2</sub></h4>
        <div class="equation">o<sub>c</sub> = { p, R, v, ω, ω<sub>m</sub>, f<sub>r</sub>, τ<sub>r</sub> }<small>28 维观测，加上动作 a 估计 Q(o<sub>c</sub>, a)</small></div>
        <p>仿真器拥有实际电机转速与随机外力/力矩，因此让 Critic 看到“上帝视角”，降低价值评估难度；这些特权量<b>不传给部署阶段的 Actor</b>。</p>
      </div>
    </div>
    <p><b>维度核对：</b>Actor 与 Critic 的公共状态为 3（位置）+ 9（旋转矩阵）+ 3（线速度）+ 3（角速度）= <b>18 维</b>。Actor 加入 32 步动作历史，观测维度为 <b>18 + 32 × 4 = 146</b>；Critic 不使用该动作历史，而是加入实际电机转速（4 维）、外力（3 维）和外力矩（3 维），观测维度为 <b>18 + 4 + 3 + 3 = 28</b>。每个 Critic 还接收当前待评估的 4 维动作，因此 Q 网络的输入共 32 维；Actor 的输出始终为 4 维。</p>

    <h3>4.3 TD3：从经验回放到双 Critic、目标网络与延迟策略更新</h3>
    <div class="td3-v4">
    <p>TD3（Twin Delayed Deep Deterministic Policy Gradient）是适用于连续动作空间的离策略（Off-policy）Actor–Critic 算法。对于本文，Actor 根据无人机观测输出 4 维归一化电机命令，经映射得到目标 RPM；Critic 估计某个状态下执行给定动作、随后按目标策略行动的折扣累计回报。可以把它理解为“飞行员 + 两位评分老师”，但评分不是环境直接给出的真实长期回报，而是通过 Bellman 目标逐步学习的估计。</p>
    <h4>4.3.1 六个网络：谁学习、谁提供目标？</h4>
    <div class="twocol">
      <div class="card"><h4>Online Networks · 梯度更新</h4><p><b>Actor π<sub>θ</sub></b>：生成电机指令，利用 Q₁ 的梯度改进策略。<br><b>Critic Q<sub>φ1</sub>、Q<sub>φ2</sub></b>：两个独立的价值估计器，分别最小化自己的误差。</p></div>
      <div class="card"><h4>Target Networks · 软更新</h4><p><b>Target Actor π<sub>θ′</sub></b>：生成下一时刻的目标动作。<br><b>Target Critic Q<sub>φ′1</sub>、Q<sub>φ′2</sub></b>：构造较稳定的共同训练目标。初始时复制对应在线网络，此后缓慢跟随，不直接通过 TD loss 训练。</p></div>
    </div>
    <div class="td3-defs" aria-label="TD3 符号速查">
      <div><b>o<sub>a,t</sub> / o<sub>c,t</sub></b><small>当前时刻 Actor / Critic 观测，146 / 28 维</small></div>
      <div><b>o<sub>a,t+1</sub> / o<sub>c,t+1</sub></b><small>同一条经验的下一时刻观测</small></div>
      <div><b>a<sub>B,t</sub></b><small>经验池记录的已执行动作，4 维</small></div>
      <div><b>a<sub>π,t</sub> / ã<sub>t+1</sub></b><small>在线 Actor 新动作 / 加平滑噪声的目标动作</small></div>
      <div><b>r<sub>t</sub>, d<sub>t</sub>, γ</b><small>即时奖励、真正终止标记、折扣因子；参数撇号表示目标网络</small></div>
    </div>
    <h4>4.3.2 经验池何时写入、采样和覆盖？</h4>
    <div class="td3-interact" aria-label="经验采集流程">
      <span><b>① Observe</b><small>当前 Actor 观测 o<sub>a,t</sub></small></span><i aria-hidden="true">→</i>
      <span><b>② Act</b><small>在线 Actor + 探索噪声 + 限幅（或预热探索动作）</small></span><i aria-hidden="true">→</i>
      <span><b>③ Env.step</b><small>执行 a<sub>B,t</sub>，获得奖励、终止标记和下一状态</small></span><i aria-hidden="true">→</i>
      <span><b>④ Buffer.add</b><small>立即保存该 transition；不等 episode 结束</small></span>
    </div>
    <div class="formula-card"><div class="math">a<sub>B,t</sub> = clip(π<sub>θ</sub>(o<sub>a,t</sub>) + ε<sub>expl</sub>, a<sub>min</sub>, a<sub>max</sub>)<br>e<sub>t</sub> = (o<sub>a,t</sub>, o<sub>c,t</sub>, a<sub>B,t</sub>, r<sub>t</sub>, o<sub>a,t+1</sub>, o<sub>c,t+1</sub>, d<sub>t</sub>)</div><p>第二行是 AAC 经验的逻辑表示，不限定 L2F 源码的物理存储结构。动作保存的是执行过的归一化指令，而非实际电机转速 ω<sub>m</sub>。</p></div>

    <h4>4.3.3 核心架构：一条历史经验，三条不同计算路径</h4>
    <figure class="td3-architecture"><div class="td3-svg-scroll">
    <svg viewBox="0 0 1180 865" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="td3-v4-title td3-v4-desc"><title id="td3-v4-title">TD3 and asymmetric actor-critic data flow</title><desc id="td3-v4-desc">One replay transition supplies current critic observations and recorded actions to both online critics; next actor observations to the target actor and next critic observations to the two target critics. Both online critics fit the same Bellman target. The delayed actor update uses the current actor observation and the current critic observation, with a freshly generated action.</desc><defs>
<marker id="td3v4-teal" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#258d90"/></marker>
<marker id="td3v4-orange" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#d77b51"/></marker>
<marker id="td3v4-purple" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#8771b1"/></marker>
</defs><rect x="12" y="12" width="1156" height="102" rx="15" fill="#f3f6f5" stroke="#cfdfda"/><text x="32" y="42" class="td3-svg-section">Replay buffer · one sampled transition (illustrated)</text><text x="590" y="83" class="td3-svg-code">( oₐ,ₜ , o꜀,ₜ , aᴮₜ , rₜ , oₐ,ₜ₊₁ , o꜀,ₜ₊₁ , dₜ )</text><rect x="12" y="128" width="1156" height="225" rx="15" fill="#fff7ef" stroke="#ebc8b2"/><text x="32" y="158" class="td3-svg-section">1 / Bellman target · forward only (no gradient)</text><rect x="32" y="182" width="125" height="76" rx="12" class="td3-svg-node"/><text x="94.5" y="213.0" class="td3-svg-label">Next actor obs.</text><text x="94.5" y="237.0" class="td3-svg-code">oₐ,ₜ₊₁</text><rect x="184" y="182" width="146" height="76" rx="12" class="td3-svg-target"/><text x="257.0" y="213.0" class="td3-svg-label">Target Actor</text><text x="257.0" y="237.0" class="td3-svg-code">πθ′</text><rect x="357" y="182" width="165" height="76" rx="12" class="td3-svg-target"/><text x="439.5" y="213.0" class="td3-svg-label">Noise + clipping</text><text x="439.5" y="237.0" class="td3-svg-code">ãₜ₊₁</text><rect x="550" y="176" width="185" height="88" rx="12" class="td3-svg-target"/><text x="642.5" y="213.0" class="td3-svg-label">Target critics</text><text x="642.5" y="237.0" class="td3-svg-code">Q′₁, Q′₂</text><rect x="763" y="182" width="130" height="76" rx="12" class="td3-svg-target"/><text x="828.0" y="213.0" class="td3-svg-label">Minimum</text><text x="828.0" y="237.0" class="td3-svg-code">min(Q′₁,Q′₂)</text><rect x="922" y="176" width="222" height="88" rx="12" class="td3-svg-y"/><text x="1033.0" y="213.0" class="td3-svg-label">Shared target y</text><text x="1033.0" y="237.0" class="td3-svg-code">r + γ(1−d) min Q′</text><path d="M157 220H184" class="td3v4-orange"/><path d="M330 220H357" class="td3v4-orange"/><path d="M522 220H550" class="td3v4-orange"/><path d="M735 220H763" class="td3v4-orange"/><path d="M893 220H922" class="td3v4-orange"/><rect x="550" y="286" width="185" height="48" rx="12" class="td3-svg-node"/><text x="642.5" y="315.0" class="td3-svg-label">Next critic obs. o꜀,ₜ₊₁</text><path d="M642.5 286V264" class="td3v4-orange"/><rect x="922" y="286" width="222" height="48" rx="12" class="td3-svg-node"/><text x="1033.0" y="315.0" class="td3-svg-label">Replay reward rₜ &amp; done dₜ</text><path d="M1033 286V264" class="td3v4-orange"/><rect x="12" y="368" width="1156" height="210" rx="15" fill="#f2f9f7" stroke="#a8d4cd"/><text x="32" y="398" class="td3-svg-section">2 / Critic learning · recorded action, current observation</text><rect x="32" y="431" width="180" height="85" rx="12" class="td3-svg-node"/><text x="122.0" y="466.5" class="td3-svg-label">Replay fields</text><text x="122.0" y="490.5" class="td3-svg-code">(o꜀,ₜ, aᴮₜ)</text><rect x="272" y="414" width="198" height="61" rx="12" class="td3-svg-critic"/><text x="371.0" y="437.5" class="td3-svg-label">Online Critic 1</text><text x="371.0" y="461.5" class="td3-svg-code">Q₁(o꜀,ₜ,aᴮₜ)</text><rect x="272" y="494" width="198" height="61" rx="12" class="td3-svg-critic"/><text x="371.0" y="517.5" class="td3-svg-label">Online Critic 2</text><text x="371.0" y="541.5" class="td3-svg-code">Q₂(o꜀,ₜ,aᴮₜ)</text><rect x="550" y="414" width="220" height="61" rx="12" class="td3-svg-error"/><text x="660.0" y="437.5" class="td3-svg-label">Loss 1</text><text x="660.0" y="461.5" class="td3-svg-code">MSE(Q₁, y)</text><rect x="550" y="494" width="220" height="61" rx="12" class="td3-svg-error"/><text x="660.0" y="517.5" class="td3-svg-label">Loss 2</text><text x="660.0" y="541.5" class="td3-svg-code">MSE(Q₂, y)</text><rect x="920" y="439" width="224" height="76" rx="12" class="td3-svg-good"/><text x="1032.0" y="470.0" class="td3-svg-label">Update both critics</text><text x="1032.0" y="494.0" class="td3-svg-code">∇φ₁ L₁ ; ∇φ₂ L₂</text><path d="M212 473H240V444.5H272" class="td3v4-teal"/><path d="M240 473V524.5H272" class="td3v4-teal"/><path d="M470 444.5H550" class="td3v4-teal"/><path d="M470 524.5H550" class="td3v4-teal"/><path d="M770 444.5H875V464H920" class="td3v4-teal"/><path d="M770 524.5H875V490H920" class="td3v4-teal"/><path d="M1144 220H1156V393H660V414" class="td3v4-purple"/><path d="M805 393V484H660V494" class="td3v4-purple"/><text x="880" y="383" class="td3-svg-small">same detached y</text><rect x="12" y="593" width="1156" height="202" rx="15" fill="#f2f9f7" stroke="#a8d4cd"/><text x="32" y="623" class="td3-svg-section">3 / Delayed actor learning · regenerate current action</text><rect x="32" y="645" width="143" height="70" rx="12" class="td3-svg-node"/><text x="103.5" y="673.0" class="td3-svg-label">Current actor obs.</text><text x="103.5" y="697.0" class="td3-svg-code">oₐ,ₜ</text><rect x="203" y="645" width="143" height="70" rx="12" class="td3-svg-actor"/><text x="274.5" y="673.0" class="td3-svg-label">Online Actor</text><text x="274.5" y="697.0" class="td3-svg-code">πθ</text><rect x="374" y="645" width="146" height="70" rx="12" class="td3-svg-node"/><text x="447.0" y="673.0" class="td3-svg-label">New action</text><text x="447.0" y="697.0" class="td3-svg-code">aπ = πθ(oₐ,ₜ)</text><rect x="550" y="645" width="185" height="70" rx="12" class="td3-svg-critic"/><text x="642.5" y="673.0" class="td3-svg-label">Online Critic 1</text><text x="642.5" y="697.0" class="td3-svg-code">Q₁(o꜀,ₜ,aπ)</text><rect x="763" y="645" width="150" height="70" rx="12" class="td3-svg-error"/><text x="838.0" y="673.0" class="td3-svg-label">Actor loss</text><text x="838.0" y="697.0" class="td3-svg-code">−mean(Q₁)</text><rect x="941" y="645" width="203" height="70" rx="12" class="td3-svg-good"/><text x="1042.5" y="673.0" class="td3-svg-label">Update Actor only</text><text x="1042.5" y="697.0" class="td3-svg-code">∇θ LActor</text><path d="M175 680H203" class="td3v4-teal"/><path d="M346 680H374" class="td3v4-teal"/><path d="M520 680H550" class="td3v4-teal"/><path d="M735 680H763" class="td3v4-teal"/><path d="M913 680H941" class="td3v4-teal"/><rect x="550" y="733" width="185" height="45" rx="12" class="td3-svg-node"/><text x="642.5" y="760.5" class="td3-svg-label">Current critic obs. o꜀,ₜ</text><path d="M642.5 733V715" class="td3v4-teal"/><text x="300" y="758" class="td3-svg-small">Q₁ weights fixed; gradient passes through Q₁ to Actor</text><rect x="32" y="810" width="1112" height="43" rx="12" class="td3-svg-target"/><text x="588.0" y="836.5" class="td3-svg-label">4 / Soft update on policy-update steps: Online Actor → Target Actor; Online Q₁/Q₂ → Target Q₁/Q₂</text></svg>
    </div><div class="td3-legend"><span>在线计算 / 更新路径</span><span class="orange">目标值计算（无梯度）</span><span class="purple">共同目标 y（停止梯度）</span></div>
    <figcaption>TD3 原论文 Algorithm 1 / Eq. (15) 在 L2F AAC 观测记号下的教学重绘。图按实际训练顺序组织：先计算目标 y，再训练双 Critic，到延迟更新步才训练 Actor 并软更新目标网络。图中的箭头表示数据流，不是统一的反向传播方向；Replay Buffer 的对应字段在各路径入口标出。</figcaption></figure>

    <div class="tablewrap"><table class="compact"><thead><tr><th>网络 / 用途</th><th>观测从哪里来？</th><th>动作从哪里来？</th><th>更新谁？</th></tr></thead><tbody>
      <tr><td>两个 Online Critic</td><td>同一经验的 o<sub>c,t</sub></td><td>历史 a<sub>B,t</sub>，不重新生成</td><td>Q₁、Q₂</td></tr>
      <tr><td>Target Actor</td><td>o<sub>a,t+1</sub></td><td>生成目标动作，再加平滑噪声</td><td>无梯度更新</td></tr>
      <tr><td>两个 Target Critic</td><td>同一经验的 o<sub>c,t+1</sub></td><td>共用 ã<sub>t+1</sub></td><td>无梯度更新</td></tr>
      <tr><td>Online Actor 更新</td><td>o<sub>a,t</sub>；Q₁ 另读 o<sub>c,t</sub></td><td>重新计算 a<sub>π,t</sub>，不加探索噪声</td><td>仅 Actor</td></tr>
    </tbody></table></div>
    <div class="callout"><b>最重要的区别：</b>两个在线 Critic 和两个目标 Critic 在标准 TD3 的一次 Critic 更新中使用同一批 transition，但不是同一时刻的观测。在线 Critic 使用 t 时刻的历史动作和观测；目标 Critic 使用 t+1 时刻的观测和目标 Actor 重新生成的动作。在 AAC 中，即便是同一时刻，Actor 与 Critic 的观测字段也不同。</div>

    <h4>4.3.4 按 Algorithm 1 拆解一次训练</h4>
    <div class="formula-steps td3-formula-steps">
      <div class="formula-card"><h5><span class="td3-fnum">1</span> 采样：取出 N 条历史转移</h5><div class="math">B = sample(ReplayBuffer, N)</div><p>下列公式的期望是对采样 Batch 求平均。L2F 补充材料的 Actor 和 Critic Batch Size 均为 256。</p></div>
      <div class="formula-card"><h5><span class="td3-fnum">2</span> Target Actor：下一状态生成动作 + 目标策略平滑</h5><div class="math">ε = clip(z, −c, c),　z ∼ N(0, σ<sub>target</sub><sup>2</sup>I)<br>ã<sub>t+1</sub> = clip(π<sub>θ′</sub>(o<sub>a,t+1</sub>) + ε, a<sub>min</sub>, a<sub>max</sub>)</div><p>每个动作维度加入裁剪后的高斯扰动，然后将动作限制在合法范围。这里的 σ 表示标准差，不是与环境交互的探索噪声。</p></div>
      <div class="formula-card"><h5><span class="td3-fnum">3</span> 双 Target Critic：取较小 Q 值并构造共同目标</h5><div class="math">y<sub>t</sub> = r<sub>t</sub> + γ(1−d<sub>t</sub>) min<sub>j=1,2</sub> Q<sub>φ′j</sub>(o<sub>c,t+1</sub>, ã<sub>t+1</sub>)</div><p>真正终止时 d=1，不再 bootstrap；仅时间上限截断未必代表真正终止，应根据任务定义处理。取最小值用于缓解过高估计，而不是保证完全消除偏差。整个目标分支停止梯度。</p></div>
      <div class="formula-card"><h5><span class="td3-fnum">4</span> Online Critics：分别拟合相同 y</h5><div class="math">L<sub>j</sub>(φ<sub>j</sub>) = E<sub>B</sub>[(Q<sub>φj</sub>(o<sub>c,t</sub>, a<sub>B,t</sub>) − stopgrad(y<sub>t</sub>))²], j∈{1,2}<br>L<sub>Critic</sub> = L<sub>1</sub> + L<sub>2</sub></div><p>两个 Critic 使用相同的当前观测与历史动作，各自更新参数；可分别优化或将损失相加共同反传。不是 min(L₁,L₂)，也不是两个在线 Critic 相互拟合。</p></div>
      <div class="formula-card"><h5><span class="td3-fnum">5</span> 到达策略更新步：重新生成当前动作并训练 Actor</h5><div class="math">a<sub>π,t</sub> = π<sub>θ</sub>(o<sub>a,t</sub>)<br>L<sub>Actor</sub>(θ) = −E<sub>B</sub>[Q<sub>φ1</sub>(o<sub>c,t</sub>, a<sub>π,t</sub>)]<br>∇<sub>θ</sub>J = E<sub>B</sub>[∇<sub>a</sub>Q<sub>φ1</sub>(o<sub>c,t</sub>, a)|<sub>a=aπ,t</sub> · ∇<sub>θ</sub>π<sub>θ</sub>(o<sub>a,t</sub>)]</div><p>标准 TD3 使用 Q₁ 指导策略更新，不使用 min(Q₁,Q₂)。固定 Critic 参数但保留其对动作的梯度，反传至 Actor；若使用历史动作，损失将不依赖当前 Actor 参数。</p></div>
      <div class="formula-card"><h5><span class="td3-fnum">6</span> 目标网络软更新（标准 TD3 在策略更新步执行）</h5><div class="math">θ′ ← (1−τ)θ′ + τθ<br>φ′<sub>j</sub> ← (1−τ)φ′<sub>j</sub> + τφ<sub>j</sub>, j∈{1,2}</div><p>τ=0.005 时，每次保留 99.5% 的旧目标参数，融合 0.5% 的新在线参数。L2F 补充材料中的 Polyak factor 0.995 采用旧参数保留比例的记号。注意不同论文的 τ / ρ 定义可能相反。</p></div>
    </div>

    <h4>4.3.5 更新频率</h4>

    <div class="tablewrap"><table class="compact"><thead><tr><th>参数</th><th>标准 TD3 作者实现（默认值）</th><th>L2F 补充材料 Table 6</th></tr></thead><tbody>
      <tr><td>Batch Size</td><td>256</td><td>Actor / Critic 均为 256</td></tr>
      <tr><td>开始训练</td><td>默认初始随机探索 25,000 步</td><td>Critic 15,000；Actor 30,000 步</td></tr>
      <tr><td>训练间隔</td><td>Critic 每次训练调用；Actor 每 2 次 Critic 更新</td><td>Actor / Critic 均标为每 20 步</td></tr>
      <tr><td>Replay Buffer 容量</td><td>1,000,000</td><td>300,000 / 3,000,000</td></tr>
      <tr><td>目标动作噪声标准差 / 裁剪幅度</td><td>0.2 / 0.5（按动作尺度缩放）</td><td>0.5 / 0.5</td></tr>
      <tr><td>折扣因子 γ / 目标参数保留比例</td><td>0.99 / 0.995</td><td>0.99 / 0.995</td></tr>
    </tbody></table></div>

    <h4>4.3.8 三类动作、三项 TD3 技术</h4>
    <div class="tablewrap"><table class="compact"><thead><tr><th>用途</th><th>动作来源</th><th>噪声</th><th>是否执行环境并存经验</th></tr></thead><tbody>
      <tr><td>采集经验</td><td>在线 Actor（预热可用探索策略）</td><td>探索噪声</td><td>是</td></tr>
      <tr><td>Critic 当前预测</td><td>经验池历史动作</td><td>已包含采集时实际执行的扰动</td><td>否</td></tr>
      <tr><td>Bellman 目标</td><td>Target Actor 生成下一动作</td><td>目标平滑噪声</td><td>否</td></tr>
      <tr><td>Actor 更新</td><td>Online Actor 生成当前新动作</td><td>不额外加上述两种噪声</td><td>否</td></tr>
    </tbody></table></div>
    <div class="td3-key-tricks">
      <div class="card"><h4>Twin · 双 Critic</h4><p>目标 Q 取小值，缓解高估传递；两个在线 Q 都要拟合 y。</p></div>
      <div class="card"><h4>Delayed · 延迟策略更新</h4><p>让价值估计先得到更多训练，再用其梯度更新策略，降低频繁策略变化造成的不稳定。</p></div>
      <div class="card"><h4>Smoothing · 目标动作平滑</h4><p>用目标动作附近的价值估计做 bootstrap，减少 Actor 利用狭窄虚假 Q 峰值的倾向。</p></div>
    </div>
     <details><summary>展开：PyTorch 风格教学伪代码（AAC 版本）</summary><pre class="td3-code"># Each environment step: execute a real action and add transition.
# During training: sample an existing batch (no environment step).
oa, oc, aB, r, oa_next, oc_next, done = buffer.sample(N)

with torch.no_grad():
    eps = (torch.randn_like(aB) * sigma_target).clamp(-c, c)
    a_next = (actor_target(oa_next) + eps).clamp(a_min, a_max)
    tq1, tq2 = critic_target(oc_next, a_next)
    y = r + gamma * (1 - done) * torch.minimum(tq1, tq2)

# Both online critics: recorded actions, not actor(oa).
q1, q2 = critic(oc, aB)
critic_loss = mse(q1, y) + mse(q2, y)
critic_optimizer.zero_grad()
critic_loss.backward()
critic_optimizer.step()

# Standard TD3 delay; L2F uses its own scheduling.
if gradient_step % policy_delay == 0:
    critic.requires_grad_(False)
    a_pi = actor(oa)
    actor_loss = -critic.Q1(oc, a_pi).mean()
    actor_optimizer.zero_grad()
    actor_loss.backward()
    actor_optimizer.step()
    critic.requires_grad_(True)

    soft_update(actor_target, actor, tau)
    soft_update(critic_target, critic, tau)</pre><p class="tiny muted">伪代码按标准 TD3 的更新逻辑展开，并使用 L2F 的非对称观测表示；不是 L2F 原始 C++ 实现。预热及训练调度需另外配置。</p></details>
    <div class="callout"><b>联系 L2F：</b>TD3 是训练算法，AAC 是观测分配方法。Actor 和 Target Actor 都使用可部署的 146 维观测（含动作历史）；两个 Online Critic 和两个 Target Critic 都使用 28 维特权观测加 4 维动作。</div>
    <details><summary>展开：组会中如何讲解这张架构图？</summary><p>“每次环境交互产生一条真实经验，包含当前观测、实际执行动作、奖励和下一观测。训练时随机抽取一批经验，先用目标 Actor 根据下一观测重新生成动作，由两个目标 Critic 打分并取较小值，和即时奖励组成共同目标 y。两个在线 Critic 使用原来的当前观测和真实历史动作分别拟合 y。到了策略更新步，在线 Actor 才在历史当前观测上重新生成动作，通过在线 Q₁ 的梯度改善策略。最后对三个目标网络做软更新。L2F 的 AAC 则让 Critic 在训练时使用实际 RPM 和扰动等特权信息，而 Actor 不依赖这些量部署。”</p></details>
    <p class="tiny muted">核对来源：<a href="https://proceedings.mlr.press/v80/fujimoto18a.html" target="_blank" rel="noopener noreferrer">Fujimoto et al., ICML 2018</a>（§4.2、§5.2–5.3、Algorithm 1、Eq. 15）；<a href="https://github.com/sfujim/TD3/blob/master/TD3.py" target="_blank" rel="noopener noreferrer">作者 TD3.py</a>、<a href="https://github.com/sfujim/TD3/blob/master/main.py" target="_blank" rel="noopener noreferrer">main.py</a>、<a href="https://github.com/sfujim/TD3/blob/master/utils.py" target="_blank" rel="noopener noreferrer">utils.py</a>；<a href="https://github.com/arplaboratory/learning_to_fly_media/blob/master/parameters.pdf" target="_blank" rel="noopener noreferrer">L2F 补充参数 Table 6</a>。原论文 Algorithm 1 目标动作一行印为 π(s)，此处按同页 Eq. (15) 与作者实现使用下一状态 s′。本文采用 θ 表示 Actor 参数、φ 表示 Critic 参数，与 TD3 原文参数字母约定相反，但数学含义一致。</p>
    </div>

    <h3>4.4 奖励函数：不仅跟踪位置，还要约束动作</h3>
    <div class="equation">r(s,a,s′) = −C<sub>rp</sub>‖p‖² − C<sub>rq</sub>(1−q<sub>w</sub>²) − C<sub>rv</sub>‖v‖² − C<sub>rω</sub>‖ω‖² − C<sub>ra</sub>‖a−C<sub>rab</sub>‖² + C<sub>rs</sub><small>根据论文第 5 页原式排版；在原点、零速度等参考目标下定义。系数具体取值在作者补充材料中。</small></div>
    <div class="tablewrap"><table class="compact">
      <thead><tr><th>项目</th><th>物理含义</th><th>训练目的</th></tr></thead>
      <tbody>
        <tr><td>−C<sub>rp</sub>‖p‖²</td><td>位置误差</td><td>飞回目标点</td></tr>
        <tr><td>−C<sub>rq</sub>(1−q<sub>w</sub>²)</td><td>姿态偏差</td><td>鼓励期望朝向</td></tr>
        <tr><td>−C<sub>rv</sub>‖v‖²</td><td>速度误差</td><td>抑制漂移/超调</td></tr>
        <tr><td>−C<sub>rω</sub>‖ω‖²</td><td>角速度</td><td>抑制剧烈旋转</td></tr>
        <tr><td>−C<sub>ra</sub>‖a−C<sub>rab</sub>‖²</td><td>动作与基准动作的偏离</td><td>使电机控制更温和，参考动作可理解为悬停附近的指令</td></tr>
        <tr><td>+C<sub>rs</sub></td><td>每步存活常数奖励</td><td>缓解“为了避免累积负奖励而提前结束”的诱因</td></tr>
      </tbody>
    </table></div>
    <p>这里训练的是<b>位置控制器</b>，不是只能在悬停点附近稳定的姿态控制器。训练任务是在合理初始扰动范围内回到原点、速度趋零。部署时对当前位置和速度输入作参考偏移，并限制误差范围，即可用于其他位置或动态轨迹设定值，<b>不需要重新进行 goal-conditioned RL</b>。</p>

    <h3>4.5 课程学习：先学会飞，再提高控制约束</h3>
    <div class="diagram">
      <div class="node"><strong>C<sub>init</sub></strong>初期较宽松，先学会安全维持飞行</div><span class="arrow">→</span>
      <div class="node"><strong>每 100,000 步</strong>按乘法因子调整奖励权重</div><span class="arrow">→</span>
      <div class="node"><strong>C<sub>target</sub></strong>位置及动作惩罚更严格，改善控制精度</div>
    </div>
    <p>奖励权重从 C<sub>init,*</sub> 向 C<sub>target,*</sub> 过渡，直到达到目标后保持不变。因为 TD3 复用旧经验，<b>修改奖励权重后，必须按新奖励函数重新计算 Replay Buffer 中全部奖励</b>；否则同样的状态-动作在缓冲区中混有不一致的回报定义。论文专门对“不重新计算奖励”做了消融。</p>

    <h3>4.6 噪声衰减：区分四种不同的随机性</h3>
    <div class="tablewrap"><table>
      <thead><tr><th>随机项</th><th>加在哪里</th><th>用处 / 是否在部署输入中</th></tr></thead>
      <tbody>
        <tr><td>观测噪声</td><td>Actor 的 p、R、v、ω 等观测</td><td>训练适应现实传感器误差；Critic 使用仿真真值</td></tr>
        <tr><td>探索噪声</td><td>训练执行时 Actor 输出的动作</td><td>增加探索；与课程权重一起采用指数式调度/衰减</td></tr>
        <tr><td>TD3 目标策略平滑噪声</td><td>计算 Critic 目标 y 时的下一动作</td><td>抑制尖锐价值高估；不是上面那个环境探索噪声</td></tr>
        <tr><td>初始状态、随机外力 f<sub>r</sub> 与力矩 τ<sub>r</sub></td><td>每个 Episode 的起始条件与动力学</td><td>提升扰动下的鲁棒性；Critic 可读外力、外力矩</td></tr>
      </tbody>
    </table></div>
    <p>正文明确说明：课程奖励权重每 <b>100,000 步</b>按照指数乘法因子调整，探索噪声采用相同类型的衰减调度。你笔记中还记录了“约 50 万步后、每 10 万步乘 0.9”的具体配置，属于补充参数层面的记录，建议展示时标注为<b>笔记摘录，复现前以作者 parameters.pdf 为准</b>。</p>
    <details><summary>展开：笔记中的观测噪声与初始分布参数截图</summary>
      <div class="figure-pair">
        <figure><a href="assets/img/papers/learning-to-fly/note-observation-noise.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/note-observation-noise.png" loading="lazy" alt="笔记：观测噪声位置姿态和速度标准差截图"></a><figcaption>笔记附图：观测噪声尺度（并非论文正文 Figure）。</figcaption></figure>
        <figure><a href="assets/img/papers/learning-to-fly/note-initial-distribution.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/note-initial-distribution.png" loading="lazy" alt="笔记：初始位置姿态线速度角速度和扰动的采样范围截图"></a><figcaption>笔记附图：训练初始分布与外部扰动采样范围。</figcaption></figure>
      </div>
    </details>
    <div class="callout warning"><b>Sim-to-Real 的准确表述：</b>论文<b>没有随机化质量、推力模型、电机时间常数等动力学域参数</b>；但仍引入观测噪声、探索噪声、初始状态随机性和外扰。它不是“无噪声、无随机化”的训练。</div>
  </section>


  <section id="p1-experiment">
    <span class="secno">05 / EXPERIMENTS & RESULTS</span>
    <h2>实验与结果：仿真吞吐 → 训练可靠性 → 实机性能</h2>
    <p>实验链条需要分开理解：<b>实验一</b>证明物理仿真器足够快；<b>实验二</b>检验策略能否快且稳定地学会飞，再通过消融和真机轨迹跟踪检验组件的必要性与性能。</p>

    <h3>实验一：仿真平台性能测试</h3>
    <div class="statgrid">
      <div class="stat"><strong>T2000</strong><span>NVIDIA 笔记本 GPU</span></div>
      <div class="stat"><strong>8,192</strong><span>64 blocks × 128 threads</span></div>
      <div class="stat"><strong>1.284×10⁹</strong><span>仿真动力学步 / 秒</span></div>
      <div class="stat"><strong>~6,420×</strong><span>相对于论文引用的 Flightmare 20 万步/秒</span></div>
    </div>
    <p>作者在 NVIDIA T2000 上运行 <b>8,192</b> 个并行环境，每环境执行 <b>1,000,000</b> 步，共 81.92 亿次动力学前向计算；GPU 核函数耗时约 <b>6.380 s</b>，换算得到每秒 <b>12.84 亿</b>步。以 100 Hz 仿真频率折算，相当于 1 秒模拟约 5 个月的飞行时间。</p>
    <div class="callout"><b>为什么快？</b>C++ 模板元编程优化计算并与 RLtools 紧密集成；不追求照片级视觉保真，把算力集中在与低层电机控制有关的刚体/电机动力学。该比较依赖作者报告的各自设置，不能视作所有模拟任务都快 6,420 倍。</div>

    <h3>实验二-A：训练收敛速度与随机种子可靠性</h3>
    <p><b>训练任务：</b>从随机位置、姿态、线/角速度、实际电机速度开始，通过 RPM 指令回到原点并将速度降至零；同时在 Episode 开始时采样外力和外力矩。训练的每个配置采用 <b>50 个独立随机种子</b>，最长训练到 <b>300 万环境交互步</b>，评估间隔为 1,000 步，对最近 10 次评估做移动平均。</p>
    <div class="tablewrap"><table class="compact">
      <thead><tr><th>主要训练参数</th><th>值</th><th>信息来源与解释</th></tr></thead>
      <tbody>
        <tr><td>训练算法</td><td>TD3 + AAC</td><td>论文正文 IV 节</td></tr>
        <tr><td>重复训练</td><td>50 个 seeds / 配置</td><td>论文 V–VI 节</td></tr>
        <tr><td>训练检查点</td><td>300,000 与 3,000,000 steps</td><td>论文 Table II</td></tr>
        <tr><td>Episode 最大长度</td><td>500 步</td><td>补充材料</td></tr>
        <tr><td>Actor/Critic 网络</td><td>两隐藏层，各 64 单元</td><td>补充材料</td></tr>
        <tr><td>批大小 / γ</td><td>256 / 0.99</td><td>补充材料</td></tr>
        <tr><td>动作历史 / τm</td><td>32 / 0.15 s</td><td>前者来自笔记参数，后者正文 IV 节</td></tr>
        <tr><td>预热训练</td><td>Critic 15k，Actor 30k</td><td>补充材料；复现请核对代码版本</td></tr>
      </tbody>
    </table></div>
    <div class="figure-pair">
      <figure><a href="assets/img/papers/learning-to-fly/fig-03-episode-return.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/fig-03-episode-return.png" loading="lazy" alt="原论文Fig.3：50次训练的回合累计奖励随训练步数变化，最长300万步"></a><figcaption>Fig. 3（第 5 页）：Episode Return，50 种子均值 ± 标准差；横轴至 300 万步（约 180 秒）。</figcaption></figure>
      <figure><a href="assets/img/papers/learning-to-fly/fig-04-episode-length.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/fig-04-episode-length.png" loading="lazy" alt="原论文Fig.4：50次训练的回合长度，前30万步约18秒"></a><figcaption>Fig. 4（第 5 页）：前 30 万步的放大图。灰线为表现最差的 5 个种子，仍能逐渐学会飞行。</figcaption></figure>
    </div>
    <p><b>指标如何读？</b>Episode Return 是累计奖励，随奖励系数定义而变；Episode Length 是回合持续步数，坠毁或离开允许区域则提前结束。作者更重视后者，因为它比直接看奖励分数更容易解释“是不是学会了持续飞行”。图 4 表示约 <b>30 万步 / 18 秒</b>策略已经较可靠，但并非保证每个种子在该时刻都有完美跟踪精度。</p>

    <h3>实验二-B：组件消融实验（Table II）</h3>
    <p>消融组包含：观测噪声、奖励重新计算、探索噪声衰减、外部扰动、AAC、动作历史、课程学习、电机延迟，以及同时去掉 AAC 与课程学习。每组训练 50 seeds；实机对每种配置选用<b>前 10 个种子</b>。实机位置控制每次最长 20 秒；轨迹跟踪必须完成 4 个完整周期，否则记为失败。</p>
    <figure><a href="assets/img/papers/learning-to-fly/table-02-ablation.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/table-02-ablation.png" loading="lazy" alt="原论文Table II 完整消融实验表，含50次仿真训练与真机测试成功次数及位置误差"></a><figcaption>原论文 Table II（第 6 页）：全部消融数值的原表截图（可点击放大）。N = Episode Length，R = Episode Return；# = 10 个策略中成功的次数。追踪任务为 T=5.5 s，而不是后文 Table III 的三个速度共同求平均。</figcaption></figure>
    <div class="tablewrap"><table class="scrollwide">
      <thead><tr><th>配置</th><th>30万步<br>实机位置控制</th><th>30万步<br>实机 T=5.5s 轨迹</th><th>300万步<br>实机 T=5.5s 轨迹</th><th>主要启示</th></tr></thead>
      <tbody>
        <tr class="ours"><td>全部组件</td><td>10/10</td><td>10/10</td><td>10/10</td><td>所有阶段均可靠；没有坠毁</td></tr>
        <tr><td>去观测噪声</td><td>10/10</td><td>8/10</td><td>10/10</td><td>小消融仍可飞，但早期可靠性下降</td></tr>
        <tr><td>去奖励重新计算</td><td>9/10</td><td>9/10</td><td>7/10</td><td>长期可靠性会受影响</td></tr>
        <tr><td>去探索噪声衰减</td><td>9/10</td><td>8/10</td><td>10/10</td><td>后期最小跟踪误差更好，但早期不如完整配置可靠</td></tr>
        <tr><td>去外部扰动</td><td>9/10</td><td>8/10</td><td>10/10</td><td>扰动有助于鲁棒性</td></tr>
        <tr><td>去 AAC</td><td>6/10</td><td>4/10</td><td>10/10</td><td>明显拖慢早期训练</td></tr>
        <tr><td>去动作历史</td><td>5/10</td><td>5/10</td><td>0/10</td><td>不处理部分可观测性导致长期真实表现显著变差</td></tr>
        <tr><td>去课程学习</td><td>1/10</td><td>1/10</td><td>9/10</td><td>早期严重受损，长训后部分追上</td></tr>
        <tr><td>去电机延迟</td><td><b>0/10</b></td><td><b>0/10</b></td><td><b>0/10</b></td><td>模型忽略真实电机动态，无法迁移出可用策略</td></tr>
        <tr><td>同时去 AAC + 课程</td><td>0/10</td><td>0/10</td><td>2/10</td><td>两者叠加，训练速度和可靠性均受严重影响</td></tr>
      </tbody>
    </table></div>
    <div class="twocol">
      <div class="card"><h4>最关键的是哪些组件？</h4><p><b>Rotor Delay</b> 影响能否迁移；<b>Action History</b> 关系长期可靠性；<b>AAC + Curriculum</b> 是缩短早期训练时间的关键组合。</p></div>
      <div class="card"><h4>最小误差不等于整体最可靠</h4><p>300 万步时去掉探索噪声衰减的配置在 T=5.5 s 跟踪中，均值误差为 <b>0.21 m</b>，最小误差 <b>0.15 m</b>；完整配置是 <b>0.27 m</b>、<b>0.21 m</b>。但完整配置早期成功率更高。</p></div>
    </div>
    <details><summary>为什么 Table II 的基线 Episode Length 反而从 444 降到 366？</summary>
      <p>Table II 中完整配置在 30 万步的 N = 444，而 300 万步时 N = 366；同期回报 R 从 −171 变为 296。<b>这是数据事实，但论文没有给出“回合长度降低”的确定因果解释。</b>课程权重改变、控制动作更保守、持续训练的波动或回报与回合长度偏好不同，都可以是讨论假设，不能据此断言“训练退化”或“更长训练一定更好”。尤其要结合真实成功次数与跟踪误差联合判断。论文也指出仿真指标与实机表现仅弱相关。</p>
    </details>
    <p class="refnotes"><b>论文 Table II 的加粗规则：</b>只在一个配置的三个实机测试列中，每列均至少有 5/10 个策略成功时，才将其纳入对应最优误差的加粗比较。这是实验报告的筛选规则，不是控制器工作时使用的过滤机制。</p>

    <h3>实验二-C：真实 Crazyflie 八字轨迹跟踪</h3>
    <p>作者把训练时仅做回原点调节的<b>位置策略</b>用于跟踪移动参考，通过输入位置/速度偏移实现轨迹控制。NYU ARPL 的实机测试在约 <b>10 × 6 × 4 m³</b>的 Vicon 动捕空间中进行，任务为连续完成四个 Lissajous 周期。最快轨迹的速度可达 <b>3 m/s</b>，加速度约 <b>0.9 g</b>。</p>
    <p>参考轨迹的参数化公式如下，其中 z₀ 为固定高度，T 为轨迹周期。作者在实机测试中使用了三种不同的 T 值：15 秒、5.5 秒和 3.5 秒。</p>
    <div class="equation">
      <span class="eqline">p<sub>d</sub>(t) = [ cos(2πt/T), ½sin(4πt/T), z₀ ]ᵀ</span>
      <span class="eqline">v<sub>d</sub>(t) = [ −(2π/T)sin(2πt/T), (2π/T)cos(4πt/T), 0 ]ᵀ</span>
      <span class="eqline">a<sub>d</sub>(t) = [ −(4π²/T²)cos(2πt/T), −(8π²/T²)sin(4πt/T), 0 ]ᵀ</span>
      <small>T ∈ {15, 5.5, 3.5} 秒，轨迹形状不变，周期越小，速度按 1/T 放大，加速度按 1/T² 放大。</small>
    </div>
    <figure><a href="assets/img/papers/learning-to-fly/fig-05-trajectories.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/fig-05-trajectories.png" loading="lazy" alt="原论文Fig.5：慢速15秒、正常5.5秒和高速3.5秒的Lissajous实机轨迹跟踪对照"></a><figcaption>Fig. 5（第 7 页）：三种周期的实际跟踪轨迹。黑色是参考轨迹，彩色表示实机轨迹（颜色条为速度）。</figcaption></figure>
    <figure class="narrow"><a href="assets/img/papers/learning-to-fly/fig-06-long-exposure.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/fig-06-long-exposure.png" loading="lazy" alt="原论文Fig.6：5.5秒周期八字轨迹的Crazyflie实机长曝光照片"></a><figcaption>Fig. 6（第 7 页）：5.5 秒周期八字轨迹的实机长曝光照片，直观展示可重复的飞行路径。</figcaption></figure>
    <p>作者使用 RMSE（Root Mean Square Error）作为位置跟踪误差指标，分别计算三维空间和 XY 平面上的均方根误差。RMSE 的计算公式如下，其中 N 为采样点数，pₜ 为实机位置，p<sub>d</sub>(t) 为参考轨迹位置。</p>
    <div class="equation">
      <span class="eqline">RMSE<sub>3D</sub> = √[(1/N)Σₜ ‖pₜ − p<sub>d</sub>(t)‖₂²]</span>
      <span class="eqline">RMSE<sub>XY</sub> = √[(1/N)Σₜ {(xₜ−x<sub>d</sub>)² + (yₜ−y<sub>d</sub>)²}]</span>
      <small>3D RMSE 包括 z；XY RMSE 不包括 z。二者单位均为 m，不是逐坐标均方误差后再除以 3 或 2。</small>
    </div>
    <p>对比控制器为经典 PID、Geometric、Nonlinear、INDI，以及两个低层 RL 基线 [27]、[30]。后两者在对应工作所报告的较大训练步数下进行比较：分别为约 <b>8,400 万</b>与 <b>1,600 万</b>步；[27] 的论文中可飞结果来自作者提供的已有检查点，而作者自行重训的 10 个种子未能飞行。</p>
    <figure><a href="assets/img/papers/learning-to-fly/table-03-tracking.png" target="_blank" rel="noopener"><img src="assets/img/papers/learning-to-fly/table-03-tracking.png" loading="lazy" alt="原论文Table III：PID、几何、非线性、INDI、学习基线及本文方法在三种速度下的RMSE"></a><figcaption>原论文 Table III（第 7 页）原表。下方另提供方便组会横向比较的完整中文表格。</figcaption></figure>
    <div class="threecol">
      <div class="card"><h4>慢速：经典方法领先</h4><p>几何控制 3D/XY 误差 0.06/0.04 m，优于本文 0.08/0.08 m；端到端策略并非在所有速度上均最优。</p></div>
      <div class="card"><h4>正常：具有竞争力</h4><p>本文 3D RMSE 0.17 m，接近几何控制 0.16 m；XY RMSE 0.15 m 是该列最小值。</p></div>
      <div class="card"><h4>高速：本文优势显著</h4><p>3.5 s 周期下本文 0.24/0.22 m 最优；几何控制约 0.36/0.36 m，部分学习与非线性基线失败。</p></div>
    </div>
     </section>

  <section id="p1-summary">
    <span class="secno">06 / TAKEAWAYS & DISCUSSION</span>
    <h2>实验总结</h2>
    <div class="threecol">
      <div class="card"><h4>结论一：低层 RL 可以做</h4><p>在 5.1 电机 RPM 设定值级别，策略能够绕过经典级联控制，直接完成位置调节并泛化到高速轨迹跟踪。</p></div>
      <div class="card"><h4>结论二：快不只靠 TD3</h4><p>离策略经验复用、AAC 特权监督、课程学习和噪声调度改善学习过程；极快动力学模拟器降低墙钟时间。</p></div>
      <div class="card"><h4>结论三：正确的系统假设至关重要</h4><p>转子延迟和动作历史不可随意省略；不做动力学参数域随机化并不意味着忽略现实中的观测噪声与扰动。</p></div>
    </div>
    <h3>这篇论文的主要贡献与边界</h3>
    <div class="twocol">
      <div class="card"><h4>论文支持的贡献</h4>
        <ul><li>明确提出低层控制分类体系，区分 SRT、RPM 与 RPM setpoint。</li><li>约 30 万步 / 18 秒实现可迁移的四旋翼策略，并在 50 seeds 下具有较好的训练可重复性。</li><li>真实 Crazyflie 高速八字轨迹上取得更低位置 RMSE；大规模消融逐项验证设计。</li><li>代码与仿真器开源，便于后续复制与研究。</li></ul>
      </div>
      <div class="card"><h4>仍不能推出的结论</h4>
        <ul><li>不是“任何机型只需 18 秒就可安全飞行”；实验证据集中在特定 Crazyflie、估计器与测试空间。</li><li>成功的轨迹跟踪依赖外部状态估计；尚未证明未知载荷、电池衰减和任意风场下的统一适应性。</li><li>作者指出超参数和架构设计空间仍受维数灾难限制，有大量未探索配置。</li></ul>
      </div>
    </div>
    <details open><summary>Q1：为什么不用 PPO，而采用 TD3？</summary><p>这篇工作追求极少环境交互下学到低层控制，TD3更快，但是不代表效果更好。TD3 的 off-policy 重用旧数据，并用双 Q、延迟策略更新与目标策略平滑控制训练偏差；PPO 则需要更频繁地用当前策略采样。不要把“离策略天然在一切任务中更好”当作论文结论。</p></details>
    <details><summary>Q2：如果后续要改成 SAC 或加入自适应能力，下一步研究什么？</summary><p>可讨论将 TD3 替换为 SAC 后的样本复杂度与噪声敏感性，或基于动作/状态历史估计未知电池、电机或负载变化，结合不确定性建模。</p></details>

    <h3>论文和复现资料</h3>
    <p><a href="https://doi.org/10.1109/LRA.2024.3396025" target="_blank" rel="noopener noreferrer">论文 DOI / IEEE RA-L 2024</a> · <a href="https://github.com/arplaboratory/learning-to-fly" target="_blank" rel="noopener noreferrer">官方 GitHub 代码</a> · <a href="https://github.com/arplaboratory/learning_to_fly_media/blob/master/parameters.pdf" target="_blank" rel="noopener noreferrer">作者补充参数 PDF</a> · <a href="https://youtu.be/NRD43ZA1D-4" target="_blank" rel="noopener noreferrer">作者实验视频</a></p>
    <p class="refnotes">参考：Eschmann, J., Albani, D., &amp; Loianno, G. (2024). <i>Learning to Fly in Seconds</i>. <i>IEEE Robotics and Automation Letters</i>, 9(7), 6336–6343. 文中 Figure / Table 截图直接取自本次上传的论文 PDF；补充截图直接取自你上传的读书笔记。组会使用时请保留论文来源，避免把笔记截图标成论文正式编号图。</p>
    <p class="anchors"><a href="#papers">← 返回论文精选</a>　 ·　 <a href="#c13">关联第 13 章：轨迹生成</a>　 ·　 <a href="#c15">第 15 章：增量与自适应</a></p>
  </section>
  <footer class="footer">Paper briefing · Learning to Fly in Seconds · Fig. 1–6 + Table I–III fully included · End-to-end control ≠ raw-sensor end-to-end perception</footer>
</div>
`;
      const nav = el.querySelector('.l2f .nav');
      if (nav) {
        nav.addEventListener('click', (event) => {
          const button = event.target.closest('button[data-section]');
          if (!button) return;
          const section = el.querySelector('#' + button.dataset.section);
          if (!section) return;
          const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          section.scrollIntoView({behavior: reduced ? 'auto' : 'smooth', block: 'start'});
        });
      }
    }
  });
})();
